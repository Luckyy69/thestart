# Sound for "Button" (THIS BUTTON DOES NOTHING), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no cars, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/button/cues.mjs` (beats, events, cuts, every push of the button ...) + moves.mjs (blinks, heads, and the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   THE CLACK (sfx_gen.clack) is the main instrument. The first one falls into NOTHING: wet morning air and one drop of water. Every further one is bigger and brings more of the band.
#   THE LIGHT answers every push with the same tiny dry tick (LIGHT below).   THE CLOUD = a closing low-pass.   INSIDE the cabinet = the clack through a wooden wall, a small waltz, dry newspaper.
#   THE LAMPS = falling notes, row by row.   THE DANCE = the clacks are the drums.   THE CLOCK = one enormous tick that nothing changes, not even CONTROL! (the biggest sound of the film).
#   THE LAST LAUGH = a small green chime, a soft clack in love, the duck's flat steps, the red tock: the music stops dead; city air; the run-up into the clack of frame 0.
#   NOTHING HERE MAY SOUND LIKE A BODY OR A VOICE: no breath, no low rough noise, nothing wet but the one clean drop (checked).
# REBUILD: nice -n 5 python3 projects/button-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then the music dips for it, then its louder neighbours step back. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (851 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/button-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/button/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "bk", "k", "sq", "kick", "in", "who", "w", "to", "how", "shot", "stayOn", "people") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "pushes", "hops", "landings", "hook", "again", "cloud", "journey", "map", "years", "hall", "hamsters", "dance", "brain", "mood", "ending", "laugh"): c[k] = mv(c[k])
        m = {k: (v if k == "xs" else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/button-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 64, 48000)
R = np.random.default_rng(20290211); r_ = lambda: rng(int(R.integers(1 << 30)))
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
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 1.2 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
RED, GO, A1, A2, A3, OFFB, CTRL, YOU, HAS, TELL, LABOFF = (BT[k] for k in ("red", "go", "again1", "again2", "again3", "off", "control", "you", "has", "tell", "labelsOff")); C0 = BT["clack0"]
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; ROOM1, ROOM2 = C["journey"]["clack"]; STEPS = C["dance"]["steps"]; TILES = [q["f"] for q in C["hall"]["tilesTurn"]]; TICKS = C["brain"]["clockTicks"]; DUCK = C["laugh"]["duckSteps"]
BIG = [C0, A1, A2, A3, OFFB, CTRL]                # the big blows
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [RED]                                       # nothing rings on into the pause
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .4 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
def bells(ms, step, d=.5): y = np.zeros(ns(d + step * len(ms))); [G.put(y, .95 ** k * nrm(I.celesta(m, r_(), d)), step * k) for k, m in enumerate(ms)]; return y
def chordn(fn, ms, *a): y = add(*[nrm(fn(m, r_(), *a)) for m in ms]); return nrm(y)
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
CLACK = lambda size, m=41, **k: nrm(G.clack(rng(77), size, m, **k))      # THE CLACK: the same button every time (the same seed), only harder
LIGHT = nrm(G.lighttick(rng(45))); STEP = nrm(G.duckstep(rng(46))); CLOCK = nrm(G.clocktick(rng(47)))      # always exactly the same
LT = lambda f, g, nm: S(LIGHT.copy(), f, g, px("light", f), nm)
# ---- THE PUSHES: how hard, from the picture
PU = sorted(C["pushes"], key=lambda q: q["f"]); ANSWER = 8      # frames until he looks up: the light answers
SIZE_ = {C0: 1.0, A1: 1.25, A2: 1.5, A3: 2.0}
for n_, q in enumerate(PU):
    f, how = q["f"], q["how"]; p = .6 * px("cab", f); bk = F(q["plateOut"] - f)
    if f == C0:                                       # it falls under the word "You": its weight lies below the voice, its brightness in the gap after the word, when the plate jumps out again
        x = CLACK(1.15, back=bk); cr = nrm(hp(x, 950, 4)); cr = cr * np.exp(-np.maximum(np.arange(len(cr)) / SR - .016, 0) / .005); S(add(1.3 * nrm(lp(x, 170, 4)), .75 * cr), f, .80, p, "THE FIRST CLACK, into nothing: cl-ACK"); y = nrm(hp(CLACK(1.0, back=.05, rattle=.6), 330, 2)); S(y * np.interp(np.arange(len(y)) / SR, [0, .045, .10], [1, .8, .25]), f + bk * SR / SPF + .1, .60, p, "... and the plate jumps out again: tk-ACK")
    elif f == A1: S(add(CLACK(1.25, back=bk), .30 * nrm(I.taiko(r_(), 41, .6, .4))), f, .85, p, "AGAIN: CLACK, harder"); S(add(*[at(nrm(I.woodblock(70 + 3 * (k % 3), r_(), .06)) * .75 ** k, F(4.2 * k)) for k in range(5)]), f + 1.6, .17, -.6, "the shutters rattle", "start")
    elif f == A2: S(add(CLACK(1.5, back=bk), .4 * nrm(I.taiko(r_(), 41, .7, .5)), .18 * nrm(ting(89, .5))), f, .90, p, "and again: a whole turn, CLACK")
    elif f == A3:
        S(add(1.1 * CLACK(2.0, back=bk), .8 * nrm(I.taiko(r_(), 36, .9, .6)), .5 * THUMP(130, 44, .5, .12), .4 * nrm(G.crate(r_(), .9)), .35 * chordn(I.synbrass, (53, 57, 60, 65, 69, 72), .35), .25 * nrm(ting(96, .7))), f, 1.0, 0, "and AGAIN!: the leap: both feet: CLACK!!"); echo(nrm(lp(CLACK(2.0), 1600)), f, .12, .6); S(add(*[at(nrm(I.woodblock(68 + 3 * (k % 4), r_(), .06)) * .8 ** k, F(3.0 * k)) for k in range(6)]), f + 2.4, .16, -.65, "", "start")
    elif f in (ROOM1, ROOM2): S(G.inside(CLACK(1.3 if f == ROOM1 else 1.1, back=bk)), f, .62 if f == ROOM1 else .50, px("cab", f), "INSIDE: his push through the wooden wall: dock"); S(add(nrm(G.gear(r_(), 1.1)), at(.6 * nrm(G.gear(r_(), 1.2)), .13), at(.4 * nrm(G.gear(r_(), 1.15)), .26)), f + 1.5, .13, -.4, "the picture on the hamster's wall swings: tk ... tk", "start")
    elif how == "soft": S(add(.8 * nrm(lp(CLACK(.7, back=bk), 3200)), .30 * chordn(I.celesta, (77, 81, 84, 88), .7), .25 * nrm(I.felt(53, r_(), .6))), f, .46, p, "he pushes it once more, in love: a soft clack and a small warm chord")
    else: S(CLACK(1.0, back=bk), f, .70, p, "the same button in the grey street: CLACK")
    if f not in (ROOM1, ROOM2) and how != "soft": LT(BT["looks"] if f == C0 else f + ANSWER, .26, "THE LIGHT answers: tk")
    if q["runUp"] % TOTAL > SH[2] and q["an"] and not taken(q["runUp"], .5) and f != C0: S(add(nrm(G.tock(r_(), 420, .05)), .5 * nrm(G.flap(r_(), .06, 600, 2400))), q["runUp"], .14, px("bean", q["runUp"]), "he swings back: tp")
# ---- THE HOOK: ... and then NOTHING
S(nrm(G.drip(rng(5))), BT["nothing"] - 1, .075, .45, "NOTHING: one drop falls into a puddle: plink")
f = C["hook"]["plateWobbles"][0]; S(add(*[at(.6 ** k * nrm(modal(.03, [(1510, 1, .005), (2480, .6, .003)], r_())), F(4.4 * k)) for k in range(3)]), f, .07, .6 * px("cab", f), "the plate still trembles: tk .. tk"); TOK = nrm(G.duckstep(rng(46))[:ns(.05)])
for k_, nm in (("duckRises", "the duck rises into the picture: tok"), ("duckPeeks", "the duck peeks at him: tok"), ("duckAside", "the duck looks at us: tok")): S(TOK.copy(), BT[k_], .05, px("duck", BT[k_]), nm)      # (the held beat stays bare: one tiny dry woodblock each)
S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), C["hook"]["textOut"], .20, 0, "the hook text leaves")
# ---- again and again
if not taken(A2 - 8): S(add(nrm(G.flap(r_(), .10, 600, 3200)), .5 * nrm(G.slide(69, 81, .16, .1))), A2 - 8, .22, px("bean", A2 - 8), "he turns round himself: fwip")
for f in MV["sign"]: S(add(nrm(G.tunedcreak(r_(), 84, .20, (16, 26))), .8 * nrm(modal(.12, [(3350, 1, .018), (5230, .6, .010)], r_()))), f, .24, -.3, "the roof sign tilts: krrk", "start")
S(add(nrm(G.block(r_(), -3)), .5 * nrm(G.spring(r_(), 62, .10, -4))), C["again"]["crouch"], .22, px("bean", C["again"]["crouch"]), "he crouches: tok"); S(add(nrm(G.slide(65, 89, .19, .14, .7)), .7 * nrm(G.spring(r_(), 74, .18, 9)), .5 * nrm(I.pizz(77, r_(), .3))), BT["leapUp"], .34, 0, "HE LEAPS: dwiiip")
# ---- THE CLOUD
woosh(BT["cloudIn"], SH[5] - 5, BT["cloudIn"] + 16, .24, 240, 1500, -.5, "the cloud slides over the sun: ffuuh")
S(add(nrm(I.felt(42, r_(), .9)), .7 * nrm(I.taiko(r_(), 37, .8, .2)), .4 * nrm(I.vibes(70, r_(), .8, .6))), BT["dark"], .36, 0, "it is blue and dark: a deep soft drum"); S(add(STEP, .3 * nrm(I.pizz(60, r_(), .2))), BT["duckKnows"], .22, px("duck", BT["duckKnows"]), "the duck looks at us: tok")
woosh(BT["travel"] + 1, BT["travel"] - 6, BT["travel"] + 16, .22, 260, 900, .5, "the lens sets off round the cabinet: fuuh"); S(add(nrm(I.woodbox(53, r_(), .4)), .7 * nrm(G.block(r_(), -5)), .4 * nrm(I.musicbox(82, r_(), .4))), BT["behind"], .34, .1, "behind it: a small wooden room: tock")
S(nrm(G.rustle(r_(), F(7))), BT["hamUp"], .30, -.25, "the hamster lowers its newspaper: rustle", "start"); S(add(nrm(I.pizz(58, r_(), .2)), .8 * nrm(I.woodblock(64, r_())), .3 * nrm(G.rustle(r_(), .08))), BT["hamUs"], .26, -.2, "... and looks at us: plonk")
# ---- THE TOY MAP: the lamps go out, row by row, one falling note each
S(add(nrm(G.slide(65, 77, .16, .12)), .7 * nrm(I.pizz(70, r_(), .3)), .5 * nrm(G.block(r_(), 2))), BT["map"], .32, 0, "up over the toy town: fwip")
ROWS = sorted(((v_["from"], int(k)) for k, v_ in C["map"]["lampRows"].items() if v_["from"] is not None), key=lambda q: q[0])
GR = []                                             # rows that go out in the same moment (within 1.5 frames) = one quick run down
for i, (f, q) in enumerate(ROWS):
    if GR and f - GR[-1][0] < 1.5: GR[-1][1].append((i, q))
    else: GR.append((f, [(i, q)]))
def lampnote(m): x = add(nrm(I.vibes(m, r_(), .3, .2)), .7 * nrm(I.toypiano(m, r_(), .25))); return add(x * np.exp(-np.arange(len(x)) / SR / .08), .5 * nrm(G.gear(r_(), 1.1)))
for k, (f, rows) in enumerate(GR):
    nx = GR[k + 1][0] if k + 1 < len(GR) else f + 9; st_ = F(min(1.0, (nx - f - .4) / len(rows))); S(add(*[at((1 if n_ == 0 else .8) * lampnote(score.LAMPS[min(i, len(score.LAMPS) - 1)]), st_ * n_) for n_, (i, _) in enumerate(rows)]), f, .26, .5 * (-1) ** k, (f"row {rows[0][1] + 1} goes dark: a falling note" if len(rows) == 1 else f"{len(rows)} rows go dark at once: a run of falling notes"))
S(add(nrm(I.woodblock(65, r_())), .5 * nrm(I.pizz(53, r_(), .2))), BT["waveEnd"], .22, 0, "the wave of the lamps has passed: tock")
for f in (BT["row"], C["map"]["ownLampFlickers"][0], C["map"]["ownLampFlickers"][0] + 4):
    if not taken(f, .6): S(add(nrm(G.gear(r_(), 1.3)), .5 * nrm(I.triangle(r_(), .1))), f, .20, px("cab", f), "his own lamp" + (" is still on: ting" if f == BT["row"] else " flickers: tz"))
S(add(1.0 * CLACK(1.2, 37), .9 * nrm(I.taiko(r_(), 37, .9, .5)), .6 * THUMP(140, 46, .5, .12), .6 * nrm(I.woodbox(49, r_(), .5)), .5 * chordn(I.felt, (49, 53, 56, 61), .7)), OFFB, .45, 0, "OFF: one huge switch falls: DOCK"); echo(nrm(lp(CLACK(1.2, 37), 1000)), OFFB, .10, .4)
# ---- FOR YEARS: four quick seasons
for k_, x, nm in (("spring", add(nrm(G.flap(r_(), .10, 800, 3600)), .8 * nrm(bells((90, 94, 97), .03, .3))), "spring: blossom: a flutter of bells"), ("summer", add(nrm(ting(98, .5)), .7 * nrm(I.pizz(74, r_(), .3)), .4 * nrm(G.tok(r_(), 5))), "summer: the sun: ting"),
                  ("autumn", add(nrm(G.rustle(r_(), .16, .8)), .8 * nrm(I.marimba(67, r_(), .3)), .5 * nrm(G.block(r_(), -2))), "autumn: dry leaves: rrsh"), ("winter", add(nrm(I.glock(95, r_(), .6)), .7 * nrm(I.musicbox(90, r_(), .5)), .6 * nrm(G.puff(r_(), .8, .14))), "winter: snow: a glass note")): S(x, BT[k_], .34, 0, nm)
# ---- COMPUTERS
S(add(nrm(I.vibes(76, r_(), .4)), .6 * nrm(G.gear(r_(), .9)), .5 * nrm(I.synbass(52, r_(), .2))), BT["hall"], .32, 0, "the control hall: a cool ping")
for k, f in enumerate(TILES): S(add(CLACK(.7, 45, back=.05, rattle=0), .7 * nrm(G.gear(rng(31), .8)), .6 * nrm(I.marimba((76, 69)[k % 2], rng(32), .3)), .5 * THUMP(130, 58, .2, .05)), f, .46, 0, f"the huge tiles turn, {C['hall']['tilesTurn'][k]['to']}: tchock, on the beat")
for f in C["hall"]["ownLampBlinks"]:
    if not taken(f): S(add(nrm(I.triangle(rng(33), .06)), .5 * nrm(G.tock(rng(34), 2100, .03))), f, .14, .5, "the button's little lamp blinks, nobody looks: tz")
# ---- THE HAMSTERS
S(add(nrm(I.woodbox(55, r_(), .4)), .7 * nrm(G.block(r_(), -3)), .5 * nrm(I.clav(79, r_(), .2))), BT["backs"], .32, 0, "the back of the row: tock"); S(add(nrm(I.taiko(r_(), 43, .6, .3)), .8 * nrm(G.block(r_(), -5)), .6 * chordn(I.pizz, (55, 60, 64, 67), .4)), BT["stayed"], .42, 0, "they STAYED: a firm wooden chord")
for k in range(6): S(add(nrm(G.rustle(r_(), F(4), .9 + .05 * k)), .6 * nrm(I.pizz((60, 64, 67, 69, 72, 76)[k], r_(), .2))), BT["hamsUp"] + .8 * k, .24, -.6 + .24 * k, "six hamsters look up from six newspapers" if k == 0 else "", "hit" if k == 0 else "start")
# ---- THE DANCE: six people, six cabinets, one CLACK
S(add(nrm(I.pizz(72, r_(), .3)), .8 * nrm(G.tok(r_(), 2)), .5 * nrm(G.flap(r_(), .07, 600, 2800))), BT["people"], .30, 0, "people!: plonk")
CR_ = C["dance"]["people"]
for k, f in enumerate(STEPS):
    S(add(CLACK(1.35, 41), .55 * nrm(I.taiko(rng(35), 41, .5, .5)), .35 * nrm(I.rim(rng(36)))), f, .90, 0, f"step {k + 1}: everybody bumps: CLACK")
    for j, w in enumerate(CR_): S(nrm(G.clack(rng(400 + j), .6, (48, 53, 57, 60, 65, 69)[j], .08, .5)), f + .12 * j, .17, px(w, f), "", "start")
# ---- HATES WAITING: the clock . the tune sags . LOVES . the desk
for k, f in enumerate(TICKS):                         # every second tick of the hand is the ENORMOUS one, the others only the small wheel that lets go
    if k % 2 == 0: S(CLOCK.copy(), f, .50, 0, "THE CLOCK: TOCK")
    else: S(.9 * CLOCK[:ns(.05)] * np.linspace(1, 0, ns(.05)), f, .24, 0, "the clock lets go: tk")
S(add(nrm(I.mbox(63, r_(), .6, 3, .15)), .6 * nrm(I.felt(51, r_(), .5)), .4 * nrm(G.block(r_(), -6))), BT["hates"], .32, 0, "HATES: a note that sinks"); S(add(nrm(I.mbox(58, r_(), .8, 5, .2)), .6 * nrm(I.felt(46, r_(), .6))), BT["waiting"], .30, 0, "waiting ...: it sags: dooo")
S(add(nrm(G.slide(53, 72, F(12), .16, .8)) * np.linspace(1, .5, ns(F(12))), .7 * nrm(I.woodbox(53, r_(), .3))), BT["rise"], .30, 0, "the desk rises: wuuip", "start"); f = C["brain"]["deskRises"][1]
if not taken(f): S(add(nrm(G.block(r_(), 0)), .5 * nrm(I.pizz(65, r_(), .2))), f, .30, 0, "the desk is up: tock")
S(add(nrm(bells((79, 84, 88), .03, .6)), .6 * nrm(I.harp(72, r_(), .6)), .3 * nrm(I.triangle(r_(), .4))), BT["loves"], .34, 0, "LOVES: three warm bells")
# ---- CONTROL!: THE BIGGEST
S(add(1.2 * CLACK(2.0, 41), 1.3 * THUMP(135, 43, .6, .14), .8 * nrm(I.taiko(r_(), 36, 1.0, .5)), .7 * chordn(I.synbrass, (41, 48, 53, 57, 60, 65, 69, 72, 77), .6), .35 * nrm(ting(101, 1.0)), .35 * nrm(lp(G.crate(r_(), .8), 2200))), CTRL, 1.0, 0, "CONTROL!: THE BIGGEST CLACK, and everything lights up"); echo(nrm(lp(CLACK(2.0), 1500)), CTRL, .20, 1.0)
S(add(nrm(I.glock(96, r_(), .7)), .7 * nrm(I.celesta(89, r_(), .6)), .5 * nrm(G.gear(r_(), 1.1))), BT["crown"], .34, 0, "the little crown lands: ting"); f = C["brain"]["secondHop"]
S(add(.8 * CLACK(1.0), .6 * nrm(G.spring(r_(), 72, .16, 6))), f, .44, 0, "he pushes it again, blissful: clack")
# ---- the grey street . YOU
S(add(nrm(I.felt(50, r_(), .5)), .8 * nrm(G.block(r_(), -4))), SH[14], .30, 0, "back in the grey street: a dull tock"); LT(BT["light"], .30, "the LIGHT: tk"); S(add(nrm(I.felt(57, r_(), .5)), .6 * nrm(G.block(r_(), -2))), BT["you1"], .26, 0, "closer: a soft tock")
PA, PB = C["mood"]["paperBlowsPast"]
for k in range(3): S(nrm(G.rustle(r_(), F(5), .8)), PA + (PB - PA) * k / 3, .16, .7 - .6 * k, "a square of paper blows past: rustle" if k == 0 else "", "start")
S(add(nrm(G.flap(r_(), .06, 700, 3000)), .4 * nrm(G.tock(r_(), 700, .04))), PB, .14, -.7, "the paper is gone: flap")
for k_, nm in (("duckRed", "the duck looks at the light: tok"), ("duckBean", "the duck looks at him: tok")):
    f = BT[k_]; S(TOK.copy(), f + (1 if any(q["who"] == "duck" and q["f"] == f + 2 for q in MV["heads"]) else 0), .16, px("duck", f), nm)      # (his head really turns two frames after the cue: the sound sits between)
S(pip(1300), BT["duckBlink"], .13, px("duck", BT["duckBlink"]), "the duck blinks: tk")
woosh(BT["wave"] + 6, BT["wave"] - 1, BT["you"] + 2, .22, 500, 2600, 0, "the golden wave"); S(nrm(bells((72, 77, 79, 84, 89), F(3), .8)), BT["wave"], .26, 0, "the colours come back: a rising row of bells", "start")
S(add(.9 * nrm(I.taiko(r_(), 41, .9, .15)), .8 * chordn(I.felt, (53, 57, 60, 64, 69), .9), .5 * nrm(I.vibes(77, r_(), .9, .4)), .3 * nrm(I.celesta(84, r_(), .8))), YOU, .52, 0, "YOU!: the warmest chord")
# ---- the outro
S(add(nrm(I.pizz(72, r_(), .3)), .7 * nrm(G.block(r_(), 2)), .4 * nrm(I.toypiano(84, r_(), .3))), HAS, .30, 0, "back in the morning: plonk"); f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(77, r_(), .25))), f, .28, 0, "the bubble opens: plip")
S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(I.toypiano(81, r_(), .4))), BT["bubble"], .30, 0, "the bubble nods on 'happened'"); f = C["tellWin"][0]; S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up")
if not taken(TELL): S(add(nrm(I.marimba(86, r_(), .3)), .5 * nrm(G.tok(r_(), 7))), TELL, .26, 0, "TELL ME nods")
S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), LABOFF, .20, 0, "the labels leave"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), 1))), C["ending"]["bubbleOff"], .20, 0, "the bubble leaves") if not taken(C["ending"]["bubbleOff"]) else None
# ---- THE LAST LAUGH
S(add(nrm(ting(96, .9)), .9 * at(nrm(ting(101, .9)), .075), .5 * nrm(I.celesta(84, r_(), .7)), .4 * LIGHT), BT["green"], .46, px("light", BT["green"]), "GREEN: a bright little chime: ti-ling"); S(add(nrm(I.harp(81, r_(), .5)), .6 * nrm(I.celesta(76, r_(), .5))), BT["admire"], .24, px("bean", BT["admire"]), "HIS button!: a small sigh of bells")
S(STEP.copy(), BT["duckGo"], .30, px("duck", BT["duckGo"]), "the duck simply goes: tok")
for f in DUCK: S(STEP.copy(), f, .30, px("duck", f), "the duck walks: tok")
S(add(nrm(G.flap(r_(), .06, 500, 2200)), .5 * nrm(G.tock(r_(), 420, .05))), BT["duckExit"], .18, px("duck", BT["duckExit"]), "the duck leaves the picture: fp"); S(add(THUMP(170, 78, .15, .03), .8 * nrm(G.flap(r_(), .06, 500, 2200))), BT["duckEnter"], .22, px("duck", BT["duckEnter"]), "... and comes back, large: tup")
S(fades(add(nrm(I.woodblock(60, r_(), .09)), .8 * nrm(G.block(r_(), -5))[:ns(.09)], .5 * LIGHT), .0004, .02), RED + .15, .46, px("light", RED), "RED: tock. the music stops dead")
S(add(nrm(G.flap(r_(), .07, 500, 2200)), .7 * nrm(pip(1100))), BT["looksUp"], .20, px("bean", BT["looksUp"]), "he looks up: tk"); S(add(.8 * STEP, .4 * nrm(G.flap(r_(), .06, 500, 2000))), BT["duckHim"], .22, px("duck", BT["duckHim"]), "the duck looks at him: tok"); S(add(STEP, .5 * nrm(I.pizz(53, r_(), .08))), BT["duckUs"], .24, px("duck", BT["duckUs"]), "... at us: tok")
S(add(nrm(G.flap(r_(), .10, 600, 2800)), .7 * nrm(G.spring(r_(), 65, .14, 5)), .5 * nrm(G.tock(r_(), 420, .06))), GO, .28, px("bean", GO), "he swings back again: fwip")
# ---- the events of the picture that have no sound yet
MISS = []
for q in EV:
    f = q["f"] % TOTAL
    if not taken(f, .5): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * q["kick"], 0, "event " + q["id"])      # (a new one from the picture)
# ---- people hop and land, heads turn, eyes blink
LANDS = [("bean", q["f"], q["h"]) for q in C["landings"]["bean"]] + [("mini", q["f"], q["h"]) for q in C["landings"]["mini"]]
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, w = h["f"] % TOTAL, h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
for w, z, h in LANDS + [(h["w"], h["f"] + h["n"], h["h"]) for h in C["hops"]]:
    if z < TOTAL and z not in CUTS and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(72, r_()))), z, .20 + .8 * h, px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))) if w != "duck" else add(.8 * STEP, .5 * nrm(G.flap(r_(), .06, 500, 2000))), f, .19 if f > SH[2] else .06, float(np.clip(px(w, f) + .2 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                               # ordinary blinks are heard only when nothing else is; in the held beat of the hook only the named one
    f = q["f"]
    if f < SH[2] and abs(f - BT["blink"]) > 1: continue
    if not taken(f, 2.5 if f > SH[2] else 1) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .13 if f > SH[2] else .05, px(q["who"], f) if q["who"] in XS else -.2, f"{q['who']} blinks: tk")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: wet morning air ============================
PL_ = np.array(C["frames"]["place"]); DUSK = np.array(C["frames"]["dusk"]); fnum = np.arange(TOTAL)
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in PL_])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swayw = np.stack([.8 + .2 * np.sin(TAU * 7 * TIME * SR / N + q) for q in (0, .9)])      # the air moves a little: a whole number of times in the film: it closes over the loop
indoor = np.where((fnum >= BT["behind"] - 6) & (fnum < SH[6]), 1.0, 0.0); city = isin("city") * (1 - indoor); hold = np.where((fnum >= C0 + 5) & (fnum < SH[2]) | (fnum >= RED) & (fnum < GO), 1.0, 0.0)      # hold: the two held beats: here the air is all there is
hum = lambda m, k: np.sin(TAU * round(I.m2f(m) * N / SR) * TIME * SR / N + k)      # the far city: a very soft open fifth, whole periods in the loop
HUM = np.stack([hum(41, 0) + .6 * hum(48, 1) + .25 * hum(53, 2), hum(41, .7) + .6 * hum(48, 2) + .25 * hum(53, .4)]) * .0022
ROOMTONE = noise2(1.2, 90, 1800, .0050)
amb = ROOMTONE + (noise2(1.1, 140, 900, .0050) * sm(city * (1 - .3 * DUSK) * (1 + .5 * hold)) + noise2(.7, 1000, 5200, .0030) * sm(city * (1 - .8 * DUSK) * (1 + .6 * hold))) * swayw + HUM * sm(city * (1 + hold), .1) + noise2(1.0, 200, 1300, .0035) * sm(isin("hall")) + noise2(1.2, 120, 600, .0035) * sm(indoor + isin("brain"))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("NOTHING!", "AGAIN...", "AGAIN!", "ANYTHING!", "OFF...", "YEARS!", "STAYED!", "PRESSING!", "HATES", "LOVES", "CONTROL!", "YOU!")]] += 1.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "CONTROL!"); v1 *= 10 ** (3.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (CONTROL! is spoken into the biggest chord of the film: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = BIG; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((A1, 1), (A2, 1), (A3, 1.5), (OFFB, 1), (CTRL, 0), *((f, 2) for f in STEPS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.0), (SH[2], .8), (A3 - .5, .8), (A3, 1.4), (SH[5], 1.0), (BT["dark"], 2.0), (BT["behind"] - 4, 1.4), (BT["behind"], .25), (SH[6] - .5, .25), (SH[6], .8), (OFFB, 1.4), (SH[8], .8), (SH[9] - .5, .8), (SH[9], .5), (SH[11], .6), (SH[12] - .5, .6), (SH[12], 1.6), (CTRL - 1, 1.2), (CTRL, 1.8), (SH[14] - .5, 1.6), (SH[14], .4), (YOU, 1.4), (HAS, .7), (RED - .5, .6), (RED, .15), (GO, .2), (TOTAL, .9)])      # inside the cabinet and in the pause it is dry; the cloud, the waiting room and CONTROL! are wide
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (35 ms at full, 85 ms in all), the ringing after it makes room
for f in (*HITS, *STEPS, YOU): HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .035, .085, .16] if f != CTRL else [-.03, -.008, .05, .10, .18], np.array([0, 11, 11, 6, 0]) * (.65 if f in STEPS else 1)))      # (in the dance only a little: the groove between the steps must stay)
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
        if i == 0 and .145 >= gap > .05: xs += [we + .012, nx - .012]; ys += [0, 0]      # (after "You" the bed opens at once: there the first clack rings)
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
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb)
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
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    B = circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B)); rs_, rf_ = ratios(B), ratiosF(B)
    for i in HITW: SLK[i] = np.clip(SLK[i] + .8 * min(rs_[i] - want[i], rf_[i] - FULL_[i]), 0, 2.5)
    return dry_, sfx, bed, g, B
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
cd = lambda a, b: (a - b + TOTAL / 2) % TOTAL - TOTAL / 2      # frames from b to a, over the loop
CHORDS = []; RUBBLE = CTRL + 5                       # (CTRL .. RUBBLE: the largest chord)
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
        idx = (np.arange(L2) + a0_) % N; BI = B[:, idx]; res = []
        if mono: own, BI = own.mean(0)[None], BI.mean(0)[None]
        for w0, wl_ in wins: s_ = slice(w0 - a0_, w0 - a0_ + wl_); res.append(max(rms(bp(own[:, s_] * CV[j][idx][s_], *q)) - rms(bp(BI[:, s_] - own[:, s_] * CV[j][idx][s_], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))))
        aud.append((min(res), nm, f, k))
    return aud
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
TIED = [[k for k, s_ in enumerate(SY) if s_[1] == "THE CLOCK: TOCK"], [k for k, s_ in enumerate(SY) if s_[1].startswith("step ")]]
BLOWS = ((C0, 9.4), (A1, 10.2), (A2, 11.1), (A3, 12.0), (OFFB, 9.5), (CTRL, 13.8), (YOU, 7.0), *((f, 5.4) for f in STEPS))      # how far every big blow stands over the median of the bed (dB): each clack is bigger, CONTROL! is the biggest
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the music dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS}      # the big blows find their size too: so many dB over the median of the bed; CONTROL! is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not CTRL - 1 < f <= RUBBLE else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 and not (q > 0 and SY[k][3] >= G0[k] * 10 ** (4.95 / 20)) for k, q in off.items()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not any(-3 <= t_ - q <= 14 for q in BIG)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6], "blows off:", {int(SY[k][0]): round(float(q), 2) for k, q in off.items() if abs(q) > .1}); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not CTRL - 1 < f <= RUBBLE else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if CTRL - 1 < f <= RUBBLE else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(cd(SY[j][0], q)) for q in BIG) > 1.5 and -9 <= cd(SY[j][0], f) <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        for t_ in stick:                              # something small is as loud as a big moment: it steps back, 1 dB a round
            for j in range(len(SY)):
                if -4 <= cd(SY[j][0], t_) <= 2.5 and j not in BLOW: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-6 / 20))
        for k, q in off.items():
            if abs(q) > .08:
                for j in twin(k): SY[j][3] = float(np.clip(SY[j][3] * 10 ** (np.clip(.7 * q, -2, 1.5) / 20), G0[j] * 10 ** (-9 / 20), G0[j] * 10 ** (5 / 20)))
        for k_ in TIED: g_max = max(SY[k][3] / G0[k] for k in k_); [SY[k].__setitem__(3, G0[k] * g_max) for k in k_]      # (what is always the same thing stays equally loud)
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
def chroma(a_, b_e, x=None, lo=100):
    s_ = (mus if x is None else x)[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > lo) & (f_ < 2400)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
tot = mus * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("CLACK 1", C0), ("CLACK 2", A1), ("CLACK 3", A2), ("CLACK 4", A3), ("OFF", OFFB), ("CONTROL!", CTRL))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (YOU! {top(b3, YOU):.1f}, the dance {[round(top(b3, f), 1) for f in STEPS]})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[CTRL - 12:CTRL + 8].max(), np.delete(mo_, np.arange(CTRL - 14, CTRL + 10)).max(); chk("CONTROL! is the biggest blow of the film (bed, >= 1.5 dB over all others), and with the voice it is within 2 LU of the loudest place", bl["CONTROL!"] >= max(q for k_, q in bl.items() if k_ != "CONTROL!") + 1.5 and m_in > m_out - 2, f"bed {bl['CONTROL!']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'CONTROL!'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS (at frame {int(np.argmax(np.where(np.abs(np.arange(len(mo_)) - CTRL + 2) <= 12, -99, mo_))) + 6})")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def low_db(x, fc): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[f_ < fc].sum() / z.sum() + EPS))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("THE LIGHT answers", "light"), ("the LIGHT", "light"), ("GREEN", "light"), ("the duck", "duck"), ("... at us: tok", "duck"), ("AGAIN: CLACK", "cab"), ("a whole turn, CLACK", "cab"), ("THE FIRST CLACK", "cab"), ("grey street: CLACK", "cab"), ("HIS button", "bean"), ("he looks up", "bean"), ("his smile", "bean"), ("he swings back", "bean")) if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- the scenes
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(x, a_, b_e, beat):                         # how regular it is: likeness of its attacks with themselves one and two beats later (1 = a clock)
    e = flux(x[:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max([float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20] or [0]))
    return max(out)
cen = lambda n_, a_, b_e: cenf(SC[n_], a_, b_e); fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
# NOTHING
h0, h1 = C0 + 9, SH[2] - 1; mq = lvb(h0 - 1, h1, tot); bq = [fine_(b1, f, f + 3) for f in range(h0 + 2, h1 - 3)]; dr = name_("one drop")[0]; nh = [s_[1] for s_ in SY if s_[1] and h0 + 1 < s_[0] < h1]
chk("the first CLACK falls into NOTHING: not one note of music in the held beat (< -80 dB), only air, one drop and a few tiny dry sounds: at least 14 dB under the clack (the drop) and 20 dB (half of the time), but no hole (> -52 dB)", mq < -80 and max(bq) < bl["CLACK 1"] - 14 and np.median(bq) < bl["CLACK 1"] - 20 and min(bq) > -52 and len(name_("one drop")) == 1, f"music {mq:.0f} dB; bed {min(bq):.1f} .. {max(bq):.1f} dB, the clack {bl['CLACK 1']:.1f}; in it: {nh}")
cl4 = [bl[f"CLACK {k}"] for k in (1, 2, 3, 4)]; m4 = [lvb(a_, b_e, sum(SC.values())) for a_, b_e in ((h0, h1), (A1 + 1, A1 + 20), (A2 + 1, BT["leapUp"]), (A3 + 1, SH[5]))]; at4 = [float(flux(sum(SC.values())[:, ns(F(a_)):ns(F(b_e))]).mean()) for a_, b_e in ((A1 + 1, A1 + 20), (A2 + 1, BT["leapUp"]), (A3 + 1, SH[5]))]
chk("again ... and again ... and AGAIN!: every clack is bigger than the one before (>= .4 dB), and the band grows with each (level before ducking and number of attacks)", all(b_ >= a_ + .4 for a_, b_ in zip(cl4, cl4[1:])) and all(b_ > a_ + 1 for a_, b_ in zip(m4, m4[1:])) and all(b_ > a_ for a_, b_ in zip(at4, at4[1:])), f"clacks {np.round(cl4, 1).tolist()} dB; band {np.round(m4, 1).tolist()} dB; attacks {np.round(at4, 1).tolist()}")
lt = [s_ for s_ in SY if "THE LIGHT" in s_[1].upper() and s_[1].endswith(": tk")]; lg = [20 * np.log10(s_[3]) for s_ in lt]; lmax = max(top(L3(pan(np.pad(s_[2] * s_[3], (0, N - len(s_[2]))), 0)), 1) for s_ in lt[:1]); chk("the light answers every push with the very same tiny dry tick (one waveform, < 40 ms, >= 12 dB under the smallest clack)", len(lt) >= 5 and all(np.array_equal(lt[0][2], s_[2]) for s_ in lt) and np.searchsorted(np.cumsum(LIGHT ** 2), .95 * np.sum(LIGHT ** 2)) / SR < .04 and max(rms(s_[2][:ns(.1)] * s_[3]) for s_ in lt) < rms(name_("FIRST CLACK")[0][2][:ns(.1)] * name_("FIRST CLACK")[0][3]) - 12, f"{len(lt)} ticks, gains {np.round(lg, 1).tolist()} dB")
g0_, e0_ = score.grid(C); on16 = [abs((f - g0_) / e0_ - round((f - g0_) / e0_)) * e0_ for f in (A1, A2, A3)]; pu3 = pulse(sum(SC.values()), A1, SH[5], 4 * e0_); chk("the groove: all three clacks sit on its sixteenths (< 1 frame), and it is a groove (likeness of its attacks a beat later > .4)", (max(on16) < 1 or bool(JIT)) and pu3 > .4, f"{np.round(on16, 2).tolist()} frames; {pu3:.2f}")
# the cloud, the room
c1, c2 = cen("three", A3 + 1, SH[5]), cen("cloud", BT["dark"], BT["travel"]); hs = lambda n_, a_, b_e: fine_(hp(SC[n_], 2000, 6), a_, b_e) - fine_(SC[n_], a_, b_e); d1, d2 = hs("three", A3 + 1, SH[5]), hs("cloud", BT["dark"], BT["travel"]); si = float(chroma(A1, SH[5]) @ chroma(BT["dark"], BT["travel"], SC["cloud"]))
chk("the cloud closes a low-pass: far darker (middle frequency < .5 x, share over 2 kHz at least 12 dB less), another harmony (likeness < .7)", c2 < .5 * c1 and d2 < d1 - 12 and si < .7, f"{c1:.0f} -> {c2:.0f} Hz; {d1:.0f} -> {d2:.0f} dB; {si:.2f}")
ci, co = (cenf(st(np.pad(name_(t_)[0][2], (0, SR))), 0, 9) for t_ in ("INSIDE", "a whole turn, CLACK")); hi_i, hi_o = (rms(hp(name_(t_)[0][2], 1500)) - rms(name_(t_)[0][2]) for t_ in ("INSIDE", "a whole turn, CLACK")); chk("from INSIDE the same clack is muffled (over 1.5 kHz at least 15 dB less)", hi_i < hi_o - 15, f"{co:.0f} -> {ci:.0f} Hz; {hi_o:.0f} -> {hi_i:.0f} dB")
w0_, w4_ = score.waltz(C); pw = pulse(SC["waltz"], w0_ - 3 * w4_ + 6, SH[6] - 1, 3 * w4_); chk("the hamster waltz: three in a bar (its attacks repeat after three quarters, > .4), his two pushes are its 'one' (< .5 frame)", pw > .4 and max(abs(((f - w0_) / (3 * w4_) + .5) % 1 - .5) * 3 * w4_ for f in (ROOM1, ROOM2)) < .5, f"{pw:.2f}")
# the lamps, the seasons, the hall
lh = [domf(np.pad(s_[2], (0, SR)), .08, .055 if "at once" not in s_[1] else .016, 200, 3200) for s_ in sorted(name_("goes dark") + name_("go dark at once"), key=lambda q: q[0])]; chk("the rows of lamps go out as falling notes, one lower than the other (measured)", len(lh) >= 6 and all(b_ < a_ * .97 for a_, b_ in zip(lh, lh[1:])), f"{np.round(lh).astype(int).tolist()} Hz")
YS = [BT[k_] for k_ in ("spring", "summer", "autumn", "winter")]; ych = [chroma(a_ + .3, b_e - .3, SC["years"], 180) for a_, b_e in zip(YS, [*YS[1:], SH[9]])]; yc = [cen("years", a_, b_e) for a_, b_e in zip(YS, [*YS[1:], SH[9]])]; ys_ = [float(a_ @ b_) for a_, b_ in zip(ych, ych[1:])]; chk("four seasons = four different short chords (likeness of neighbours < .75), four colours", max(ys_) < .75, f"likeness {np.round(ys_, 2).tolist()}; middle frequencies {np.round(yc).astype(int).tolist()} Hz")
h0_, hb_ = score.hallgrid(C); ph = pulse(SC["hall"], SH[9], SH[10] - 1, hb_); chk("computers: perfect time (likeness of its attacks a beat later > .85), every tile on the beat (< 1 frame)", ph > .85 and (max(abs(((f - h0_) / hb_ + .5) % 1 - .5) * hb_ for f in TILES) < 1 or bool(JIT)), f"{ph:.2f}")
# the dance
d0_, db_ = score.dance(C); pd = pulse(DRYSFX + mus, SH[11], SH[12] - 1, db_ / 2); dl = [top(b3, f) for f in STEPS]; dn = [s_ for s_ in SY if s_[1].startswith("step ")]; chk("the dance: the clacks are a drum groove: every step on the beat (< 1 frame), a clear pulse (> .4), every step >= 4 dB over the median although it is spoken over", max(abs(((f - d0_) / db_ + .5) % 1 - .5) * db_ for f in STEPS) < 1 and pd > .4 and min(dl) > med + 4, f"{pd:.2f}; {np.round(dl, 1).tolist()} dB")
# waiting, control
RN = score.rundown(C); io = np.diff(RN); wl = [cen("wait", a_, a_ + 14) for a_ in (SH[12], SH[13] - 15)]; ck = name_("THE CLOCK: TOCK"); ci_ = np.diff([s_[0] for s_ in ck]); before, after = [s_ for s_ in ck if s_[0] < CTRL], [s_ for s_ in ck if s_[0] >= CTRL]
chk("HATES waiting: the notes come later and later (each gap > 1.15 x the last), duller and duller", (io[1:] / io[:-1]).min() > 1.15 and wl[1] < .8 * wl[0], f"gaps {np.round(io, 1).tolist()} frames; {wl[0]:.0f} -> {wl[1]:.0f} Hz")
chk("the slow clock never changes: one waveform, one loudness, one tempo, before and after CONTROL!", len(before) >= 3 and len(after) >= 1 and all(np.array_equal(ck[0][2], s_[2]) and abs(s_[3] - ck[0][3]) < 1e-9 for s_ in ck) and (ci_.max() - ci_.min() <= 1.01 or bool(JIT)), f"{len(before)} + {len(after)} ticks, gaps {ci_.tolist()} frames")
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 100)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
width = lambda x, a_, b_e: rms((x[0] - x[1])[ns(F(a_)):ns(F(b_e))]) - rms((x[0] + x[1])[ns(F(a_)):ns(F(b_e))]); big_ = {k_: (parts(k_, f, f + 12), width(SC[k_], f, f + 12), hs(k_, f, f + 12)) for k_, f in (("three", A3), ("wait", SH[12] + 20), ("rise", BT["loves"]), ("control", CTRL), ("you", YOU))}
fm = lambda x: x[[0, 2, 4, 5, 7, 9, 10]].dot(x[[0, 2, 4, 5, 7, 9, 10]]); mj = fm(chroma(CTRL, SH[14], SC["control"])); ho = float(chroma(CTRL, SH[14], SC["control"])[5] ** 2 + chroma(CTRL, SH[14], SC["control"])[9] ** 2 + chroma(CTRL, SH[14], SC["control"])[0] ** 2)
chk("CONTROL!: an explosion into full, bright, wide major: more sounding notes than waiting and at least as many as the leap, wider than the leap, at least 12 dB more highs than waiting, home key (F major triad > .4 of the energy)", big_["control"][0] >= big_["three"][0] and big_["control"][0] > big_["wait"][0] and big_["control"][1] > big_["three"][1] and big_["control"][2] > big_["wait"][2] + 12 and ho > .4, f"(notes, side/mid dB, highs dB) { {k_: (q[0], round(q[1], 1), round(q[2], 1)) for k_, q in big_.items()} }; F major {ho:.2f}")
yo_ = chroma(YOU, SH[16], SC["you"]); g1 = np.abs(SC["you"].mean(0)[ns(F(YOU)):ns(F(YOU + 10))]); chk("it changes YOU: a warm landing at home: F major under it (> .4 of the energy), rounder than CONTROL! (at least 6 dB less highs)", yo_[5] ** 2 + yo_[9] ** 2 + yo_[0] ** 2 > .4 and hs("you", YOU, SH[16]) < hs("control", CTRL, SH[14]) - 6, f"{yo_[5] ** 2 + yo_[9] ** 2 + yo_[0] ** 2:.2f}; {hs('control', CTRL, SH[14]):.0f} -> {hs('you', YOU, SH[16]):.0f} dB")
# THE LAST LAUGH
gn = name_("GREEN")[0]; cg = cenf(st(np.pad(gn[2], (0, SR))), 0, 9); sd = [s_ for s_ in SY if s_[1].startswith("the duck walks") or s_[1].startswith("the duck simply")]; chk("GREEN is a bright chime (middle frequency > 1500 Hz); the duck's steps are one dry flat note, always the same (95 % of it within 60 ms)", cg > 1500 and len(sd) >= 6 and all(np.allclose(sd[0][2][:ns(.05)], s_[2][:ns(.05)]) for s_ in sd) and np.searchsorted(np.cumsum(STEP ** 2), .95 * np.sum(STEP ** 2)) / SR < .06, f"{cg:.0f} Hz; {len(sd)} steps, {domf(np.pad(STEP, (0, SR)), 0, .1):.0f} Hz")
pz_ = [s_[0] for s_ in SY if RED + 1 < s_[0] <= GO]; qf = [f for f in range(RED + 3, GO - 1) if all(f - s_ >= 2.5 or f - s_ <= -1 for s_ in pz_)]; qv = [fine_(mx, f, f + 1) for f in qf]; am = lvb(RED + 1, GO - .5, tot); p0 = fine_(mx, RED - 12, RED - 1)
chk("RED: the music stops dead (< -60 dB) and only city air is left between the last small sounds: a tiny pause, >= 12 dB under the walk, but no hole (> -52 dB)", am < -60 and len(qv) >= 2 and np.median(qv) < p0 - 12 and min(qv) > -52, f"music {am:.0f} dB; {p0:.1f} -> {np.round(qv, 1).tolist()} dB at frames {qf}")
ru = [lvb(f, f + 2, SC["runup"]) for f in range(GO + 2, TOTAL - 1, 2)]; wl4 = [lvb(f, f + 2, mx) for f in range(GO, TOTAL - 1, 2)]; chk("the run-up leads into the clack of frame 0: it grows, no hole on the way", np.mean(ru[-2:]) > np.mean(ru[:2]) and min(wl4) > -45, f"music {np.round(ru, 1).tolist()}; mix {np.round(wl4, 1).tolist()} dB")
# --- NOTHING SOUNDS LIKE A BODY OR A VOICE: creaks, puffs and paper have no bass, the basses are steady whole overtones, the drop is a clean high note, nothing brass-like slides
cr_ = [low_db(G.tunedcreak(rng(920 + k), m, .3), 250) for k, m in enumerate((60, 62, 65, 72))]; pf = [low_db(G.puff(rng(910 + k), .8), 150) for k in range(4)] + [low_db(G.rustle(rng(940 + k), .3), 400) for k in range(4)]; dl_ = low_db(G.drip(rng(5)), 900); hu_, gl_, hi2 = [], [], []
for fn_ in (I.warmbass, I.synbass):
    for m in (34, 37, 41, 46, 50):
        x = fn_(m, rng(1), .5); f_ = I.m2f(m); X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 17)) ** 2; q = np.fft.rfftfreq(1 << 17, 1 / SR); near_ = np.min([np.abs(q - k * f_) for k in range(1, 7)], 0) < 14; hu_.append(float(X[near_].sum() / X.sum())); hi2.append(float(10 * np.log10(X[q > 1300].sum() / X.sum() + EPS)))
        pk = [q[(X2 := np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)))[:int(3 * f_ / q[1])].argmax()] / f_ for s_ in (x[ns(.05):ns(.22)], x[ns(.25):ns(.45)])]; gl_.append(abs(12 * np.log2((pk[1] / round(pk[1])) / (pk[0] / round(pk[0])))))
bx = I.synbrass(65, rng(3), .5); bs = [domf(np.pad(bx, (0, SR)), a_, .12, 300, 400) for a_ in (1.5, 9)]
chk("nothing like a body noise or a voice: creaks have no bass (< -20 dB), puffs and paper neither (< -25 dB); the drop is a clean high note (< -25 dB under 900 Hz); basses = steady whole overtones (> 97 %), no buzz over 1300 Hz (< -25 dB), no slide (< .4 semitones); the brass-like synth holds one steady pitch (< .3 semitones)", max(cr_) < -20 and max(pf) < -25 and dl_ < -25 and min(hu_) > .97 and max(hi2) < -25 and max(gl_) < .4 and abs(12 * np.log2(bs[1] / bs[0])) < .3, f"{max(cr_):.0f}, {max(pf):.0f}, {dl_:.0f} dB; {100 * min(hu_):.1f} %, {max(hi2):.0f} dB, {max(gl_):.2f}; {abs(12 * np.log2(bs[1] / bs[0])):.2f}")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS}
need |= {("push", q["f"]) for q in PU} | {(f"{w} lands", f) for w, f, _ in LANDS} | {("sign", f) for f in MV["sign"]} | {("lamp row", f) for f, _ in ROWS} | {("lamp flickers", C["map"]["ownLampFlickers"][0]), ("map", C["map"]["pullsUp"][0]), ("label", C["map"]["label"])} | {("tile", f) for f in TILES} | {("small lamp", f) for f in C["hall"]["ownLampBlinks"]}
need |= {("step", f) for f in STEPS} | {("clock", f) for f in TICKS} | {("duck step", f) for f in DUCK} | {("desk", f) for f in C["brain"]["deskRises"]} | {("second hop", C["brain"]["secondHop"]), ("takes off", C["brain"]["takesOff"]), ("bubble", C["bubWin"][0]), ("bubble off", C["ending"]["bubbleOff"]), ("tell", C["tellWin"][0]), ("hook text", C["hook"]["textOut"]), ("text pulse", C["hook"]["textPulse"]), ("crouch", C["again"]["crouch"])}
need |= {("plate wobbles", C["hook"]["plateWobbles"][0]), ("paper in", PA), ("paper out", PB)}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a plain knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    # (cities, New York, waiting, game shows: written down from memory: near enough for a warning, not a critical edition)
    "(own film) Cradle": "71 76 74 81 79 76 78 74 83 81 76 79 78 74", "(own film) Cradle answer": "78 74 81 79 71 76 83 81 78 79", "Theme from New York, New York, vamp": "67 69 67 72 67 69 67 72", "Theme from New York, New York": "67 69 72 76 67 69 72 76 79 77 76 74", "New York, New York (On the Town)": "67 72 74 77 76 72 67 72 74 77 79", "Empire State of Mind": "70 70 70 70 72 70 67 65 65 67 70 67", "Sidewalks of New York": "67 71 74 74 76 74 71 67 69 71 72 69", "Give My Regards to Broadway": "67 69 71 72 72 72 71 69 71 67", "On Broadway": "65 68 70 70 68 70 72 70 68 65", "Lullaby of Broadway": "67 67 69 71 71 69 67 64 67 67", "Forty-Second Street": "60 63 65 67 67 65 67 70 67 65 63", "Manhattan": "67 69 71 72 71 69 67 64 65 67 69 67", "Rhapsody in Blue, big tune": "72 71 72 71 69 68 69 67 64 65 64 65 67", "An American in Paris, walking": "72 74 76 72 74 76 77 76 74 72", "I Love Paris": "60 62 63 67 65 63 62 60 62 63 62 60", "Chicago": "67 69 70 71 71 71 70 69 67 64 67 69", "Chicago, my kind of town": "64 67 72 71 69 67 64 62 60 62", "Downtown": "67 64 72 72 71 67 67 64 64 65 67 65 64 62", "Englishman in New York": "69 71 72 71 69 67 69 64 62 64 67 64", "Arthurs Theme": "64 65 67 72 71 67 64 65 67 74 72", "Rhythm of the Streets (Streets of Philadelphia)": "65 67 69 69 67 65 67 65 62", "San Francisco": "67 72 72 72 74 76 74 72 69 72", "Feeling Groovy": "72 71 69 67 69 71 72 69 67 64 62 64", "Summer in the City": "60 60 63 60 65 63 60 58 60 63 60", "West Side Story, America": "67 67 67 72 72 72 69 69 69 65 72 67", "West Side Story, Maria": "63 69 70 63 69 70 72 69 70 72 69 70 69 67", "Sesame Street": "67 72 72 74 75 74 72 70 67 65 67", "Seinfeld riff": "58 60 63 65 63 60 58 55 58", "Friends riff": "69 69 71 73 74 73 71 69 71 73", "Taxi (Angela)": "72 71 69 67 69 71 67 64 62 64 67", "Law and Order": "67 65 62 60 62 65 67 70 67", "Ghostbusters riff": "71 71 75 71 73 69 71 71 71 75 71 69 71", "Ghostbusters call": "71 71 71 75 71 73 69 69 71", "Singin in the Rain": "67 64 62 60 64 62 60 57 67 64 62 60", "Raindrops Keep Fallin": "69 69 70 69 67 65 69 72 72 70 69", "On the Street Where You Live": "67 69 71 72 74 76 72 74 76 77 74", "Puttin on the Ritz": "68 72 65 60 68 72 65 60 68 72 65 60", "Baker Street riff": "76 78 76 74 71 76 78 76 74 71 69 71", "Car Wash": "67 70 72 72 70 72 75 72 70 67", "Staying Alive riff": "65 65 63 65 68 70 65 63 65 65 63 60", "Uptown Funk riff": "62 62 60 62 65 62 60 57 62 60", "Happy (Pharrell)": "65 68 70 65 68 70 72 70 68 65", "Shake it Off": "71 69 67 69 71 71 69 67 69 71 74",
    "Jeopardy, second half": "72 67 72 67 60 67 72 67 76 74 72 71 69 68 67", "Wheel of Fortune": "67 72 76 79 76 72 74 77 81 77 74", "Price is Right": "72 74 76 72 79 77 76 74 72 74 76 72 69 67", "Family Feud": "67 67 72 72 70 72 67 65 67 70 72", "Countdown clock": "60 63 67 60 63 67 68 67 65 63 62 60 67 60", "Who Wants to be a Millionaire": "60 67 68 67 63 60 62 63 67 68 72", "Match Game": "72 75 77 78 77 75 72 70 72 67 70 72", "Blockbusters": "67 72 74 75 74 72 70 67 65 67", "Mastermind (Approaching Menace)": "60 60 63 62 60 59 60 60 63 66 65 63", "Benny Hill / waiting, Girl from Ipanema": "79 76 76 74 79 76 76 76 74 79 76 76 74", "Waiting music, Opus No. 1": "72 76 79 83 81 79 76 74 77 81 79 77 74", "Spanish Flea": "67 72 72 76 74 72 74 76 72 69 67", "Whipped Cream": "72 74 76 72 74 76 79 76 74 72 69 72", "Tijuana Taxi": "67 72 74 76 76 76 77 76 74 72 74", "Dating Game": "76 74 72 74 76 79 76 74 72 69 67 69", "Music to Watch Girls By": "64 69 72 71 69 68 69 71 64 71 74 72 71", "Popeye / hornpipe start": "67 72 72 74 76 72 76 77 79", "Tick Tock Polka": "79 76 79 76 77 74 77 74 76 72 76 72", "The Syncopated Clock": "67 72 72 72 76 74 72 74 69 71 72 67", "Grandfathers Clock": "67 72 71 72 74 72 74 76 77 76 69 74 74 72 72 72 71 69 71 72", "Clocks riff": "75 70 67 75 70 67 75 70 73 70 65 73 70 65", "Rock Around the Clock": "60 64 67 60 64 67 60 64 67 72 67", "Hampster Dance (Whistle Stop)": "67 72 76 72 67 72 76 72 77 76 74 72 74 76", "Duck Tales": "67 70 72 72 70 67 65 67 70 72 75 74 72", "Alle meine Entchen": "60 62 64 65 67 67 69 69 69 69 67", "Five Little Ducks": "67 67 67 65 64 67 72 72 71 69 67", "Dont Stop Believin": "76 76 74 71 71 76 76 78 79 78 76", "Pennsylvania 6-5000": "67 64 67 72 69 72 67 64 67 72", "Stompin at the Savoy": "65 68 65 65 68 65 67 70 67 67", "Strangers in the Night": "65 67 65 64 65 67 65 64 65 72 70", "My Way": "67 76 76 74 76 77 76 74 72 67 76 76", "Somewhere waltz (Waltz of the Flowers)": "69 74 76 77 74 77 76 74 69 74 76", "Musette Waltz": "79 77 76 74 72 71 69 74 72 71 69 67", "Minute Waltz": "80 82 79 80 82 79 80 82 79 80", "Merry-Go-Round Broke Down": "67 72 72 74 76 72 76 74 72 74 69", "Chim Chim Cheree": "60 67 60 66 60 65 64 60 67 65 69 67",
    "(own film) Left theme": "62 69 67 71 74 76 74 72 69 65 67", "(own film) Left weird": "63 68 66 61", "(own film) Left think": "50 53 52 56 55 49 50", "(own film) Left float": "79 86 84 78 83", "(own film) Left falls": "91 86 84 79 76 74 67 64 60", "(own film) Left waltz": "74 73 74 69 65", "(own film) Left study": "69 73 76 71 74 68 69 78 73 74 71 69",
    "(own film) Bass": "72 77 79 81 77 74 75 72 74 82 79 76 72 74 70", "(own film) Dessert": "70 74 79 77 73 74 75 79 82 81 77 74", "(own film) Dessert study": "72 76 74 79 77 71",
    # (circus and variety tunes, written down from memory: near enough for a warning, not a critical edition)
    "Gladiators, long": "72 71 72 71 70 71 70 69 68 69 68 67 68 67 66 67", "Over the Waves": "71 70 71 74 79 78 76 76 75 76", "Flying Trapeze": "67 72 72 76 76 79 79 77 74", "Beer Barrel Polka": "67 72 72 72 71 72 74 72 69", "Clarinet Polka": "72 69 65 69 72 77 76 74 72 70 67", "Comedians Galop": "76 75 76 72 69 76 75 76 72 69", "Yakety Sax": "67 69 67 69 72 69 72 74 76 72", "Sweet Georgia Brown": "74 76 78 81 78 76 74 71", "Tritsch-Tratsch": "76 77 76 75 76 79 76 72 71 72 71 70 71 74 71 67", "Maple Leaf Rag": "63 68 72 63 67 68 72 63 67 70", "Bandstand gallop": "79 78 79 76 72 76 79 78 79 76 72 76", "Barnum Favorite": "67 68 67 66 67 72 76 79 78 79", "Tiger Rag": "65 70 69 70 65 70 69 70 74 70", "Oranges and Lemons": "79 76 79 76 72 74 76 77 74 79", "Pizzicato Polka": "74 79 78 79 83 81 79 78",
    "In the Mood": "56 61 65 68 65 61 56 61 65 68", "Take the A Train": "67 76 67 72 76 68", "Fly Me to the Moon": "72 71 69 67 65 67 69 72 71 69 67 65 64", "Chattanooga Choo Choo": "60 62 63 64 67 69 67 64 67", "Sing Sing Sing": "69 72 69 74 72 69 72 69", "Tea for Two": "68 65 67 63 68 65 67 63", "Minnie the Moocher": "63 65 66 70 66 65 63", "I Got Rhythm": "67 69 72 74 74 72 69 67", "Autumn Leaves": "64 66 67 72 62 64 66 71", "Blue Moon": "67 72 71 72 71 69 67 65 64", "Satin Doll": "69 67 69 67 69 71 69 71 69 71", "Moonlight Serenade": "64 65 66 67 71 72 74 76", "Cantaloupe": "70 72 75 77 75 72", "Peter Gunn": "53 53 55 53 56 53 58 57",
    "(own film) Built crooked": "72 69 65 71 72 74 69 67 70 64 65", "(own film) Built march": "65 69 72 70 77 74 70 72 67 70 69 65", "(own film) Built paper": "78 74 81 79 73 76 74 69 71 78 76 74 79 73 74", "(own film) Built gala": "79 76 81 82 84 79 75 76 72", "Jeopardy": "67 72 67 60 67 72 67 67 72 67 72 76 74 72 71 69 68", "Lion Sleeps Tonight": "65 67 69 67 69 70 69 67 65 67 69 67", "El Condor Pasa": "64 69 68 69 71 72 71 72 74 76", "Good Bad Ugly": "69 74 69 74 69 65 67 62", "Jurassic Park": "70 69 70 65 63 70 69 70 65 63", "Bare Necessities": "67 69 72 76 74 76 74 72", "Game of Thrones": "67 60 63 65 67 60 63 65 62", "Zelda": "70 65 70 70 72 74 75 77", "Final Countdown": "73 71 73 66 74 73 74 73 71",
    "(own film) Eleven": "78 74 76 69 71 74 73 76 71 69 66 67", "(own film) Eleven city": "79 74 76 83 81 78 79 74 72 76 69", "(own film) Eleven salon": "77 81 79 76 72 74 82 81 79 76", "(own film) Eleven rescue": "69 74 71 76 78 73 81 78 83", "Pomp and Circumstance": "67 66 67 69 64 62 60 59 60 62 57 55", "Entry of the Gladiators": "72 71 72 71 70 71 70 69 68 69 68", "Colonel Bogey": "67 64 64 65 67 76 76 72", "Washington Post": "67 69 70 71 72 76 74 72 71 69 71 69", "Stars and Stripes": "75 75 74 73 74 75 75 74 75 74 75 77", "Liberty Bell": "67 64 64 63 64 65 64 64 62 62", "Champions": "65 64 65 60 57 62 57", "Champions League (Zadok)": "62 66 69 74 73 74 78", "Zarathustra": "60 67 72 76 75", "Trumpet Voluntary": "74 69 70 72 69 67 66 67 69 67 66 64 62", "Baby Elephant Walk": "60 64 67 72 74 72 69 67 72", "Hello Dolly": "60 64 67 69 67 64 69 67", "Thatll be Entertainment": "67 69 71 72 74 76 74 72", "Muppet Show": "72 72 69 71 69 71 67 72 72 69 71 69 67", "Mickey Mouse March": "67 67 67 69 71 72 69 67 72", "(own film) Crunch": "70 79 77 74 75 80 72 74 70 77 84 82 79 75 76 77 74 75", "(own film) Crunch study": "65 74 70 72 67 69 76 70 74 69 65", "(own film) Crunch gavotte": "74 79 71 72 74 67", "Imperial March": "55 55 55 51 58 55 51 58 55 62 62 62 63 58 54 51 58 55", "Dies irae": "65 64 65 62 64 60 62 62", "Toccata in D minor": "69 67 69 67 65 64 62 61 62", "Doggie in the Window": "71 71 69 67 62 64 62 64 67 71 71 71 69 71 69", "Funeral March (Chopin)": "58 58 58 58 61 60 60 58 58 57 58", "Funeral March of a Marionette": "61 66 66 65 66 68 61 66 66 65 66 68", "Pathetique": "67 72 72 74 75 76 77 68",
    "(own film) Petvoice": "62 68 69 65 74 72 70 67 69 64 65 61 62", "(own film) Petvoice toys": "62 68 69 66 74 73 71 67 69 64 66 61 62", "Three Little Birds": "76 74 72 72 72 76 74 72 72", "Banana Boat Song": "67 64 67 67 64 67 69 67 64", "La Paloma": "67 72 71 72 74 72 71 69", "Aloha Oe": "60 62 64 69 67 64 65 67", "Over the Rainbow": "60 72 71 67 69 71 72 60 69 67", "Drunken Sailor": "69 69 69 69 69 69 69 62 65 69 67 67 67 67 67 67 67 60 64 67", "Sailors Hornpipe": "79 78 79 67 67 79 78 79 83 79 83 86", "Pirates": "69 72 74 74 74 76 77 77 77 79 76 76 74 72 72 74", "Superman": "67 67 67 72 72 79 76 79 76 72 79", "Indiana Jones": "64 65 67 72 62 64 65 67 69 71 77", "Rocky": "64 67 69 69 71 67 69 64", "Close Encounters": "74 76 72 60 67", "Olympic Fanfare": "67 72 72 76 79 77 76 74 77 76", "Westminster": "71 67 69 62 62 69 71 67", "Under the Sea": "64 67 72 72 72 71 72 69 67 64", "Tequila": "67 70 72 70 72 70 67 65", "Jamaica Farewell": "67 67 67 65 64 65 67 64 62 62 65 64 62", "Twilight Zone": "68 69 68 64 68 69 68 64", "(own film) Cringe": "73 76 74 78 80 81 78 76 80 73 74 78 83 80 76 81 85 83 80 78 74 76 73 71 80 81",
    "Figaro Largo al factotum": "67 67 67 72 67 64 67 72 67 64 67 69 71 72 74", "Barber overture": "76 76 77 76 75 76 79 76 72 71 71 72 71 70 71 74 71 67", "William Tell galop": "67 67 67 67 67 72 74 76 67 67 67 67 72 76 76 74 71 67", "La donna e mobile": "76 76 76 79 77 74 74 74 74 77 76 72", "Libiamo": "65 74 74 72 70 69 70 74 72 65 65 74 74", "Toreador": "67 69 67 64 64 64 62 64 65 64", "Habanera": "74 73 72 72 71 70 69 69 69 68 67 66 65 64 65", "Ride of the Valkyries": "66 71 66 71 74 71 74 71 74 78 74 78 74 78 81 69 74 69 74 78", "Queen of the Night": "77 77 77 77 77 77 77 77 72 76 72 76 79 76 79 82 84", "Papageno": "67 72 72 74 74 76 72 79 79 77 76 74", "Non piu andrai": "72 72 67 64 60 67 67 67 72 72 72 74 74 74 76", "Figaro overture": "74 73 74 73 74 74 73 74 76 78 79 78 79 78 79 81 83", "Nessun dorma": "71 69 67 62 71 69 67 76 74 71", "Anvil Chorus": "64 71 71 71 69 71 73 71 69 68 66 64", "Aida march": "63 68 68 70 72 68 72 73 75 75 75 73 72 70", "Radetzky March": "74 74 74 74 73 74 75 74 74 74 74 73 74 71 74 72 69 66", "Wedding March": "72 72 72 72 71 66 69 67 65 62 67", "Bridal Chorus": "60 65 65 65 60 67 64 65", "Dance of the Hours": "80 76 76 80 76 76 80 81 80 78 78", "Swan Lake": "78 71 73 74 76 78 74 78 74 78 71 74 71 67 74 71", "O mio babbino": "68 70 72 80 75 73 72 73 70 72 68", "Light Cavalry": "69 69 69 74 69 69 69 74 69 69 69 74 76 77", "Nutcracker March": "74 74 74 74 76 74 76 78 74 78 79 81 78", "Beethoven 5": "67 67 67 63 65 65 65 62", "Sabre Dance": "69 69 69 69 69 69 69 68 67 66", "Barcarolle": "78 79 78 79 78 79 81 79 78", "Marriage: Voi che sapete": "70 65 70 72 74 72 70 75 74 72",
    "(own film) Watched": "72 74 76 77 81 84 82 79 76 74 79 83 82 79 76", "(own film) Watched march": "79 79 84 81 77 74 77 77 83 79 76 72", "Hush Little Baby": "67 76 76 76 77 76 74 74 67 67 74 74 74 74 76 74 72", "Schlaf Kindlein schlaf": "76 74 74 72 67 76 76 74 74 72", "Row Row Row your Boat": "60 60 60 62 64 64 62 64 65 67 72 72 72 67 67 67 64 64 64 60 60 60 67 65 64 62 60", "Rockabye Baby, 2nd line": "67 65 64 76 74 72 71 69 67", "All the Pretty Little Horses": "69 72 71 69 67 69 64 69 72 71 69 67 69", "Greensleeves": "69 72 74 76 77 76 74 71 67 69 71 72 69 69 68 69 71 68 64", "Lavenders Blue": "60 67 67 67 65 64 62 60 72 72 72", "Toora Loora": "67 69 72 74 76 72 69 67 69 72 72", "Mozart/Flies Wiegenlied": "67 76 74 72 74 72 71 72 67 69 71 72 74 72 69 67", "Au clair de la lune": "60 60 60 62 64 62 60 64 62 62 60", "Wheels on the Bus": "60 65 65 65 65 69 72 69 65 67 64 60", "Itsy Bitsy Spider": "60 65 65 65 67 69 69 69 67 65 67 69 65", "Hickory Dickory Dock": "64 65 67 67 69 71 72 64 65 67 67 65 62 60", "Humpty Dumpty": "64 67 65 69 67 69 71 72", "Silent Night": "67 69 67 64 67 69 67 64 74 74 71 72 72 67", "Weisst du wie viel": "67 67 72 72 74 74 76 72 76 76 74 72 74", "(own film) Mint": "67 69 74 71 72 79 76 77 74 69 71 67", "(own film) Mint march": "67 69 74 71 72 79 76 77 74 69 71 67 72", "Brahms Lullaby": "64 64 67 64 64 67 64 67 72 71 69 69 67", "Boccherini Minuet": "76 74 73 74 76 74 73 71 69 69 69 69", "Bach Minuet in G": "74 67 69 71 72 74 67 67 76 72 74 76 78 79 67 67", "Gossec Gavotte": "78 79 78 76 74 74 74 73 74 76 71 71", "Turkish March": "71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84", "Spring (Vivaldi)": "76 80 80 80 78 76 83 83 81 80 80 80 78 76 83", "Rockabye Baby": "64 67 76 74 72 67 64 67 72 71", "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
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
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "AGAIN...", "again...", "AGAIN!", "OFF...", "CONTROL!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, C0 + 9, SH[2], *BIG, YOU, RED, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
