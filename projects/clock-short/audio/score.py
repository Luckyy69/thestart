# The music of "Clock": A TRAVELLING BOSSA THAT IS ALWAYS A LITTLE LATE, built on ONE three-note motif that says the time. 8:43 = the 8th, the 4th and the 3rd note of the scale (A major: high A, D, C sharp; daaa, da-dum).
#   THE JOKE: the motif comes, bright and clear, and every time it falls apart into forgotten notes: he checks again and again.
#     frame 0: PHONE's hop: the motif, bright (vibraphone, glass bell, soft strings) . lid shut: the band goes on INSIDE THE BOX, far away and dull . NO idea: 8 ... 3 ... 4 sag and drop, in the wrong order (build.py) . the board: the motif, giant and soft, right behind him: he does not notice
#     again: an octave lower, shorter, grumpy . the plane covers the sun: the band sinks under a filter, a blue pad, the motif over D minor (nobody can place it)
#   THE GOLDEN PARCEL: the motif as a procession: toy brass, kettledrums, a little snare; twice, the second time higher; it arrives, it waits, it grows ... and is cut off in the middle by a button. It slides down the hatch as a chord. The next one gets one trumpet, and a dry wooden NO.
#   the laboratory: neat plucks; the letter is found: the motif's FIRST note, bright. Then the screen is empty: that note alone, thin air, nothing follows. Whirling letters = soft mallets with no order at all.
#   the wombat sleeps: the motif in a hammock (one sway = one of its breaths) . LAZY!: the bossa wants to start and slumps down into the hammock.
#   everybody wants to know: the whole tune, up to the question ... and then no music at all. The motif is due: three empty knocks (build.py). The next note is frame 0.
# THE GRID: 856 frames = 64 beats at 134.6 BPM, swung (an off-beat = 2/3); every scene is pinned to the beats of the picture (grids() below), re-read on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HOME = 81; H_ = 2 / 3
MOTIF = [(0, 81, .62), (H_, 74, .30), (1, 73, .90)]      # (beat, midi, beats): EIGHT, FOUR, THREE
ANSWER = [(1 + H_, 76, .30), (2, 78, .60), (2 + H_, 69, .30), (3, 71, .60), (3 + H_, 76, .85)]
THEME = MOTIF + ANSWER                                    # 0 .. 4 2/3: the lid
OUTRO = MOTIF + [(1 + H_, 78, .30), (2, 83, .60), (2 + H_, 76, .30), (3, 80, .60), (3 + H_, 73, .30), (4, 78, .55), (4 + H_, 86, .50)]      # everybody wants to know: up, up ... and no answer
GRUMP = [(3 + H_, 61, .3), (4, 66, .3), (4 + H_, 57, .3), (5, 62, .3), (5 + H_, 59, .25)]
BORED = [(0, 57, 1), (1, 62, 1), (2, 59, 1), (3, 52, 1), (4, 60, 1)]
NEAT = [(0, 69, 1), (1, 76, 1), (2, 73, 1), (3, 80, 1), (4, 74, 1), (5, 71, 1), (6, 78, 1), (7, 68, 1), (8, 76, 1), (9, 74, 1)]      # the laboratory
TUNES = {"motif": MOTIF, "theme": THEME, "theme twice": THEME + THEME, "outro": OUTRO, "grump": [(0, 69, 1), (1, 62, 1), (2, 61, 1)] + GRUMP, "procession": MOTIF + MOTIF, "bored": BORED * 2, "neat": NEAT}
# the harmony of the bossa: (from beat, bass, fifth in the bass, chord)
CH = [(0, 45, 40, (57, 61, 64, 68)), (1 + H_, 42, 49, (61, 64, 69, 71)), (2 + H_, 47, 42, (62, 66, 69, 73)), (3 + H_, 40, 47, (62, 66, 68, 73))]
CH2 = [(0, 45, 40, (57, 61, 64, 68)), (1 + H_, 50, 45, (61, 66, 69, 76)), (2 + H_, 47, 42, (62, 66, 69, 73)), (3 + H_, 40, 47, (62, 66, 68, 73))]
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)
def grids(C):
    """where the beats of every scene lie: name -> a function beat -> frame, pinned to the picture; build.py checks it from the same table"""
    B, TOTAL = C["beats"], C["total"]; W = {}; s = {q["id"]: q["a"] for q in C["shots"]}
    def knots(k):
        k = sorted(k); x, y = zip(*k); return lambda q: float(np.interp(q, x, y)) if x[0] <= q <= x[-1] else (y[0] + (q - x[0]) * (y[1] - y[0]) / (x[1] - x[0]) if q < x[0] else y[-1] + (q - x[-1]) * (y[-1] - y[-2]) / (x[-1] - x[-2]))
    W["hook"] = knots([(0, 0), (H_, B["land0"]), (4 + H_, B["lidShut1"])])
    bd, e = B["boardPulse"], C["beatP"]; W["board"] = knots([(0, bd), (1, B["shrug"] if 8 < B["shrug"] - bd < 17 else bd + e)])
    W["again"] = knots([(0, B["land1"]), (H_, B["land1"] + .56 * (B["again"] - B["land1"])), (1, B["again"])])
    W["again2"] = knots([(1, B["again"]), (1 + H_, B["pulse2"]), (5 + H_ + .3, s[5])])
    e2 = (s[24] - s[22]) / round((s[24] - s[22]) / e * 3) * 3; W["outro"] = lambda q: s[22] + q * e2
    W["knocks"] = knots([(0, B["nothing"]), (H_, B["peek"]), (1, B["sigh"])])
    return W

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15, box=-31.5, empty=-21, board=-17.5, again=-16.3, weird=-19.5, arrive=-20, march=-14.5, carpet=-15.5, fall=-15.5, sad=-20.5, bored=-20.5, late=-16.5, dull=-21, line=-21, lab=-17.5, kay=-15.5, blank=-23, whirl=-20.5, drop=-24.5, hammock=-19.5, broken=-20, bossa=-16.3, slump=-17, ask=-16.2)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *C["hall"]["hornSwells"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]; W = grids(C)
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "sky": (make_ir(1.5, 723, hf=1.0, pre=.025, early=((.09, .5, -.6), (.17, .4, .6))), .16), "blue": (make_ir(2.4, 733, hf=.7, pre=.03), .30), "lab": (make_ir(.28, 713, hf=1.5), .08), "hall": (make_ir(2.2, 727, hf=.7, pre=.02), .24), "dry": (None, 0)}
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
    vb = lambda m, r, d: I.vibes(m, r, max(d * 1.5, .5), .25); ny = lambda m, r, d: I.nylon(m, r, max(d, .22)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); gl = lambda m, r, d: I.glock(m, r, .5); gb = lambda m, r, d: I.gbell(m, r, max(d, .7)); tb = lambda m, r, d, br=1.0: I.toybrass(m, r, max(d, .10), br); mb = lambda m, r, d: I.mutebrass(m, r, max(d, .09)); ma = lambda m, r, d: I.marimba(m, r, .35)
    def held(ms, f0, f1, g, a=.12, bri=.55, vib=.10, sh=None, tr=0):      # strings; sh = [(place 0..1, loudness)]; tr = tremolo strokes a second
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.trem(m, r_(), F(f1 - f0), tr, bri) if tr else I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, bri); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(nrm(x) * q, f0, g * (np.max(np.abs(nrm(x) * q))), -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tune(w, a, b, voices, notes):                 # the notes that lie between frames a and b, on the time line w; voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            f = w(q)
            if a - .02 <= f < b: [M(fn(m + tr, r_(), max(F(w(q + d) - f) * .95, .08)), f, g, p) for fn, tr, g, p in voices]
    def bossa(w, q0, q1, ch, per=4 + H_, g=1.0, br=1.0, perc=1.0, busy=True):      # THE BAND: round bass (long, short-long), soft plucked chords that push over the beat, brushes in swing, a rim on the clave
        at_ = lambda q: [c for c in ch if c[0] <= (q % per) + .01][-1]; hit = lambda q: q0 - .01 <= q < q1 - .01
        for k in range(int(np.floor(q0)) - 1, int(np.ceil(q1)) + 1):
            _, ro, fi, cs = at_(k if k >= 0 else 0); d = F(w(k + 1) - w(k))
            if hit(k) and k % 2 == 0: M(I.ubass(ro if k % 4 == 0 or per < 4 else at_(k)[1], r_(), min(d * 1.1, .5)), w(k), .24 * g)
            if hit(k + H_) and k % 2 == 1: M(I.ubass(at_(k + H_)[2], r_(), min(d * .5, .3)), w(k + H_), .16 * g)
            if hit(k): M(I.swish(r_(), min(.2, d * .5), .3), w(k), .035 * g * perc, -.35); M(I.shaker(r_()), w(k), .016 * g * perc, .5)
            if hit(k + H_): M(I.shaker(r_()), w(k + H_), .030 * g * perc, .5)
            if hit(k) and k % 2: M(I.brush(r_()), w(k), .055 * g * perc, -.2)
            for q in ((k,) if k % 4 in (0, 1) else ()) + ((k + H_,) if k % 4 in (1, 2, 3) and busy else ()):
                if hit(q): c = at_(q + .35)[3]; [M(I.nylon(m, r_(), min(d * .8, .4), .3 * br), w(q) + .22 * i, .062 * g, p) for i, (m, p) in enumerate(zip(c, (-.6, -.2, .25, .6)))]
            for q in (k,) if k % 4 in (0, 3) else (k + H_,) if k % 4 == 1 else ():
                if hit(q): M(I.rim(r_()), w(q), .028 * g * perc, .3)
    s = {q["id"]: q["a"] for q in C["shots"]}; P0 = C["beatP"]
    LEAD = [(vb, 0, .15, .05), (ny, 0, .11, -.15), (gb, 12, .022, .25)]
    def due(t0, a): return [M(fn(m + t, r_(), F(d)), t0, g, p) for fn, m, t, d, g, p in a]
    # ============ 1. YOU CHECK THE TIME!: 8:43 ============
    w = W["hook"]; ls = B["lidShut1"]
    def hook():
        [M(fn(m, r_(), 1.0), 0, g, p) for fn, m, g, p in ((I.vibes, 81, .20, 0), (gb, 93, .05, .2), (I.gbell, 81, .10, -.15))]; [M(fn(MOTIF[k][1] + t, r_(), .22 if k == 1 else .6), w(MOTIF[k][0]), g, p) for k in (1, 2) for fn, t, g, p in ((gb, 0, .09, -.1), (gb, 12, .03, .2), (I.vibes, 0, .06, 0))]
        bossa(w, 0, 4 + H_ + .1, CH, 99); tune(w, 0, ls + .5, LEAD, THEME)
    scene("hook", 0, ls + .6, hook, .02, .4, "toy", .05)
    # ============ 2. AWAY: the band plays on inside the box ============
    def box(): z = lambda q: ls + (q - (4 + H_)) * P0; bossa(z, 4 + H_, 5.6, [(0, 45, 40, (57, 61, 64, 68))], 99); [M(I.vibes(m, r_(), .4), z(q), .1) for q, m, _ in [(4 + H_, 69, 1), (5, 73, 1), (5 + H_, 71, 1)]]
    scene("box", ls + .6, s[2] - .1, box, .3, 1.5, "dry", .02, (), [(0, 330), (1, 230)])
    # ============ 3. ... NO idea: it was here a moment ago ============
    no = B["no"]
    def empty():
        w_ = lambda q: s[2] + q * (no - s[2]) / 1.3333; bossa(w_, 0, 1.3, [(0, 41, 48, (60, 64, 69, 71))], 99, .9, .8, .7); [M(I.vibes(m, r_(), .8, .5), s[2] + k * 4.4, .06, p) for k, (m, p) in enumerate(((76, -.3), (71, .3), (72, 0)))]
        z = s[3]; n_ = ns(F(z - no)); u = np.linspace(0, 1, n_); [M(I.warmpad(m, r_(), F(z - no), .4, .10), no, .05, p) for m, p in ((41, 0), (53, -.6), (57, .6), (60, -.3), (64, .3), (71, .1))]
        f, k = no + 20, 0                             # ... and small forgotten notes trickle after them
        while f < z - 1: M(I.vibes((65, 72, 60, 69, 57, 64, 53)[k % 7], r_(), .6, .8), f, .045 - .003 * k, (-1) ** k * .4); f += 3.1; k += 1
    scene("empty", s[2], s[3] - .1, empty, .05, 1.0, "sky", .12)
    # ============ 4. ... what time it IS!: it hangs right over him, giant ============
    w2 = W["board"]
    def board():
        e, n = fit(C, s[3], s[4], 2); [M(I.pizz((45, 52, 47, 52, 49, 52)[k % 6], r_(), .25), s[3] + k * e, .10 if k % 2 == 0 else .055, -.35) for k in range(n)]; [M(I.brush(r_()), s[3] + k * e, .025, .4) for k in range(1, n, 2)]
        for (q, m, d), c in zip(MOTIF, ((57, 61, 64), (54, 57, 62), (52, 57, 61))): f = w2(q); z = w2(q + d) if q < 1 else s[4] - 2; [M(fn(m + t, r_(), F(z - f)), f, g, p) for fn, t, g, p in ((I.horn, -12, .13, -.1), (I.horn, 0, .09, .15), (vb, 0, .08, 0))]; [M(I.horn(x, r_(), F(z - f), .35), f, .04, p) for x, p in zip(c, (-.6, 0, .6))]
    scene("board", s[3], s[4] - .1, board, .05, .8, "sky", .10)
    # ============ 5. So you check AGAIN!: shorter, lower, grumpy ============
    w3, w4 = W["again"], W["again2"]
    def again():
        a = s[4]; st = [B["lidBang"], B["hopUp"] + 4]; [M(I.ubass(42, r_(), .2), f, .2) for f in st]
        for q, m in ((0, 69), (H_, 62), (1, 61)): f = w3(q); [M(fn(m + t, r_(), .13), f, g, p) for fn, t, g, p in ((mb, 0, .15, .2), (pz, 0, .17, 0), (ma, 0, .15, .1), (I.clarinet, 0, .06, -.2))]; [M(I.nylon(x, r_(), .14), f, .05, p) for x, p in zip(((57, 61, 66), (50, 62, 66), (54, 57, 66))[(0, H_, 1).index(q)], (-.6, 0, .6))]; M(I.ubass(42 if q != H_ else 38, r_(), .16), f, .18)
        tune(w4, B["again"] + 1, s[5], [(mb, 0, .11, .2), (pz, 0, .10, -.1), (lambda m, r, d: I.clarinet(m - 12, r, max(d, .1)), 0, .05, -.3)], [(q - 2, m, d) for q, m, d in GRUMP])
        k = 2
        while w4(k) < s[5] - 1: M(I.ubass((42, 49, 47, 40)[k % 4], r_(), .2), w4(k), .17); M(I.brush(r_()), w4(k), .05, -.2); M(I.rim(r_()), w4(k + H_), .03, .3); [M(I.nylon(m, r_(), .12), w4(k + H_), .05, p) for m, p in zip(((57, 61, 64), (56, 61, 66), (57, 62, 66), (56, 59, 62))[k % 4], (-.6, 0, .6))]; k += 1
    scene("again", s[4], s[5] - .1, again, .05, .3, "toy", .05)
    # ============ 6. NOW THE WEIRD PART: the plane covers the sun ============
    u_ = lambda f: (f - s[5]) / (s[6] - s[5]); ps = B["planeStop"]
    def weird():
        a, z = s[5], s[6]; w_ = lambda q: a + q * P0; bossa(w_, 0, 1.2, [(0, 42, 49, (61, 64, 69, 71))], 99, 1.0); pads((38, 45, 50, 53, 57, 61, 64, 69), a + 3, B["dive"] + 2, .10, .9, .45); pads((45, 53, 57, 61, 64), B["dive"] - 5, z + 2, .035, .5, .2); held((57, 61, 65), B["shade"], z, .04, sh=[(0, .1), (.7, 1), (1, .4)])
        e = (z - ps) / 1.9; [M(add(nrm(I.vibes(m, r_(), 1.0, .4)), .5 * nrm(I.gbell(m - 12, r_(), 1.0))), ps - 5 + q * e, .10, p) for (q, m, d), p in zip(MOTIF, (-.3, .3, 0))]
    scene("weird", s[5], s[6] - .1, weird, .05, .8, "blue", .15, (), [(0, 9000), (u_(B["shade"]), 6000), (u_(B["shadeDone"]), 480), (u_(B["dive"]), 200), (1, 180), (1.4, 180)])
    # ============ 7. YOUR EYES WORKED: the golden parcel ============
    ld, fan = B["parcelLand"], B["fanfare"]; hs = C["hall"]["hornSwells"]
    def arrive():
        a = s[6]; k = 10; [M(I.timp(40, r_(), .2), a + (ld - a) * (i / k) ** .85, .03 + .012 * i, -.2) for i in range(k)]; [M(I.harp(m, r_(), .6), a + (ld - a) * i / 9, .045 + .004 * i, -.6 + .13 * i) for i, m in enumerate((52, 57, 61, 64, 69, 73, 76, 81, 85))]; held((64, 69, 73), a, ld, .035, tr=13, sh=[(0, .1), (1, 1)])
        [M(tb(m, r_(), .28), ld, .06, p) for m, p in ((57, -.6), (61, .6), (64, -.3), (69, .3), (73, 0))]; M(I.timp(45, r_(), .5), ld, .18); [M(I.march_snare(r_()), ld + 5 + 1.12 * i, .022 + .006 * i, .3) for i in range(max(0, int((fan - ld - 5) / 1.12)))]; held((62, 68, 71, 76), ld + 3, fan, .03, tr=13, sh=[(0, .3), (1, 1)])
    scene("arrive", s[6], fan - .3, arrive, .2, .3, "hall", .04)
    # ============ 8. PERFECTLY!: the procession: 8, 4, 3 ... 8, 4, 3 ============
    GOLD = [(45, (57, 61, 64, 69)), (42, (57, 62, 66)), (40, (57, 61, 64, 69)), (42, (57, 61, 66, 69)), (38, (57, 62, 66, 69)), (45, (57, 61, 64, 69))]
    def march():
        z = s[8]; hz = [*hs, z + .5]
        for k, f in enumerate(hs):
            d = F(hz[k + 1] - f); m = MOTIF[k % 3][1]; b, c = GOLD[k % 6]; up = k >= 3; [M(fn(m + t, r_(), d * .97), f, g, p) for fn, t, g, p in ((tb, 0, .17, -.05), (tb, -12, .10, .15), (I.brass, 0, .05, 0), (gl, 12, .035, .3), *(((tb, 12, .055, .2), (gb, 12, .04, -.2)) if up else ()))]
            [M(tb(x, r_(), d * .95, .8), f, .055, p) for x, p in zip(c, (-.75, .75, -.4, .4))]; M(I.lowbrass(b, r_(), d * .9, .8), f, .13); M(I.timp(b, r_(), .4), f, .16, -.2); [M(I.march_snare(r_()), f + (hz[k + 1] - f) * q, g, .3) for q, g in ((0, .06), (.5, .03), (.75, .035))]
        M(I.cymbal(r_(), 1.2), hs[0], .05); M(I.cymbal(r_(), 1.2), B["cheer"], .07); [M(I.harp(x, r_(), .7), B["gleam"] + .9 * i, .04, -.5 + .14 * i) for i, x in enumerate((69, 73, 76, 81, 85, 88, 93, 97))]
    scene("march", fan - .3, s[8] - .1, march, .02, .3, "hall", .12, tuple(hs))
    # ============ 9. ... your brain just ...: it arrives; it waits; it grows ============
    ar, tp = B["arrive"], B["tip"]
    def carpet():
        a = s[8]; e = (ar - a) / 1.75; w_ = lambda q: a + q * e
        for (q, m, d), (b, c) in zip(MOTIF, (GOLD[0], GOLD[1], GOLD[2])): z = w_(q + d) if q < 1 else ar; [M(fn(m + t, r_(), F(z - w_(q))), w_(q), g, p) for fn, t, g, p in ((tb, -12, .13, 0), (tb, 0, .10, .1), (I.horn, -12, .06, -.2))]; [M(tb(x, r_(), F(z - w_(q)), .6), w_(q), .045, p) for x, p in zip(c, (-.7, .7, -.3, .3))]; M(I.oom(b, r_(), .3), w_(q), .13); M(I.timp(b, r_(), .3), w_(q), .08)
        [M(I.march_snare(r_()), a + i * e / 4, .02 + .01 * (i % 4 == 0), .3) for i in range(7)]; z = tp - .3; [M(tb(m, r_(), F(z - ar), .7) * np.linspace(.2, 1, ns(F(z - ar))) ** 1.2, ar, .10, p) for m, p in ((56, -.7), (62, .7), (64, -.35), (71, .35), (74, 0), (76, .1))]; held((76, 80, 83, 86), ar, z, .055, tr=13, sh=[(0, .15), (1, 1)]); k = int((z - ar) / 1.12); [M(I.timp(40, r_(), .2), ar + 1.12 * i, .02 + .10 * i / k) for i in range(k)]; [M(I.march_snare(r_()), ar + 1.12 * i, .008 + .03 * i / k, .3) for i in range(k)]
    scene("carpet", s[8], tp - .2, carpet, .05, .12, "hall", .012)      # (... and is cut off: a dry button)
    # ============ 10. THREW IT IN THE TRASH: the whole golden chord slides down the hatch ============
    fl, tr_ = B["fall"], B["trash"]
    def fall(): n = ns(F(tr_ - fl)); u = np.linspace(0, 1, n); [M(I.bend(m - 27 * u ** 1.5, r_()) * np.interp(u, [0, .85, 1], [.8, 1, .3]), fl, .07, p) for m, p in ((57, -.7), (61, .7), (64, -.4), (69, .4), (73, 0), (81, .1))]
    scene("fall", fl, tr_ - .05, fall, .3, .15, "toy", .03)
    fc = B["faces"]
    def sad(): z = s[11]; [M(add(nrm(I.pizz(m, r_(), .45)), .6 * nrm(I.vibes(m, r_(), .6, .6))), f, .11, p) for f, m, p in ((fc, 62, -.3), (fc, 65, .3), (B["capSlip"], 60, .3), (B["capSlip"], 63, -.3))]; pads((38, 50, 57, 65), fc, z, .04, .3, .1)
    scene("sad", s[10], s[11] - .1, sad, .05, .6, "sky", .08)
    # ============ 11. THE OFFICE: nothing happens here, in slow four ============
    CHEW = 2 * np.pi / .42 / 2
    def dull_(a, z): 
        k = 0
        while a + k * CHEW < z - 2: q, m, d = BORED[k % 5]; f = a + k * CHEW; M(I.clarinet(m, r_(), F(CHEW) * .8), f, .07, .2); M(I.oom(m - 12 if k % 2 == 0 else 40, r_(), .22), f, .12, -.1); M(I.woodblock((76, 72)[k % 2], r_()), f, .025, -.5); M(I.pizz(m, r_(), .3), f, .06, 0); k += 1
    scene("bored", s[11], s[12] - .1, lambda: dull_(s[11], s[12]), .05, .5, "lab", .08)
    # ============ 12. am I LATE?: one trumpet, one hope ... NO ============
    p2, la, st_ = B["parcel2"], B["late"], B["noStamp"]
    def late():
        a = s[12]; ts = (a, a + .6 * (p2 - a), p2)
        for k, f in enumerate(ts): z = (ts + (la - .5,))[k + 1]; [M(fn(MOTIF[k][1] + t, r_(), F(z - f)), f, g, p) for fn, t, g, p in ((tb, 0, .16, 0), (tb, -12, .07, .1))]; [M(tb(x, r_(), F(z - f), .6), f, .04, p) for x, p in zip(GOLD[k][1], (-.7, .7, -.3, .3))]; M(I.timp(45, r_(), .25), f, .09)
        z = st_ - .4; held((68, 74, 78, 83), la, z, .06, tr=13, sh=[(0, .15), (1, 1)]); k = int((z - la) / 1.12); [M(I.march_snare(r_()), la + 1.12 * i, .006 + .035 * i / k, .3) for i in range(k)]; [M(I.timp(40, r_(), .2), la + 1.12 * i, .01 + .08 * i / k) for i in range(k)]; h = np.pi / .42; [M(add(nrm(I.pizz(m, r_(), .25)), .6 * nrm(I.vibes(m, r_(), .4))), la + h * i, .08 + .02 * i, .2 * (-1) ** i) for i, m in enumerate((76, 78, 80)) if la + h * i < z - 1]
    scene("late", s[12], st_ - .3, late, .05, .12, "hall", .012)
    dl = B["dull"]
    def dull(): z = s[14]; n = ns(F(z - dl)); u = np.linspace(0, 1, n); [M(I.bend(m - 5 * u, r_(), "clar") * np.interp(u, [0, .6, 1], [1, .7, 0]), dl, .07, p) for m, p in ((57, -.4), (61, .4), (45, 0))]
    scene("dull", dl, s[14] - .1, dull, .4, 1.0, "lab", .05)
    by = B["bye"]; scene("line", by + 5, s[15] - .1, lambda: dull_(by + 6, s[15]), .3, .6, "lab", .06)
    # ============ 13. IN ONE STUDY: neat plucks; FOUND = the first note of the motif ============
    fo, kn = B["found"], B["kIn"]
    LB = ((45, 61, 64), (47, 62, 66), (49, 64, 68), (50, 66, 69), (52, 68, 71), (52, 68, 74))
    def lab():
        a = s[15]; e, n = fit(C, a, fo, 2)
        for k in range(n):
            c = LB[min(5, 6 * k // n)]; f = a + k * e; M(I.pizz(c[0] if k % 2 == 0 else c[0] + 12, r_(), .25), f, .11 if k % 2 == 0 else .05, -.3); M(I.woodblock(90 if k % 2 == 0 else 85, r_()), f, .020, .5); [M(I.pizz(m, r_(), .18), f, .05, p) for m, p in zip(c[1:], (-.5, .5)) if k % 2]
            if k < n - 1 and k < len(NEAT): m = NEAT[k][1]; M(I.pizz(m, r_(), .25), f, .09, .2); M(I.xylo(m + 12, r_()), f, .03, .4)
        held((68, 74), B["scan"], fo, .03, tr=13, sh=[(0, .1), (1, 1)]); [M(fn(HOME + t, r_(), .8), fo, g, p) for fn, t, g, p in ((I.vibes, 0, .20, 0), (gb, 0, .10, .1), (gb, 12, .05, -.2), (I.pizz, 0, .1, 0))]; pads((57, 61, 64, 69), fo, s[16], .035, .6, .02)
    scene("lab", s[15], s[16] - .1, lab, .05, .4, "lab", .05)
    def kay():
        a, z = s[16], s[17]; e, n = fit(C, a, z, 1); w_ = lambda q: a + q * e; bossa(w_, 0, n, [(0, 45, 40, (57, 61, 64, 68)), (1 + H_, 50, 45, (61, 66, 69, 73))], 99, .9); [M(fn(HOME + t, r_(), .9), kn, g, p) for fn, t, g, p in ((I.vibes, 0, .20, .1), (gb, 0, .10, .2), (gb, 12, .06, -.2), (ny, 0, .12, 0))]; pads((57, 61, 64, 69, 73), kn, z, .035, .7, .02); [M(I.celesta(m, r_(), .6), B["beam"] + 1.4 * i, .05, -.4 + .16 * i) for i, m in enumerate((81, 85, 88, 93, 97))]
    scene("kay", s[16], s[17] - .1, kay, .05, .4, "lab", .06)
    # ============ 14. ... and right AFTER: an empty screen ============
    bl, le = B["blank"], B["lean"]
    def blank():                                       # only the first note, thin air round it; no third, nothing follows
        a, z = s[17], s[18]; pads((57, 64, 71, 76, 83), bl, z + 1, .035, .5, .25); [M(I.pizz(m, r_(), .2), a + k * (bl - a) / 2, .09, -.3 + .6 * k) for k, m in enumerate((57, 64))]; M(add(nrm(I.vibes(HOME, r_(), 1.2, .5)), .4 * nrm(I.gbell(HOME, r_(), 1.2))), le, .10, 0)
    scene("blank", s[17], s[18] - .1, blank, .1, 1.0, "sky", .12)
    # ============ 15. many couldn't say: soft mallets, no order ============
    wh, lf = B["whirl"], B["letterFall"]
    def whirl():
        a = s[18]; pads((50, 57, 63, 68, 74), a, lf, .03, .35, .3); q = rng(843); f, last = wh + 9.0, 0
        while f < lf - 1:
            m = int(q.choice([x for x in (62, 65, 68, 71, 73, 76, 78, 82, 84, 87) if abs(x - last) > 3])); last = m; M(add(nrm(I.vibes(m, r_(), .5, .6)), .6 * nrm(I.marimba(m, r_(), .3))), f, q.uniform(.05, .10), float(np.sin(.35 * (f - wh)) * .8)); f += q.uniform(1.4, 4.2)
    scene("whirl", s[18], lf + .5, whirl, .3, 1.5, "sky", .05)
    def drop(): pads((50, 57, 62), lf, s[20], .03, .25, .1); [M(I.vibes(m, r_(), .6, .8), lf + 2 + 2.4 * k, .05 - .006 * k, (-1) ** k * .4) for k, m in enumerate((69, 65, 60, 57))]
    scene("drop", lf + .5, s[20] - .1, drop, .3, 1.0, "sky", .10)
    # ============ 16. THE WOMBAT SLEEPS: the motif in a hammock ============
    HM = C["sleep"]["breathPeriod"]; br, zz = B["broken"], s[21]
    def sway(a, z, g=1.0, mot=True, air=1.0):                   # one sway = one breath: bass down, chord up
        f, k = a, 0
        while f < z - 2: b, c = ((50, (57, 61, 66)), (45, (57, 61, 64)))[k % 2]; M(I.ubass(b, r_(), .7), f, .20 * g); [M(I.nylon(m, r_(), .7, .1), f + HM * .5 + .7 * i, .06 * g, p) for i, (m, p) in enumerate(zip(c, (-.5, 0, .5)))]; M(I.swish(r_(), .4, .5), f, .03 * g * air, .3); f += HM; k += 1
        if mot: [M(fn(m - 12, r_(), F(d * HM)), a + q * HM * .75, g_ * g, p) for q, m, d in MOTIF for fn, g_, p in ((vb, .13, 0), (ny, .06, .2))]
    scene("hammock", s[20], br - .3, lambda: sway(s[20], br), .3, .2, "sky", .03)
    def broken(): n = ns(F(zz - br)); u = np.linspace(0, 1, n); [M(I.bend(m - 3 * (1 - np.exp(-u * 3)) + .35 * np.sin(2 * np.pi * 3.2 * u) * (1 - u), r_(), "clar") * np.interp(u, [0, .5, 1], [1, .5, 0]), br, .05, p) for m, p in ((50, 0), (56, -.4), (62, .4), (67, .1))]; [M(I.toypiano(m, r_(), .5), br, .06, p) for m, p in ((62, -.3), (68, .3))]
    scene("broken", br - .3, zz - .1, broken, .3, .8, "toy", .08)
    # ============ 17. ... it's just LAZY!: the bossa wants to start ... and lies down ============
    lz = B["lazy"]
    def wake(): w_ = lambda q: zz + q * (lz - zz) / (4 / 3); bossa(w_, 0, 1.3, CH2, 99, 1.0); tune(w_, zz, lz - .5, LEAD, MOTIF)
    scene("bossa", zz, lz - .1, wake, .05, .2, "toy", .03)
    def slump():
        z = s[22]; n = ns(.46); u = np.linspace(0, 1, n); [M(I.bend(m - 12 * u ** 1.4, r_()) * np.interp(u, [0, .75, 1], [1, .8, 0]), lz, .055, p) for m, p in ((57, -.6), (61, .6), (64, -.3), (69, .3), (73, 0))]; M(I.ubass(45, r_(), .5), lz, .2); sway(lz + .46 * 30 - 3, z, 1.0, False, .15); [M(I.vibes(m, r_(), .9, .5), lz + 10.7 + 8 * k, .10 - .02 * k, 0) for k, m in enumerate((69, 62, 61)) if lz + 10.7 + 8 * k < z - 1]
    scene("slump", lz - .1, s[22] - .1, slump, .05, .8, "sky", .10)
    # ============ 18. HAS THIS HAPPENED TO YOU?: they all want to know ============
    w5 = W["outro"]; z5 = s[24]
    def ask(): bossa(w5, 0, 5.3, CH2, 99); tune(w5, s[22], z5 - 1, LEAD, OUTRO); held((68, 74, 78, 83), w5(3 + H_), z5, .035, tr=12, sh=[(0, .1), (1, 1)]); pads((57, 61, 64, 68), s[22], w5(1 + H_), .03, .5, .05); pads((56, 62, 66, 71), w5(3 + H_), z5, .035, .6, .1)
    scene("ask", s[22], z5 - .1, ask, .05, .25, "toy", .02)
    # ============ 19. THE LAST LAUGH: no music. The next note is frame 0. ============
    return BUS
