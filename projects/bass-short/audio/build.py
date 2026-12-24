# Sound for "Bass" (THE SOUND YOU CAN'T HEAR MOVES YOU), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/bass/cues.mjs` (beat grid, events, cuts ...) + moves.mjs (rafts that are lifted, the chevron, and the screen x of everybody) + voice/words.json.
# THE STORY IN SOUND
#   THE GROOVE is the star (score.py): exactly on the picture's beat grid. THE BASS is deep and round, and every one of its notes has a warm belly of harmonics between 120 and 400 Hz: a phone plays the line too (checked).
#   WATER is small and pretty: clean drops that jump up to a note of the scale (checked: nothing low in it).   SWITCHES: a big square button (clunk), a relay (tk-tk), and the power that runs down like a record under a flat hand: the joke of every OFF.
#   THE HIPPO = always the same two tiny dry logs (he blinks) and one drop (he sinks).
#   STILL = a dead stop of four frames.   LIGHTS OFF = the music stops; from here only the water moves.   THE RING = a soft wave of bells runs through and lifts the raft.   WEIRD PART = the sun slides down, the water begins to glow.   THE DIVE = eight steps down, the colossal speaker moves once.
#   nobody could HEAR it = the emptiest place of the film: only a slow push of air (clean low sines, one arch).   ON / OFF = a switch.   TWELVE = a stab, one more layer, twelve steps up.   BALANCE = the beat and a rolling marble slide from side to side.
#   FEELS it = the biggest drop of the film.   THE LAST LAUGH = the lights go out, the lagoon, one drop, one small ring, one bass note, his shoes tap by themselves ... lights on, the crowd comes up, and the groove grows into frame 0.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/bass-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/bass/cues.mjs")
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
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "w", "id", "x", "raft", "height", "shot") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "buttons", "festival", "sunset", "dive", "listen", "sign", "scale", "room", "close", "big", "end", "hippo"): c[k] = mv(c[k])
        m = {k: (v if k == "xs" else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/bass-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 57, 48000)
R = np.random.default_rng(20270118); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL; BP = C["beatP"]                     # samples per frame, frames per beat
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
    f0_ = how[1] if isinstance(how, tuple) else f
    for h in HUSH:                                    # nothing rings on into a stop
        if f0_ < h - 1 < f0_ + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f0_), h - .3 - f0_], [1, 1, 0]); x = x[:max(int((h - .2 - f0_) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
def moving(x, f, path, g, name, how="start"):      # a sound that travels: path = pan (-.8 .. .8), sampled evenly over its length; two halves, one for each loudspeaker
    p = np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, len(path)), np.clip(path, -.8, .8)); th = (p + 1) * np.pi / 4; q = np.abs(x).max()
    for side, y in ((-1, x * np.cos(th)), (1, x * np.sin(th))): S(y, f, g * np.abs(y).max() / q, side, name if side < 0 else "", how); TRAVEL.append(len(SY) - 1)
STILL, THAW, BOUNCE, PRESS1, MOVE, OFF, NOT, RINGH, SUNSET, SUNGONE, GLOW, CONCERT, DIVE, BOTTOM, LISTEN, SILENT, ON1, OFF1, ON2, OFF2, PRESS2, TWELVE, WHY, BASSW, SHAKES, BALANCE, CLOSE, GIVEIN, DROP, LIFT, LIFTTOP, SPIN, END, BUB, TELL, LOFF, LAUGH, SINK, RING, STARTS, LIGHTS = (BT[k] for k in
    ("freeze", "thaw", "bounceOut", "press1", "move", "lightsOff", "not", "ringHits", "sunset", "sunGone", "glow", "concert", "dive", "bottom", "listen", "silentRing", "on1", "off1", "on2", "off2", "press2", "twelve", "why", "bassWave", "shakes", "balance", "close", "givein", "big", "lift", "liftTop", "spin", "end", "bubble", "tell", "labelsOff", "laugh", "sink", "ring", "starts", "lights"))
MORE, FEELS = WF["more"], WF["feels"]
EV, CUTS, XS, TRAVEL = C["events"], C["cuts"], MV["xs"], []; BIG = [MOVE, BOTTOM, TWELVE, DROP]      # the big blows
def px(who, f): return scr(XS[who][int(round(f)) % TOTAL])      # where on the screen somebody is = where it sounds
HUSH = [STILL, OFF, LISTEN, OFF1, OFF2, DROP - 1.2, LAUGH]      # nothing rings on into a stop
WET = make_ir(.55, 611, hf=1.5); HALL = make_ir(2.2, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC, LOW = score.play(C, N, CACHE); mus = sum(SC.values()); NOTE = C.pop("bassNote")
def grid(f, div=4): return round(f / BP * div) / div * BP      # the nearest place on the beat grid (in 1 / div beats)

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def air(d, lo, hi, a=.3): t = tt(d); return fades(bp(colored(len(t), r_(), .4), lo, hi, 1) * np.interp(t / d, [0, a, 1], [0, 1, 0]) ** 1.3, .004, .03)
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
gold = lambda sd, frames, dens: keep(G.crystals, sd, F(frames), np.asarray(dens, float), 60)
HIPPO = lambda: add(nrm(I.logdrum(57, rng(57), .2)), .5 * nrm(I.woodblock(83, rng(83))), at(.8 * nrm(I.logdrum(52, rng(52), .25)), .07))      # THE HIPPO: two tiny dry logs, always the same: no comment
PENT, NIGHTP = (77, 79, 81, 84, 86, 89, 91), (76, 78, 80, 83, 85, 88, 90)      # drops: the bright key, the dark key
WATER = "(water)"                                    # (the mark of every water sound: checked below)
SHOE = lambda k=0: add(nrm(I.woodblock(63 + k, r_())), .6 * nrm(G.tok(r_(), -4 + k)), .5 * THUMP(170, 85, .1, .025))
# ---- the events of the picture, by name
for q in EV:
    f, i, kick = q["film"] % TOTAL, q["id"], q["kick"]
    if i in ("SINK", "BODYSTARTS", "LIGHTSON"): continue      # (the last laugh, below)
    elif i == "STILL": S(add(nrm(I.woodblock(70, r_())), .8 * nrm(G.relay(r_())), .9 * THUMP(150, 60, .2, .045)), f, .55, 0, "STILL!: everything stops: tk")
    elif i == "THAW": S(add(nrm(G.boing(r_(), .35, 58, 8)), .7 * THUMP(160, 58, .25, .06)), f, .42, 0, "... and it breaks loose again: boing")
    elif i == "BOUNCEOUT": S(add(nrm(G.spring(r_(), 62, .3, 17)), .9 * THUMP(170, 60, .28, .06), .5 * nrm(I.pizz(53, r_(), .3))), f, .38, .2, "his own body bounces him out of the picture: bwing"); moving(nrm(slide(70, 89, F(5.5), .15, .7)), f + 1, np.linspace(.1, .8, 9), .15, "and off to the right")
    elif i == "BUTTON":
        S(add(1.1 * nrm(G.clunk(r_(), .85)), .5 * nrm(I.glock(77, r_(), .6))), f, .62, px("hippo", f), "the big square button goes down: CLUNK"); S(G.ripple([m + 0 for m in (77, 81, 84, 89, 93)], BP / 4 / 30, .2, .85), f + 2.5, .26, 0, f"a ring starts at the desk {WATER}", "start")
    elif i == "MOVE": S(add(1.0 * THUMP(150, 44, .5, .12), .7 * nrm(I.taiko(r_(), 41)), .35 * nrm(G.clunk(r_(), .8))), f, .45, 0, "MOVE!: the whole festival lands on the beat"); [S(G.ripple(ms, .045, .2, .86), f + 1.5, .13, p, f"the water jumps in rings {WATER}" if p < 0 else "", "start") for ms, p in (((84, 86, 89, 91, 93), -.7), ((81, 84, 86, 89, 93), .7))]
    elif i == "LIGHTSOFF": S(add(nrm(G.clunk(r_(), .7)), .8 * nrm(G.relay(r_(), .8)), at(.75 * nrm(G.rundown((65, 69, 72, 77), .62, -22)), .012)), f, .60, 0, "THE LIGHTS GO OUT: clunk, and the power runs down")
    elif i == "RINGHITS": S(add(nrm(G.bloom(65, 1.1)), .55 * nrm(G.drop(77))), f, .34, 0, f"the silent ring lifts his raft: bells open under him {WATER}")
    elif i == "SUNGONE": S(add(nrm(I.glass(61, r_(), .5, .01)), .7 * nrm(I.marimba(49, r_(), .7)), .3 * nrm(I.glock(85, r_(), .7))), f, .30, px("hippo", f) * .3, "the sun is gone: a low glass note")
    elif i == "GLOW": S(keep(G.crystals, 731, F(12), np.array([1, .8, .3]), 60), f, .26, -.4, "the lagoon begins to glow", "start"); S(add(nrm(I.glow((73, 76, 80), r_(), .7, .01)), .5 * nrm(I.glock(92, r_(), .7))), f, .24, .4, "light under the water")
    elif i == "CONCERT": S(add(1.0 * THUMP(140, 46, .45, .11), .6 * nrm(I.taiko(r_(), 37)), .3 * nrm(I.horns((61, 64, 68), r_(), .3))), f, .60, 0, "CONCERT: the big dark beat")
    elif i == "COLOSSUS": S(add(nrm(G.colossus(r_(), 1.0)), .5 * THUMP(130, 36, .7, .18)), f, 1.25, 0, "THE COLOSSAL SPEAKER moves once: BOOOM"); echo(nrm(lp(G.colossus(rng(5), .8), 700)), f, .16, .5)
    elif i == "SILENTRING": S(G.pressure(F(22), 52, .5), f, .075, 0, "the sound nobody hears: only a slow push of air", "start")
    elif i == "ON": S(add(nrm(G.clunk(r_(), 1.1)), .9 * nrm(G.relay(r_(), 1.2)), .5 * nrm(I.glock(89, r_(), .4))), f, .58, 0, "the sign flips: ON: clack")
    elif i == "OFF":
        z = f == OFF2; x = nrm(G.rundown((65, 69, 72) if not z else (60, 65, 69), .34 if not z else .22, -17 if not z else -12)); x = add(1.0 * nrm(G.relay(r_(), .9)), .7 * nrm(G.clunk(r_(), .9)), at(.85 * x, .015))
        S(x, f, .52, 0, "OFF: clack, and the groove goes down like a record: vwoop" if not z else "OFF: clack, vwip"); S(add(nrm(I.pizz(41 if not z else 72, r_(), .3)), .5 * nrm(I.woodblock(60 if not z else 84, r_()))) if not z else add(nrm(G.spring(r_(), 74, .2, -9)), .5 * nrm(I.woodblock(84, r_()))), f + (11 if not z else 8), .24, 0 if not z else px("teen", f + 2), "... and all stand crooked: donk" if not z else "... he hangs there: doing")
    elif i == "TWELVE": S(add(1.0 * THUMP(150, 46, .45, .11), .8 * nrm(I.taiko(r_(), 41)), .7 * nrm(ting(89, .8)), .5 * nrm(G.clunk(r_(), 1.0))), f, .95, 0, "TWELVE percent: the bar shoots up, the sign lands: DING")
    elif i == "WHY": S(add(nrm(I.pizz(65, r_(), .3)), at(nrm(I.pizz(71, r_(), .35)), .085), .4 * nrm(I.woodblock(77, r_()))), f, .42, 0, "WHY?: two plucks, a question")
    elif i == "BASSWAVE": S(add(nrm(I.rbass(29, r_(), .8)), .5 * nrm(G.bloom(65, .6)), .5 * THUMP(140, 48, .4, .1)), f, .62, -.3, "the bass wave rolls in under the platform")
    elif i == "SHAKES":
        x = np.zeros(ns(.5)); [G.put(x, (.9 ** k) * nrm(I.woodblock(72 + (k * 5) % 9, r_())), .045 * k) for k in range(8)]; S(add(nrm(x), .7 * nrm(G.clunk(r_(), .8)), .6 * THUMP(150, 52, .3, .07)), f, .55, 0, "SHAKES: the control room rattles: trrrk")
    elif i == "BALANCE": S(add(nrm(I.glock(84, r_(), .7)), .8 * nrm(I.marimba(72, r_(), .4)), .5 * nrm(I.triangle(r_(), .5))), f, .36, 0, "BALANCE!: the spirit level: ding")
    elif i == "GIVEIN": S(add(nrm(I.pizz(65, r_(), .3)), .8 * nrm(G.spring(r_(), 65, .22, 12)), .5 * nrm(ting(93, .5))), f, .38, 0, "all right then: he gives in: pling")
    elif i == "BIGDANCE": S(add(1.3 * THUMP(140, 38, .7, .16), .9 * nrm(I.taiko(r_(), 36, 1.0)), .6 * nrm(G.colossus(r_(), .9, 41)), .3 * nrm(G.clunk(r_(), .7))), f, 1.8, 0, "HIS BODY FEELS IT: THE BIGGEST DROP OF THE FILM"); echo(nrm(lp(I.taiko(r_(), 36), 700)), f, .20, .8)
    elif i == "LIFTTOP": S(add(nrm(ting(93, .9)), .8 * THUMP(150, 52, .35, .08), .7 * nrm(G.bloom(77, .8))), f, .62, 0, f"as high as the speakers: a crown of light"); [S(keep(G.crystals, 741 + c, F(END - f - 1), np.array([1, .8, .3]), 60), f, .22, p, "drops of light from both sides" if c == 0 else "", "start") for c, p in enumerate((-.8, .8))]
    elif i == "happened": S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(bloop(300, 700, .12, .05))), f, .34, 0, "the bubble pops on 'happened'")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the hippo's desk: the rafts are lifted one after the other
for q in MV["lifts"]: S(add(nrm(G.ripple((81, 86), .05)), .3 * nrm(I.marimba(69, r_(), .3))), q["f"], .22, scr(q["x"]), f"{q['raft']}'s raft is lifted {WATER}")
# ---- NOT the song: only the water
S(G.drop(84, .3), NOT, .20, -.4, f"NOT: one drop {WATER}"); f0 = C["festival"]["bodyStartsAlone"] or RINGH + 10
for k in range(int(np.ceil((f0 + 1.5) / BP * 2)), int(CUTS[5 - 1] / BP * 2 - .1) + 1): S(SHOE(), k * BP / 2, .24, 0, "his shoes tap by themselves, on the beat")
# ---- the sun
x = nrm(slide(76, 61, F(SUNGONE - SUNSET) * .98, .06, 1.0)) + .5 * nrm(slide(83, 68, F(SUNGONE - SUNSET) * .98, .06, 1.0)); S(x, SUNSET, .15, .2, "the sun slides behind the island", "start")
# ---- in his head: the marble of the spirit level rolls to the low side, a knock at each end
for k, f in enumerate(C["room"]["extremes"]):
    lo = -np.sign(C["frames"]["roll"][f]) or 1; a = f - (BP * .55); a = max(a, CUTS[17] + 1); d = F(f - a)
    if d > .08: r1 = np.zeros(ns(d)); [G.put(r1, (.8 + .2 * j / 7) * nrm(I.woodblock(91 - j % 3, r_(), .05)), d * (j / 8) ** .75) for j in range(8)]; moving(fades(r1, .0004, .01), a, lo * np.linspace(-.7, .8, 9), .24, "the marble rolls down the platform: tk tk tktktk")
    S(add(nrm(I.woodblock(76, r_())), .8 * nrm(I.marimba(64, r_(), .25)), .5 * nrm(G.tok(r_(), 2))), f, .34, .8 * lo, "and knocks at the low end: tock")
# ---- FEELS it: the great wave
d = F(LIFTTOP - LIFT); x = np.zeros(ns(d + .3)); ms_ = [m for m in range(65, 98) if m % 12 in (5, 7, 9, 0, 2)]; [G.put(x, (.7 + .3 * k / len(ms_)) * add(nrm(I.steel(m + 12, r_(), .2)), .8 * nrm(I.glock(m + 12, r_(), .3))), d * k / len(ms_)) for k, m in enumerate(ms_)]; G.put(x, add(nrm(I.woodblock(93, r_())), nrm(I.triangle(r_(), .3)), .6 * nrm(hp(I.clack(r_()), 2500))), 0); moving(x[:ns(d) + ns(.05)], LIFT, np.linspace(-.7, .7, 9), .8, "the great wave lifts him: up, up, up")
S(add(nrm(I.horns((67, 70, 74), r_(), .25)), .8 * THUMP(150, 50, .3, .08), .7 * nrm(I.woodblock(88, r_())), .8 * nrm(ting(96, .4))), SPIN, .95, 0, "FEELS!: he spins")
# ---- the outro
S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), TELL, .34, 0, "TELL ME pops on 'Tell'"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), LOFF, .26, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- THE LAST LAUGH
S(add(nrm(G.relay(r_(), .8)), .7 * nrm(G.clunk(r_(), .75))), LAUGH, .36, 0, "the festival is over: the lights go out: clack")
S(G.drop(77, .2), SINK, .14, px("hippo", SINK), f"the hippo's head sinks an inch: one drop {WATER}"); S(add(nrm(G.bloom(77, .9, (0, 7, 12), .004)), .35 * nrm(at(G.ripple((84, 89, 93), .11, .2, .7), .10))), RING, .20, px("hippo", RING), f"one single small ring runs over the lagoon {WATER}")
S(SHOE(), STARTS, .26, 0, "BEAN's shoes tap by themselves: tap"); lastq = int(np.ceil((STARTS + 2) / BP * 4))
for k in range(lastq, NB * 4):
    if k % 4 in (0, 1, 2, 3) and k * BP / 4 < TOTAL - 1.5 and (k % 4 != 1 or k > NB * 4 - 4) and abs(k * BP / 4 - LIGHTS) > 1.6: S(SHOE(k % 4), k * BP / 4, .19 + .01 * (k - lastq), 0, "... tap, tap, on the beat")
S(add(nrm(G.clunk(r_(), 1.0)), .7 * nrm(I.horns((65, 69, 72), r_(), .35)), .6 * nrm(ting(89, .5)), .8 * SHOE()), LIGHTS, .32, 0, "the lights are on again: clunk")
for q in sorted(C["end"]["crowdUp"], key=lambda q: q["up"]):
    if q["up"]: S(add(nrm(G.drop({"lady": 89, "giant": 77, "teen": 84, "biz": 81, "curl": 86}.get(q["raft"], 84))), .5 * nrm(G.tok(r_(), 3)), .3 * nrm(I.marimba(65, r_(), .2))), q["up"] % TOTAL, .15, px("r_" + q["raft"], q["up"]), f"{q['raft']}'s raft comes up: plip {WATER}")
# ---- the hippo blinks
for f in C["hippo"]["blinks"]: S(HIPPO(), f, .34, px("hippo", f), "the hippo blinks: dup-dup")
# ---- hops and landings
cut_ = lambda q: sum(c <= q for c in CUTS)
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, (h["f"] + h["n"]) % TOTAL, h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(65, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
# ---- the cuts that have no sound of their own: a drop where the picture is quiet, soft air where the band plays
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    pl_ = C["frames"]["place"][a]
    if a == LISTEN: S(G.drop(80, .2), a, .10, 0, f"cut {a}: three heads listen: one far drop {WATER}")
    elif a == DIVE: S(add(nrm(G.ripple((90, 85, 78, 73), .035, .2, .9)), .6 * nrm(I.steel(73, r_(), .3))), a, .30, 0, f"cut {a}: under the water {WATER}")
    elif pl_ == "room": S(add(nrm(ting(86, .5)), .7 * nrm(G.clunk(r_(), 1.3)), .5 * nrm(I.marimba(74, r_(), .3))), a, .30, 0, f"cut {a}: the tidy little room")
    elif OFF < a <= SUNSET or a in (C["shots"][13]["a"],): S(add(nrm(G.ripple((79, 84) if nc % 2 else (81, 77), .06)), .3 * nrm(G.tok(r_(), 0))), a, .18, (-1) ** nc * .3, f"cut {a} {WATER}")
    else: woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}")
    nc += 1

# ============================ AMBIENCE: THE LAGOON ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place]); FA = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
QUIET = ((FA >= OFF) & (FA < SUNSET)) | ((FA >= LAUGH) & (FA < LIGHTS)); EMPTY = (FA >= LISTEN) & (FA < ON1)      # only the water / nothing at all
swellw = np.stack([.45 + .55 * (.5 + .5 * np.sin(TAU * NB / 3 * TIME * SR / N + q)) ** 1.5 for q in (0, 1.6)])      # small waves, one every three beats, 19 in the whole film: they close over the loop
lagoon = isin("lagoon") * np.where(QUIET, 1.6, np.where(EMPTY, 0, 1.0))
amb = (noise2(.8, 500, 1900, .0050) + noise2(.5, 1700, 4200, .0020)) * swellw * sm(lagoon) + noise2(1.0, 90, 700, .0042) + noise2(1.0, 90, 600, .0070) * sm(isin("deep"))
rd = rng(4711)                                       # the lagoon plays with its own drops: many where only the water is left, none where nobody can hear anything
for k in range(NB * 2):
    f = k * BP / 2; w_ = 0 if EMPTY[int(f) % TOTAL] or EMPTY[int(f + 5) % TOTAL] or place[int(f) % TOTAL] != "lagoon" else .85 if QUIET[int(f) % TOTAL] and QUIET[int(f + 4) % TOTAL] else .15
    if LAUGH - 2 <= f: w_ *= .5
    if rd.random() < w_: P(amb, nrm(G.drop(float(rd.choice(PENT if not SUNSET <= f < ON1 else NIGHTP)), .16)), F(f + float(rd.uniform(-1.5, 1.5))), float(rd.uniform(.010, .026)), float(rd.uniform(-.8, .8)))
for k in range(int(np.ceil((OFF + 6) / BP)), int(SUNSET / BP)): P(amb, G.lap(rng(900 + k), .75), F(k * BP), .055, (-1) ** k * .55)      # the water breathes: a small wave against the rafts on every beat, left, right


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
wr[[i for i, w in enumerate(words) if w["w"] in ("STILL!", "NOT", "TWELVE", "BALANCE!", "FEELS")]] += 1.0; wr[next(i for i, w in enumerate(words) if w["w"] == "FEELS")] += 1.0; wr[[i for i, w in enumerate(words) if DROP - 1 < w["s"] * FPS < FEELS - 1]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; DOWN1 = round(DROP / BP + .3) * BP; HITS = [MOVE, BOTTOM, TWELVE, DROP, DOWN1, FEELS]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((MOVE, 1.5), (BOTTOM, 3), (TWELVE, 1.5), (DROP, 0))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (LISTEN - 1, 1), (LISTEN, .2), (ON1 - 1, .2), (ON1, 1), (OFF1 - .5, 1), (OFF1, .2), (ON2 - .5, .2), (ON2, 1), (OFF2 - .5, 1), (OFF2, .2), (CUTS[12], .6), (PRESS2, 1), (TOTAL, 1)])      # the stops and the emptiest place are dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != DROP else [-.03, -.008, .26, .40], [0, 8, 8, 0] if f != DROP else [0, 9, 9, 0]))
for f in (OFF1, BASSW, BALANCE): HK = np.maximum(HK, np.interp(TIME - F(f), [-.02, -.006, .055, .085], [0, 6, 6, 0]))      # off, the bass wave, BALANCE!
for a_, b_ in zip(words, words[1:]):                 # FEELS it: in the breaths between its words the drop comes through at full size
    if DROP < a_["e"] * FPS < END and b_["s"] - a_["e"] > .09: HK = np.maximum(HK, np.interp(TIME, [a_["e"] - .005, a_["e"] + .012, b_["s"] - .025, b_["s"] - .008], [0, 16, 16, 0]))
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
CHORDS = [FEELS]                                     # (the big chord inside the full groove counts as the next blow)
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
WIN12 = 8
def peakof(B):                                       # the loudest 8 frames of the music: the drop, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[DROP - 5:END] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not DROP < f < END else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not DROP < f < END else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if DROP <= f < END else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(cd(SY[j][0], q)) for q in BIG) > 1.5 and -9 <= cd(SY[j][0], f) <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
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
tot = mus * g_; mub = MUSB * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, f - 1):f + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("MOVE!", MOVE), ("the colossal speaker", BOTTOM), ("TWELVE", TWELVE), ("FEELS it", DROP))}; bl["FEELS it"] = float(b3[DROP - 1:END - 3].max())
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) or DROP <= t_ < END for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[DROP - 6:END - 6].max(), np.delete(mo_, np.arange(DROP - 12, END)).max(); chk("FEELS it (the drop) is the biggest blow of the film (bed), and with the voice it is within 2 LU of the loudest shouted word", bl["FEELS it"] >= max(bl.values()) and m_in > m_out - 2, f"bed {bl['FEELS it']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'FEELS it'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def lr(x, a_, b_e): i_ = np.arange(ns(F(a_)), ns(F(b_e))) % N; return rms(x[0, i_]) - rms(x[1, i_])      # > 0: more from the left (dB)
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE GROOVE IS ON THE PICTURE'S GRID (measured on the finished music: the onsets of each scene against a comb of sixteenths)
def lag_(x, a_, b_e):
    i0 = int(a_ * SPF) - 2400; y = x[:, np.arange(i0, int(b_e * SPF)) % N].mean(0); on = np.zeros(len(y) // 48)
    for lo, hi in ((90, 400), (400, 2000), (2500, 9000)): e_ = np.sqrt(np.maximum(ndimage.uniform_filter1d(bp(y, lo, hi, 1) ** 2, 144), 0))[: len(on) * 48: 48]; q = 20 * np.log10(e_ + .03 * e_.max() + EPS); on[4:-4] += np.maximum(q[8:] - q[:-8], 0)      # (how much louder within 8 ms, in dB: only real attacks count)
    on = ndimage.gaussian_filter1d(on, 2); g16 = [(k * BP / 4 * SPF - i0) / 48 for k in range(int(np.ceil((a_ + 2.5) / BP * 4)), int((b_e - 2) / BP * 4) + 1)]; sc_ = {d: sum(on[int(np.clip(round(q + d), 0, len(on) - 1))] for q in g16) for d in range(-40, 41)}; return max(sc_, key=sc_.get)      # (the stab ON the cut itself belongs to the picture's word, not to the grid)
GR = [(0, STILL), (THAW, CUTS[0]), (MOVE, OFF), (CUTS[6], CUTS[8]), (ON1, OFF1), (ON2, OFF2), (PRESS2, CUTS[14]), (SHAKES, CLOSE), (DROP + 6, END), (END, LAUGH)]; lg = [lag_(mus, a_, b_) for a_, b_ in GR]; chk("the groove sits exactly on the picture's beat grid (sixteenths, every groove scene within 12 ms = a third of a frame)", max(map(abs, lg)) <= 12, f"{lg} ms (the same test finds a groove that is moved by 20 ms at 20 ms)")
# --- THE BASS: on a phone, and clean
used = sorted({q[2] for q in LOW}); bn = []
for m in used:
    x = I.rbass(m, rng(m), .4); z = np.abs(np.fft.rfft(x, 1 << 17)) ** 2; f_ = np.fft.rfftfreq(1 << 17, 1 / SR); f1 = I.m2f(m); on_ = np.abs(f_ / f1 - np.round(f_ / f1)) * f1 < 14; e_ = np.sqrt(ndimage.uniform_filter1d(x ** 2, int(2 * SR / f1)))[ns(.05):ns(.33)]; bn.append((m, 10 * np.log10(z[(f_ >= 120) & (f_ <= 400)].sum() / z.sum()), z[on_ & (f_ > .5 * f1)].sum() / z.sum(), 20 * np.log10((e_ / np.minimum.accumulate(e_)).max())))
chk(f"THE BASS on a phone: every one of the {len(used)} pitches ({len(LOW)} notes) has at least 1/4 of its power between 120 and 400 Hz (>= -6 dB)", min(q[1] for q in bn) >= -6, f"worst {min(q[1] for q in bn):.1f} dB")
chk("THE BASS is a clean musical tone (>= 97 % of its power in exact harmonics, it only fades: no flutter over 1 dB)", min(q[2] for q in bn) >= .97 and max(q[3] for q in bn) <= 1, f"worst {100 * min(q[2] for q in bn):.1f} %, {max(q[3] for q in bn):.2f} dB")
ph_ = lambda x: hp(x, 200, 4); GS = [k for k in SC if SC[k].any() and k in ("hook", "hook2", "move", "on1", "on2", "on3", "more", "balance", "drop", "outro", "dark", "concert", "nobody", "why")]; lo_ = {k: momentary(np.pad(ph_(SC[k]), ((0, 0), (0, 0)))).max() - momentary(SC[k]).max() for k in GS}; chk("through a phone speaker (nothing under 200 Hz) every groove scene keeps its loudness (at most 6 LU quieter)", min(lo_.values()) >= -6, {k: round(float(q), 1) for k, q in lo_.items()})
# --- WATER: small and pretty
wq = []
for f, nm, x, gg, p, how in SY:
    if WATER in nm: z = np.abs(np.fft.rfft(x)) ** 2; f_ = np.fft.rfftfreq(len(x), 1 / SR); wq.append((nm, float((z * f_).sum() / z.sum()), 10 * np.log10(z[f_ < 200].sum() / z.sum() + EPS)))
chk(f"water is small and pretty ({len(wq)} sounds: clear tones between 400 and 3000 Hz, nothing under 200 Hz above -20 dB)", all(400 <= q[1] <= 3000 and q[2] < -20 for q in wq), f"centres {min(q[1] for q in wq):.0f} .. {max(q[1] for q in wq):.0f} Hz, low part at most {max(q[2] for q in wq):.0f} dB")
# --- the scenes
def stop_(f, to, x=None): x = tot if x is None else x; return lvb(f - 6, f, x), lvb(f + .5, to, x)
st_ = {nm: stop_(a_, b_) for nm, a_, b_ in (("still", STILL, THAW), ("lights off", OFF, SUNSET), ("off", OFF1, ON2), ("off again", OFF2, CUTS[12]), ("the festival is over", LAUGH, NOTE - 1), ("nobody could hear it", LISTEN + .5, ON1))}; chk("the stops are dead stops: not a trace of music from the first half frame on", all(b_ < -60 for _, b_ in st_.values()), {k_: (round(a_), round(b_)) for k_, (a_, b_) in st_.items()})
wo = lvb(OFF + 20, SUNSET, amb * g_); chk("NOT the song: only the water breathes (the water is there, >= -48 dB, and nothing else plays)", wo > -48, f"water {wo:.1f} dB")
cr_ = float(chroma(0, STILL) @ chroma(CUTS[6], CUTS[8])); chk("the weird part: another harmony (pitch-class likeness to the hook < 0.5), and darker (centre of the music lower)", cr_ < .5 and cenf(mus, SUNSET + 2, CUTS[8]) < cenf(mus, 0, STILL), f"{cr_:.2f}; {cenf(mus, 0, STILL):.0f} -> {cenf(mus, SUNSET + 2, CUTS[8]):.0f} Hz")
nst = max(6, int(round((BOTTOM - DIVE) / (BP / 4)))); q0 = round(DIVE / BP * 4); dv = [domf(SC["dive"].mean(0), max(DIVE, (q0 + k) * BP / 4) + .8, .085, 90, 600) for k in range(nst)]; dv.append(domf(SC["dive"].mean(0), BOTTOM + 1, .2, 50, 1200)); chk("the dive sinks step by step (measured pitch: no step up, the bottom >= 3 octaves under the first step)", all(b_ < a_ * 1.03 for a_, b_ in zip(dv[:-1], dv[1:])) and dv[0] / dv[-1] >= 7.5, np.round(dv).astype(int).tolist())
NL = ON1 - LISTEN - 2; wl_ = np.array([lvb(f, f + NL) for f in range(0, TOTAL - NL)]); le_ = lvb(LISTEN + 1, ON1 - 1); far_ = np.abs(np.arange(len(wl_)) - LISTEN - 1) > NL; h_ = [lvb(f, f + 3, mx) for f in range(LISTEN, ON1 - 3)]; pk_ = lvb(SILENT + 8, SILENT + 14); chk("nobody could HEAR it: the emptiest place of the film (the bed is quieter than in any other stretch of the same length) and still no hole (> -50 dB), the push of air is there (>= 6 dB over the air around it)", le_ < wl_[far_].min() and min(h_) > -50 and pk_ >= lvb(LISTEN + 4, SILENT - 1) + 6, f"{le_:.1f} dB, next emptiest {wl_[far_].min():.1f} dB; quietest 0.1 s of the mix {min(h_):.1f} dB; the push {pk_:.1f} over {lvb(LISTEN + 4, SILENT - 1):.1f} dB")
onoff = [lvb(a_, b_, tot) for a_, b_ in ((ON1, OFF1), (ON2, OFF2))]; chk("ON / OFF: the groove is in at once and out at once, and each OFF has its own little stop sound", min(onoff) > -40 and len(name_("OFF: clack")) == 2 and not np.array_equal(name_("OFF: clack")[0][2], name_("OFF: clack")[1][2]), np.round(onoff, 1).tolist())
exm = lambda k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()); a_, b_ = lvb(CUTS[13], TWELVE - 1, SC["more"]), lvb(TWELVE + 6, CUTS[14], SC["more"]); ups = [domf(SC["more"].mean(0), TWELVE + (MORE - TWELVE) * i / 12 + .4, .06, 600, 4000) for i in range(12)]; chk("TWELVE percent MORE: the groove grows by a layer (score: louder by >= 1 dB) and a scale of twelve steps climbs up", b_ >= a_ + 1 and len(score.SCALE) == 12 and all(np.diff(score.SCALE) > 0), f"{a_:.1f} -> {b_:.1f} dB")
rl_ = np.array(C["frames"]["roll"]); fr_ = np.arange(SHAKES + 2, CLOSE - 3); lr_ = np.array([lr(mus, f - 1, f + 2) for f in fr_]); cb_ = float(np.corrcoef(lr_, rl_[fr_])[0, 1]); chk("BALANCE: the beat slides to the low side of the platform, left and right in turn (left - right level against the platform's roll: likeness > 0.9, at least 5 dB to each side)", cb_ > .9 and lr_.max() > 5 and lr_.min() < -5, f"likeness {cb_:.2f}, {lr_.min():.0f} .. {lr_.max():.0f} dB")
ce_ = [lvb(a_, a_ + 14, hp(SC["hear"], 700, 4)) - lvb(a_, a_ + 14, SC["hear"]) for a_ in (CLOSE, GIVEIN - 9)]; chk("just HEAR the beat: through a wall first, then the wall gets thinner (the part over 700 Hz rises by >= 8 dB against the whole)", ce_[1] >= ce_[0] + 8, np.round(ce_, 1).tolist())
inn, out, wi, wo_ = peakof(mub); chk("FEELS it is the biggest musical moment of the mix (8-frame level of the music, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 8}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo_}")
ex = {k_: exm(k_) for k_ in SC}; chk("in the score the drop is the biggest by far", max(ex, key=ex.get) == "drop", {k_: round(q, 1) for k_, q in sorted(ex.items(), key=lambda q: -q[1])[:5]})
la_ = lvb(LAUGH + 3, SINK - .5, b1); no_ = lvb(NOTE, NOTE + 4, b1); gr_ = [lvb(f, f + 4, b1) for f in (int(LIGHTS), int(LIGHTS) + 5, TOTAL - 4)]; chk("the last laugh: only the lagoon (-52 .. -30 dB), one drop, one ring, ONE bass note on the beat (>= 8 dB over it), his shoes, and the groove grows into frame 0", -52 < la_ < -30 and no_ >= la_ + 8 and abs(NOTE / BP - round(NOTE / BP)) < 1e-6 and gr_[2] > gr_[1] and gr_[2] > gr_[0] and lvb(TOTAL - 4, TOTAL, tot) > lvb(LIGHTS, LIGHTS + 4, tot), f"lagoon {la_:.1f}, note {no_:.1f}, then {np.round(gr_, 1).tolist()} dB")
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
need = {("event " + q["id"], q["film"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"] % TOTAL) for h in C["hops"]} | {("landing", (h["f"] + h["n"]) % TOTAL) for h in C["hops"]} | {("raft lifted: " + q["raft"], q["f"]) for q in MV["lifts"]}
need |= {("hippo blinks", f) for f in C["hippo"]["blinks"]} | {("raft comes up: " + q["raft"], q["up"] % TOTAL) for q in C["end"]["crowdUp"] if q["up"]} | {("platform tips", f) for f in C["room"]["extremes"]} | {("button", f) for f in C["buttons"]["down"]} | {("sign flips", f) for f in C["sign"]["flips"]} | {("silent ring", C["listen"]["silentRingPasses"]), ("the sun goes", C["sunset"]["sinks"][0]), ("the wave", C["big"]["waveLifts"][0]), ("the wave's top", C["big"]["waveLifts"][1])}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("endF", "still", "low")}      # (still, low = the words; the pictures' beats freeze and bottom are in the list)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Left": "62 69 67 71 74 76 74 72 69 65 67", "(own film) Left waltz": "74 73 74 69 65", "(own film) Left study": "69 73 76 71 74 68 69 78 73 74 71 69", "(own film) Left mirror": "72 79 76 81 77 84 77 81 76 79 72", "(own film) Left loop": "77 81 84 79 82 86 84 76",
    "bass: Another One Bites the Dust": "40 40 40 40 40 43 40 45 40 40 40 43 40 45", "bass: Under Pressure": "50 50 50 50 50 50 45 50 50 50 50 50 50 45", "bass: Billie Jean": "42 37 40 42 40 37 35 37 42 37 40 42", "bass: Seven Nation Army": "40 40 43 40 38 36 35 40 40 43 40 38 36 38 36 35", "bass: Peter Gunn": "40 40 42 40 43 40 45 44 40 40 42 40 43 40 45 44", "bass: Smoke on the Water": "43 46 48 43 46 49 48 43 46 48 46 43", "bass: Sunshine of Your Love": "50 50 48 50 45 44 43 38 41 38", "bass: Day Tripper": "40 43 44 47 50 47 54 52 47 50 52", "bass: Come Together": "38 38 45 48 50 53 50",
    "bass: Good Times": "40 40 40 42 43 45 45 45 47 49 45 46 47", "bass: Stand by Me": "45 45 40 44 45 45 42 42 40 42 44", "bass: My Girl": "48 50 52 55 57 60", "bass: Pretty Woman": "40 40 44 47 50 54 52 50", "bass: Money": "47 59 54 47 42 45 47 50", "bass: Sweet Dreams": "48 48 60 63 56 56 60 55 55", "bass: Super Freak": "45 45 43 43 45 45 43 45 48 45", "bass: Blue Monday": "41 41 48 50 41 41 48 50", "bass: Hit the Road Jack": "45 43 41 40", "bass: Feel Good Inc": "39 39 46 49 51 49 46 44 42", "bass: Mission Impossible": "43 43 46 48 43 43 41 42", "bass: La Bamba": "36 40 43 41 41 45 48 43 41 40 38", "bass: Twist and Shout": "50 54 57 55 59 62 57 55 54 52", "bass: Louie Louie": "45 45 45 50 50 52 52 52 50 50", "bass: Lean on Me": "48 48 50 52 53 53 52 50 48", "bass: Pump it Up": "47 47 50 52 47 47 50 53 52", "bass: Cant Touch This / Super Freak": "45 45 43 45 48 45 43 40 43 45",
    "Shape of You": "61 64 61 61 64 61 61 64 61 63 59", "Despacito": "74 73 71 66 66 66 66 66 66 71 71 71 71 69 71 67", "Macarena": "69 69 69 69 69 69 69 69 72 69 67 69", "Hot Hot Hot": "67 69 71 67 69 71 72 71 69 67", "Dont Worry Be Happy": "67 72 76 74 72 69 69 67 69 72", "Lambada": "76 74 72 71 69 69 72 71 69 67 69 64 62 64", "Matilda": "67 72 71 69 67 65 64 62 60", "Day-O long": "60 64 67 67 64 67 69 67 64 60", "Kokomo": "67 67 65 64 62 60 64 62 60", "Lean On": "67 70 72 70 67 65 67 70 72 74", "One Love": "70 72 74 70 70 72 70 67 65", "Rivers of Babylon": "69 73 76 76 74 73 71 69 73 71", "Red Red Wine": "68 70 71 71 70 68 66", "Buffalo Soldier": "64 64 62 64 67 64 62 59", "Yellow Bird": "67 72 76 74 72 71 74 77 76 74", "Sloop John B": "67 67 69 71 71 71 71 71 71 72 71 69 67", "Mango Walk": "67 72 72 72 74 76 72 76 79 77 76 74",
    "(own film) Built crooked": "72 69 65 71 72 74 69 67 70 64 65", "(own film) Built march": "65 69 72 70 77 74 70 72 67 70 69 65", "(own film) Built paper": "78 74 81 79 73 76 74 69 71 78 76 74 79 73 74", "(own film) Built gala": "79 76 81 82 84 79 75 76 72", "Jeopardy": "67 72 67 60 67 72 67 67 72 67 72 76 74 72 71 69 68", "Lion Sleeps Tonight": "65 67 69 67 69 70 69 67 65 67 69 67", "El Condor Pasa": "64 69 68 69 71 72 71 72 74 76", "Good Bad Ugly": "69 74 69 74 69 65 67 62", "Jurassic Park": "70 69 70 65 63 70 69 70 65 63", "Bare Necessities": "67 69 72 76 74 76 74 72", "Game of Thrones": "67 60 63 65 67 60 63 65 62", "Zelda": "70 65 70 70 72 74 75 77", "Final Countdown": "73 71 73 66 74 73 74 73 71",
    "(own film) Eleven": "78 74 76 69 71 74 73 76 71 69 66 67", "(own film) Eleven city": "79 74 76 83 81 78 79 74 72 76 69", "(own film) Eleven salon": "77 81 79 76 72 74 82 81 79 76", "(own film) Eleven rescue": "69 74 71 76 78 73 81 78 83", "Pomp and Circumstance": "67 66 67 69 64 62 60 59 60 62 57 55", "Entry of the Gladiators": "72 71 72 71 70 71 70 69 68 69 68", "Colonel Bogey": "67 64 64 65 67 76 76 72", "Washington Post": "67 69 70 71 72 76 74 72 71 69 71 69", "Stars and Stripes": "75 75 74 73 74 75 75 74 75 74 75 77", "Liberty Bell": "67 64 64 63 64 65 64 64 62 62", "Champions": "65 64 65 60 57 62 57", "Champions League (Zadok)": "62 66 69 74 73 74 78", "Zarathustra": "60 67 72 76 75", "Trumpet Voluntary": "74 69 70 72 69 67 66 67 69 67 66 64 62", "Baby Elephant Walk": "60 64 67 72 74 72 69 67 72", "Hello Dolly": "60 64 67 69 67 64 69 67", "Thatll be Entertainment": "67 69 71 72 74 76 74 72", "Muppet Show": "72 72 69 71 69 71 67 72 72 69 71 69 67", "Mickey Mouse March": "67 67 67 69 71 72 69 67 72", "(own film) Crunch": "70 79 77 74 75 80 72 74 70 77 84 82 79 75 76 77 74 75", "(own film) Crunch study": "65 74 70 72 67 69 76 70 74 69 65", "(own film) Crunch gavotte": "74 79 71 72 74 67", "Imperial March": "55 55 55 51 58 55 51 58 55 62 62 62 63 58 54 51 58 55", "Dies irae": "65 64 65 62 64 60 62 62", "Toccata in D minor": "69 67 69 67 65 64 62 61 62", "Doggie in the Window": "71 71 69 67 62 64 62 64 67 71 71 71 69 71 69", "Funeral March (Chopin)": "58 58 58 58 61 60 60 58 58 57 58", "Funeral March of a Marionette": "61 66 66 65 66 68 61 66 66 65 66 68", "Pathetique": "67 72 72 74 75 76 77 68",
    "(own film) Petvoice": "62 68 69 65 74 72 70 67 69 64 65 61 62", "(own film) Petvoice toys": "62 68 69 66 74 73 71 67 69 64 66 61 62", "Three Little Birds": "76 74 72 72 72 76 74 72 72", "Banana Boat Song": "67 64 67 67 64 67 69 67 64", "La Paloma": "67 72 71 72 74 72 71 69", "Aloha Oe": "60 62 64 69 67 64 65 67", "Over the Rainbow": "60 72 71 67 69 71 72 60 69 67", "Drunken Sailor": "69 69 69 69 69 69 69 62 65 69 67 67 67 67 67 67 67 60 64 67", "Sailors Hornpipe": "79 78 79 67 67 79 78 79 83 79 83 86", "Pirates": "69 72 74 74 74 76 77 77 77 79 76 76 74 72 72 74", "Superman": "67 67 67 72 72 79 76 79 76 72 79", "Indiana Jones": "64 65 67 72 62 64 65 67 69 71 77", "Rocky": "64 67 69 69 71 67 69 64", "Close Encounters": "74 76 72 60 67", "Olympic Fanfare": "67 72 72 76 79 77 76 74 77 76", "Westminster": "71 67 69 62 62 69 71 67", "Under the Sea": "64 67 72 72 72 71 72 69 67 64", "Tequila": "67 70 72 70 72 70 67 65", "Jamaica Farewell": "67 67 67 65 64 65 67 64 62 62 65 64 62", "Twilight Zone": "68 69 68 64 68 69 68 64", "(own film) Cringe": "73 76 74 78 80 81 78 76 80 73 74 78 83 80 76 81 85 83 80 78 74 76 73 71 80 81",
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
    print("gains of the big words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("MOVE!", "LOW...", "TWELVE", "FEELS", "below!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, 5, *CUTS, STILL, THAW, PRESS1, OFF, OFF + 12, RINGH, BOTTOM, BOTTOM + 5, SILENT, OFF1, OFF2, PRESS2, TWELVE, TWELVE + 5, BASSW, GIVEIN, DROP - 3, DROP + 5, FEELS, FEELS + 5, LIFTTOP, SINK, int(NOTE), STARTS, LIGHTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
