# Sound for "Petvoice" (WHY YOU TALK LIKE THIS TO DOGS), Bean Stories: 840 frames @ 30 fps, 1344000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music: one melody in two costumes).
# Times come LIVE from the picture on every build: `node out/petvoice/cues.mjs` (beats, events, cuts, blasts, landings ...) + moves.mjs (hops, blinks, heads, the chevron ...) + voice/words.json.
# THE STORY IN SOUND
#   HOOK = thunder, iron boots, the storm orchestra; he sees the puppy: a cloud of tiny bells runs through the castle, the banners flap over, the toys carry the same melody on.   UP! = seven steps, each one higher, then a shot into the sky; the crown comes down with a clank.
#   RIDICULOUS! = nothing. A little wind, one helmet, one blink.   THE STUDY = the SILLY VOICE is a struck toy bar on a loose spring that plays the theme, phrase by phrase; the NORMAL voice is the same phrase on dull wood, on one note.
#   THE PUPPIES = bells, paws, small springs.   THE GROWN-UP DOGS = dry air, no music; squares land with a tok, one creak, the old dog's bassoon.   BABY! = the press stamps.   THE PARENT = a golden frame falls out of the sky, both orchestras.
#   THE LAST LAUGH = three boots that come closer, the fourth is inside; held breath, a trembling visor ... clack ... and he melts too.   The storm is back, one boot, frame 0.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them.
# Everything is built on a CIRCULAR time line (839 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide, squeak

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/petvoice-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/petvoice/cues.mjs")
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
        rj = rng(int(JIT)); keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {840}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, 840)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "high", "who", "w", "id", "silly") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "stair", "still", "gate", "blasts", "puppies", "dogs", "burst", "brain", "gold", "portrait", "ending", "laugh"): c[k] = mv(c[k])
        m = mv(m)
    c["events"] = [q for q in c["events"] if q["f"] >= 0]      # (the boot before frame 0 is the last boot of the film: loopStomp)
    b_ = c["beats"]; c["dogBlink"] = next((f for f in m["oldBlinks"] if b_["parent"] + 10 <= f < b_["end"] - 3), b_["end"])      # (both orchestras stop for the old dog's blink: the running joke)
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/petvoice-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (840, 1344000, 64, 48000)
R = np.random.default_rng(20270311); r_ = lambda: rng(int(R.integers(1 << 30)))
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
def S(x, f, g, p=0.0, name="", how="hit"):
    for h in (BT["still"], BT["dogs"], BT["breath"]):       # nothing rings on into the three great silences
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
STOMP1, STOMP2, SEE, MELT, FLIPPED, UP, CROWNUP, CROWNDOWN, NOTICE, STILL, HELM, WEIRD, FIX, PART, SUN, STUDY, SCIENT, POWER, PLAYED, PUPS, EARS, LOVED, DOGS, WHICH, SLIDE, PLOP, WHY, BURST, BRAIN, PICIN, PICSTOP, THINKS, Q1, Q2, Q3, PRESS, BABY, PRESSUP, BONNET, TENDER, BROWS, PCUT, FRAME, PARENT, DOGCROWN, END, BUB, TELL, TH1, TH2, TH3, OFF, KNIGHT, LAND, GLANCE, BREATH, VISOR, MELT2, BOTH, DOG, CLOSE0, CLOSED, LSTOMP = (BT[k] for k in
    ("stomp1", "stomp2", "see", "melt", "flipFull", "up0", "crownUp", "crownDown", "notice", "still", "helm", "weird", "fix", "part0", "sun", "study", "scientists", "power", "played", "puppies", "earsUp", "loved", "dogs", "which", "slide", "slideOff", "why", "burst", "brain", "picIn", "picStop", "thinks", "q1", "q2", "q3", "press0", "baby", "pressUp", "bonnet", "notWeird", "brows", "parentCut", "frameLand", "parent", "dogCrown", "end", "bubble", "tell", "thud1", "thud2", "thud3", "labelsOff", "knight", "knightLand", "glance", "breath", "visor", "melt2", "both", "dog", "close0", "closed", "loopStomp"))
EV, BLASTS, STEPS = C["events"], C["blasts"], C["stair"]["steps"]; BIG = [STOMP2, LOVED, BABY, FRAME, TH3, LAND, VISOR]      # the big blows
WET = make_ir(.55, 611, hf=1.5); CASTLE = make_ir(2.2, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values()) * envf([(0, 1), (DOG, 1), (CLOSE0, .5), (LSTOMP + 2, .5), (TOTAL, 1)])      # (the storm comes back from far away)

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def bells(seed, frames, move, rate=46, p=(-.8, .8)): return [(keep(G.crystals, seed + c, F(frames), np.asarray(move, float), rate), q) for c, q in enumerate(p)]
def seq(xs, step): return add(*(at(x, max(0, step * j)) for j, x in enumerate(xs)))      # one after the other, step seconds apart
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), CASTLE[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
MAJ = score.TOY; MOTIF = [[(q - 0, m, d) for q, m, d in MAJ if 0 <= q < 2.4], [(q - 2, m, d) for q, m, d in MAJ if 2 <= q < 4], [(q - 4, m, d) for q, m, d in MAJ if 4 <= q < 6.4]]
def silly(k, n):                                     # THE SILLY VOICE: phrase k of the theme on the toy bar with the loose spring, n frames long
    x = MOTIF[k % 3]; bp_ = F(n) / (x[-1][0] + .9); return add(*(at(add(nrm(I.wobble(m + 24, rng(900 + 17 * k + i), d * bp_)), .35 * nrm(I.toypiano(m + 12, rng(950 + i), .3))), q * bp_) for i, (q, m, d) in enumerate(x)))
def normal(k, n):                                    # THE NORMAL VOICE: the very same rhythm on one dull piece of wood
    x = MOTIF[k % 3]; bp_ = F(n) / (x[-1][0] + .9); return add(*(at(add(nrm(I.xylo(50 + (i % 3 == 1), rng(980 + i), .2)), .5 * nrm(lp(G.tock(rng(990 + i), 210, .08), 1200))), q * bp_) for i, (q, m, d) in enumerate(x)))
def bubbles(f0, f1, step, g, name, p=0.0, base=98):  # the squares that come out of a mouth: one small round pip each
    sc = (0, 4, 2, 7, 4, 9, 7, 12); n = max(1, int((f1 - f0) / step)); S(add(*(at(nrm(bloop(440 * 2 ** ((base + sc[j % 8] - 74) / 12), 440 * 2 ** ((base + sc[j % 8] - 69) / 12), .06, .016, .05)) * (.7 + .3 * (j % 2)), F(j * step)) for j in range(n))), f0, g, p, name)
def boot(f, p, g, name, pn=0.0, wet=.35):
    x = G.boot(rng(7000 + int(p * 100)), p); S(x, f, g, pn, name)
    if wet: [S(tail(nrm(x), .5 + .5 * p, c), f, g * wet, q, "", "start") for c, q in ((0, -1), (1, 1))]
# ---- the events of the picture, by name
KB = 0; FD = next((d for d in (np.clip(w["e"] * FPS - FRAME + .05, 0, .8) for w in words if w["s"] < F(FRAME) < w["e"]) if d < .8), 0)      # (the frame may wait up to .8 frame for the end of the word it falls on)
for q in EV:
    f, i, kick = q["f"], q["id"], q["kick"]
    if i in ("stomp", "STOMP"):
        p = 1.4 if i == "STOMP" else .75 if f == LSTOMP else 1.0; boot(f, p, {1.4: 1.0, .75: .27, 1.0: .66}[p], {1.4: "BOOT: he stands", .75: "a boot outside, and we are back at the start", 1.0: "boot"}[p])
        if p == 1.4: S(keep(G.thunder, 31, 1.3, 1.0) * np.interp(np.arange(ns(1.3)) / SPF, [0, MELT - f - 1, MELT - f + 4, 39], [1, .8, .12, 0]), f, .60, .2, "", "start")
        S(G.quills(r_(), .22, 80), f + 1, .08, -.5, "the army trembles in its armour" if p == 1.0 else "", "start")
    elif i == "MELT":
        for x, pn in bells(4000, FLIPPED - f + 4, np.interp(np.linspace(0, 1, 20), [0, .15, .8, 1], [1, .8, .7, .1]), 40): S(x, f, .15, pn, "HE MELTS: the colours run through the castle, tiny bells" if pn < 0 else "", "start")
        S(slide(74, 98, .30, .12, .8, .25), f, .22, 0, "")
    elif i == "UP": S(add(nrm(slide(83, 107, F(CROWNUP - f) * .98, .16, .75)), .6 * nrm(G.spring(r_(), 86, .14))), f, .50, .05, "UP!: the voice shoots into the sky")
    elif i == "crownland": S(add(nrm(G.plate(r_(), 1.05, .4)), .7 * THUMP(170, 70, .2, .04), at(.45 * nrm(G.plate(r_(), 1.3, .3)), F(4)), at(.25 * nrm(G.plate(r_(), 1.5, .25)), F(7))), f, .42, 0, "the crown lands, crooked: clank, clank, clink")
    elif i == "RIDICULOUS": S(add(nrm(lp(G.tock(r_(), 260, .1), 1800)), .5 * nrm(G.click(r_()))), f, .12, 0, "RIDICULOUS!: tk. Dead still")
    elif i == "helmclank": S(add(nrm(G.plate(r_(), 1.7, .22)), .4 * nrm(G.tock(r_(), 700))), f, .13, .55, "somewhere a helmet slides down: clink")
    elif i == "dignity": S(add(nrm(G.plate(r_(), 1.2, .25)), .6 * THUMP(160, 70, .2, .04)), f, .20, 0, "crown straight, dignity back")
    elif i == "speakerland":
        S(add(nrm(G.clack(r_(), .5)), THUMP(150, 42, .5, .11), .5 * nrm(lp(G.tock(r_(), 210, .15), 2200)), .3 * nrm(G.plate(r_(), .9, .3))), f, .80, 0, "the giant loudspeaker lands on its block: KLONK"); S(add(nrm(slide(93, 62, F(f - STUDY) * .96, .14, 1.5)), .4 * nrm(G.cloth(r_(), F(f - STUDY) * .96, 500, 2400, 2))), STUDY, .17, 0, "something huge falls into the courtyard", "start")
        for k, z in enumerate(MV["speakerBounce"]): S(add(nrm(lp(G.tock(r_(), 230, .12), 2200)), .8 * THUMP(150, 60, .2, .05)), z, .30 - .12 * k, 0, "it bounces: klonk" if k == 0 else "klonk")
    elif i == "power": S(add(nrm(G.clack(r_(), .9)), .5 * THUMP(120, 60, .3, .07), at(.30 * nrm(hum_ := lp(sum(np.sin(TAU * k * 98 * tt(.3)) / k for k in (1, 2, 3)) * np.exp(-tt(.3) / .1), 900)), .02)), f, .34, 0, "clack: the loudspeaker is on")
    elif i in ("BLAST", "BLASTNORMAL"):                     # (the loudspeakers play below; a blast of the event list that no loudspeaker plays gets its own knock)
        if min(abs(f - b["f"]) for b in BLASTS) > 1: S(add(THUMP(150, 60, .2, .04), .4 * nrm(G.flap(r_(), .08, 300, 1600))), f, .16, 0, "event " + i)
    elif i == "earsup": S(add(nrm(slide(80, 90, .12, .1)), .6 * nrm(G.flap(r_(), .08, 600, 2600)), at(.7 * nrm(slide(83, 93, .11, .1)), .05), at(.6 * nrm(slide(86, 95, .1, .1)), .1)), f, .20, 0, "five pairs of ears go up: fwip fwip fwip")
    elif i == "LOVED":
        S(add(THUMP(170, 46, .5, .11), .5 * nrm(G.spring(r_(), 74, .2, 12)), .5 * nrm(G.clack(r_(), 1.2))), f, .80, 0, "LOVED it!: everything jumps at once")
        for x, pn in bells(4100, DOGS - f - 3, np.linspace(1, .5, 20), 90, (-.9, 0, .9)): S(x, f, .24, pn, "a cloud of tiny bells" if pn == 0 else "", "start")
    elif i == "squareplop": S(add(nrm(bloop(300, 190, .10, .03)), .6 * nrm(G.tock(r_(), 480, .06))), f, .12, .1, "the square drops off his head: tok")
    elif i == "BURST":
        S(add(nrm(G.clack(r_(), 1.3)), .8 * THUMP(190, 60, .3, .06), .8 * nrm(G.spring(r_(), 81, .2, 12)), .6 * nrm(ting(93, .6))), f, .55, 0, "he cannot hold it any longer: ping")
        for x, pn in bells(4200, BRAIN - f - 2, np.linspace(1, .3, 20), 60): S(x, f, .20, pn, "", "start")
    elif i == "picture": S(add(nrm(G.clack(r_(), 1.1)), .5 * THUMP(170, 80, .2, .04), at(.4 * nrm(G.tock(r_(), 520)), F(3))), f, .30, 0, "the picture stops in front of him: clack")
    elif i == "tick": k = (Q1, Q2, Q3).index(f) if f in (Q1, Q2, Q3) else KB; S(add(nrm(I.toypiano(74 + (0, 2, 4)[min(k, 2)] * 1, r_(), .5)), .5 * nrm(G.click(r_()))), f, .15 + .02 * k, (-.4, 0, .4)[min(k, 2)], f"question lamp {k + 1}"); KB = min(k + 1, 2)
    elif i == "BABY":
        x = G.slam(rng(41)); S(x, f, 1.15, 0, "BABY!: the press stamps"); [S(tail(nrm(x), .7, c), f, .30, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
        for x, pn in bells(4300, 24, np.linspace(1, .1, 20), 50): S(x, f + 1, .14, pn, "", "start")
    elif i == "brows": S(add(*(at(nrm(I.pizz(m, r_(), .3)), .030 * j) for j, m in enumerate((69, 74, 78)))), f, .17, .3, "a row of eyebrows goes up")
    elif i == "frame": S(add(nrm(G.clack(r_(), .6)), THUMP(160, 40, .6, .13), .7 * nrm(G.plate(r_(), .8, .4)), at(.3 * nrm(G.tock(r_(), 330)), F(3))), f + FD, 1.4, 0, "the golden frame lands"); [S(tail(nrm(G.plate(r_(), .8, .4)), .8, c), f, .24, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    elif i == "dogcrown": S(add(nrm(ting(93, .5)), .6 * nrm(G.plate(r_(), 1.9, .15)), .8 * nrm(I.bassoon(50, r_(), .28)), .5 * nrm(I.pizz(50, r_(), .3))), f, .20, .1, "a tiny crown lands on the old dog: tink. One low bassoon note")
    elif i == "happened": S(add(nrm(bloop(380, 900, .12, .035)), .4 * nrm(G.tock(r_(), 880))), f, .26, 0, "the bubble pops on 'happened'")
    elif i in ("thud", "THUD"):
        k = [TH1, TH2, TH3, LAND].index(f) if f in (TH1, TH2, TH3, LAND) else 1; p = (.9, 1.15, 1.45, 1.6)[k]; boot(f, p, (.36, .56, .80, 1.25)[k], ("far away: thud", "closer: thud", "at the gate: THUD", "THE ENEMY IS INSIDE")[k], (.5, .4, .25, 0)[k], .45)
        if k == 3: S(keep(G.thunder, 57, .9, .8) * np.interp(np.arange(ns(.9)) / SPF, [0, BREATH - f - 4, BREATH - f - .5, 27], [1, .5, 0, 0]), f, .55, -.2, "", "start")
        else: S(G.quills(r_(), .2, 90), f + 2, .06 + .035 * k, -.4, "", "start")
    elif i == "VISOR": S(add(.3 * nrm(slide(70, 82, .035, .2)), nrm(G.clack(r_(), .85)), .9 * nrm(G.plate(r_(), 1.1, .3)), .6 * THUMP(190, 80, .2, .04)), f, .85, 0, "the visor slaps up: CLACK")
    elif i == "BOTH":
        S(add(THUMP(170, 46, .5, .11), .5 * nrm(G.spring(r_(), 72, .2, 12)), .5 * nrm(G.clack(r_(), 1.1))), f, .75, 0, "both armies melt")
        for x, pn in bells(4400, DOG - f - 2, np.linspace(1, .5, 20), 90, (-.9, 0, .9)): S(x, f, .30, pn, "", "start")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .10 + .15 * kick, 0, "event " + i)      # (a new one from the picture)
taken = lambda f, d=1: min(abs(f - s_[0]) for s_ in SY if s_[1]) <= d
# ---- the hook
S(add(nrm(I.pizz(75, r_(), .3)), .6 * nrm(squeak(84, 90, .1))), 18, .13, .5, "he has seen it"); bubbles(C["hook"]["babble"][0], C["hook"]["babble"][1] - 1, 3, .18, "his babble: one pip for every square", .35)
S(add(*(at(nrm(G.flap(r_(), .09, 350, 2400)) * (.6 + .4 * (j % 2)), F(3.2) * j) for j in range(5))), 30, .30, -.4, "the black banners flap over, one after the other", "start")
for j, f in enumerate(STEPS): S(add(nrm(I.xylo((74, 76, 78, 81, 83, 86, 88)[min(j, 6)], r_(), .3)), .6 * nrm(ting((86, 88, 90, 93, 95, 98, 100)[min(j, 6)], .3)), .4 * nrm(bloop(500 * 1.12 ** j, 900 * 1.12 ** j, .06, .02))), f, .30 + .015 * j, -.3 + .1 * j, f"step {j + 1} of the stair")
bubbles(C["cuts"][0], STEPS[0], 4, .08, "", .35); S(add(nrm(ting(98, .6)), .4 * nrm(G.plate(r_(), 1.8, .2))), CROWNUP, .26, 0, "ding: the crown is on top")
S(add(nrm(slide(98, 72, F(CROWNDOWN - C["cuts"][1]) * .96, .14, 1.4)), at(.3 * nrm(G.patter(r_(), .14, 34)), .03)), C["cuts"][1], .20, 0, "the crown comes down", "start")
S(add(nrm(I.pizz(45, r_(), .4)), .5 * nrm(squeak(82, 78, .08))), NOTICE, .18, 0, "he is not alone"); wb = C["stair"]["waveBack"]
S(add(nrm(lp(slide(86, 60, F(wb[1] - wb[0]) * .9, .1, 1.1, .3), 2500)), .8 * nrm(G.cloth(r_(), F(wb[1] - wb[0]) * .9, 250, 1700, 5))), wb[0], .10, 0, "the colours creep back, the banners too", "start")
# ---- dead still. (one blink)
for f in MV["oldBlinks"]:
    if not taken(f) and f < DOG: S(add(nrm(I.bassoon(50, r_(), .24)), .7 * nrm(I.pizz(50, r_(), .3)), .25 * nrm(pip(700))) if STILL < f < WEIRD or f == C["dogBlink"] else pip(620), f, .10 if f < WEIRD else .06 if f < WHY else .26, 0, "the old dog blinks. One low note" if f < WEIRD or f == C["dogBlink"] else "the old dog blinks: tk")
# ---- the clouds part
S(add(nrm(G.creak(r_(), .12, 420, 560, 70)), .5 * nrm(slide(66, 74, .12, .1))), FIX, .12, 0, "he pushes himself up", "start"); woosh(SUN, PART + 2, SUN + 14, .13, 350, 2600, .1, "the clouds part, the low sun comes in"); S(ting(99, .9), SUN, .14, .3, "a ray on the gold")
S(shape(keep(G.thunder, 77, 1.6, 0.0), lambda T, Fq: 1 / (1 + (Fq[:, None] / 500) ** 2) * np.ones((1, len(T)))), PART + 1, .13, -.6, "the last thunder walks away", "start")
# ---- THE LOUDSPEAKERS: the silly voice plays the theme, phrase by phrase; the normal one says the same on one note
ks = 0; CREAK = WE["care"] + 1
for j, b in enumerate(BLASTS):
    big = b["id"] == 7; dogs = b["id"] >= 9
    if b["silly"]: S(silly(ks, b["n"]) if not b["f"] < CREAK < b["f"] + b["n"] + 4 else fades(silly(ks, max(8, CREAK - 3 - b["f"]))[:ns(F(CREAK - .3 - b["f"]))], 0, .03), b["f"], .44 if big else .30 if not dogs else .24, 0 if not dogs else .45, "THE SILLY VOICE: a toy bar on a loose spring" if big else "the silly voice"); ks += 1
    else: S(normal(ks + 2, b["n"]), b["f"], .26, -.45, "the normal voice: the same on dull wood")
    if big: S(add(THUMP(150, 60, .2, .04), .4 * nrm(G.flap(r_(), .08, 300, 1600))), b["f"], .22, 0)
# ---- the puppies: paws and springs
PP = dict(puppy=0, pupB=-.7, pupC=.7, pupD=-.35, pupE=.35)
LD = sorted((f, w) for w, fs in C["puppies"]["lands"].items() for f in fs if f < DOGS - 1)
for f in sorted({f for f, _ in LD}):
    ws = [w for g, w in LD if g == f]; S(add(*(at(add(nrm(G.paw(r_(), 1 + .25 * PP[w])), .7 * at(nrm(G.spring(r_(), 80 + 5 * PP[w], .12, 7)), .012)), .008 * j) for j, w in enumerate(ws))), f, .34, float(np.mean([PP[w] for w in ws])), "paws land and bounce: " + ", ".join(ws))
for j, f in enumerate(C["puppies"]["joy"][1:]): S(add(*(at(nrm(ting(m, .5)) * (.9 - .1 * i), .022 * i) for i, m in enumerate((86 + 2 * j, 90 + 2 * j, 93 + 2 * j)))), f, .32, (-.4, .4)[j % 2], "squares and stars fly up again")
for f in MV["puppy"]:
    if not taken(f): S(G.paw(r_(), 1.2), f, .13, .5, "the puppy hops on its cushion")
# ---- the grown-up dogs. A square lands on every head. Nobody moves. One creak
for w, f in C["dogs"]["squareRests"].items(): S(add(nrm(G.tock(r_(), dict(old=330, dogA=620, dogB=720, dogC=540)[w], .08)), .3 * nrm(bloop(420, 300, .06, .02))), f, .11, dict(old=0, dogA=-.6, dogB=0, dogC=.6)[w], "a square comes to rest on a head: tok")
S(G.creak(r_(), max(.08, F(WHICH - CREAK) * .8), 380, 520, 46), CREAK, .055, -.5, "the bench creaks. That is all", "start")
S(add(nrm(slide(76, 69, F(PLOP - SLIDE) * .9, .08, 1.4)), .3 * nrm(G.cloth(r_(), .25, 500, 2000, 1))), SLIDE, .05, .1, "the square slides off, very slowly", "start")
# ---- he holds it in ... the sorting machine
S(slide(58, 70, F(BURST - 1 - WHY) * .97, .22, 1.8, .15) * np.linspace(.2, 1, ns(F(BURST - 1 - WHY) * .97)) ** 1.4, WHY, .10, 0, "the pressure rises", "start"); bubbles(BURST + 3, BRAIN - 1, 2.4, .20, "it all comes out", .35)
S(add(.4 * nrm(slide(60, 67, F(PICSTOP - PICIN) * .9, .2)), nrm(seq([nrm(G.tock(r_(), 420 + 14 * j, .05)) for j in range(max(3, int((PICSTOP - PICIN) / 1.3)))], F(1.3)))), PICIN, .17, .5, "a picture comes in on its rail", "start")
for f0, f1, m0, m1, g, t_ in ((PRESS, BABY - .4, 88, 60, .16, "the press comes down"), (PRESSUP, PRESSUP + 9, 62, 80, .09, "the press goes up again")): S(add(nrm(slide(m0, m1, F(f1 - f0) * .97, .14, 1.5 if f0 == PRESS else .8)), .3 * nrm(G.cloth(r_(), F(f1 - f0) * .97, 400, 2200, 3))), f0, g, 0, t_, "start")
S(add(nrm(G.spring(r_(), 81, .14, 9)), .6 * nrm(ting(98, .5)), .5 * nrm(G.flap(r_(), .1, 500, 2600))), BONNET, .30, .2, "a frilly bonnet pops around the picture")
# ---- the parent
S(add(*(at(nrm(I.harp(m, r_(), .7)), .03 * j) for j, m in enumerate((78, 81, 86)))), PCUT, .06, 0, ""); S(add(nrm(slide(96, 64, F(FRAME - PCUT) * .96, .14, 1.5)), .5 * nrm(G.cloth(r_(), F(FRAME - PCUT) * .96, 500, 2600, 2)) * np.linspace(.2, 1, ns(F(FRAME - PCUT) * .96))), PCUT, .17, 0, "something golden falls out of the sky", "start")
for x, pn in bells(4500, max(6, C["dogBlink"] - PARENT - 9), np.linspace(1, .2, 20), 60): S(x, PARENT, .22, pn, "PARENT!: the family portrait sparkles" if pn < 0 else "", "start")
# ---- people hop and land, heads turn, eyes blink
PX = {"bean": 0, "mini": 0, "ada": -.35, "pal": .35, "knight": 0}
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["land"], h["who"]
    if not taken(f, 1.0): S(add(nrm(bloop(230, 480, .11, .04)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .16, PX.get(w, 0), f"{w} hops")
    if z and not taken(z): S(add(THUMP(170, 75, .2, .04), .4 * nrm(G.tock(r_(), 380))), z, .15 + .8 * h["high"], PX.get(w, 0), f"{w} lands")
for q in MV["heads"]:
    f, w = q["f"], q["who"]
    if taken(f, 1.01) or STILL <= f < WEIRD or f >= KNIGHT: continue
    S(add(nrm(squeak(77 if w == "bean" else 84, 81 if w == "bean" else 88, .08)), .5 * nrm(G.flap(r_(), .07, 500, 2200))), f, .20 if MELT < f < MELT + 30 else .10, PX.get(w, 0), f"{w} turns")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (WEIRD < f < STUDY or THINKS < f < PRESS or TENDER < f < PCUT) and not taken(f, 2) and not any(0 <= f - c <= 4 for c in C["cuts"]): S(pip(1500), f, .075, PX.get(q["who"], 0), f"{q['who']} blinks: tk")
# ---- the end: TELL ME, the round chevron bounces, the labels leave
S(add(nrm(I.pizz(50, r_(), .5)), .6 * nrm(ting(93))), END, .20, 0, "a soft downbeat"); S(add(nrm(bloop(520, 1240, .11, .03)), .4 * nrm(G.tock(r_(), 1100))), TELL, .28, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, .03), OFF, .14, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tock(r_(), 980), f, .11, 0, "the chevron bounces")
S(G.cloth(r_(), .28, 300, 1900, 3), TH2 + 2, .10, -.2, "two rows of soldiers duck", "start")
# ---- THE LAST LAUGH: he looks down. Held breath. The visor trembles
S(add(nrm(G.creak(r_(), .10, 700, 900, 70)), .5 * nrm(squeak(80, 77, .07))), GLANCE, .10, 0, "his helmet turns: eek", "start")
VT = VISOR - 6; S(seq([nrm(G.plate(r_(), 2.1, .06)) * (.25 + .12 * j) for j in range(6)], F(VISOR - .8 - VT) / 6), VT, .020, .05, "the visor begins to tremble", "start")
S(add(nrm(slide(74, 98, .26, .12, .8, .25)), .6 * nrm(ting(98, .5))), MELT2, .24, 0, "... and he melts too"); bubbles(MELT2 + 1, BOTH - .5, 1.6, .12, "", .3, 96); [S(x, MELT2, .16, pn, "", "start") for x, pn in bells(4600, BOTH - MELT2, np.linspace(.6, 1, 20), 50)]
S(add(*(at(nrm(ting(m, .5)), .022 * i) for i, m in enumerate((90, 93, 98)))), BOTH + 8, .20, .4, "more squares fly up")
# ---- the old dog closes his eyes. The storm is back
S(add(nrm(G.cloth(r_(), .16, 250, 1300, 1)), .3 * nrm(I.pizz(50, r_(), .2))), DOG, .05, 0, "the old dog", "start"); S(keep(G.thunder, 91, 1.1, .15, 1.2) * np.interp(np.arange(ns(1.1)) / SPF, [0, 8, 20, 33], [.25, 1, .7, 0]), CLOSE0, .22, .3, "the storm comes back", "start"); S(pip(600), CLOSED, .13, 0, "his eyes are shut: tk")
for f in MV["oldBlinks"]:
    if f >= DOG and not taken(f): S(pip(620), f, .13, 0, "the old dog blinks: tk")
# ---- soft air on the cuts that have no sound of their own (never on the dead stop, never at the grown-up dogs)
QUIETC = (STILL, DOGS, *[c for c in C["cuts"] if DOGS < c < WHY]); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in C["cuts"]:
    if min(abs(a - q) for q in QUIETC) <= 1 or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); candy = np.array(C["frames"]["candy"])
isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place]); storm_ = sm(isin("hall", "gate") * (1 - candy) * np.array([1.0 if not (SUN <= f < STUDY or WHY <= f < END) else .25 for f in range(TOTAL)])); yard, brn = sm(isin("yard", "bench")), sm(isin("brain")); CALM = envf([(0, 1), (STILL - .5, 1), (STILL + 1, .3), (WEIRD - 1, .3), (WEIRD, 1), (BREATH - 1, 1), (BREATH, .30), (VISOR - .5, .30), (VISOR, 1), (TOTAL, 1)])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
gust = 1 + .5 * np.sin(TAU * 7 * TIME * SR / N + 1) + .3 * np.sin(TAU * 17 * TIME * SR / N)
hum = np.stack([sum(a * np.sin(TAU * round(f * N / SR) * TIME * SR / N) for f, a in ((60, 1), (120, .5), (180, .25)))] * 2)
amb = noise2(1.0, 60, 500, .0040) + noise2(1.0, 250, 1100, .0085) * storm_ * gust * CALM + noise2(.8, 500, 2400, .0016) * yard + (hum * .0014 + noise2(1.0, 120, 600, .003)) * brn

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
wr[[i for i, w in enumerate(words) if w["w"] in ("UP!", "LOVED", "BABY!", "PARENT!")]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [STOMP2, LOVED, BABY, PARENT, LAND]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((STOMP2, 4), (BABY, 4), (FRAME, 3), (TH3, 3), (LAND, 4))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (STILL - .5, 1), (STILL + .5, .3), (WEIRD - .5, .3), (WEIRD, 1), (DOGS - .5, 1), (DOGS + .5, .12), (WHY - .5, .12), (WHY, 1), (BREATH, 1), (BREATH + .5, .25), (VISOR - .5, .25), (VISOR, 1), (TOTAL, 1)])      # the grown-up dogs are dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 8, 8, 0]))
HK = np.maximum(HK, np.interp(TIME - F(FRAME + FD), [-.006, -.001, .026, .032], [0, 4, 4, 0]))      # (one frame of the golden frame's blow fits in there)
FRW = {i for i, w in enumerate(words) if w["s"] - .02 <= F(FRAME) + .06 and w["e"] >= F(FRAME) - .02}      # the frame lands between two words that nearly touch: they do not pull each other down      # dB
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
KXB = .5      # above 6 kHz, where tiny bells live and a voice does not, the bed gives way only half as much
def cross(X, Y): return (X * Y)[:, :NBK * BK].reshape(2, NBK, BK).sum((0, 2))
def guard(B):                                        # a click guard for the bed: where a pile-up of bright attacks gets too steep, only its highs step back, for a few ms
    for fc, top in ((2500, .062), (1200, .080)):
        HI = B - circ(lambda z: signal.sosfiltfilt(signal.butter(2, fc, fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.abs(np.diff(B, axis=1, prepend=B[:, -1:])).max(0), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, top / (e + 1e-9)), ns(.002), mode="wrap") ** 1.5; B = B - HI * (1 - k)
    H9 = circ(lambda z: signal.sosfiltfilt(signal.butter(3, 9000, "highpass", fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.sqrt(np.maximum(ndimage.uniform_filter1d((H9 ** 2).mean(0), ns(.0005), mode="wrap"), 0)), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .0105 / (e + 1e-9)), ns(.002), mode="wrap"); return B - H9 * (1 - k)
def make_bed():
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    T3_ = (BL, BH, BX); SP_ = [speech(q) for q in T3_]; PR = [(i, j) for i in range(3) for j in range(i, 3)]; CS, CF = ([cross(q[i], q[j]) * (1 if i == j else 2) for i, j in PR] for q in (SP_, T3_))
    def ratio2(c, cb):
        G3 = (10 ** ((.45 * c + cb) / 20), 10 ** (c / 20), 10 ** (KXB * c / 20)); s_, f_ = (sum(G3[i] * G3[j] * q for (i, j), q in zip(PR, C_)) for C_ in (CS, CF)); lev_ = lambda z: np.array([10 * np.log10(max(z[p:q].sum(), 0) / (2 * (q - p) * BK) + EPS) for p, q in BIW])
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
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and a_ not in HITW | FRW and b_e not in HITW | FRW and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    return dry_, sfx, bed, g, circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B))
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    cg_ = curve_g(g); CV = [10 ** (-1.5 * duck / 20) * 10 ** (fine(q * cg_) / 20) for q in (.45, 1.0, KXB)]; aud = []      # (bass, middle and highs give way differently, see make_bed)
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
def peakof(B):                                       # the loudest 12 frames of the music: the last melting, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[MELT2 - WIN12:DOG] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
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
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(SY[j][0] - q) for q in BIG) > 1.5 and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    if not JIT: json.dump({key: [round(20 * np.log10(s_[3] / q), 3), round(d_, 3)] for key, s_, q, d_ in zip(KEY, SY, G0, DIP)}, open(GF, "w"))
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", [(float(a_), float(b_), c_, d_) for a_, b_, c_, d_ in sorted(lift, key=lambda q: -abs(q[0]))[:12]]); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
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
chk("length 1344000 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Why' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
def chroma(a_, b_e, x=None, lo=100):
    s_ = (mus if x is None else x)[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > lo) & (f_ < 2400)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
tot = mus * g_; mub = MUSB * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, f - 1):f + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the boot", STOMP2), ("LOVED", LOVED), ("BABY", BABY), ("the frame", FRAME), ("the enemy", LAND), ("the visor", VISOR), ("BOTH", BOTH))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; bigs = [STOMP2, LOVED, BURST, BABY, FRAME, PARENT, TH3, LAND, VISOR, MELT2]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in bigs) or BOTH - 2 <= t_ < DOG or LOVED <= t_ < DOGS for t_ in t3), f"frames {sorted(t3.tolist())}")
sb = [top(dry3, q) for q in (LSTOMP, STOMP1, STOMP2)]; chk("his boots grow (outside < hall < he stands), in the effects", sb[0] + 1 < sb[1] and sb[1] + 1 < sb[2], np.round(sb, 1).tolist())
LOW = lp(DRYSFX, 220, 2); kb = [rms(LOW[:, ns(F(q)):ns(F(q + 4))]) for q in (TH1, TH2, TH3, LAND)]; chk("the enemy comes closer: four boots, each one bigger (effects under 220 Hz)", all(a_ + 1 < b_ for a_, b_ in zip(kb, kb[1:])), np.round(kb, 1).tolist())
P3 = lambda x, a_, b_e: (lambda c: (c[5], c[6]))(chroma(a_, b_e, x, 420)); (f0_, s0_), (f1_, s1_) = P3(SC["storm"], 0, min(STOMP2, SEE)), P3(SC["toy"], MELT + 1, STEPS[0]); cs_ = [cenf(SC["storm"], 0, SEE), cenf(SC["toy"], MELT + 4, STEPS[0])]
chk("the melt: the same melody (same rhythm, only F, B flat, C raised), D minor turns to D major, and it is >= 2.5 times as bright", f0_ > 2 * s0_ and s1_ > 2 * f1_ and cs_[1] > 2.5 * cs_[0] and all(a_[0] == b_[0] and b_[1] - a_[1] in (0, 1) for a_, b_ in zip(score.THEME, score.TOY)), f"F / F sharp: storm {f0_:.2f} / {s0_:.2f}, toys {f1_:.2f} / {s1_:.2f}; centroid {cs_[0]:.0f} -> {cs_[1]:.0f} Hz")
def domf(x, a_, L, lo=400, hi=1700): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
only = np.zeros(N); [np.add.at(only, np.arange(len(s_[2])) + ns(F(s_[0])), s_[2] * s_[3]) for s_ in SY if s_[1].startswith("step ")]; sd = [domf(only, f + .15, F(1.7)) for f in STEPS]; chk("UP!: seven steps, each one higher than the last", all(a_ * 1.03 < b_ for a_, b_ in zip(sd, sd[1:])), np.round(sd).tolist())
q1_, q2_ = float(np.median([lvb(x, x + 2) for x in range(STILL + 3, WEIRD - 6)])), lvb(UP, CROWNUP + 4); chk("RIDICULOUS!: dead still (the bed, median, >= 15 dB under UP!), and no music at all", q1_ < q2_ - 15 and lvb(STILL + 2, WEIRD, tot) < -70, f"{q2_:.1f} -> {q1_:.1f} dB, music {lvb(STILL + 2, WEIRD, tot):.0f} dB")
cr = float(chroma(MELT, STEPS[0]) @ chroma(WEIRD + 1, STUDY)); cr2 = float(chroma(END, TH1) @ chroma(WEIRD + 1, STUDY)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the theme < 0.5)", max(cr, cr2) < .5, f"{cr:.2f} / {cr2:.2f}")
a_, b_e = silly(0, 14), normal(0, 14); ea, eb = (np.convolve(np.abs(x), np.ones(480) / 480, "same") for x in (a_, b_e)); n_ = min(len(ea), len(eb)); lagx = (int(np.argmax(signal.correlate(np.maximum(np.diff(ea[:n_:48]), 0), np.maximum(np.diff(eb[:n_:48]), 0), "full"))) - (len(np.diff(ea[:n_:48])) - 1)) / 1000
cn = [cenf(np.stack([q, q]), 0, 13) for q in (np.pad(a_, (0, SR)), np.pad(b_e, (0, SR)))]; chk("the study: silly and normal say the same thing (same rhythm), the silly one >= 4 times as high", cn[0] > 4 * cn[1] and abs(lagx) < .02, f"centroid {cn[1]:.0f} -> {cn[0]:.0f} Hz, time shift {lagx * 1000:.0f} ms")
lw, ll = lvb(PUPS, LOVED - 2), lvb(LOVED, LOVED + 6); chk("LOVED it!: the joy explodes (>= 9 dB over the waiting)", ll > lw + 9, f"{lw:.1f} -> {ll:.1f} dB")
SILENT = [(DOGS + 2, SLIDE - 2)]; gs_ = [(lvb(x, x + 2), x) for x in range(DOGS + 2, SLIDE - 2) if not any(s_[0] - 2 < x < s_[0] + 5 or s_[0] <= x < s_[0] + len(s_[2]) / SPF for s_ in SY if s_[0] < WHY)]
chk("the grown-up dogs: no music, dry air (music < -70 dB; the bed between the sounds >= 25 dB under the joy, but no hole)", lvb(*SILENT[0], tot) < -70 and gs_ and max(q for q, _ in gs_) < ll - 25, f"music {lvb(*SILENT[0], tot):.0f} dB, air {min(q for q, _ in gs_):.1f} .. {max(q for q, _ in gs_):.1f} dB, joy {ll:.1f} dB")
ck_ = top(dry3, CREAK); chk("the creak is one small creak (>= 20 dB under LOVED, in the effects)", ck_ < top(dry3, LOVED) - 20, f"{ck_:.1f} vs {top(dry3, LOVED):.1f} dB")
mg, mt = lvb(BRAIN, THINKS - 2, tot), lvb(PRESS - 1, BABY - .5, tot); chk("thinks...: the music stops before the stamp (>= 15 dB down)", mt < mg - 15, f"{mg:.1f} -> {mt:.1f} dB")
hs_ = lvb(BREATH + 1, VISOR - 1, mx); chk("the last laugh: a held breath before the visor, but not a hole (room tone between -55 and -32 dB, >= 25 dB under the visor)", -55 < min(lvb(x, x + 2, mx) for x in range(BREATH + 1, VISOR - 2)) and hs_ < -32 and hs_ < bl["the visor"] - 25, f"{hs_:.1f} -> {bl['the visor']:.1f} dB")
inn, out, wi, wo = peakof(mub); chk("the last melting is the biggest musical moment (12-frame level of the music in the mix, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 12}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
ex = {k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()) for k_ in ("storm", "toy", "up", "loved", "burst", "baby", "parent", "outro", "knight")}; chk("before it, LOVED it! and the PARENT are the biggest music", set(sorted(ex, key=ex.get)[-2:]) == {"loved", "parent"}, {k_: round(q, 1) for k_, q in ex.items()})
l1_, l2_ = rms(mus[:, ns(F(LSTOMP)):]), rms(mus[:, :ns(F(STOMP1))]); chk("the storm runs through the loop into frame 0 (music, last frames vs first frames: within 5 dB)", abs(l1_ - l2_) < 5, f"{l1_ + gain:.1f} | {l2_ + gain:.1f} dB")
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
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("blast", q["f"]) for q in BLASTS} | {("step", f) for f in STEPS} | {("a square rests on " + k_, f) for k_, f in C["dogs"]["squareRests"].items()}
need |= {("the loudspeaker bounces", f) for f in MV["speakerBounce"]} | {("puppy lands", f) for f, _ in LD} | {("joy", f) for f in C["puppies"]["joy"]} | {("lamp", f) for f in C["brain"]["lamps"]} | {("the cushion", f) for f in MV["puppy"]} | {("old dog blinks", f) for f in MV["oldBlinks"]}
need |= {("take-off " + h["who"], h["f"]) for h in MV["people"]} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("head " + h["who"], h["f"]) for h in MV["heads"] if h["f"] < KNIGHT and not STILL <= h["f"] < WEIRD}
need |= {("beat " + k_, BT[k_]) for k_ in ("stomp1", "stomp2", "melt", "up0", "crownUp", "crownDown", "notice", "still", "helm", "fix", "part0", "sun", "power", "played", "earsUp", "loved", "blast2", "slide", "slideOff", "burst", "picIn", "picStop", "q1", "q2", "q3", "press0", "baby", "pressUp", "bonnet", "brows", "parentCut", "frameLand", "parent", "dogCrown", "bubble", "tell", "thud1", "thud2", "thud3", "labelsOff", "knightLand", "glance", "visor", "melt2", "both", "dog", "close0", "closed", "loopStomp")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Crunch": "70 79 77 74 75 80 72 74 70 77 84 82 79 75 76 77 74 75", "(own film) Crunch study": "65 74 70 72 67 69 76 70 74 69 65", "(own film) Crunch gavotte": "74 79 71 72 74 67", "Imperial March": "55 55 55 51 58 55 51 58 55 62 62 62 63 58 54 51 58 55", "Dies irae": "65 64 65 62 64 60 62 62", "Toccata in D minor": "69 67 69 67 65 64 62 61 62", "Doggie in the Window": "71 71 69 67 62 64 62 64 67 71 71 71 69 71 69", "Funeral March (Chopin)": "58 58 58 58 61 60 60 58 58 57 58", "Funeral March of a Marionette": "61 66 66 65 66 68 61 66 66 65 66 68", "Pathetique": "67 72 72 74 75 76 77 68",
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
    E_ = sorted({0, STOMP1, STOMP2, MELT, 48, int(STEPS[0]), UP, CROWNUP, 96, NOTICE, STILL, HELM, WEIRD, SUN, STUDY, POWER, 259, 274, 286, PUPS, LOVED - 4, LOVED, LOVED + 6, DOGS, 398, 424, WHICH, SLIDE, PLOP, WHY, BURST, BRAIN, PICSTOP, THINKS, PRESS, BABY, BABY + 5, 620, TENDER, PCUT, FRAME, PARENT, 700, END, TELL, TH1, TH2, TH3, KNIGHT, LAND, GLANCE, BREATH, VISOR, MELT2, BOTH, DOG, LSTOMP, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG + [PARENT, BOTH]])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
