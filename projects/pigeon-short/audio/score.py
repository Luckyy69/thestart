# The music of "Baby pigeon": A SNEAKING DETECTIVE COMEDY on the rooftops. Walking double bass, brushes, a tin-muted trumpet, vibraphone, a soft hollow clarinet-like tone; G major with the sixth in it: warm and cheeky.
#   THE CASE (BEAN's motif, four notes): the 1st, 5th, 3rd and 6th of G (daa, da-da daaa?): a question that never finds its end.   THE BASS WALKS THE SAME FOUR NOTES.
#   THE ANSWER (the partner, two notes on a toy glockenspiel): the 5th and the 1st, plink ... plonk: always the same, always deadpan (played in build.py, so that it is always heard). It IS the end the case is looking for, and nobody notices.
#   THE HONEST CLUE IN THE MUSIC: the babies in the nest have the same two notes (5th, 1st of their own key), tiny; with every calendar leaf they get lower and heavier; FULL ... SIZE! are these two notes, colossal.
#   GROWN-UP!: case and answer at the same time, for the first time: they fit.
#   the hook: the band . the poster: a long slide . the pigeons know nothing: an innocent little tune . EXACTLY: one proud stab . the weird part: the bass alone . the house front: a rising glissando . the nest: a cosy toy piano . the month: neat plucks . the door: a slow warm chord
#   the last laugh: her look = nothing but air; the hat drops: the case starts again as if nothing had happened, and its last note is frame 0.
# THE GRID: 788 frames = 64 beats at 146.2 BPM, swung (an off-beat = 2/3); every scene is pinned to the beats of the picture (grids() below), re-read on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HOME = 67; H_ = 2 / 3
MOTIF = [(0, 67, .60), (H_, 74, .30), (1, 71, .85), (2, 76, .90)]      # (beat, midi, beats): THE CASE: 1, 5, 3, 6
ANSWER = (86, 79)                                         # THE PARTNER: 5, 1 (plink ... plonk), 2/3 of a beat apart
ASK = [(0, 72, .3), (H_, 69, .3), (1, 64, .8)]            # "have you ever ..."
CASEB = MOTIF + [(3, 72, .3), (3 + H_, 69, .3), (4, 66, .6), (4 + H_, 62, .3)]
INNO = [(0, 79, .5), (H_, 76, .25), (1, 74, .5), (1 + H_, 76, .25), (2, 69, .5), (2 + H_, 71, .3)]      # nobody here has seen anything
NESTT = [(0, 76, .6), (H_, 74, .3), (1, 71, .8), (2, 67, .5)]
RUN = [(k, m, 1) for k, m in enumerate((79, 83, 81, 86, 83, 88, 86, 91, 88, 86, 91, 95, 93, 98, 95, 93))]      # the songbirds are in a hurry
TIPTOE = [(0, 71, .3), (H_, 74, .3), (1, 69, .8), (2, 66, .5)]
TUNES = {"the case": MOTIF, "case, answer, again": MOTIF + [(3, 86, 1), (4, 79, 1)] + MOTIF, "answer, case": [(0, 86, 1), (1, 79, 1)] + MOTIF, "ask": MOTIF + ASK, "case, longer": CASEB, "innocent": INNO, "nest": NESTT * 2, "run": RUN, "tiptoe": TIPTOE + MOTIF, "the bass": [(k, m, 1) for k, m in enumerate((43, 50, 47, 52, 45, 52, 50, 42, 43, 50, 47, 52))]}
# the harmony: one chord a beat-pair: (bass notes that walk, chord)
CH = [(43, (59, 62, 64, 67)), (50, (59, 62, 64, 67)), (47, (59, 62, 66, 67)), (52, (59, 62, 64, 67)), (45, (57, 60, 64, 67)), (52, (57, 60, 64, 67)), (50, (54, 60, 64, 69)), (42, (54, 60, 62, 69))]
# THE BABY'S TWO NOTES, leaf by leaf: the 5th and the 1st of a small key that sinks with every pair of leaves (always notes that lie in G major)
ROOTS = (91, 88, 86, 84, 81, 79, 76, 74, 72, 69, 67, 64, 62, 55)
def baby(k, n): return ROOTS[round((k // 2) * (len(ROOTS) - 1) / max((n - 1) // 2, 1))] + (0 if k % 2 else 7)
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)
def grids(C):
    """where the beats of every scene lie: name -> a function beat -> frame, pinned to the picture; build.py checks it from the same table"""
    B, TOTAL = C["beats"], C["total"]; W = {}; s = {q["id"]: q["a"] for q in C["shots"]}; E = {q["id"]: q["f"] for q in C["events"]}; P = C["beatP"]
    def knots(k):
        k = sorted(k); x, y = zip(*k); return lambda q: float(np.interp(q, x, y)) if x[0] <= q <= x[-1] else (y[0] + (q - x[0]) * (y[1] - y[0]) / (x[1] - x[0]) if q < x[0] else y[-1] + (q - x[-1]) * (y[-1] - y[-2]) / (x[-1] - x[-2]))
    W["hook"] = knots([(0, 0), (2, E["MILLION"]), (3, E["headtilt"]), (s[2] / P, s[2])])
    e, _ = fit(C, s[2], B["posterDrop"]); W["ask"] = lambda q: s[2] + q * e
    e2 = (s[4] - B["away"]) / 2.55; W["inno"] = lambda q: B["away"] + q * e2
    W["square"] = knots([(0, s[13]), (2, s[13] + 2 * P)])
    W["reveal"] = knots([(0, B["grownup"]), (H_, B["clueBeak"]), (1, B["clueNeck"]), (2, B["headThere"] + 1)])
    W["again"] = knots([(0, B["hatLand"]), (2, TOTAL)])
    return W

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.5, ask=-17, wonder=-19, inno=-20.5, proud=-14, stroll=-21, weird=-18.5, creep=-20, climb=-18, nest=-18.5, month=-18.5, pack=-20, gone=-23, still=-19.5, door=-18, open=-14.5, step=-21, full=-18, size=-14, square=-16.5, close=-20, grown=-15, look=-20.5, tiptoe=-18.5, mother=-17.5, again=-21)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]; W = grids(C)
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "alley": (make_ir(.9, 719, hf=1.0, pre=.018, early=((.045, .5, -.6), (.083, .4, .6))), .13), "sky": (make_ir(1.5, 723, hf=1.0, pre=.025, early=((.09, .5, -.6), (.17, .4, .6))), .16), "blue": (make_ir(2.2, 733, hf=.7, pre=.03), .24), "nest": (make_ir(.28, 713, hf=1.2), .08), "hall": (make_ir(2.2, 727, hf=.7, pre=.02), .22), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="toy", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    vb = lambda m, r, d: I.vibes(m, r, max(d * 1.5, .5), .25); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); cl = lambda m, r, d: I.clarinet(m, r, max(d, .10)); mb = lambda m, r, d: I.mutebrass(m, r, max(d, .09), .85); tb = lambda m, r, d, br=1.0: I.toybrass(m, r, max(d, .10), br); gb = lambda m, r, d: I.gbell(m, r, max(d, .7)); tp = lambda m, r, d: I.toypiano(m, r, max(d, .35))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tune(w, a, b, voices, notes):                 # the notes that lie between frames a and b, on the time line w; voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            f = w(q)
            if a - .02 <= f < b: [M(fn(m + tr, r_(), max(F(w(q + d) - f) * .95, .08)), f, g, p) for fn, tr, g, p in voices]
    def band(w, q0, q1, k0=0, g=1.0, perc=1.0, chords=1.0, ch=CH):      # THE BAND: the bass walks (one step a beat, a small push now and then), brushes (a round stroke on every beat, a tap on 2 and 4, a skip before it), the vibraphone puts short chords behind the beat, a rim on 2 and 4
        hit = lambda q: q0 - .01 <= q < q1 - .01
        for k in range(int(np.floor(q0)), int(np.ceil(q1)) + 1):
            b, c = ch[(k + k0) % len(ch)]; d = F(w(k + 1) - w(k))
            if hit(k): M(I.ubass(b, r_(), min(d * .95, .42)), w(k), .26 * g); M(I.swish(r_(), min(.2, d * .5), .3), w(k), .034 * g * perc, -.35)
            if hit(k) and k % 2: M(I.brush(r_()), w(k), .06 * g * perc, -.2); M(I.rim(r_()), w(k), .020 * g * perc, .35)
            if hit(k + H_): M(I.brush(r_(), .07), w(k + H_), .024 * g * perc, .4)
            if hit(k + H_) and k % 4 == 3: M(I.ubass(b, r_(), .16), w(k + H_), .12 * g)
            for q in ((k + H_,) if k % 2 == 0 else (k,) if k % 4 == 3 else ()):
                if hit(q): [M(I.vibes(m, r_(), .22, .45), w(q), .045 * g * chords, p) for m, p in zip(c, (-.55, -.2, .25, .6))]
    s = {q["id"]: q["a"] for q in C["shots"]}; P0 = C["beatP"]; E = {q["id"]: q["f"] for q in C["events"]}
    CASE = [(mb, 0, .17, -.05), (cl, 0, .075, -.25), (pz, 0, .10, .1), (vb, 0, .05, .25)]      # BEAN's motif: tin mute, the hollow tone beside it, a finger on a string
    # ============ 1. A MILLION PIGEONS: the case (its last note from the end of the film rings over frame 0) ============
    w = W["hook"]
    def hook():
        band(w, 0, s[2] / P0 - .05); tune(w, 0, s[2] - .5, CASE, MOTIF); M(I.vibes(76, r_(), .6, .5), 0, .05, .3); m_ = E["MILLION"]; [M(tb(m, r_(), .22, .8), m_, .055, p) for m, p in ((59, -.6), (64, .6), (67, -.3), (71, .3), (74, 0))]; tune(w, w(4), s[2] - .5, [(cl, 0, .06, -.25), (pz, 0, .08, .1)], [(4, 69, .3), (4 + H_ - .15, 66, .15)])
    scene("hook", 0, s[2] - .1, hook, .02, .4, "alley", .06)
    # ============ 2. HAVE YOU EVER: closer, softer ============
    w2, pd, pl, aw = W["ask"], B["posterDrop"], B["posterLand"], B["away"]
    def ask(): band(w2, 0, (pd - s[2]) / (w2(1) - s[2]) - .05, 4, .9, .8, .6); tune(w2, s[2], pd - .5, [(cl, 0, .13, -.2), (vb, 0, .07, .2), (mb, 0, .05, .1)], ASK)
    scene("ask", s[2], pd - .1, ask, .05, .4, "alley", .06)
    def wonder():                                      # ... a baby one? the chord stands in the air
        pads((45, 57, 60, 66, 69, 74), pl + 1, aw - .5, .04, .6, .03); e = (B["posterPulse"] - pl) / 2; [M(I.ubass(m, r_(), .3), pl + e * k, .16) for k, m in ((1, 45), (2, 50))]; [M(add(nrm(I.vibes(m, r_(), .9)), .5 * nrm(I.toypiano(m, r_(), .5))), B["posterPulse"], .08, p) for m, p in ((66, -.4), (72, .4), (76, 0), (81, .2))]
    scene("wonder", pl + .5, aw - .1, wonder, .3, .8, "sky", .10)
    # ============ 3. nobody here has seen anything ============
    w3 = W["inno"]; x3 = s[4]
    def inno():
        tune(w3, aw, x3 - 1, [(cl, 0, .10, .3), (lambda m, r, d: I.musicbox(m, r, .5), 12, .06, .1), (pz, 0, .06, -.2)], INNO)
        for k in range(3): b, c = ((43, (59, 62, 67)), (50, (60, 62, 66)), (43, (59, 62, 67)))[k]; M(I.ubass(b, r_(), .2), w3(k), .22); [M(I.pizz(m, r_(), .15), w3(k + H_), .05, p) for m, p in zip(c, (-.5, 0, .5))]; M(I.brush(r_()), w3(k + H_), .03, .3)
    scene("inno", aw, x3 - .3, inno, .05, .25, "alley", .03)
    # ============ 4. EXACTLY!: ONE PROUD STAB, and nothing after it ============
    ex = E["EXACTLY"]; pb = B["partnerBlink"]
    def proud(): z = F(min(11.0, pb - ex - 2)); [M(tb(m, r_(), z), ex, g, p) for m, g, p in ((55, .08, -.7), (59, .08, .7), (62, .08, -.4), (67, .11, .4), (71, .11, 0), (76, .13, .1), (79, .13, -.1))]; [M(I.lowbrass(m, r_(), z * .9, .8), ex, .10) for m in (43, 50)]; M(I.timp(43, r_(), .4), ex, .22); M(I.cymbal(r_(), .7), ex, .06, .2); [M(I.vibes(m, r_(), .7), ex, .05, p) for m, p in ((83, -.3), (88, .3))]
    scene("proud", s[4], pb - .5, proud, .02, .6, "hall", .15)
    def stroll():                                      # the bass tiptoes off, a little too early
        e, n = fit(C, pb, s[5]); [M(I.ubass(CH[(k + 4) % 8][0], r_(), .3), pb + k * e, .2) for k in range(1, n + 0)]; [M(I.brush(r_()), pb + (k + H_) * e, .03, .3) for k in range(n)]
    scene("stroll", pb, s[5] - .1, stroll, .1, .4, "alley", .05)
    # ============ 5. NOW THE WEIRD PART: the light falls; the bass alone walks the case (the windows are plucks, see build.py) ============
    def weird():
        a, z = s[5], s[6]; e, n = fit(C, a, z, 1); [M(I.ubass(m - 24, r_(), F(d * e) * 1.05), a + q * e, .26) for q, m, d in MOTIF]; M(I.ubass(45, r_(), .2), a + (2 + H_) * e, .14) if n > 2 else 0
    scene("weird", s[5], s[6] - .1, weird, .05, .8, "blue", .15)
    # ============ 6. not MISSING ... HIDING: tiptoe, and up the house front: a rising glissando into a cosy chord ============
    up, fr, top = B["up"], B["freeze"], B["top"]
    def creep(): e, n = fit(C, s[6], up); [M(I.ubass((43, 47, 50, 52)[k % 4], r_(), .22), s[6] + k * e, .22) for k in range(n)]; [M(I.brush(r_()), s[6] + (k + H_) * e, .03, .3) for k in range(n)]; [M(I.pizz(m, r_(), .15), s[6] + (k + H_) * e, .06, p) for k in range(n) for m, p in ((59, -.4), (62, .4))]
    scene("creep", s[6], up - .1, creep, .05, .3, "alley", .05)
    def climb():
        sc = [m for m in range(48, 92) if m % 12 in (7, 9, 11, 2, 4)]; n = len(sc)
        for i, m in enumerate(sc): u = i / (n - 1); f = up + (fr - .8 - up) * u ** .88; M(I.harp(m, r_(), .5), f, .06 + .05 * u, -.6 + 1.2 * u); M(I.vibes(m, r_(), .3, .5), f, .02 + .03 * u, .6 - 1.2 * u)
        z = ns(F(fr - 1 - up)); u = np.linspace(0, 1, z); [M(I.bend(m + 19 * u ** 1.1, r_(), "clar") * np.interp(u, [0, .8, 1], [.2, 1, 0]), up, .035, p) for m, p in ((55, -.4), (62, .4))]; [M(I.ubass(m, r_(), .25), up + (fr - up) * q, .16) for q, m in ((0, 43), (.25, 45), (.5, 47), (.75, 50))]
    scene("climb", up, fr - .5, climb, .1, .3, "alley", .05, tuple(C["hiding"]["cameraTravelsUp"]))
    s7, sk, pk = s[7], B["sink"], B["peekUp"]
    def nest():                                        # a cosy toy piano; they hold their breath; then the smallest lullaby
        [M(tp(m, r_(), .9), fr, .12, p) for m, p in ((55, -.5), (62, .5), (67, -.25), (71, .25), (76, 0))]; pads((43, 55, 59, 64), fr, s7, .035, .35, .03); e = (s[8] - s7) / 2.45; w_ = lambda q: s7 + q * e
        tune(w_, s7, s[8] - .5, [(tp, 0, .11, .1), (vb, 0, .04, -.2)], NESTT); [M(I.felt(m, r_(), .6), w_(q), .10, -.2) for q, m in ((0, 48), (1, 43), (2, 48))]; pads((55, 59, 62), s7, s[8], .022, .35, .1)
    scene("nest", fr - .5, s[8] - .1, nest, .02, .5, "nest", .06)
    # ============ 7. about a MONTH: neat little plucks (the leaves and the baby's two notes are in build.py) ============
    mp = B["monthPulse"]
    def month():
        a, z = s[8], s[9]; e, n = fit(C, a, z, 1)
        for k in range(n): M(I.ubass((43, 47, 48, 50)[k % 4], r_(), .25), a + k * e, .20); M(I.brush(r_(), .07), a + (k + H_) * e, .03, .4); [M(I.pizz(m, r_(), .16), a + (k + H_) * e, .05, p) for m, p in zip(((59, 62, 67), (59, 62, 66), (60, 64, 67), (60, 66, 69))[k % 4], (-.5, 0, .5))]
        [M(tb(m, r_(), .24, .7), mp, .05, p) for m, p in ((60, -.6), (66, .6), (69, -.3), (74, .3))]
    scene("month", s[8], s[9] - .1, month, .05, .4, "alley", .06)
    # ============ 8. TWICE as long: the neighbours pack; they are off (their run is in build.py); then nobody ============
    go, s10 = B["go"], s[10]
    def pack(): e = (go - s[9]) / 2; [M(I.pizz(m, r_(), .2), s[9] + k * e / 2, .10, .2 * (-1) ** k) for k, m in enumerate((69, 72, 74, 78))]; [M(I.ubass(m, r_(), .2), s[9] + k * e, .2) for k, m in enumerate((45, 50))]
    scene("pack", s[9], go - .1, pack, .05, .3, "alley", .04)
    def gone(): e, n = fit(C, go, s10); [M(I.ubass((43, 47, 45, 50)[k % 4], r_(), .2), go + k * e, .2 - .03 * k) for k in range(n)]; [M(I.brush(r_(), .07), go + (k + q) * e, .04 - .01 * k, .4) for k in range(n) for q in (.33, H_)]
    scene("gone", go, s10 - .1, gone, .05, .4, "alley", .05)
    fu = B["full28"]
    def still():
        e, n = fit(C, s10, s[11], 1)
        for k in range(n): M(I.ubass((40, 45, 38, 50)[k % 4], r_(), .3), s10 + k * e, .2); M(I.brush(r_()), s10 + (k + H_) * e, .035, .3); [M(I.clarinet(m, r_(), F(e) * .5), s10 + (k + H_) * e, .035, p) for m, p in zip(((55, 59, 64), (55, 60, 64), (54, 60, 62), (54, 60, 62))[k % 4], (-.5, 0, .5))]
    scene("still", s10, s[11] - .1, still, .05, .4, "alley", .05)
    # ============ 9. when they finally come OUT: a grand slow door ============
    dj, du, dt, s12 = B["doorJerk"], B["doorUp"], B["doorTop"], s[12]
    def door():
        [M(I.timp(38, r_(), .5), f, .10) for f in (s[11], dj)]; n = ns(F(dt + .5 - du)); u = np.linspace(0, 1, n)
        for i, m in enumerate((38, 45, 50, 57, 62, 67, 69, 74)): M((lambda x: x * np.linspace(.3, 1, len(x)) ** 1.2)(I.wideb(m, r_(), F(dt + .8 - du), .5, F(dt - du) * .85)), du, .07 - .003 * i, (-1) ** i * .1 * i)
        k = 11; [M(I.harp(m, r_(), .7), du + (dt - du) * (.35 + .62 * i / k), .03 + .006 * i, -.6 + 1.2 * i / k) for i, m in enumerate((50, 57, 62, 64, 66, 69, 74, 76, 78, 81, 86))]; [M(I.timp(38, r_(), .2), du + (dt - du) * (.4 + .6 * i / 14), .01 + .006 * i, -.2) for i in range(14)]
    scene("door", s[11], dt - .1, door, .05, .3, "hall", .04)
    def open_():                                       # the door stands open: D major, wide and warm
        for i, m in enumerate((38, 45, 50, 57, 62, 66, 69, 74)): z = F(s12 + 3 - dt); M(tb(m, r_(), z, .75), dt, .07, (-1) ** i * .1 * i); M(I.horn(m, r_(), z, .5), dt, .06, (-1) ** (i + 1) * .1 * i)
        M(I.timp(38, r_(), .7), dt, .16); M(I.cymbal(r_(), 1.2), dt, .05); [M(gb(m, r_(), 1.0), dt, .04, p) for m, p in ((78, -.3), (81, .3), (86, 0))]
    scene("open", dt - .1, s12 - .1, open_, .02, .5, "hall", .12)
    # ============ 10. almost FULL ... SIZE!: the baby's two notes, colossal ============
    fl, sz, s13 = B["full"], B["size"], s[13]
    def step(): z = fl - .2; pads((38, 50, 57, 60, 66), s12, z, .05, .5, .1); [M(I.timp(38, r_(), .2), s12 + (z - s12) * i / 14, .02 + .008 * i) for i in range(4, 14)]
    scene("step", s12, fl - .1, step, .1, .3, "hall", .05)
    def grand(ms, lo, f0, f1, g=1.0):
        d = F(f1 - f0); [M(tb(m, r_(), d, .85), f0, .08 * g, p) for m, p in zip(ms, (-.7, .7, -.4, .4, -.15, .15, 0, .1))]; [M(I.lowbrass(m, r_(), d, .8), f0, .12 * g) for m in lo]; M(I.timp(lo[-1], r_(), .6), f0, .2 * g); [M(I.section(m, r_(), d, .03, .10, .6), f0, .035 * g, p) for m, p in zip(ms[-4:], (-.8, .8, -.5, .5))]
    scene("full", fl - .1, sz - .3, lambda: grand((54, 57, 60, 62, 66, 69, 74), (38, 50), fl, sz - .3, .9), .02, .3, "hall", .04)
    def size(): grand((55, 59, 62, 64, 67, 71, 76, 79), (31 + 12, 50), sz, sz + 14.0); M(I.cymbal(r_(), 1.2), sz, .06); [M(I.vibes(m, r_(), .9, .4), sz + 14 + 1.6 * i, .035, .3 * (-1) ** i) for i, m in enumerate((76, 74, 71))]
    scene("size", sz - .1, s13 - .1, size, .02, .8, "hall", .12)
    # ============ 11. So you probably HAVE seen one: back to work, as ever ============
    w4 = W["square"]; s14, s15 = s[14], s[15]
    def square(): band(w4, 0, (s14 - s13) / P0 - .05, 0); tune(w4, s13, s14 - .5, CASE, MOTIF)
    scene("square", s13, s14 - .1, square, .05, .4, "alley", .06)
    def close(): e, n = fit(C, s14, s15); [M(I.ubass(m, r_(), .3), s14 + k * e, .2 - .04 * k) for k, m in ((0, 45), (1, 50))]; M(I.vibes(72, r_(), .8, .6), s14, .05); M(I.vibes(66, r_(), .8, .6), s14, .05, .3)
    scene("close", s14, s15 - .1, close, .05, .5, "alley", .04)
    # ============ 12. GROWN-UP!: the case ... and the answer (build.py) at the same time ============
    w5 = W["reveal"]; gu, s16 = B["grownup"], s[16]; bw = C["bubWin"][0]; ge = min(s16 + 11, bw)      # (its last note rings over the cut: the case is solved)
    def grown():
        tune(w5, gu, ge - .2, [(mb, 0, .15, -.05), (cl, 0, .08, -.25), (vb, 0, .09, .2), (lambda m, r, d: I.horn(m, r, d, .5), -12, .06, .1)], [(q, m, d if q < 2 else (ge - w5(2)) / (w5(2) - w5(1))) for q, m, d in MOTIF]); pads((55, 59, 62, 67, 69), gu, ge, .045, .7, .03); [M(I.nylon(m, r_(), .8), gu + .5 * i, .05, p) for i, (m, p) in enumerate(((55, -.5), (62, 0), (67, .5)))]
    scene("grown", gu, ge - .1, grown, .02, .6, "sky", .12)
    ht, ha = B["headTurn"], B["headThere"]
    scene("look", ht, s16 + 8, lambda: M(I.bowed(43, r_(), F(s16 + 8 - ht)), ht, .2, -.2), .5, 3.0, "alley", .10)      # BEAN's very slow head: one low bowed note
    # ============ 13. Have YOU ever spotted one?: on tiptoe, with one ear at the sky ============
    sh, ml, s17 = B["shade"], B["momLand"], s[17]
    def tiptoe():
        e = P0; w_ = lambda q: bw + q * e; tune(w_, bw, ml - 1, [(pz, 0, .12, .1), (cl, -12, .05, -.2)], TIPTOE[:3]); [M(I.ubass(m, r_(), .25), w_(q), .18) for q, m in ((0, 40), (1, 45))]; n = ns(F(ml - 1 - sh)); u = np.linspace(0, 1, n); [M(I.bend(m - 24 * u ** 1.4, r_(), "clar") * np.interp(u, [0, .3, .9, 1], [.3, 1, .7, 0]), sh, .05, p) for m, p in ((74, -.3), (78, .3))]
    scene("tiptoe", bw, ml - .5, tiptoe, .1, .4, "alley", .05)
    # ============ 14. the mother: slow, elegant, disappointed ============
    s18, spg = s[18], B["spring"]
    def mother():
        a = ml + 5.5; e = (s18 - a) / 3.3
        for k in range(4):
            f = a + k * e; b, c, m = ((48, (55, 60, 64), 79), (43, (55, 59, 62), 74), (45, (57, 60, 64), 76), (50, (54, 60, 62), 69))[k]; M(I.ubass(b, r_(), .5), f, .2); [M(I.harp(x, r_(), .7), f + e * (.33 + .16 * i), .05, p) for i, (x, p) in enumerate(zip(c, (-.5, 0, .5)))]; [M(fn(m, r_(), F(e) * .9), f, g, p) for fn, g, p in ((vb, .08, .2), (cl, .05, .3))]
        pads((48, 55, 64), a, a + 2 * e, .025, .5, .1); pads((50, 57, 60, 66), a + 2 * e, s18, .025, .5, .1)
    scene("mother", ml + 5, s18 - .1, mother, .5, .5, "alley", .05)
    # ============ 15. THE LAST LAUGH: her look = only air. The hat drops: the case again, as if nothing had happened; its last note is frame 0 ============
    w6 = W["again"]
    def again():
        band(w6, 0, 1.95, 4, 1.0, 1.0, 1.0, [(43, (59, 62, 64, 67))] * 4 + [(43, (59, 62, 64, 67)), (50, (60, 62, 66, 69)), (43, (59, 62, 64, 67)), (43, (59, 62, 64, 67))]); tune(w6, B["hatLand"], TOTAL - .5, CASE, [(q, m, min(d, .85)) for q, m, d in MOTIF[:3]]); M(I.pizz(74, r_(), .2), w6(1 + H_), .05, .1)
    scene("again", B["hatLand"], TOTAL, again, .02, .3, "alley", .05)
    return BUS
