# Sound for "Waffle" (SAY THIS 30 TIMES), Bean Stories: 776 frames @ 30 fps, 1241600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no whistling, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/waffle/cues.mjs` (beats, events, cuts, waffles, jumps ...) + moves.mjs (blinks, heads, eyes, the screen x of everybody and everything) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   ONE JOKE: a four-note jingle = the word WAFFLE (score.py). Every giant waffle lands with a WHUMP on the beat and the jingle; every time the jingle is more worn out: out of tune, notes swapped, only the rhythm, dry clicks.
#   THE LID over the sun shuts a filter.   BROKE = a tiny dry crack and a wrong chord.   THE CELL = one bright ping each time the word lights up; faster and faster, then flat, low, tired.   CLOSED = a small wooden sign: clack.
#   falls OFF = the jingle backwards as one long gliding line, wind, clouds, a tiny plop far below: the heart of the film.   NOISE = six blocks of rubber and wood.   BACK = the jingle whole and in tune again, a golden chord.
#   THE LOOP = a new word gets a new jingle; its fourth note is due on frame 776 = frame 0, where the first waffle lands on it.
# REBUILD: nice -n 5 python3 projects/waffle-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (775 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/waffle-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/waffle/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "waffles", "card", "bison", "giant", "strangers", "lid", "control", "jumps", "tired", "closed", "meaning", "noise", "wake", "back", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
NOTF = ("waffle", "sideMetres", "turnN", "shows", "height", "count", "letter")      # what stands beside them and is no frame
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "last", *NOTF) else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/waffle-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (776, 1241600, 64, 48000)
R = np.random.default_rng(20280927); r_ = lambda: rng(int(R.integers(1 << 30)))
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
    if f is None: return                              # (a beat that the picture no longer has)
    for h in HUSH:                                    # nothing rings on into the pause
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how]); global R; R = np.random.default_rng(zlib.crc32(f"{name}{len(name)}".encode()))      # (the next sound depends only on its neighbour: something new elsewhere changes nothing here)
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
SAY, UP, BLINK, TIP, FREEZE, RESUME, APART, STARE, DARK, LID, LAMPS, DIVE, CRACK, LOOK, TIRED, SAG, STOP, SHUT, CLOSED, PEEL, LOOSE, FALLS, OFF, CLOUD, PLOP, WAKE, AWAKE, LIDOFF, SLAP, OPEN, BUBBLE, TELL, LABOFF, TURNH, GLANCE, CARD, OH, SHADOW, UPLOOK, DROP = (BT.get(k) for k in
    ("say", "up", "blink", "tip", "freeze", "resume", "apart", "stare", "dark", "lid", "lamps", "dive", "crack", "look", "tired", "sag", "stop", "shut", "closed", "peel", "loose", "falls", "off", "cloud", "plop", "wake", "awake", "lidOff", "slap", "open", "bubble", "tell", "labelsOff", "turnHead", "glance", "card", "oh", "shadow", "upLook", "drop"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; WAF = C["waffles"]; L1, L2, L3, L4, GIANT = (q["lands"] for q in WAF); OPENS = any(q["id"] == "OPEN" for q in EV); FLAT = OPEN + 9; JP = C["jumps"]; LJ = C["noise"]["lettersJump"]; TURNS = C["card"]["turns"]; TN = C["card"]["turnN"] / 2; EYES = MV["eyes"]
BLOWS = {L1: 9.6, L2: 9.4, L3: 9.4, L4: 9.4, GIANT: 11.6, SLAP: 9.8}      # the big blows: so many dB over the median of the bed; the giant is the biggest
BIG = [*BLOWS, *([FLAT] if OPENS else [])]; LAST_ = {}                      # ... and what else may be loud: if the picture has it: the first waffle falls open
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return 0.0 if f is None else scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [FREEZE + 2]                                 # "Wait...": time stands still: nothing rings on into it: only the room, and his eyes
HELD = lambda f: FREEZE + 1 < f < RESUME - 1
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))                               # (the bed stays in the middle)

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
XB = lambda f: px("bean", f)
def knock(m=69): return add(nrm(G.tok(r_(), m - 77)), .6 * nrm(I.xylo(m, r_(), .2)))
# ---- the events of the picture, by name
MISS = []; pg_ = lambda k: JP[k]["count"] - JP[0]["count"]
SAGS = [(84, 1.0, 0)] * 6 + [(83.85, .9, .1), (83.6, .75, .2), (83.1, .6, .5), (80, .3, 1.5), (75, .12, 3.0)]      # THE CELL'S PING at each lighting: (midi, how fresh, how far it hangs through): bright ... flatter ... low and tired
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i.startswith("WAFFLE"): k = int(i[-1]); S(add(nrm(G.whump(r_(), .8 + .06 * k)), .35 * THUMP(150, 48, .4, .09)), f, (1.5 if k == 1 else .55), .5 * px(f"slab{k}", f), f"WAFFLE {k} lands: WHUMP"); (echo(nrm(lp(G.whump(r_(), .8), 1200)), f, .05, .7) if k > 1 else None)
    elif i == "GIANT": S(add(1.0 * nrm(G.whump(r_(), 1.5, 36)), .5 * nrm(I.taiko(r_(), 35, .7, .4)), .10 * at(nrm(G.rattle(r_(), .3, .9)), .08)), f, .85, .4 * px("slab5", f), "THE GIANT lands: WHUUUMMM"); echo(nrm(lp(G.whump(r_(), 1.5, 36), 900)), f, .10, 1.0)
    elif i == "CRACK": S(G.crack(r_()), f, .55, 0, "BROKE: a tiny dry crack: knk"); S(add(nrm(I.tbrass(54, r_(), .24, .7)), nrm(I.tbrass(65, r_(), .24, .7)), .5 * nrm(I.woodbox(54, r_(), .3))), f + 1, .34, 0, "... and the wrong chord: donk")
    elif i.startswith("jump"): k = int(i[4:]) - 1; big_ = JP[k]["height"] > .2 if k < len(JP) else False; S(add(THUMP(165, 74, .18, .04), .5 * nrm(I.woodblock(72, r_())), .3 * nrm(G.puff(r_(), .8, .12))), f, .32 if big_ else .20, px("wc", f), f"it lands again: dup {k + 1}")
    elif i == "CLOSED": S(G.signclack(r_()), f, .55, px("wc", f), "CLOSED: the small wooden sign stands: clack")
    elif i == "SLAP": S(add(nrm(G.whump(r_(), .8, 46)), .7 * nrm(G.flap(r_(), .12, 500, 3000)), .3 * nrm(bells((72, 76, 79, 84, 88), .012, .6))), f, 1.0, 0, "BACK!: the meaning slaps on: FLAPP-BOMM"); echo(nrm(I.vibes(84, r_(), .8)), f, .08, 1.0)
    elif i == "OPEN": S(add(nrm(G.whump(r_(), .7, 48)), .5 * nrm(G.puff(r_(), .6, .3))), f, .70, .5 * px("slab1", f), "the first waffle falls flat on its back: wummp")
    elif i == "LIFTOFF": S(add(1.2 * THUMP(150, 62, .25, .06), .8 * nrm(slide(60, 91, F(9) * .95, .2, .7)), .7 * nrm(G.rush(r_(), F(9), 600, 2600)), .5 * nrm(G.puff(r_(), .7, .25)), .3 * nrm(G.crumbs(r_(), .12))), f, .46, .5 * px("slab1", f), "the first waffle shoots up and away: PFFIUU")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the giant waffles come down
for k, q in enumerate(WAF): a_, d_ = q["fallsFrom"], (q["lands"] - q["fallsFrom"]) % TOTAL; S(G.rush(r_(), F(d_) * .97, 1500 - 200 * (k == 4), 420 - 90 * (k == 4)), a_, .30 + .06 * (k == 4), .5 * px(f"slab{k + 1}", q["lands"]), ("the next first waffle comes down (it lands on frame 0): fffuuu" if k == 0 else f"waffle {k + 1} comes down: fffuuu"), "start")
# ---- the bison's card turns
for k, q in enumerate(TURNS):
    f = q["passes"]; nw = q["shows"] not in "1234?"; pn = px("card", f)
    S(add(nrm(G.flap(r_(), .09, 600, 3000)), .4 * nrm(G.gear(r_(), .9))), f - TN, .26 + .06 * nw, pn, f"the card starts to turn ({q['shows']}): flip"); S(add(nrm(G.tok(r_(), (0, 2, 4, 5, -3, 7)[k % 6])), .7 * nrm(I.marimba((72, 74, 76, 77, 66, 79)[k % 6], r_(), .3)), .4 * nrm(G.gear(r_(), 1.1))), f, .32 + .06 * nw, pn, f"it shows {q['shows']}: tock")
# ---- THE HOOK
S(add(nrm(knock(79)), .5 * nrm(I.glock(91, r_(), .4))), SAY, .30, .3, "the letters hop, the hook text nods: plink"); [S(knock(m), f, .24, .3, "a letter comes down: tok") for f, m in ((C["hook"]["lettersHop"][1], 76),)]
S(add(nrm(I.pizz(74, r_(), .2)), .6 * flp()), UP, .24, XB(UP), "he looks up: plip"); S(add(nrm(I.spoon(70, r_())), .8 * pip(900)), BLINK, .28, px("bison", BLINK), "the bison blinks once, slowly: tk ... tk")
# ---- WAAAFFLE? ... Wait
S(nrm(G.tunedcreak(r_(), 57, F(FREEZE - TIP) * .92, (9, 20))), TIP, .30, .4 * px("slab5", TIP), "the giant tips over, slowly: krrrk", "start")
S(add(nrm(G.block(r_(), 0)), .8 * nrm(G.switch(r_(), .8)), .5 * THUMP(160, 70, .1, .03)), FREEZE, .55, 0, "Wait: everything stops: TK")
for k, f in enumerate(EYES): S(add(pip((1400, 1150, 1400)[k % 3]), .6 * nrm(I.woodblock((88, 84, 88)[k % 3], r_()))), f, .22, float(np.clip(XB(f) + (-.25, .25, 0)[k % 3], -.8, .8)), f"only his eyes still move: tk {k + 1}")
# ---- IS THAT EVEN A WORD?!
S(add(nrm(G.tok(r_(), -2)), .7 * nrm(I.pizz(60, r_(), .2)), .5 * nrm(G.switch(r_(), 1.0))), RESUME, .32, 0, "the letters, close: they look at each other: tock"); S(add(nrm(G.tunedcreak(r_(), 71, .22, (18, 30))), .8 * nrm(G.tok(r_(), -5))), APART, .34, 0, "they lean apart: krrk", "start"); S(add(pip(1100), .8 * nrm(I.pizz(66, r_(), .16)), .8 * nrm(I.pizz(60, r_(), .16))), STARE, .30, 0, "... and all look at US: plonk")
# ---- NOW THE WEIRD PART
S(add(nrm(I.felt(36, r_(), .7)), .7 * nrm(G.rub(r_(), .3, 420, 1500))), SH[7], .30, -.3, "a waffle comes sliding in: rrrsch"); woosh(DARK + 1, DARK - 3, LID, .22, 1500, 240, -.3, "the light goes: fffuuu"); S(add(1.2 * THUMP(130, 50, .4, .09), .8 * nrm(I.woodbox(48, r_(), .5)), .4 * nrm(G.puff(r_(), .6, .3))), LID, .46, 0, "the lid is on the sun: domm")
S(add(nrm(bells((72, 79, 84), .05, .7)), .4 * nrm(G.switch(r_(), 1.2))), LAMPS - 1 if LID - LAMPS > 1 else LAMPS, .24, .3, "the square lamps glow: li-la-ling"); S(add(nrm(I.taiko(r_(), 36, .8, .2)), .5 * nrm(slide(67, 43, .33, .15))), DIVE, .40, 0, "into his head: dommm-uuu")
# ---- BROKE
S(add(nrm(I.pizz(66, r_(), .2)), .6 * nrm(I.pizz(60, r_(), .2)), .6 * nrm(G.tok(r_(), -3))), LOOK, .32, 0, "five faces turn to us: plonk?")
# ---- THE HALL: the word lights up: ping
for k, q in enumerate(JP):
    m, br, sg = SAGS[min(k, len(SAGS) - 1)]; f = q["signLightsUp"]; S(add(nrm(G.ping(m, r_(), br, .55 if k < 9 else .8, sg)), .35 * br * nrm(I.glock(m + 12, r_(), .4))), f, (.50, .40, .34)[(k > 8) + (k > 9)], px("sign", f), f"the word lights up, the cell fires: PING {k + 1}")
    if q["height"] > .2: S(add(nrm(I.pizz(60 + min(k, 8), r_(), .2)), .6 * nrm(G.puff(r_(), .95, .12))), q["takesOff"], .24, px("wc", q["takesOff"]), f"it has to jump: hup {k + 1}") if q["takesOff"] - f > 1.5 else None
    else: S(add(nrm(I.pizz(50 - 3 * (k % 2), r_(), .2)), .5 * nrm(G.puff(r_(), .7, .12))), q["takesOff"], .20, px("wc", q["takesOff"]), f"it hardly gets off the floor: hp {k + 1}")
S(add(nrm(I.marimba(55, r_(), .3)), .5 * nrm(G.block(r_(), -2))), SH[10], .26, 0, "the hall of the brain cells: tomm"); S(add(nrm(G.puff(r_(), .75, .22)), .9 * nrm(I.sagpluck(62, r_(), .4, 9))), SAG, .34, px("wc", SAG), "it sinks down like a cushion: pfff-dooo")
S(G.roller(r_(), F(SHUT - STOP) * .95, 14, 24, .8), STOP - 1, .28, px("wc", STOP), "it lets down its shutters: trrrk", "start"); S(add(nrm(G.block(r_(), -4)), .6 * nrm(I.felt(48, r_(), .3))), SHUT, .26, px("wc", SHUT), "shut: tup")
# ---- THE MEANING falls OFF
S(add(nrm(I.felt(41, r_(), .8)), .6 * nrm(I.gbell(72, r_(), .8))), SH[15], .28, 0, "the golden picture in the blue light: domm"); S(nrm(G.peel(r_(), F(LOOSE - PEEL) * .97)), PEEL, .42, px("meaning", PEEL) + .2, "its corner lifts, it peels off: rrrip, dry like paper", "start")
S(add(nrm(G.flap(r_(), .10, 700, 3200)), .7 * nrm(G.flutter(r_(), .2, 18))), LOOSE, .36, px("meaning", LOOSE), "it comes loose: fup"); S(add(nrm(I.harp(84, r_(), .9)), .7 * nrm(I.gbell(84, r_(), .9)), .5 * nrm(I.taiko(r_(), 38, .8, .2))), FALLS, .40, 0, "falls ...: into the open sky: linggg")
S(nrm(G.flutter(r_(), F(PLOP - OFF) * .8, 9)) * np.linspace(1, .25, len(G.flutter(rng(1), F(PLOP - OFF) * .8, 9))), OFF, .26, px("meaning", OFF), "... it sways like a leaf: f-f-f", "start"); S(add(nrm(G.puff(r_(), .7, .35)), .4 * nrm(I.celesta(79, r_(), .6))), CLOUD, .24, px("meaning", CLOUD), "through a cloud: fff")
S(G.plop(r_()), PLOP, .06, px("meaning", PLOP), "tiny, far below: plop"); echo(nrm(G.plop(rng(7))), PLOP, .025, 1.2)
# ---- A FUNNY NOISE
S(add(nrm(I.felt(45, r_(), .5)), .6 * nrm(G.tok(r_(), -6))), SH[17], .28, 0, "an empty grey square: tup")
NOTES_ = {}
for k, q in enumerate(LJ): li = next(j for j in ([i_ for i_, c_ in enumerate("WAFFLE") if c_ == q["letter"]]) if j not in NOTES_.values()); NOTES_[k] = li; f, z = q["jumps"], q["lands"]; S(G.wobblock(r_(), (69, 76, 67, 78, 71, 64)[k % 6], .24), f, .42, px(f"letter{li}", f), f"block {k + 1} hops off: bwop"); S(add(nrm(G.wobblock(r_(), (57, 64, 55, 66, 59, 62)[k % 6] + 5, .20, 1.3)), .5 * nrm(G.block(r_(), (0, 5, -2, 6, 2, 4)[k % 6]))), z, .40, px(f"letter{li}", z), f"block {k + 1} lands in the wrong place: donk")
# ---- IT COMES BACK
S(add(nrm(G.signclack(r_())), .5 * nrm(G.gear(r_(), 1.0))), WAKE, .34, px("wc", WAKE), "the sign falls over, the shutters go up: klack"); S(add(nrm(G.ping(84, r_(), 1.0, .6)), .5 * nrm(G.puff(r_(), .9, .15)), .3 * nrm(I.glock(96, r_(), .5))), AWAKE, .46, px("wc", AWAKE), "it is awake: PING, bright again"); z = C["wake"]["closedFalls"][1]; S(add(nrm(G.tok(r_(), -4)), .6 * nrm(I.woodblock(70, r_()))), z, .24, px("wc", z), "the sign lies flat: tak"); z = C["wake"]["lands"]; S(add(THUMP(165, 74, .18, .04), .6 * nrm(I.marimba(67, r_(), .3))), z, .30, px("wc", z), "one proud jump: dup")
S(nrm(G.rub(r_(), F(C["back"]["lidSlidesOff"][1] - LIDOFF) * .95, 420, 2200)), LIDOFF, .30, px("lid", LIDOFF), "the lid slides off the sun: rrrsch", "start"); a_, b_ = C["back"]["stickerShootsUp"]; S(nrm(slide(60, 84, F(b_ - a_) * .95, .2, .8)) + .7 * nrm(G.rush(r_(), F(b_ - a_) * .95, 500, 2200)), a_, .30, px("meaning", a_ + 1), "the meaning shoots up again: fuiii", "start")
z = C["back"]["lettersHopHome"][1]; S(add(nrm(bells((79, 84, 91), .03, .5)), .8 * nrm(G.tok(r_(), 5))), z, .30, 0, "the letters are home again: tk-li-ling")
# ---- HAS THIS HAPPENED TO YOU?
S(add(nrm(I.marimba(76, r_(), .35)), .6 * nrm(I.glock(88, r_(), .4))), SH[21], .28, 0, "everything is fine: ding"); (None if not OPENS else S(add(nrm(G.tunedcreak(r_(), 60, F(FLAT - OPEN) * .7, (16, 30))), .5 * nrm(G.puff(r_(), .7, .2))), OPEN, .34, .5 * px("slab1", OPEN), "the first waffle leans back: krrk", "start"))
f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(79, r_(), .25))), f, .28, 0, "the bubble opens: plip"); f = C["tellWin"][0]; S(add(nrm(I.marimba(79, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up")
if not taken(BUBBLE, .5): S(add(nrm(I.marimba(84, r_(), .25)), .5 * nrm(G.tok(r_(), 6))), BUBBLE, .22, 0, "it nods: tik")
S(add(flp(.08, 500, 2600), .5 * nrm(G.tok(r_(), -2))), LABOFF, .22, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(nrm(G.tok(r_(), 14)), .8 * nrm(G.tick(r_(), 3400, .002))), f, .22, 0, "the chevron bounces")
# ---- THE LAST LAUGH: small, dry
S(add(nrm(G.creak(r_(), .16, .8, (16, 26))), .5 * flp()), TURNH, .24, px("bison", TURNH), "the bison turns his head to us: krk"); S(add(flp(.07, 500, 2400), .8 * nrm(I.pizz(62, r_(), .2)), .5 * nrm(G.tok(r_(), -4))), GLANCE, .28, XB(GLANCE) - .2, "he looks over: hm? fup")
S(add(nrm(I.pizz(65, r_(), .16)), .8 * nrm(I.pizz(59, r_(), .16)), .6 * nrm(G.tok(r_(), -6))), OH, .32, XB(OH), "his grin falls: plonk"); S(add(nrm(I.felt(43, r_(), .4)), .6 * nrm(G.puff(r_(), .6, .2))), SHADOW, .28, .2, "a shadow grows round him: umm"); S(add(pip(1300), .7 * nrm(I.woodblock(81, r_()))), UPLOOK + (1 if SHADOW is not None and UPLOOK - SHADOW < 2 else 0), .24, XB(UPLOOK), "he looks up: tk")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f + 1.5) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = [q for q in MV["heads"] if not HELD(q["f"])]      # (while time stands still nothing moves the air)
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * nrm(G.tok(r_(), 5)), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 5.5) and not any(0 <= f - c <= 4 for c in CUTS) and not HELD(f): S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in NOTF] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q]
NAMEDF = {(f"{k_} {n_}", f) for k_ in GROUPS for n_, q in (C[k_].items() if isinstance(C[k_], dict) else enumerate(C[k_])) if n_ not in NOTF for f in flat_(q) if f != TOTAL} | {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0) and not HELD(f): MISS.append((n_, f)); S(add(nrm(G.tok(r_(), 2)), .6 * nrm(I.pizz((60, 64, 67)[int(f) % 3], r_(), .2))), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: WIND OVER THE CLOUDS, THE ROOMS ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .6 + .4 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of gusts in the film: it closes over the loop)
ROOMTONE = .7 * noise2(1.2, 90, 1800, .0064) + .7 * noise2(1.2, 90, 1790, .0064)[:1]      # (half of it the same on both sides: the quiet beat holds in mono too)
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
WINDF = .5 * isin(1, 2, 3, 4, 5, 6, 7, 15, 17, 19, 20, 21) * np.where((fnum >= FREEZE) & (fnum < RESUME), 0, 1) + np.interp(fnum, [SH[16] - 1, SH[16], OFF, CLOUD, PLOP, SH[17] - 1, SH[17]], [0, 4.0, 8.6, 8.0, 4.6, 2.4, 0])
WINDS = (noise2(.9, 170, 520, .0042) * gust(9, 0) + noise2(.8, 420, 1250, .0036) * gust(13, 2) + noise2(.7, 1000, 3000, .0016) * gust(7, 4)) * sm(WINDF, .06)      # THE WIND: three wide bands that swell one after the other: air over clouds, never a whistle (no narrow band); in the fall it is all round him
amb = ROOMTONE + WINDS + noise2(1.1, 80, 400, .0050) * sm(isin(8, 9)) + noise2(1.0, 150, 900, .0036) * sm(isin(10, 11, 12, 13, 14, 18))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("WAFFLE!", "WORD?!", "weird", "BROKE", "AGAIN!", "TIRED!", "CARING!", "MEANING", "OFF!", "NOISE!", "BACK!")]] += 1.0; wr[0] += 3.2; wr[1] += 1.5; xs, ys = [], []      # (the first word is spoken into the first waffle)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "WAAAFFLE?"); v1 *= 10 ** (1.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (WAAAFFLE? is spoken into the biggest blow: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; LV_ += .8 * ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(TIME, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), ns(.10)), ns(.06))
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 11.0, 12.0; HITS = list(BLOWS); HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((L1, 4), (L2, 3), (L3, 3), (L4, 3), (GIANT, 4), (SLAP, 2))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.0), (SH[5] - .5, 1.0), (SH[5], 1.4), (FREEZE - 4, 1.4), (FREEZE, .1), (RESUME - 1, .1), (SH[6], .5), (SH[7] - .5, .5), (SH[7], 1.2), (LID, 1.9), (SH[9] - .5, 1.9), (SH[9], .5), (SH[10] - .5, .5), (SH[10], 1.4), (SH[15] - .5, 1.4), (SH[15], 1.7), (SH[16], 2.0), (SH[17] - .5, 2.0), (SH[17], .6), (SH[18] - .5, .6), (SH[18], 1.3), (SLAP, 1.5), (SH[21], 1.0), (TOTAL, 1.0)])      # under the lid, in the hall and in the sky it is wide; the control room is dry, "Wait..." bone dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != L1 else [-.03, -.008, .10, .145], [0, 7, 7, 0] if f != L1 else [0, 12, 12, 0]))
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
want = np.full(len(words), MARGIN); want[0] = FIRST_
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the giant is the biggest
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
chk("length 1241600 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Say' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
tot = mus * g_; L3_ = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3_(mx), L3_(b1), L3_(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("waffle 1", L1), ("waffle 2", L2), ("waffle 3", L3), ("waffle 4", L4), ("the giant", GIANT), ("the slap", SLAP))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; ({"falls open" if OPENS else "shoots away"} {top(b3, FLAT if OPENS else OPEN):.1f}, the stop {top(b3, FREEZE):.1f}, the lid {top(b3, LID):.1f}, CLOSED {top(b3, CLOSED):.1f}, falls {top(b3, FALLS):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("the GIANT is the biggest blow of the film (bed, >= .8 dB over all others)", bl["the giant"] >= max(q for k_, q in bl.items() if k_ != "the giant") + .8 and int(np.argmax(b3)) in range(GIANT - 2, GIANT + 5), f"{bl['the giant']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(name, a_, b_e, beat):                      # how regular the music is: likeness of its attacks with themselves one and two beats later (1 = a clock)
    e = flux(SC[name][:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max([float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20] or [0]))
    return max(out)
# --- WHERE IT SOUNDS
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("the bison blinks", "bison"), ("the bison turns", "bison"), ("it shows", "card"), ("he looks up", "bean"), ("his grin falls", "bean"), ("PING", "sign"), ("the meaning shoots", "meaning"), ("bean lands", "bean"), ("bison lands", "bison"), ("bean hops", "bean")) if t_ in nm), None)
    if nm.startswith("block "): k = int(nm.split()[1]) - 1; w = f"letter{NOTES_[k]}"
    if w is None or "awake" in nm: continue
    sx_ = XS[w][int(round(f + (1 if "shoots" in nm else 0))) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE ONE JOKE: a word of four notes that wears out
def pc_db(x, m, w=.4): z = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)) ** 2; f_ = np.fft.rfftfreq(1 << 18, 1 / SR); q = (f_ > I.m2f(m - w)) & (f_ < I.m2f(m + w)); return float(10 * np.log10(z[q].max() + EPS))
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 105)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
def chroma(n_, a_, b_e): s_ = seg_(n_, a_, b_e); X = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 18)) ** 2; fq = np.fft.rfftfreq(1 << 18, 1 / SR); q_ = (fq > 100) & (fq < 1500); cv_ = np.zeros(12); np.add.at(cv_, np.round(12 * np.log2(fq[q_] / 440) + 69).astype(int) % 12, X[q_]); return cv_ / cv_.sum()
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
seg_ = lambda n_, a_, b_e: SC[n_][:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0)
GRID, QL = score.beat(C); W2, _ = score.back(C); W3 = score.newword(C); JM = [q[1] for q in score.JINGLE]
bt_ = [4 * (b_ - a_) / (q2_ - q1_) for a_, b_, q1_, q2_ in zip((L1, L2, L3, L4), (L2, L3, L4, GIANT), QL, QL[1:])]; chk("every waffle lands exactly on a downbeat of the music, and the beat stays steady (10.5 to 14 frames)", max(abs(GRID(q) - f) for q, f in zip(QL, (L1, L2, L3, L4, GIANT))) < 1e-6 and all(q % 4 == 0 for q in QL) and min(bt_) >= 10.5 and max(bt_) <= 14, f"sixteenths {QL}; frames a beat {np.round(bt_, 2).tolist()}")
chk("the word WAFFLE is spoken on the fourth note of its jingle (within 2 frames)", abs(GRID(6) - WF["waffle"]) <= 2, f"note {GRID(6):.1f}, word {WF['waffle']}")
def note_at(n_, f, z):                               # which of the four notes sounds here, and how many cents it is off (measured on the stem, over 60 cents of a semitone either way it is still that note)
    x = seg_(n_, f + .15, z); X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 19)); f_ = np.fft.rfftfreq(1 << 19, 1 / SR); best = (0, 0, 0)
    for i, m in enumerate((72, 77, 76, 84)):
        k0, k1_ = np.searchsorted(f_, I.m2f(m + 12 - .9)), np.searchsorted(f_, I.m2f(m + 12 + .9)); a = X[k0:k1_]; j = int(a.argmax())
        if 0 < j < len(a) - 1 and a[j] > best[0]: best = (a[j], i, 1200 * np.log2(f_[k0 + j] / I.m2f(m + 12)))
    if best[1] == 0:                                  # (both DOs sound here: only the low one has another octave of brass under it)
        if X[np.abs(f_ - I.m2f(60)) < 14].max() < .25 * X[np.abs(f_ - I.m2f(72)) < 28].max(): best = (0, 3, best[2])
    return best[1], best[2]
def heardj(n_, w_, q0, z): on = [w_(q0 + q[0]) for q in score.JINGLE] + [min(z, w_(q0 + 10))]; return [note_at(n_, on[i], min(on[i + 1], on[i] + 7)) for i in range(4)]
HJ = [heardj(f"jing{k + 1}", GRID, QL[k], SH[k + 2]) for k in range(4)] + [heardj("jing6", W2, 0, W2(10))]; ordr = [[a_ for a_, _ in q] for q in HJ]; off_ = [float(np.mean([abs(c_) for _, c_ in q])) for q in HJ]
chk("waffle 1: the jingle is whole and in tune (measured: do, fa, mi, DO, each within 12 cents)", ordr[0] == [0, 1, 2, 3] and max(abs(c_) for _, c_ in HJ[0]) < 12, f"notes {ordr[0]}, cents {[round(c_) for _, c_ in HJ[0]]}")
chk("waffle 2: the same notes, a little out of tune (15 to 50 cents on average)", ordr[1] == [0, 1, 2, 3] and 15 < off_[1] < 50, f"notes {ordr[1]}, cents {[round(c_) for _, c_ in HJ[1]]}")
wrongp = [sum(a_ != b_ for a_, b_ in zip(q, (0, 1, 2, 3))) for q in ordr]; chk("waffle 3 and 4: notes change places (2, then more), and it is further out of tune each time", wrongp[2] == 2 and wrongp[3] > 2 and off_[1] < off_[2] < off_[3], f"orders {ordr[2]}, {ordr[3]}; average cents {np.round(off_).tolist()}")
def tone_(x): X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 17)) ** 2; f_ = np.fft.rfftfreq(1 << 17, 1 / SR); q_ = (f_ > 480) & (f_ < 4500); X = X[q_]; f_ = f_[q_]; sel = sum((np.abs(12 * np.log2(f_ / I.m2f(m + o))) < .7) for m in JM for o in (0, 12)) > 0; return float(X[sel].sum() / X.sum())
tg_, tj_ = tone_(seg_("giant", GIANT, GIANT + 20)), tone_(seg_("jing1", 0, 20)); chk("the giant: only the rhythm is left (the notes of the jingle hold < a quarter of what they held at first)", tg_ < .25 * tj_ or tg_ < .15, f"{100 * tj_:.0f} % -> {100 * tg_:.0f} % of the energy between 480 and 4500 Hz on its notes")
ck_ = seg_("clicks", SH[6], SH[7] - 1); pc_ = pulse("clicks", APART, SH[7] - 1, BP); ps_ = pulse("show1", 1, SH[2] - 1, BP); chk("is that even a WORD?!: dry clicks without a note or a beat (nothing under 500 Hz: < -18 dB; regular < .35, the band of the first scene is a clock: more than that)", low_db(ck_, 500) < -18 and (pc_ < .35 and ps_ > pc_ or bool(JIT)), f"{low_db(ck_, 500):.0f} dB; regular {pc_:.2f} against {ps_:.2f}")
H0 = [(a_ + 1.9, b_ - .4) for a_, b_ in zip([*EYES], [*EYES[1:], RESUME - .4]) if b_ - a_ > 3]; fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); hm, hs, hq = max(fine_(tot, *q) for q in H0), max(rms((sfx * g_)[:, ns(F(a_)):ns(F(b_e))]) for a_, b_e in H0), min(fine_(b1, *q) for q in H0); chk("Wait...: time stands still: between the small ticks of his eyes only the room is left (music < -60, effects < -50 dB), not a hole (room > -52 dB)", hm < -60 and hs < -50 and hq > -52, f"room {hq:.1f} dB; music {hm:.0f}, effects {hs:.0f} dB")
# --- the scenes
w0, w1_ = (share_db(np.hanning(len(q_)) * q_, 800, 20000) for q_ in (seg_("weird", SH[7], DARK + 3), seg_("weird", LID, DIVE))); chk("NOW THE WEIRD PART: the band goes under the lid (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.0f} -> {w1_:.0f} dB; middle frequency of the bed {cenf(b1, SH[7], DARK + 3):.0f} -> {cenf(b1, LID + 4, DIVE):.0f} Hz"); bs_ = seg_("blue", LID, SH[9]); chk("... and the blue pad is deep and soft (over 1500 Hz < -20 dB)", share_db(bs_, 1500, 20000) < -20, f"{share_db(bs_, 1500, 20000):.0f} dB")
el90 = lambda x: 1000 * float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), .9)) / SR
cr1 = name_("BROKE")[0][2]; ce = chroma("error", CRACK, CRACK + 9); chk("BROKE: the crack is tiny and dry (90 % of it within 45 ms, under 400 Hz < -18 dB), the chord under it is wrong (F sharp + B + F, C major notes C, E, G < 40 %)", el90(cr1) < 45 and low_db(cr1, 400) < -18 and ce[[6, 11, 5]].sum() > .5 and ce[[0, 4, 7]].sum() < .4, f"{el90(cr1):.0f} ms, {low_db(cr1, 400):.0f} dB; wrong notes {100 * ce[[6, 11, 5]].sum():.0f} %")
PI = sorted(name_("PING"), key=lambda q: q[0]); PI = [q for q in PI if q[0] < SH[15]]; pm = [12 * np.log2(domf(np.pad(q[2], (0, SR)), .3, .15, 300, 1300) / 440) + 69 for q in PI]; pf_ = [q[0] for q in PI]; d1, d2 = np.diff([f for f in pf_ if f < SH[12] - 3]).mean(), np.diff([f for f in pf_ if SH[12] - 3 <= f < SH[13]]).mean()
chk("the cell: one ping each time the word lights up, the first six the same bright high C; faster and faster (the distance falls below 60 %)", len(PI) == len(JP) and max(abs(m - 84) for m in pm[:6]) < .1 and d2 < .6 * d1, f"{len(PI)} pings; {d1:.1f} -> {d2:.1f} frames apart"); cb_ = [cenf(st(np.pad(q[2], (0, SR // 2))), 0, 12) for q in PI]; chk("... then flatter, lower, tired: the pitch only falls, >= 5 semitones in the end, and the brightness goes", all(b_ <= a_ + .02 for a_, b_ in zip(pm[5:], pm[6:])) and pm[-1] < 79 and cb_[-1] < .7 * cb_[0], f"{np.round(pm, 1).tolist()}; middle {cb_[0]:.0f} -> {cb_[-1]:.0f} Hz")
cl1 = name_("CLOSED")[0][2]; chk("CLOSED: a small dry wooden clack (90 % within 110 ms, under 150 Hz < -10 dB)", el90(cl1) < 110 and low_db(cl1, 150) < -10, f"{el90(cl1):.0f} ms, {low_db(cl1, 150):.0f} dB")
FP = score.fallpath(C); fx = seg_("fall", FALLS, SH[17]); fn_ = [[pc_db(fx[ns(F(f - FALLS + .1)):ns(F(min(f + 4.5, SH[17]) - FALLS))], m) - max(pc_db(fx[ns(F(f - FALLS + .1)):ns(F(min(f + 4.5, SH[17]) - FALLS))], m + d_, .3) for d_ in (-1, 1))] for f, m in FP]
chk("falls OFF: one long line that comes down two octaves, the word backwards first (all its notes really there, each >= 6 dB over the semitones beside it), over at least a second", min(q[0] for q in fn_) >= 6 and FP[-1][1] <= FP[0][1] - 24 and [m for _, m in FP[:4]] == JM[::-1] and F(FP[-1][0] - FP[0][0]) >= 1, f"{[m for _, m in FP]}, {np.round([q[0] for q in fn_]).tolist()} dB, {F(FP[-1][0] - FP[0][0]):.2f} s")
wf_, wn_ = fine_(amb * g_, OFF, CLOUD + 6), fine_(amb * g_, 5, 40); mf_ = momentary(np.pad(mus, ((0, 0), (ns(.2), ns(.2)))), .02); at_ = lambda a_, b_e: float(mf_[int(F(a_) / .02):int(F(b_e) / .02)].max()); quiet_ = max(at_(PEEL, LOOSE), at_(SH[17] + 8, SH[18] - 2)); chk("... with wind through it (>= 8 dB more than on the island), and the music opens wide there (>= 4 LU over the scenes before and after it)", wf_ > wn_ + 8 and at_(FALLS, PLOP) > quiet_ + 4, f"wind {wn_:.0f} -> {wf_:.0f} dB; music {quiet_:.1f} -> {at_(FALLS, PLOP):.1f} LUFS")
pl1 = name_("far below")[0]; chk("... and a tiny plop (>= 12 dB under the giant, 90 % within 120 ms)", 20 * np.log10(pl1[3] * np.sqrt(np.mean(pl1[2][:4800] ** 2) + EPS)) < 20 * np.log10(name_("THE GIANT")[0][3] * np.sqrt(np.mean(name_("THE GIANT")[0][2][:4800] ** 2))) - 12 and el90(pl1[2]) < 120, f"{20 * np.log10(pl1[3] * np.sqrt(np.mean(pl1[2][:4800] ** 2) + EPS)) - 20 * np.log10(name_('THE GIANT')[0][3] * np.sqrt(np.mean(name_('THE GIANT')[0][2][:4800] ** 2))):.1f} dB, {el90(pl1[2]):.0f} ms")
def parts6(n_, a_, b_e): return parts(n_, a_, b_e)
cg = chroma("gold", SLAP + 1, W2(8)); chk("BACK!: the jingle whole and in tune, for the first time since frame 0 (within 12 cents), over a wide, pure C major (>= 88 % C, E, G; >= 20 sounding notes)", ordr[4] == [0, 1, 2, 3] and max(abs(c_) for _, c_ in HJ[4]) < 12 and cg[[0, 4, 7]].sum() > .88 and parts6("gold", SLAP, W2(8)) >= 20, f"notes {ordr[4]}, cents {[round(c_) for _, c_ in HJ[4]]}; {100 * cg[[0, 4, 7]].sum():.0f} %, {parts6('gold', SLAP, W2(8))} notes")
jb = [pc_db(B[:, ns(F(f)):ns(F(f + 4.5))].mean(0), m) - max(pc_db(B[:, ns(F(f)):ns(F(f + 4.5))].mean(0), m + d_, .3) for d_ in (-1, 1)) for w_, q0 in ((GRID, 0), (W2, 0)) for (q, m, l_) in score.JINGLE if l_ > 1 for f in (w_(q0 + q),)]; chk("... and both times it is really heard in the finished bed, under voice and effects (its long notes >= 3 dB over the semitones beside them)", min(jb) >= 3, np.round(jb).tolist())
nw_ = [pc_db(seg_("newword", W3(q), min(W3(q + d), TOTAL - .2)), m) - max(pc_db(seg_("newword", W3(q), min(W3(q + d), TOTAL - .2)), m + d_, .3) for d_ in (-1, 1)) for q, m, d in score.NEWWORD]; err = abs(W3(score.NEWDUE) - TOTAL) * SPF
chk("THE LOOP: the next word gets a jingle with the same rhythm; three notes sound (>= 6 dB), the fourth is due exactly on frame 776 = frame 0 (0 samples off): there the first waffle lands on it", len(score.NEWWORD) == 3 and [q[0] for q in score.NEWWORD] + [score.NEWDUE] == [q[0] for q in score.JINGLE] and min(nw_) >= 6 and err < 1 and any(s_[0] == 0 and "WAFFLE 1 lands" in s_[1] for s_ in SY), f"{np.round(nw_).tolist()} dB; {err:.1f} samples; notes at {[round(W3(q[0]), 1) for q in score.NEWWORD]}")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wb_ = [s_[2] for s_ in SY if s_[1].startswith("block ") and "hops" in s_[1]]; chk("the funny noise: rubber and wood, never a body: high and clean (every block under 220 Hz < -20 dB), each hop has a clear note, no buzz (one note holds > 45 % of it)", max(low_db(x, 220) for x in wb_) < -20 and min(share_db(x, .84 * domf(np.pad(x, (0, SR)), 0, .2, 250, 900), 1.19 * domf(np.pad(x, (0, SR)), 0, .2, 250, 900)) for x in wb_) > -3.5, f"{max(low_db(x, 220) for x in wb_):.0f} dB; {np.round([domf(np.pad(x, (0, SR)), 0, .2, 250, 900) for x in wb_]).tolist()} Hz")
pe_ = G.peel(rng(77), .9); sg_ = name_("like a cushion")[0][2]; chk("the peel is dry paper (under 700 Hz < -18 dB); the cushion sinks as a plucked note (it has no rough bass: under 100 Hz < -15 dB)", low_db(pe_, 700) < -18 and low_db(sg_, 100) < -15, f"{low_db(pe_, 700):.0f} dB; {low_db(sg_, 100):.0f} dB")
wood = {"sign": [G.signclack(rng(900))], "tok": [G.tok(rng(901 + k), m) for k, m in enumerate((-6, 0, 5))], "block": [G.block(rng(905 + k), m) for k, m in enumerate((-4, 0, 5))], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.7, .8, 1.1))], "whump": [G.whump(rng(920), .9), G.whump(rng(921), 1.5, 36)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .2, .9, (24, 36)), 350), low_db(G.tunedcreak(rng(945), 62, .3, (13, 26)), 150)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.6, .7, .8, .9))]
wd = flat(WINDS.mean(0)); bt = []
for x in (G.boom(rng(5), 1.2, 38), I.warmpad(38, rng(5), .6), I.sbass(45, rng(5), .2)): bt.append(share_db(x, 1200, 20000))
whb = name_("THE GIANT")[0][2]; chk("the whump: heavy, soft, crisp (most of it under 250 Hz: > -1.5 dB; its crust, 1 to 4.5 kHz, is there: -34 to -14 dB; no slap: it speaks slower than a clap)", low_db(whb, 250) > -1.5 and -34 < share_db(whb, 1000, 4500) < -14, f"{low_db(whb, 250):.1f} dB, crust {share_db(whb, 1000, 4500):.0f} dB")
chk("nothing like a shot, a whip or a body: wood and waffles have a soft edge (over 2.5 kHz < -14 dB), booms and basses have no buzz (over 1.2 kHz < -18 dB), creaks have no bass (< -20 dB), puffs neither (< -20 dB under 150 Hz); the wind has no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f} dB; wind {wd:.1f} dB")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS} | {("eyes", f) for f in EYES}
need |= NAMEDF | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])} | {("ping", q["signLightsUp"]) for q in JP} | {("card", q["passes"] - TN) for q in TURNS}; need = {q for q in need if not HELD(q[1]) or q[0] == "eyes"}      # (every named frame of the picture; while time stands still only his eyes sound: that beat has its own check above)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
four_ = {n_: [k_ for k_, x in KNOWN.items() if any(x[i:i + 3] == list(np.diff([q[1] for q in t_])[:3]) for i in range(len(x)))] for n_, t_ in (("the jingle", score.JINGLE), ("the new word", score.TUNES["new word"]))}; chk("the four-note jingle itself occurs in none of them, not even inside one (three intervals, any key); nor does the new word", not any(four_.values()), four_)
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("Say", "WAAAFFLE?", "BACK!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
