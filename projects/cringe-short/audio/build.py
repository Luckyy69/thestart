# Sound for "Cringe" (WHY YOUR BRAIN REPLAYS CRINGE), Bean Stories: 828 frames @ 30 fps, 1324800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture on every build: `node out/cringe/cues.mjs` (beats, events, cuts, lamps ...) + moves.mjs (hops, blinks, owl, eyes, thoughts ...) + voice/words.json.
# MUSIC: one tune, the GARDEN PARTY: an over-elegant little dance in A (fiddle + small flute in octaves with far too many ornaments, harpsichord, plucked bass, triangle, tambourine).
#   THE HOOK = it plays, he slips: the band wobbles like a bent record ... silence ... THE CAKE: one huge soft splat, lumps, one last plate that rolls to rest. The spotlight = a thin shivering cluster.
#   EVERY REPLAY = the real hook (tune and splat) is dragged backwards under the needle, exactly as fast as the picture on the screen runs back; forwards it plays out of a tiny loudspeaker.
#   THE BED = the same tune on a tired music box that cannot find its end; it runs down ... and stops one note too early.   THE SHOW = a cheesy fanfare (organ, brass, ba-dum), cut dead.
#   "Now the weird part" = no beat: C minor on wet glasses, the moon climbs.   THE STUDY = a sneaky clarinet; the shirt: ta-daa ... wah, wah.   HALF = a mock-grand organ, one lamp per step;
#   "but" = cut; clack, clack, clack; QUARTER = one small clean chord.   THE THOUGHTS = three tiny characters (flute = hair, bassoon = nose, xylophone = shoes), then all of them at once: a round.
#   "that moment" = the tune as a giant in A minor.   THE TRUTH = the party again, busy with itself.   SAW it = everybody, warm and wide: the biggest music of the film. The outro = the tune at peace.
#   THE LAST LAUGH = nearly nothing: a blind, a projector, a very small splat in slow motion, one tk. The tape runs back, the tiny loudspeaker grows ... and is the hook.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it.
# Everything is built on a CIRCULAR time line (827 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from scipy.interpolate import PchipInterpolator
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter, modal)
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide, squeak

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/cringe-short/audio"); os.makedirs(OUT, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/cringe/cues.mjs")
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
        rj = rng(int(JIT)); keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {828}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, 828)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "seat", "gain", "high", "who", "w", "id") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "study"): c[k] = mv(c[k])
        m = mv(m)
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/cringe-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (828, 1324800, 64, 48000)
R = np.random.default_rng(20270223); r_ = lambda: rng(int(R.integers(1 << 30)))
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
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"): SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(ndimage.uniform_filter1d(x ** 2, ns(0.06))) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
SLIP, CR1, SL1, STARE, SPOT, SHRINK, INTH, BRAIN, REW, RWD, PLAY, CR2, SL2, BED, SHOW, QUIET, ASLEEP, PEEK, WEIRD, MOON, SILVER, STUDY, WEAR, DREAM, HALF, NOTICED, REAL, QUART, HAIR, NOSE, SHOES, CROWD, THEM, RECAP, SHAME, TRUTH, CR3, TRUTH2, SAW, GLANCE, SLO, SLG, END, BUB, TELL, LAB, LAUGH, DROP, LAND, FLAT, BACK, RUN, GROW = (BT[k] for k in
    ("slip", "crash1", "sliceOn1", "stare", "spot", "shrink", "inThought", "brain", "rewind", "rewound", "play", "crash2", "sliceOn2", "bed", "show", "quiet", "asleep", "peek", "weird", "moon", "silver", "study", "wear", "dream", "half", "noticed", "real", "quarter", "hair", "nose", "shoes", "crowd", "themselves", "recap", "shame", "truth", "crash3", "truth2", "saw", "glance", "sliceOff", "sliceGone", "end", "bubble", "tell", "labelsOff", "laugh", "screenDrop", "screenLand", "flat", "back", "runUp", "grow"))
EV = C["events"]; ST = C["study"]; FALL = ST["screenFalls"]; SHIRT = next((e["f"] for e in EV if e["id"] == "TSHIRT"), BT["tshirt"] + 2); SIGN = next((e["f"] for e in EV if e["id"] == "showsign"), SHOW + 2)
LAMPS = sorted((q["on"][0], q["seat"]) for q in ST["lampsOn"] if q["on"]); CLACKS = [e["f"] for e in EV if e["id"] == "clack"]; HOPM = [h for h in MV["people"] if h["who"] == "mini" and h["f"] >= SHOW]
HUSH = CR1 - 2.6                                     # the band is gone, everything holds its breath, the cake leans

# ============================ THE MUSIC ============================ (key A)
CH = {"A": (45, (9, 1, 4)), "C#m": (44, (1, 4, 8)), "Bm": (47, (11, 2, 6)), "E": (40, (4, 8, 11)), "E7": (40, (4, 8, 11, 2)), "D": (38, (2, 6, 9))}
# the tune (beat, midi, beats): tested below against well-known ones and the last films. A little curtsy up, a hop down, a turn ... it cannot walk past a note without decorating it
TUNE = [(-1.25, 73, .25), (-1, 76, .25), (-.75, 74, .25), (-.5, 78, .25), (-.25, 80, .25), (0, 81, .5), (.5, 78, .25), (.75, 76, .25), (1, 80, .5), (1.5, 73, .45), (2, 74, .25), (2.25, 78, .25), (2.5, 83, .5), (3, 80, .25), (3.25, 76, .25), (3.5, 81, .45),
        (4, 85, .5), (4.5, 83, .25), (4.75, 80, .25), (5, 78, .5), (5.5, 74, .45), (6, 76, .25), (6.25, 73, .25), (6.5, 71, .25), (6.75, 80, .25), (7, 81, .8)]
HARM = [(-9, "E7"), (0, "A"), (1, "C#m"), (2, "Bm"), (3, "E"), (3.5, "A"), (4.5, "E"), (5, "D"), (6, "A"), (6.5, "E7"), (7, "A")]
OUTT = [q for q in TUNE if 0 <= q[0] < 4] + [(4, 76, .25), (4.25, 73, .25), (4.5, 71, .25), (4.75, 80, .25), (5, 81, .8)]
OUTH = [(0, "A"), (1, "C#m"), (2, "Bm"), (3, "E"), (3.5, "A"), (4.5, "E7"), (5, "A")]
def near(pcs, lo): return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]
def up_(m): return m + next(k for k in (1, 2) if (m + k) % 12 in (9, 11, 1, 2, 4, 6, 8))      # the next note of the scale
def sect(buf, a, b, fn, fi=.3, fo=.6):               # one scene: whatever plays in it starts and stops with it (frames, may run over the loop point)
    x = bus(); fn(x); u = (FR - a) % TOTAL; buf += x * (np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1))
def orn(fn, m, d):                                    # a mordent: the note, its neighbour, the note
    a, b = fn(m, .045), fn(up_(m), .045); y = np.zeros(ns(.08) + ns(d)); G.put(y, a, 0); G.put(y, b, .038); G.put(y, fn(m, d), .076); return y
def party(b, a, b0, b1, bp_=BP, tune=TUNE, harm=HARM, g=1.0, lead=1.0, rhythm=1.0, orna=True, soft=False):
    T_ = lambda q: F(a + q * bp_); s_ = F(bp_)
    for q, m, d in tune:
        if not b0 <= q < b1 - .02: continue
        L = max(d * s_ * .92, .09); fd = lambda m_, d_: nrm(I.fiddle(m_, r_(), d_, .02 if d_ < .15 else .03)); rc = lambda m_, d_: nrm(I.recorder(m_ + 12, r_(), d_)); o_ = orna and d >= .45
        P(b, orn(fd, m, L) if o_ else fd(m, L), T_(q), .115 * g * lead * (.6 if soft else 1), -.22); P(b, orn(rc, m, L) if o_ else rc(m, L), T_(q), .060 * g * lead, .28); P(b, nrm(I.harpsi(m, r_(), L)), T_(q), .050 * g * lead, .05)
        if soft: P(b, nrm(I.musicbox(m + 12, r_(), 1.0)), T_(q), .050 * g, .1)
    for i in range(int(np.ceil(b0 * 4 - .01)), int(np.ceil(b1 * 4 - .01))):
        q = i / 4; ro, pcs = CH[[c for k, c in harm if q >= k - .01][-1]]; s = i % 8
        if s in (0, 4): P(b, nrm(I.dbass(ro if s == 0 else ro + (7 if ro < 42 else -5), r_(), .34)), T_(q), .20 * g * rhythm, -.05)
        if s in (2, 6): [P(b, nrm(I.harpsi(m, r_(), .10)), T_(q) + .006 * k, .040 * g * rhythm, .35) for k, m in enumerate(near(pcs, 57)[:4])]
        if s in (3, 7): P(b, nrm(I.harpsi(near(pcs, 69)[1], r_(), .07)), T_(q), .030 * g * rhythm, .35)
        if s in (2, 6): P(b, nrm(I.tamb(r_())), T_(q), .022 * g * rhythm, -.45)
        elif not soft: P(b, nrm(I.tamb(r_(), .05)), T_(q), .008 * g * rhythm, -.45)
        if i % 16 == 0 or (i % 16 == 10 and not soft): P(b, nrm(I.triangle(r_())), T_(q), .020 * g * rhythm, .55)
mus = bus()                                          # ---- the party band
BR = max(3.0, (SAW - TRUTH) / BP) ; BPT = (SAW - TRUTH) / 3.0
hook = bus(); sect(hook, TOTAL - 17.2 - TOTAL, HUSH, lambda b: party(b, 0, -1.25, 1.7), .1, .4)
# he slips: the whole band bends like a record under a thumb
wn = ns(F(HUSH - SLIP)); u = np.arange(wn) / wn; tw = np.arange(wn) / SR; warp = .0065 * np.sin(TAU * np.cumsum(5.2 + 4 * u) / SR) * u ** .7 - .030 * u ** 3; i0 = ns(F(SLIP)); seg = np.stack([np.interp(i0 + np.arange(wn) + warp * SR, np.arange(N), hook[c]) for c in range(2)]); hook[:, i0:i0 + wn] = seg
sect(mus, TRUTH, SAW - .8, lambda b: party(b, TRUTH, 0, 3, BPT, g=1.05))
sect(mus, END - .2, LAUGH - .5, lambda b: party(b, END, 0, 5.9, tune=OUTT, harm=OUTH, g=.72, lead=.85, rhythm=.75, soft=True), .2, 2)
sect(mus, CR2 - 5, CR2 - 1.6, lambda b: party(b, CR2 - CR1, 1, 1.7, g=1.0), .3, .4)      # AGAIN: two beats' worth of happy ignorance
mus += hook; WET = make_ir(.6, 611, hf=1.5); HALL = make_ir(1.9, 623, hf=.9, pre=.03)
mus = mus + .09 * circ(lambda z: convolve_st(z, WET), hp(mus, 300)) * envf([(0, 1), (HUSH, 1), (HUSH + .8, 0), (CR2 - 6, 0), (CR2 - 5, 1), (CR2 - 1.6, 1), (CR2 - 1, 0), (TRUTH - 1, 0), (TRUTH, 1), (TOTAL, 1)])
full = np.concatenate([mus[:, :ns(F(HUSH - 1))], mus[:, ns(F(TRUTH)):ns(F(LAUGH - 4))]], 1); mus *= 10 ** ((-17.0 - integrated(full)) / 20)

# ============================ COLOURS: every scene has its own little band ============================
mus2, big = bus(), bus()
def M(b, x, f, g, p=0.0): P(b, nrm(x), F(f), g, p)
def cpad(b, ms, f0, f1, g, warm=900, att=.4, rel=.4):
    x = I.pad(ms, max(F(f1 - f0) - rel, .1), r_(), min(att, max(F(f1 - f0), .1) * .4), rel, warm); P(b, x / np.abs(x).max(), F(f0), g)
def box(b, notes, a, bp_, g=1.0, stop=1e9):           # the sleepless music box: (beat, midi), the spring drags a little
    for q, m in notes:
        if a + q * bp_ < stop: M(b, I.musicbox(m, r_(), 1.2, -.10 + .10 * np.sin(q * 1.9)), a + q * bp_, .045 * g, .15); M(b, I.musicbox(m - 12, r_(), .9), a + q * bp_, .014 * g, -.2)
def shiver(b, ms, f0, f1, g, rate=13):                 # the whole world stares: thin tremolo strings, no vibrato, no mercy
    d = F(f1 - f0); t = tt(d); q = np.arange(len(t)) / SR
    for i, m in enumerate(ms): x = nrm(I.fiddle(m, r_(), d, .05, .02))[:len(t)]; x = np.pad(x, (0, len(t) - len(x))); M(b, x * (.35 + .65 * np.abs(np.sin(np.pi * rate * q + i))) * np.interp(q / d, [0, .15, 1], [.3, 1, .8]), f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
BOX = [(q, m) for q, m, _ in TUNE if q >= 0]
sect(mus2, SPOT, SHRINK, lambda b: (shiver(b, (64, 65, 70, 76), SPOT, SHRINK, .035), M(b, I.timp(33, r_(), .8), SPOT, .16)))
# THE BED, first time: far away, the tune cannot let go
sect(mus2, INTH, BRAIN, lambda b: (box(b, BOX, INTH + 1, BP * 1.05), cpad(b, (45, 52, 60), INTH, BRAIN, .014, 500)), .3, 1.5)
# THE NIGHT SHIFT: a silly little machine room waltzing to itself until PLAY
def night(b):
    for i, f in enumerate(np.arange(BRAIN, PLAY - 1, BP / 4)): M(b, I.pizz((38, 50, 45, 50)[i % 4], r_(), .16), f, .10, -.2); M(b, G.tock(r_(), (1500, 1100)[i % 2], .05), f, .022, .4)
sect(mus2, BRAIN, PLAY - .5, night)
sect(mus2, SPOT - CR1 + CR2 + 5, BED, lambda b: (shiver(b, (65, 66, 71, 77), CR2 + 8, BED, .035), M(b, I.timp(32, r_(), .8), CR2 + 22, .10)), 3)
# THE BED, second time: wide awake: always the same five notes, a clock
STUCK = [(0, 81), (.5, 78), (.75, 76), (1, 80), (1.5, 81), (2, 78), (2.25, 76), (2.5, 80)]
sect(mus2, BED, SHOW, lambda b: (box(b, STUCK, BED, BP * .92), cpad(b, (42, 49, 57), BED, SHOW, .015, 480), [M(b, G.tock(r_(), (820, 640)[i % 2], .06), f, .040, -.5) for i, f in enumerate(np.arange(BED + BP / 2, SHOW - 2, BP / 2))]), .3, .5)
# THE SHOW: BEST OF CRINGE. A cheesy fanfare in B flat on his own hops, a drum roll of light bulbs, ba-dum ... and dead
def show(b):
    h2, h3 = (HOPM[-1]["f"], min(HOPM[-1]["land"] or QUIET - 2, QUIET - 2)) if HOPM else (SHOW + 13, SHOW + 22); hs = [(SIGN, (58, 65, 70, 74), .20), *[(SIGN + (h2 - SIGN) * k, m, .10) for k, m in ((.36, (58, 65, 70, 77)), (.58, (58, 67, 70, 77)), (.79, (60, 65, 69, 77)))], (h2, (58, 67, 75, 79), .24), ((h2 + h3) / 2, (57, 65, 72, 81), .13), (h3 - .3, (58, 65, 74, 82), .5)]
    for f, ms, d in hs:
        for i, m in enumerate(ms): M(b, add(nrm(I.brass(m, r_(), d + .05, 1.3)), .75 * nrm(I.organ(m + 12, r_(), d + .04))), f, .105, -.5 + .33 * i)
        M(b, I.dbass(34 if f != h2 else 39, r_(), .25), f, .17); M(b, I.snare(r_()), f, .05, .2)
    for i, f in enumerate(np.arange(SHOW + .2, h2, 1.0)): M(b, I.snare(r_(), .05), f, .016 + .002 * i, .25)
    for i, f in enumerate(np.arange(SIGN, h3, BP / 4)): M(b, I.glock((94, 98, 101, 106)[i % 4], r_(), .25), f, .022, (-.6, .6)[i % 2])
    M(b, lp(I.cymbal(r_(), .5), 8500), h3 - .3, .10, .4)
sect(mus2, SHOW, QUIET, show, .2, .35)
# THE BED, third time: the box runs down, slower and slower ... and stops one note too early
RUND = [(0, 85), (.5, 83), (.8, 80), (1.2, 78), (1.8, 74), (2.7, 76)]
k_ = (ASLEEP + 1 - QUIET) / 2.7; sect(mus2, QUIET + 1, WEIRD - .5, lambda b: (box(b, RUND, QUIET + 4.5, k_, .8, PEEK - 1), cpad(b, (45, 52, 57), QUIET + 4, WEIRD, .012, 400, .3, .2)), .5, 1)
# NOW THE WEIRD PART: no beat, no A major: C minor on wet glasses; the moon climbs out of its cloud
def weird(b):
    cpad(b, (24, 36, 51, 58), WEIRD, WF["part"] + 4, .10, 420, .04, .4); cpad(b, (32, 44, 51, 60), WF["part"], STUDY, .10, 420, .25, .25)
    for ms, f0, f1 in (((58, 63, 67, 72), WEIRD, WF["part"] + 5), ((60, 63, 67, 72, 79), WF["part"], STUDY)): [M(b, I.glass(m, r_(), F(f1 - f0) - .1, .10), f0 + .5 * i, .046, -.7 + .4 * i) for i, m in enumerate(ms)]
    ar = (72, 75, 79, 82, 84, 87, 91, 94, 96)
    for i, m in enumerate(ar): M(b, add(nrm(I.glass(m, r_(), .35, .02)), .5 * nrm(I.glock(m, r_(), .7))), MOON + (SILVER - MOON) * i / (len(ar) - 1), .038, -.6 + .15 * i)
sect(mus2, WEIRD, STUDY, weird, .2, .8)
# THE STUDY: somebody walks in who would rather not
def study(b):
    for i, f in enumerate(np.arange(STUDY, WEAR - 1, BP / 2)):
        M(b, I.dbass((38, 45, 36, 43, 34, 41, 33, 45)[i % 8], r_(), .25), f, .17, -.1)
        if i % 2: [M(b, I.pizz(m, r_(), .16), f, .045, .35) for m in ((57, 60, 65), (55, 60, 64), (53, 58, 62), (52, 55, 61))[i // 2 % 4]]
        M(b, I.tamb(r_(), .05), f + BP / 4, .010, .5)
    for q, m, d in ((0, 62, .4), (.5, 69, .2), (.75, 68, .2), (1, 69, .6), (2, 72, .2), (2.25, 71, .2), (2.5, 67, .4), (3, 65, .2), (3.25, 64, .2), (3.5, 61, .4)):
        if STUDY + q * BP < WEAR - 4: M(b, I.clarinet(m, r_(), F(d * BP)), STUDY + q * BP, .085, -.2)
sect(mus2, STUDY, WEAR, study, .2, .5)
def creep(b):                                         # what is behind that screen? on tiptoe, half a step at a time
    fs = np.arange(WEAR, FALL - 1, BP / 4)
    for i, f in enumerate(fs): m = 50 + i // 2 + (7 if i % 2 else 0); M(b, I.pizz(m, r_(), .14), f, .07 + .004 * i, (-.3, .3)[i % 2]); i % 4 == 0 and M(b, I.dbass(m - 12, r_(), .2), f, .14)
    shiver(b, (69, 70), WEAR + 8, FALL, .016)
sect(mus2, WEAR, FALL, creep, .2, .5)
def tada(b):
    for i, m in enumerate((38, 50, 57, 62, 66, 69, 74)): M(b, add(nrm(I.brass(m, r_(), .32, 1.1)), .6 * nrm(I.organ(m, r_(), .3)) if m > 45 else nrm(I.dbass(m, r_(), .4))), SHIRT + .10 * i, .11, -.5 + .16 * i)
    M(b, lp(I.cymbal(r_(), .9), 8000), SHIRT, .10, .3)
    s_ = (DREAM - SHIRT - 9) / 2
    for i, (m, m1) in enumerate(((56, 55), (54, 51))): d = F(s_) * (.8 if i == 0 else 1.0); w_ = I.brass(m, r_(), d, .55); t = tt(d)[:len(w_)]; M(b, w_ * (.45 + .55 * np.abs(np.sin(TAU * (2.6 if i else 1.9) * t))), SHIRT + 9 + i * s_, .13, .15); M(b, I.bassoon(m - 12, r_(), d, m1 - 12), SHIRT + 9 + i * s_, .09, .15)      # wah ... waah
sect(mus2, SHIRT - .3, DREAM, tada, .1, .8)
# WHAT THEY THOUGHT: half the room, a cathedral of embarrassment: one lamp, one step
def dream(b):
    cpad(b, (40, 52, 59), DREAM, HALF, .06, 700, .2, .1); shiver(b, (64, 71, 76), DREAM, HALF, .022, 11)
    for i, (f, _) in enumerate(LAMPS): m = (64, 68, 71, 74, 76, 80, 83, 86)[min(i, 7)]; M(b, add(nrm(I.glock(m + 12, r_(), .8)), .8 * nrm(I.organ(m, r_(), .22))), f, .075, -.6 + .24 * i)
    for i, m in enumerate((41, 53, 57, 60, 65, 69, 72, 77)): M(b, add(nrm(I.organ(m, r_(), F(NOTICED - HALF) + .05, 5.2)), .5 * nrm(I.brass(m, r_(), .5))) if m > 45 else I.dbass(m, r_(), .8), HALF + .08 * i, .072, -.6 + .17 * i)
    M(b, I.timp(41, r_(), .9), HALF, .30); M(b, lp(I.cymbal(r_(), 1.2), 8000), HALF, .12, -.3)
    for i, m in enumerate((40, 52, 56, 62, 65, 71, 74)): M(b, I.organ(m, r_(), F(REAL - NOTICED), 6.2), NOTICED + .1 * i, .060, -.6 + .2 * i)
    n_ = 9
    for i in range(n_): M(b, I.timp(40, r_(), .3), NOTICED + 3 + (REAL - NOTICED - 4) * i / n_, .05 + .012 * i, -.1)
sect(mus2, DREAM, REAL, dream, .3, .35)
# ... BUT: cut. Three clacks, each a step down, and one small clean chord
sect(mus2, REAL, QUART - .5, lambda b: ([M(b, I.pizz((52, 59)[i % 2], r_(), .14), f, .055, -.2) for i, f in enumerate(np.arange(REAL + 1, QUART - 2, BP / 2))], [M(b, I.glock((88, 83, 80, 76)[min(i, 3)], r_(), .6), f, .05, .4 - .4 * i) for i, f in enumerate(CLACKS)]), .2, .5)
def quarter(b):
    for i, m in enumerate((45, 57, 61, 64, 69, 73, 76, 81)): M(b, add(nrm(I.pizz(m, r_(), .6)), .7 * nrm(I.harpsi(m, r_(), .4)) if m > 50 else nrm(I.dbass(m, r_(), .5))), QUART + .22 * i, .10, -.5 + .14 * i)
    for i, m in enumerate((93, 97, 100)): M(b, I.glock(m, r_(), .9), QUART + 1.6 + .5 * i, .05, .4)
    for i, f in enumerate(np.arange(QUART + BP / 2, HAIR - 2, BP / 4)): M(b, I.pizz((64, 57, 61, 57)[i % 4], r_(), .15), f, .045, .2)
sect(mus2, QUART - .1, HAIR, quarter, .1, .5)
# THE THOUGHTS: hair = a fussy little flute, nose = a worried bassoon, shoes = a xylophone that trips
MHAIR = [(0, 88, .2), (.25, 90, .2), (.5, 88, .2), (.75, 85, .2), (1, 81, .4), (1.5, 88, .4)]; MNOSE = [(0, 45, .3), (.5, 52, .2), (.75, 49, .2), (1, 50, .2), (1.25, 45, .5)]; MSHOE = [(0, 73, 0), (.25, 76, 0), (.5, 73, 0), (.75, 78, 0), (1, 81, 0), (1.25, 69, 0), (1.375, 68, 0)]
def m_hair(b, f0, bp_, g=1.0): [M(b, I.recorder(m, r_(), F(d * bp_) + .03), f0 + q * bp_, .062 * g, -.4) for q, m, d in MHAIR]
def m_nose(b, f0, bp_, g=1.0): [M(b, I.bassoon(m, r_(), F(d * bp_)), f0 + q * bp_, .115 * g, .1) for q, m, d in MNOSE]
def m_shoe(b, f0, bp_, g=1.0): [M(b, I.xylo(m, r_()), f0 + q * bp_, .085 * g, .4) for q, m, d in MSHOE]
def vamp(b, f0, f1, ms, bp_=BP, g=1.0): [M(b, I.pizz(ms[i % len(ms)], r_(), .18), f, .055 * g * (1.3 if i % 2 == 0 else .8), (-.2, .3)[i % 2]) for i, f in enumerate(np.arange(f0, f1 - 1, bp_ / 2))]
sect(mus2, HAIR, NOSE, lambda b: (m_hair(b, HAIR + 1, (NOSE - HAIR - 3) / 1.9), vamp(b, HAIR, NOSE, (45, 61, 52, 61))), .2, .4)
sect(mus2, NOSE, SHOES, lambda b: (m_nose(b, NOSE + .5, (SHOES - NOSE - 1) / 1.7), vamp(b, NOSE, SHOES, (57, 64))), .2, .4)
sect(mus2, SHOES, CROWD, lambda b: (m_shoe(b, SHOES + .5, (CROWD - SHOES - 1) / 1.5), vamp(b, SHOES, CROWD, (40, 59, 47, 62))), .2, .4)
def crowd(b):                                         # everybody at once: a round
    for k in range(3): m_hair(b, CROWD + 1 + 2 * k * BP, BP, .8); m_nose(b, CROWD + 1 + (.5 + 2 * k) * BP, BP, .8); m_shoe(b, CROWD + 1 + (1 + 2 * k) * BP, BP, .8)
    vamp(b, CROWD, RECAP, (45, 61, 40, 59))
    for i, m in enumerate((45, 57, 61, 64, 66, 73, 76)): M(b, add(nrm(I.harpsi(m, r_(), .5)), nrm(I.pizz(m, r_(), .5))), THEM + .08 * i, .085, -.5 + .16 * i)
    M(b, I.timp(45, r_(), .5), THEM, .14)
sect(mus2, CROWD, RECAP, crowd, .2, .5)
# THAT MOMENT: the tune comes back as a giant, in A minor; then he shrinks under it
NIGHT = [(0, 57, .7), (.75, 53, .35), (1.12, 52, .35), (1.5, 56, .7), (2.25, 48, .6), (2.9, 50, .35), (3.25, 53, .35), (3.6, 59, .6)]
def giant(b):
    for i, m in enumerate((33, 45, 52, 57, 60)): M(b, add(nrm(I.brass(m, r_(), .5, .8)), nrm(I.timp(m, r_(), .8)) if m < 50 else np.zeros(9)), RECAP, .14, -.5 + .25 * i)
    cpad(b, (33, 45, 52, 60), RECAP, TRUTH, .05, 420, .1, .1); shiver(b, (76, 77, 81), RECAP + 3, TRUTH, .020, 12)
    for q, m, d in NIGHT:
        f = RECAP + 2 + q * BP
        if f < TRUTH - 4: M(b, I.bassoon(m - 12, r_(), F(d * BP), m - 12), f, .13, -.25); M(b, I.brass(m, r_(), F(d * BP), .6), f, .085, .25)
    for i, f in enumerate(np.arange(RECAP + BP, TRUTH - 3, BP)): M(b, I.timp(33, r_(), .4), f, .15); M(b, I.timp(33, r_(), .3), f + 2.6, .08)      # (a heart)
sect(mus2, RECAP, TRUTH, giant, .1, .5)
# THE TRUTH is the party band itself (above). SAW it: EVERYBODY, warm and wide
L_ = END - SAW; SAWN = [(0, 86, .24), (.25, 81, .12), (.375, 85, .12), (.5, 83, .12), (.625, 80, .12), (.75, 85, .12), (.875, 88, .12)]
def saw(b):
    for q0, q1, ms, lo in ((0, .5, (45, 50, 57, 62, 66, 69, 74, 78, 81, 86), 26), (.5, .75, (40, 52, 56, 59, 62, 68, 71, 76, 80, 83), 28), (.75, 1, (45, 52, 57, 61, 64, 69, 73, 76, 81, 85), 33)):
        f = SAW + q0 * L_; d = F((q1 - q0) * L_) + .04
        for i, m in enumerate(ms): M(b, add(nrm(I.brass(m, r_(), d, 1.1)), .8 * nrm(I.fiddle(m, r_(), d, .012)) if m > 55 else nrm(I.dbass(m, r_(), d)), .5 * nrm(I.harpsi(m, r_(), min(d, .4))) if m > 50 else np.zeros(9)), f, .17, -.7 + .155 * i)
        M(b, I.dbass(lo + 12, r_(), d), f, .34); M(b, I.timp(lo + 12, r_(), .8), f, .55); M(b, widen(lp(nrm(I.cymbal(r_(), 1.6)), 8500), r_(), 11, .7)[0], f, .16, .2); cpad(b, ms[2:8], f, f + (q1 - q0) * L_ + 1, .30, 1800, .012, .05)
    for q, m, d in SAWN:
        for x, g, p in ((I.fiddle(m, r_(), F(d * L_) + .03, .012), .24, -.2), (I.recorder(m + 12, r_(), F(d * L_) + .02), .12, .3), (I.brass(m - 12, r_(), F(d * L_) + .03, 1.4), .20, .1), (I.glock(m + 12, r_(), .7), .07, .4)): M(b, x, SAW + q * L_, g, p)
saw(big); big = circ(lambda z: lp(z, 4800, 1), big); big = big + .10 * circ(lambda z: convolve_st(z, HALL), big); BIGC = big.copy()
# the outro: a warm floor under the tune at peace
sect(mus2, END - .3, LAUGH, lambda b: cpad(b, (45, 52, 57, 61, 64), END, LAUGH - 2, .045, 800, .06, .15), .3, 2)
lau = bus()

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def spotc(k=1.0): return add(nrm(G.clack(r_(), .8 * k)), .8 * THUMP(170, 55, .3, .06), at(.35 * nrm(modal(.5, [(118, 1, .16), (236, .6, .12), (354, .4, .08), (590, .3, .06)], r_())), .02))      # a big stage lamp: ka-chunk and a short hum
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
nh_ = {}
# ---- the events of the picture, by name
for q in EV:
    f, i = q["f"], q["id"]; n_ = nh_[i] = nh_.get(i, 0) + 1
    if i == "slip": S(add(nrm(slide(74, 93, .24, .25, 1.5)), .7 * nrm(G.creak(r_(), .12, 700, 1300, 160)), .4 * THUMP(260, 130, .1, .02)), f, .28, -.2, "he slips: fwip")
    elif i == "CRASH":
        k_ = 1.0 if n_ == 1 else .92
        S(G.splat(r_(), k_, 1.25 if n_ == 1 else 1.1), f, 1.25 if n_ == 1 else 1.15, 0, "THE CAKE: one huge soft splat" if n_ == 1 else "AGAIN!: the cake, from below")
        S(add(nrm(G.crackle(r_(), .25, 120, (1500, 4200), [(0, 1), (1, 0)])), *(at(nrm(G.china(r_(), q_)) * (1 - .12 * j), .012 + .035 * j) for j, q_ in enumerate((.8, 1.1, 1.3)))), f, .34, .3, "")
        for j, (df, g_) in enumerate(((5.4, .56), (7.4, .32), (10.8, .26)) if n_ == 1 else ((6, .44), (8.5, .30), (10.8, .24), (16, .2), (18.5, .14))): S(G.plop(r_(), .8 + .25 * j), f + df, g_, (-.6, .5, -.2, .7, -.5)[j], "lumps of cake come down" if j == 0 else "")
        if n_ == 1: S(G.rolling(r_(), F(SHRINK - 4 - (f + 8.5))), f + 8.5, .30, .45, "the last plate rolls ... and lies down", "start")
        else: S(at(nrm(G.china(r_(), .55, .5)), .0), f + 12, .16, .5, "one plate")
    elif i == "slice": S(add(nrm(G.plop(r_(), .8)), .6 * nrm(G.tock(r_(), 300)), .5 * nrm(I.pizz(57 if n_ == 1 else 55, r_(), .3)), .5 * at(nrm(bloop(260, 520, .1, .03)), .03)), f, .48, .05, "PLOP: the slice sits on his head")
    elif i == "spotlight": S(spotc(), f, .46, 0, "ka-chunk: the spotlight")
    elif i == "PLAY": S(add(nrm(G.clack(r_(), .6)), THUMP(180, 46, .5, .11), .5 * nrm(bloop(330, 990, .12, .035))), f, .62, .25, "PLAY!: the big red button")
    elif i == "showsign": S(add(nrm(G.clack(r_(), .9)), THUMP(170, 50, .4, .09), .6 * nrm(G.china(r_(), 1.6))), f, .46, 0, "the show sign lands")
    elif i == "TSHIRT": S(add(THUMP(160, 50, .4, .09), .8 * nrm(G.flap(r_(), .16, 400, 3200)), .7 * nrm(squeak(86, 98, .10)), .7 * at(nrm(squeak(98, 91, .12)), .11)), f, .50, 0, "THE SHIRT: ta-daa (squeak)")
    elif i == "HALF": S(add(THUMP(140, 38, .7, .16), .8 * nrm(G.clack(r_(), .5))), f, .72, 0, "HALF: the number lands")
    elif i == "clack": S(add(nrm(G.clack(r_(), 1.12 - .12 * n_)), .5 * THUMP(190, 70, .2, .04)), f, .44, (-.3, .3, 0)[(n_ - 1) % 3], f"clack {n_}: a lamp goes out")
    elif i == "QUARTER": S(add(THUMP(170, 60, .4, .08), .7 * nrm(G.tock(r_(), 520)), .5 * nrm(ting(93))), f, .42, 0, "QUARTER: the number drops into place")
    elif i == "thought": S(add(nrm(bloop(300 + 60 * n_, 760 + 90 * n_, .12, .035)), .4 * nrm(G.tock(r_(), 900 + 120 * n_))), f, .24, (-.3, .1, .3)[(n_ - 1) % 3], f"thought {n_}")
    elif i == "THEMSELVES": S(add(THUMP(170, 64, .35, .07), *(.45 * at(nrm(bloop(300 + 90 * j, 620 + 130 * j, .1, .03)), .012 * j) for j in range(4))), f, .40, 0, "THEMSELVES: all the thoughts jump")
    elif i == "farcrash": S(lp(add(nrm(G.splat(r_(), 1.25, .7, 26)), .35 * nrm(G.china(r_(), 1.2))), 4200), f, .60, -.35, "far away: a small splat, nobody cares")
    elif i == "hathit": S(add(nrm(G.plop(r_(), 1.2)), .7 * nrm(squeak(80, 74, .1)), .4 * nrm(G.tock(r_(), 420))), f, .34, -.35, "a lump lands on the hat")
    elif i == "sliceplop": S(add(nrm(G.plop(r_(), .85)), .4 * nrm(G.tock(r_(), 340))), f, .46, .45, "plop: the slice is on the lawn")
    elif i == "happened": S(add(nrm(bloop(380, 900, .12, .035)), .4 * nrm(G.tock(r_(), 880))), f, .26, 0, "the bubble pops on 'happened'")
    elif i == "screen": S(add(nrm(G.clack(r_(), .8)), .7 * THUMP(200, 80, .2, .04), .4 * nrm(G.flap(r_(), .1, 500, 2600))), f, .20, -.4, "clack: the screen is down")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .10 + .15 * q["kick"], 0, "event " + i)      # (a new one from the picture)
taken = lambda f, d=1: min(abs(f - s_[0]) for s_ in SY if s_[1]) <= d
# ---- the hook, before and after
S(G.jelly(F(HUSH + .6 - (SLIP + 3)), 120, 215), SLIP + 3, .17, .4, "the giant cake trembles", "start")
S(add(nrm(G.flap(r_(), .08, 900, 3600)), .6 * nrm(G.creak(r_(), .07, 420, 640, 130))), STARE, .27, 0, "all heads whip round")
# THE TAPE = the real hook, tune and splat and all: what the screens show is what the loudspeaker says
TB = bus()
for f, nm, x, gg, p, how in SY:
    if f <= SHRINK: P(TB, x, F(f), gg * .8, p)
TB = (TB + 1.3 * mus * ((FR < SHRINK) | (FR > TOTAL - 18))).mean(0)
def small(x): x = bp(x, 380, 3900, 2); return np.tanh(2.2 * x / (np.abs(x).max() + 1e-9))      # a tiny loudspeaker
def tape(cs, scr=0.0):                                # cs = the memory clock (hook frames) at every frame of the picture
    fr = np.arange(len(cs)); n = ns(F(len(cs) - 1)); pc = PchipInterpolator(fr, cs)(np.arange(n) / SPF); x = nrm(small(np.interp((pc * SPF) % N, np.arange(N), TB))); sp = np.abs(np.gradient(pc)) * SPF; x = x * np.minimum(1, sp / .25 + .05)
    return fades(x + scr * nrm(G.scratch(r_(), n / SR, np.clip(sp / max(sp.max(), 1e-6), 0, 1)[::64])), .002, .006)
sm_ = lambda u: u * u * (3 - 2 * u)
def rewind(f0, f1, c0, c1): u = np.arange(int(round(f1 - f0)) + 1) / max(round(f1 - f0), 1); return c0 + (c1 - c0) * sm_(.06 + .88 * u)
S(tape(rewind(REW, RWD, 54, -8), .9), REW, .42, 0, "the tape is dragged back: zzzwip", "start")
FEED = C["frames"]["feed"]; run_ = [c for c in FEED[PLAY:CR2 - 4] if c is not None]
if len(run_) > 4: S(tape(run_), PLAY + 1, .14, -.2, "", "start")      # the party, from a tiny loudspeaker, too fast
S(tape(rewind(0, 6, 46, -4), 1.0), RECAP - 6, .24, 0, "zzwip: back to that moment", "start"); S(tape(rewind(0, 6, 52, -6), 1.0), TRUTH - 6, .28, 0, "zzwip: once more, from the side", "start")
# ---- years ago: the picture shrinks into a thought
S(add(nrm(slide(81, 50, F(INTH - SHRINK) * .95, .15, .8)), .6 * nrm(shape(colored(ns(F(INTH - SHRINK)), r_(), .5), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (3200 * .12 ** (T / F(INTH - SHRINK)))[None, :]) / .5) ** 2), 1024, 256))), SHRINK, .19, 0, "the picture shrinks", "start")
S(add(nrm(bloop(620, 260, .12, .04)), .4 * nrm(G.tock(r_(), 700))), INTH, .21, 0, "blop: it is a thought now")
S(add(nrm(G.flap(r_(), .1, 500, 2200)), .4 * THUMP(140, 70, .2, .04)), BED, .13, 0, "wide awake")
for i, f in enumerate(MV["eyesBed"]): S(squeak(84 + 3 * i, 88 + 3 * i, .07), f, .095, (-.4, .4, 0)[i % 3], "his eyes dart about")
# ---- the show
if MV["showCrash"]: S(small(G.splat(r_(), 1.4, .5, 14)), MV["showCrash"], .26, 0, "the best bit, on every screen")
if QUIET - SHOW > 8 and HOPM: S(add(nrm(G.creak(r_(), .08, 500, 700, 120)), .5 * nrm(squeak(90, 94, .07))), HOPM[0]["f"] + 5, .10, 0, "")
# ---- the silent beat: he is nearly gone ... one eye
S(fades(nrm(shape(colored(ns(.55), r_(), .7), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (620 - 260 * T / .55)[None, :]) / .4) ** 2), 1024, 256)) * np.sin(np.pi * tt(.55) / .55) ** .8, .01, .05), ASLEEP - 1, .075, 0, "a long breath out", "start")
S(add(nrm(I.pizz(88, r_(), .35)), .8 * nrm(bloop(500, 1500, .09, .03)), .3 * nrm(G.tock(r_(), 1700))), PEEK, .24, .1, "plink: one eye is open")
# ---- the moon, the owl
S(add(nrm(I.glass(79, r_(), F(SILVER - MOON) * .8, .1)), .35 * nrm(slide(67, 79, F(SILVER - MOON), .1, 1))), MOON, .080, -.5, "the moon slides out of its cloud", "start"); S(ting(99, .8), SILVER, .13, -.4, "ting: silver light")
for f in MV["owlTurns"]:
    if not taken(f): S(G.creak(r_(), .2, 330, 470, 75), f, .055 if f > LAUGH else .13, .45, "the owl's head turns: krrk")
# ---- the lecture room
for h in MV["people"]:
    if h["who"] == "pal" and h["f"] < WEAR: S(add(nrm(G.flap(r_(), .09, 500, 2400)), .6 * nrm(G.creak(r_(), .08, 380, 520, 110))), h["f"], .17, -.35, "he shuffles in behind his screen")
S(add(nrm(I.pizz(58, r_(), .3)), .5 * nrm(G.flap(r_(), .1, 500, 2000))), WEAR, .20, 0, "he looks down at it"); S(G.creak(r_(), .3, 260, 330, 48), ST["wear"] + 20, .12, .1, "the screen wobbles")
S(slide(90, 62, F(SHIRT - FALL) * .92, .25, 1.3), FALL, .20, 0, "the screen falls: fiuuu", "start")
for i, f in enumerate(MV["classHop"][-1:]): S(G.patter(r_(), .3, 34), SHIRT + 6, .12, .1, "the class jumps", "start")
for i, (f, seat) in enumerate(LAMPS): S(add(nrm(G.clack(r_(), 1.25 + .05 * i)), .4 * nrm(ting(88 + i))), f, .25, float(np.clip((seat % 4 - 1.5) * .4, -.7, .7)), f"lamp {i + 1} goes on")
S(add(nrm(G.creak(r_(), .16, 240, 300, 60)), .6 * nrm(G.flap(r_(), .1, 500, 2000))), NOTICED, .16, .1, "they all lean in")
S(add(nrm(bloop(420, 180, .12, .035)), .7 * nrm(G.tock(r_(), 420))), REAL, .24, 0, "... but: the dream is gone"); S(add(nrm(G.flap(r_(), .14, 700, 3600)), .5 * nrm(slide(72, 79, .12, .3))), ST["flip"][0] + 4, .15, 0, "the number flips")
# ---- the thoughts, the crowd
for i, f in enumerate(MV["crowd"]): S(bloop((300, 380, 340, 430, 480, 360, 520, 410, 560, 460, 610, 540)[i % 12], (300, 380, 340, 430, 480, 360, 520, 410, 560, 460, 610, 540)[i % 12] * 2.2, .10, .03), f, .15, (-.6, .4, -.2, .6, 0, -.5, .5, .2, -.4, .3, -.1, .6)[i % 12], "a thought pops up" if i % 3 == 0 else "")
# ---- the nightmare
S(add(nrm(spotc(.75)), .8 * THUMP(120, 36, .6, .14)), RECAP, .40, 0, "the spotlight again, and all of them")
for i, f in enumerate(MV["eyesStare"]): S(add(nrm(squeak(79 + 2 * i, 75 + 2 * i, .08)), .5 * nrm(G.creak(r_(), .08, 400, 500, 110))), f, .13, (-.5, .5, 0)[i % 3], "his eyes look for a way out")
S(add(nrm(slide(74, 52, .5, .35, .8, .5)), .5 * nrm(G.creak(r_(), .4, 420, 200, 60))), SHAME, .17, 0, "he shrinks", "start")
# ---- the truth: everybody has a little lamp and a little problem
S(add(*(at(add(nrm(G.click(r_())), .5 * nrm(ting(84 + 4 * j, .3))), .028 * j) for j in range(3))), TRUTH, .17, 0, "tik tik tik: a private little lamp for everyone")
for k, m, p, t_ in (("nose", 82, -.5, "his nose is green: squeak"), ("mirror", 98, .5, "ting: how lovely she is"), ("hat", 77, -.5, "she fights with her hat"), ("shoe", 0, .5, "where is that shoe?")):
    for f in MV[k]:
        if not taken(f): S(ting(m, .4) if k == "mirror" else add(nrm(G.tock(r_(), 380)), .6 * nrm(G.flap(r_(), .06))) if k == "shoe" else add(nrm(squeak(m, m + 5, .09)), .4 * nrm(G.creak(r_(), .08, 500, 650, 130))), f, .15, p, t_)
S(add(THUMP(150, 40, .7, .16), .6 * nrm(ting(97, .9))), SAW, .62, 0, "SAW it: the whole park opens up")
for i, f in enumerate(MV["eyesSaw"]):
    if not taken(f) and abs(f - GLANCE) > 1: S(add(nrm(squeak(88, 92, .06)), .4 * nrm(pip())), f, .20, (.5, -.5)[i % 2], "he looks round: nobody")
S(add(nrm(I.pizz(76, r_(), .3)), .6 * nrm(pip(1250))), GLANCE, .22, 0, "... oh."); S(slide(76, 58, F(SLG - SLO) * .85, .3, 1.5), SLO, .15, .3, "the slice slides off", "start")
# ---- people hop and land, eyes blink
PX = {"mini": .1, "pal": 0, "ada": 0, "g5": 0, "g7": 0, "g0": -.35}
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["land"], h["who"]
    if not taken(f): S(add(nrm(bloop(230, 480, .11, .04)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .17, PX.get(w, 0), f"{w} hops")
    if z and not taken(z): S(add(THUMP(170, 75, .2, .04), .4 * nrm(G.tock(r_(), 380))), z, .16 + 1.0 * h["high"], PX.get(w, 0), f"{w} lands")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (INTH < f < BRAIN or QUIET < f < STUDY or WEAR < f < FALL or LAUGH < f) and not taken(f): S(pip(1500), f, .045 if f > LAUGH else .085, 0, f"{q['who']} blinks: tk")
# ---- the end: TELL ME, the round chevron bounces, the labels leave
S(add(nrm(I.pizz(57, r_(), .5)), .6 * nrm(ting(93))), END, .22, 0, "home again: a soft downbeat"); S(add(nrm(bloop(520, 1240, .11, .03)), .4 * nrm(G.tock(r_(), 1100))), TELL, .28, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, .03), LAB, .14, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tock(r_(), 980), f, .11, 0, "the chevron bounces")
# ---- THE LAST LAUGH: dry and small. It has it on film
S(pip(900), LAUGH, .080, .45, "the owl. tk")
d_ = F(LAND - DROP) * .94; S(add(nrm(G.crackle(r_(), d_, 230, (1300, 3400), [(0, .5), (1, 1)])), .5 * nrm(slide(84, 66, d_, .3, 1.3))), DROP, .095, -.35, "zrrrp: it pulls the blind down", "start")
t = tt(F(TOTAL - 3 - LAND)); w_ = nrm(bp(r_().standard_normal(len(t)), 900, 2600, 1)) * (.15 + np.maximum(0, np.sin(TAU * 17 * t)) ** 8) * np.interp(t / t[-1], [0, .08, .55, 1], [1, 1, .8, 0]); S(w_, LAND + 1, .014, -.4, "", "start")      # the projector ticks
if MV["filmCrash"]:
    fc_ = MV["filmCrash"]; sl_ = [c for c in FEED[int(fc_) + 1:BACK] if c is not None]; c0_ = float(np.interp(fc_, np.arange(LAND, BACK), [FEED[f] if FEED[f] is not None else 20 for f in range(LAND, BACK)]))
    S(tape([c0_ - .02, *sl_]) if len(sl_) > 3 else small(G.splat(r_(), .7, .4)), fc_, .10, -.35, "the whole disaster, very small, in slow motion", "start")
S(add(nrm(pip(1050)), .4 * nrm(I.pizz(50, r_(), .2))), FLAT, .115, .1, "he looks at us. tk.")
S(tape(rewind(BACK, RUN, 37, -18), .9), BACK, .10, -.3, "zzzwip: the owl runs it back", "start"); S(add(nrm(G.click(r_())), .5 * nrm(G.tock(r_(), 640))), RUN, .13, -.3, "and once more: click")
# ---- soft air on the cuts that have no sound of their own (never on the dead stops)
QUIETC = (QUIET, WEIRD, LAUGH); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in C["cuts"]:
    if min(abs(a - q) for q in QUIETC) <= 1 or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1
# the loop: the run-up comes out of the owl's tiny loudspeaker and grows with the screen until it IS the hook
k_ = np.interp(FR, [RUN - 4, max(GROW, RUN + 2), TOTAL - 5, TOTAL], [0, .02, 1, 1]) ** 1.6 * (FR >= RUN - 4); pick = mus * (FR >= RUN - 4); mus = mus - pick; sp_ = bp(pick.mean(0), 380, 3900, 2); mus = mus + pick * k_ * np.interp(FR, [GROW, TOTAL - 8, TOTAL - 2, TOTAL], [1, 1.35, 1.35, 1]) + np.stack([sp_ * 1.0, sp_ * .75]) * (1 - k_) * .22 * (FR >= RUN - 4)

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.03), mode="wrap")
park, bedr, brn, stud, row_ = (sm([1.0 if p == q else 0.0 for p in place]) for q in ("party", "bed", "brain", "study", "row")); moon_ = sm(C["frames"]["moon"])
dryk = envf([(0, 1), (INTH, 1), (INTH + 1, .4), (BRAIN, .4), (BRAIN + 1, 1), (QUIET, 1), (QUIET + 1, .3), (WEIRD, .3), (WEIRD + 1, 1), (LAUGH - .5, 1), (LAUGH + .5, .1), (TOTAL - 4, .1), (TOTAL, 1)])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
cyc = lambda k, a=0: np.sin(TAU * k * TIME * SR / N + a)
cric = noise2(0, 4100, 4700, .0011) * np.maximum(0, np.sin(TAU * 380 * TIME * SR / N)) ** 2 * (np.sin(TAU * 41 * TIME * SR / N) > .1)      # a cricket on the roof
hum = np.stack([sum(a * np.sin(TAU * round(f * N / SR) * TIME * SR / N) for f, a in ((60, 1), (120, .5), (180, .25)))] * 2) * .0022
amb = noise2(1.0, 60, 500, .0045) + noise2(.8, 500, 2400, .0022) * park * (1 + .4 * cyc(7)) + cric * bedr + noise2(1.0, 200, 700, .0022) * bedr + (hum + noise2(.7, 700, 2200, .0014)) * brn + noise2(.8, 300, 1500, .0024) * np.clip(stud + row_, 0, 1)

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
wr[[i for i, w in enumerate(words) if w["w"] in ("SAW", "AGAIN!")]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; FULL_ = np.array([2.5 if w["w"] in ("EMBARRASSING...", "AGAIN!", "SLEEP!", "HALF", "SAW") else 6.5 for w in words]);      # (all frequencies: only under the big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gD, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -3.5), ("COLOR", -1.0), ("SFX", 0.0)))
BENV = envf([(0, 0), (SAW - 1.5, 0), (SAW - .3, 1), (SAW + 4, 1), (SAW + 7, .75), (WE["saw"], .75), (WE["it3"] - 2, .85), (END - 1, .85), (END + 3, .10), (END + 9, 0), (TOTAL, 0)])
bigm = big * BENV; HITS = (CR1, CR2, SAW)
wetc = mus2 * (1 - .6 * brn) * (1 - .4 * bedr)
col = mus2 + bigm + .14 * circ(lambda z: convolve_st(z, HALL), wetc) * envf([(0, 1), (SHOW, 1), (QUIET - .5, 1), (QUIET + .5, .10), (WEIRD, .10), (WEIRD + 1, 1), (REAL - .5, 1), (REAL + .5, .12), (QUART, .3), (HAIR, 1), (LAUGH - .5, 1), (LAUGH + 1.5, 0), (TOTAL - 1, 0), (TOTAL, 1)])
mus = mus * gG; col = col * gD; SFXR = .25 + .75 * dryk; DIP = [0.0] * len(SY); PKG = 1.0      # DIP: dB the band gives way for one effect, for four frames
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** (ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap") / 20)
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .08 * circ(lambda z: convolve_st(z, WET), x * SFXR)      # (nearly no room in the last laugh: dry)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS + (HALF, SIGN, PLAY): HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 8, 8, 0]))      # dB
CAKE = np.minimum.reduce([np.interp(TIME - F(f), [-.05, -.02, .2, .3], [0, -5, -5, 0]) for f in (CR1, CR2)])      # (a crash that slips into a gap between two words must not shout)
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos"); SOX = signal.butter(3, 6000, "highpass", fs=SR, output="sos")
IW = [(ns(w["s"]), ns(w["e"])) for w in words]
VE_ = np.sqrt(np.maximum(ndimage.uniform_filter1d(v[0] ** 2, ns(.03)), 0))
def heard(p, q): k = np.nonzero(VE_[p:q] > VE_[p:q].max() * 10 ** (-20 / 20))[0]; return (p + int(k[-1])) / SR + .02      # where a word is really over (its last bit is only breath)
WEND = [min(w["e"], heard(p, q)) for w, (p, q) in zip(words, IW)]
def curve_g(g):                                      # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; we = WEND[i]; xs += [w["s"], we]; ys += [g[i], g[i]]; gap = nx - we
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [we + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); c = np.interp(TIME, xs[o], ys[o], period=N / SR); return np.minimum(np.minimum(c + HK, np.maximum(c, 0)), CAKE)
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
want = np.full(len(words), MARGIN); want[0] = FIRST_
def guard(B):                                        # a click guard for the bed: where a pile-up of bright attacks gets too steep, only its highs step back, for a few ms
    HI = B - circ(lambda z: signal.sosfiltfilt(signal.butter(2, 2500, fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.abs(np.diff(B, axis=1, prepend=B[:, -1:])).max(0), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .062 / (e + 1e-9)), ns(.002), mode="wrap") ** 1.5; B = B - HI * (1 - k)
    H9 = circ(lambda z: signal.sosfiltfilt(signal.butter(3, 9000, "highpass", fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.sqrt(ndimage.uniform_filter1d((H9 ** 2).mean(0), ns(.0005), mode="wrap")), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .0105 / (e + 1e-9)), ns(.002), mode="wrap"); return B - H9 * (1 - k)
def make_bed():
    dry_, sfx = render(); bed = circ(lambda z: hp(z, 28), (mus + col) * musk() * 10 ** (-3.0 * duck / 20) + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    g, gb = np.zeros(len(words)), np.zeros(len(words))      # g: the whole bed under a word; gb: the bass alone (a drum must not push the tune away)
    for it_ in range(110):
        c = curve_g(g); B = BL * 10 ** ((0.45 * c + curve_g(gb)) / 20) + BH * 10 ** (c / 20) + BX * 10 ** (0.5 * c / 20); d, dF = ratios(B) - want, ratiosF(B) - FULL_
        if (d > -0.05).all() and (dF > -0.05).all(): break
        if it_ == 30:                                  # (something loud sits under the breath of this word: hold the bed down to its very end)
            for i in np.nonzero((d < -.05) | (dF < -.05) | (g < -14))[0]:
                if WEND[i] < words[i]["e"]: WEND[i] = words[i]["e"]; g[i] = gb[i] = 0
        gb = np.minimum(0, gb + np.where(d > -0.5, np.minimum(dF, 0), 0) * 0.6)
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and min(abs(F(h_) - words[max(a_, b_e)]["s"]) for h_ in HITS) > .1 and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    global MUSB; MUSB = (mus + col) * musk() * 10 ** ((-3.0 * duck + curve_g(g)) / 20)      # the music alone, as it sits in the mix
    return dry_, sfx, bed, g, guard(B)
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    CV = 10 ** (-1.5 * duck / 20) * 10 ** (curve_g(g) / 20); aud = []; CB = BIGC * BENV * gD * 10 ** (-3.0 * duck / 20) * 10 ** (curve_g(g) / 20)
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([f2 - f for f2, _, _, _, _, h2 in SY if f2 - f > 1.5 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_)))      # (until the next effect starts)
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; own = own * CV[idx] + (CB[:, idx] if abs(f - SAW) <= 1.5 else 0); rest = B[:, idx] - own
        aud.append((max(rms(bp(own, *q)) - rms(bp(rest, *q)) for q in BANDS), nm, f, k))
    return aud
WIN12 = 12
def peakof(B):                                       # the loudest 12 frames of the music: SAW it, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[SAW - WIN12:END + 1] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, -99, w))), int(np.argmax(np.where(ins, w, -99)))
def balance(steps=26, floor=1.0, aim=2.0, cap=7.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    global col, BIGC, PKG
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]; inn, out, wo, wi = peakof(MUSB); pk = inn >= out + 2.2
        sc = (len([1 for a_, _ in low if a_ < 0]) + (not pk), -min(a_ for a_, *_ in aud))
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP), PKG)
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB, music peak {inn:.1f} vs {out:.1f} dB at {wo}", sorted((round(a_, 1), SY[k][1][:18] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if (not low and pk) or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_, pk_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; r = pk_ / PKG; col += (r - 1) * bigm * PKG * gD * (FR > SAW - 5); PKG = pk_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(SY[j][0] - f) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 14))      # (a deep dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and not SY[j][1].startswith(("THE CAKE", "AGAIN")) and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
        if not pk:                                    # SAW it stays the biggest music: a louder band there, a softer rival elsewhere
            r = 10 ** (.7 / 20); col += (r - 1) * bigm * PKG * gD * (FR > SAW - 5) if PKG < 2 else 0; PKG *= r if PKG < 2 else 1
            w_ = envf([(0, 0), (wo - 4, 0), (wo - 1, 1), (wo + WIN12 + 1, 1), (wo + WIN12 + 4, 0), (TOTAL, 0)]) if 4 < wo < TOTAL - 20 else 0
            col *= 1 - .07 * w_; mus.__imul__(1 - .07 * w_)
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", sorted(lift, key=lambda q: -abs(q[0]))[:12], f"peak +{20 * np.log10(PKG):.1f} dB"); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0
for _ in range(16):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15) < 0.01: break
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1324800 stereo", mx.shape == (2, N), mx.shape)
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
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (the five big words >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']}), closest to its limit: {words[int(np.argmin(rf - FULL_))]['w']} {rf[int(np.argmin(rf - FULL_))]:.1f}")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'You' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99); h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_e: rms(h[:, SR + ns(a_):SR + ns(b_e)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
seam = np.concatenate([B[:, -ns(.4):], B[:, :ns(.4)]], 1); lsm = [rms(seam[:, k:k + ns(.1)]) for k in range(0, seam.shape[1] - ns(.1) + 1, ns(.1))]; chk("the bed runs through the seam (no hole)", min(lsm) > max(lsm) - 20, np.round(lsm, 0).tolist())
w1 = ns(0.1); lev = np.array([rms(mx[:, k:k + w1]) for k in range(0, N - w1 + 1, w1 // 2)]); k = int(np.argmin(lev)); chk("no accidental silence (every 0.1 s > -52 dB)", lev.min() > -52, f"quietest {lev.min():.1f} dB at frame {k * w1 / 2 / SPF:.0f}")
b1 = B * g_; hB = hp(np.concatenate([b1, b1[:, :SR]], 1), 11000)[:, :N]; q = ns(0.0005); en = np.sqrt(np.mean(hB[:, :N // q * q].reshape(2, -1, q) ** 2, axis=(0, 2))); chk("no clicks in the bed (0.5 ms bursts > 11 kHz stay < -36 dB)", 20 * np.log10(en.max() + EPS) < -36, f"{20 * np.log10(en.max() + EPS):.1f} dB at frame {int(np.argmax(en)) * q / SPF:.0f}")
dB = np.abs(np.diff(b1, axis=1)).max(0); chk("no sample jumps in the bed", dB.max() < 0.12, f"{dB.max():.3f} at frame {np.argmax(dB) / SPF:.0f}")
X = np.abs(np.fft.rfft(b1.mean(0))) ** 2; fq = np.fft.rfftfreq(N, 1 / SR); hi_ = 10 * np.log10(X[(fq > 6000)].sum() / X[(fq > 200)].sum()); chk("no harsh highs (bed > 6 kHz at least 14 dB under the rest)", hi_ < -14, f"{hi_:.1f} dB")
lvb = lambda a_, b_e, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_e)) - 5])
def cenf(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))

# --- the story in the music
def chroma(a_, b_e):
    s_ = (mus + col)[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > 100) & (f_ < 2000)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
tot = (mus + col) * g_; mub = MUSB * g_; go_ = lvb(0, SLIP + 6, tot)
hs_ = float(min(lvb(HUSH + .8 + k_ * .1, HUSH + 1.6 + k_ * .1) for k_ in range(9))); chk("silence before the cake (>= 18 dB under the tune)", hs_ < lvb(0, SLIP + 6) - 18, f"{lvb(0, SLIP + 6):.1f} -> {hs_:.1f} dB")
W1 = np.array([lvb(f, f + 3) for f in range(0, SAW - 3)]); k = int(np.argmax(W1)); chk("the cake is the biggest blow before SAW (loudest 3 frames of the bed sit on a crash)", min(abs(k - CR1), abs(k - CR2)) <= 3, f"frames {k}-{k + 3}: {W1[k]:.1f} dB")
bx = [lvb(INTH + 2, BRAIN - 3, tot), lvb(BED + 1, SHOW - 1, tot), lvb(QUIET + 3, PEEK - 2, tot)]; chk("the music box is tiny (>= 8 dB under the party band)", max(bx) < go_ - 8, f"{np.round(bx, 1).tolist()} vs {go_:.1f} dB")
fa_, fq_ = lvb(SIGN, QUIET - 1), lvb(QUIET + 1, QUIET + 4); chk("the show is cut dead (>= 15 dB down)", fq_ < fa_ - 15, f"{fa_:.1f} -> {fq_:.1f} dB")
cr = float(chroma(TOTAL - 16, TOTAL) @ chroma(WEIRD + 1, STUDY)); cr2 = float(chroma(TRUTH, SAW) @ chroma(WEIRD + 1, STUDY)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the party < 0.5)", max(cr, cr2) < .5, f"{cr:.2f} / {cr2:.2f}")
un_ = lvb(REAL - 12, REAL - 1, tot); ug_ = lvb(REAL, CLACKS[0] - 1, tot); chk("'but': the cathedral is gone (>= 10 dB down)", ug_ < un_ - 10, f"{un_:.1f} -> {ug_:.1f} dB")
inn, out, wo, wi = peakof(mub); chk("SAW it is the biggest musical moment (12-frame level of the music in the mix, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 12}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
nearS = float(np.percentile([lvb(x, x + 2) for x in range(LAUGH + 2, RUN - 1)], 20)); oL = lvb(END + 10, LAB, mx); chk("the last laugh is nearly silent (its pauses >= 15 dB under the talking outro)", nearS < oL - 15, f"{nearS:.1f} vs {oL:.1f} dB")
ra_, rb_ = lvb(RUN, RUN + 5, tot), lvb(TOTAL - 5, TOTAL, tot); chk("the owl's loudspeaker grows into the hook (>= 8 dB up, and within 4 dB of the first frames)", rb_ > ra_ + 8 and abs(lvb(TOTAL - 5, TOTAL, tot) - lvb(0, 5, tot)) < 4, f"{ra_:.1f} -> {rb_:.1f} dB; music {lvb(TOTAL - 5, TOTAL, tot):.1f} | {lvb(0, 5, tot):.1f} dB")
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
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if min(abs(a - q) for q in QUIETC[:2]) > 1} | {("lamp on", f) for f, _ in LAMPS} | {("clack", f) for f in ST["clacks"]} | {("thought", f) for f in MV["crowd"]} | {("chevron", f) for f in MV["bob"]} | {("owl turns", f) for f in MV["owlTurns"]}
need |= {("eyes", f) for k_ in ("eyesBed", "eyesStare", "eyesSaw") for f in MV[k_]} | {("guests", f) for k_ in ("nose", "mirror", "hat", "shoe") for f in MV[k_]} | {(k_, MV[k_]) for k_ in ("showCrash", "filmCrash") if MV[k_]}
need |= {("take-off " + h["who"], h["f"]) for h in MV["people"]} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("the screen wobbles", ST["wear"] + 20), ("the number flips", ST["flip"][0] + 4)}
need |= {("beat " + k_, BT[k_]) for k_ in ("slip", "crash1", "sliceOn1", "stare", "spot", "shrink", "inThought", "brain", "rewind", "play", "crash2", "sliceOn2", "bed", "asleep", "peek", "moon", "silver", "owlTurn", "wear", "half", "noticed", "real", "quarter", "themselves", "recap", "shame", "truth", "crash3", "hatHit", "saw", "glance", "sliceOff", "sliceGone", "end", "bubble", "tell", "labelsOff", "laugh", "screenDrop", "screenLand", "flat", "back", "runUp")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Mint": "67 69 74 71 72 79 76 77 74 69 71 67", "(own film) Mint march": "67 69 74 71 72 79 76 77 74 69 71 67 72", "Brahms Lullaby": "64 64 67 64 64 67 64 67 72 71 69 69 67", "Boccherini Minuet": "76 74 73 74 76 74 73 71 69 69 69 69", "Bach Minuet in G": "74 67 69 71 72 74 67 67 76 72 74 76 78 79 67 67", "Gossec Gavotte": "78 79 78 76 74 74 74 73 74 76 71 71", "Turkish March": "71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84", "Spring (Vivaldi)": "76 80 80 80 78 76 83 83 81 80 80 80 78 76 83", "Rockabye Baby": "64 67 76 74 72 67 64 67 72 71", "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You (Xmas)": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
TUNES = {'party': TUNE, 'outro': OUTT, 'stuck box': STUCK, 'run-down box': RUND, 'giant': NIGHT, 'hair': MHAIR, 'nose': MNOSE, 'shoes': MSHOE, 'saw': SAWN, 'clarinet': [(0, m) for m in (62, 69, 68, 69, 72, 71, 67, 65, 64, 61)], 'fanfare': [(0, m) for m in (74, 77, 77, 77, 79, 81, 82)]}; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("voice words (speech band, dB):", [(w["w"], int(round(rms(vS[:, p:q] * g_)))) for w, (p, q) in zip(words, IW)])
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, SLIP, int(HUSH), CR1, SL1, SPOT, SHRINK, INTH, BRAIN, REW, PLAY, 110, CR2, SL2, BED, SHOW, QUIET, ASLEEP, PEEK, WEIRD, SILVER, STUDY, WEAR, FALL, SHIRT, DREAM, HALF, NOTICED, REAL, QUART, HAIR, NOSE, SHOES, CROWD, THEM, RECAP, SHAME, TRUTH, TRUTH2, SAW, GLANCE, 697, END, TELL, LAUGH, LAND, FLAT, BACK, RUN, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} band {f3(mus * g_)} colours {f3(col * g_)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
