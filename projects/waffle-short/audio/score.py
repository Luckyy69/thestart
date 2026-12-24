# The music of "Waffle": A GAME SHOW AT BREAKFAST, built on ONE four-note jingle that says the word: WAF-(a)-F-FLE = do, fa, mi, DO' (C, F, E, high C; dum, da-da, DUM). Toy brass made of square waves, xylophone, hand percussion, a bouncing bass.
#   THE JOKE: every time a waffle lands the jingle comes with it, and every time it is more worn out (JINGLES below):
#     1 perfect . 2 a little out of tune . 3 two notes have changed places . 4 all of them have, and they waver . the giant one: only the rhythm, on skins and wood . "is that even a WORD?!": dry clicks that no longer mean anything.
#   the lid: the band goes under a filter that shuts, a deep blue pad . BROKE: a wrong chord, then puzzled plucks . the hall: a small office clockwork, faster and faster, then it sinks and stops.
#   the MEANING: blue glass; when it falls OFF: the jingle BACKWARDS, stretched into one long gliding line over wide chords, down and down (the heart of the film).
#   a grey square: one dull note, a silly bass under the wobbling blocks . it comes BACK: the jingle, whole and in tune, for the first time since frame 0, in a wide golden C major; the show goes on.
#   the last laugh: his card turns: a NEW word, a new, softer jingle ... whose fourth note is due at frame 776 = frame 0, and there the first waffle lands on it.
# THE GRID: beat() below: sixteenths that are pinned to the landings of the waffles (so every WHUMP is a downbeat), re-read from the picture on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HOME = 72
JINGLE = [(0, 72, 2), (2, 77, 1), (3, 76, 3), (6, 84, 4)]      # (sixteenth, midi, sixteenths): THE WORD
# how worn out it is at each waffle: [the order in which the four notes come, how many cents each is off, how bright it still is]
JINGLES = [((0, 1, 2, 3), (0, 0, 0, 0), 1.0), ((0, 1, 2, 3), (-22, 34, -38, -30), .85), ((0, 2, 1, 3), (-48, 40, -45, -60), .7), ((3, 1, 0, 2), (-70, 62, 55, -85), .5)]
NEWWORD = [(0, 79, 2), (2, 74, 1), (3, 81, 3)]; NEWDUE = 6     # the next word: three notes, softly; the fourth would come on frame 776
ANSWER = [(8, 79, 2), (10, 81, 1), (11, 79, 1), (12, 74, 2), (14, 71, 2)]
SHOW = JINGLE + ANSWER
OUTRO = [(0, 72, 2), (2, 77, 1), (3, 76, 3), (6, 84, 2), (8, 81, 1), (9, 83, 1), (10, 79, 2), (12, 77, 1), (13, 79, 1), (14, 74, 2)]
FALLING = [84, 76, 77, 72, 67, 60]                            # the word backwards ... and on, down
OFFICE = [(0, 67, 1), (2, 71, 1), (3, 69, 1), (5, 74, 1), (6, 72, 1), (8, 67, 1), (10, 65, 1), (11, 69, 1), (13, 64, 1), (14, 71, 1)]
TUNES = {"jingle": JINGLE, "show": SHOW, "show twice": SHOW + JINGLE, "outro": OUTRO, "falling": [(i, m, 1) for i, m in enumerate(FALLING)], "office": OFFICE, "new word": NEWWORD + [(6, 76, 2)], **{f"worn {k + 1}": [(0, JINGLE[i][1], 1) for i in q[0]] for k, q in enumerate(JINGLES)}}
CH = {"C": (36, (60, 64, 67)), "F": (41, (60, 65, 69)), "G": (43, (59, 62, 67)), "Am": (45, (60, 64, 69)), "Dm": (38, (62, 65, 69))}
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)
def beat(C):
    """THE GRID of the hook: sixteenth -> frame, pinned to the waffles: every landing is a downbeat. -> (function, the sixteenth of every landing)"""
    ld = [q["lands"] for q in C["waffles"]]; q, Q = 0, [0]
    for a, b in zip(ld, ld[1:]): q += 4 * max(1, round((b - a) / C["beatP"])); Q.append(q)
    e = C["beatP"] / 4; return (lambda x: float(np.interp(x, Q, ld)) if x <= Q[-1] else ld[-1] + (x - Q[-1]) * e), Q
def back(C):
    """... and of the end: the sticker slaps on = 0, nine frames after the first waffle starts to move again = 8, the band stops at the bison's glance"""
    B = C["beats"]; o = B["open"] + 9; n = 8 + 4 * max(1, round((B["glance"] - o) / C["beatP"])); return (lambda x: float(np.interp(x, [0, 8, n], [B["slap"], o, B["glance"]]))), n
def newword(C): B = C["beats"]; a = C["laugh"]["newPicture"]; return lambda x: a + (C["total"] - a) * x / NEWDUE
def fallpath(C):
    """the six notes of the fall: [(frame it is reached, midi)], slower and slower, the last one where it goes into the cloud"""
    B = C["beats"]; a, z = B["falls"], B["plop"]; u = np.linspace(0, 1, len(FALLING)) ** 1.25; return [(a + (z - a) * q, m) for q, m in zip(u, FALLING)]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(show1=-17, show2=-18, show3=-18.5, show4=-19.5, jing1=-14.5, jing2=-15, jing3=-15.5, jing4=-16.5, giant=-16.5, slow=-22, clicks=-19, doubt=-24, weird=-17, blue=-16.5, error=-16.5, puzzled=-20, hall=-19, faster=-17.5, tired=-18.5, closing=-22, peel=-20, fall=-14.5, empty=-23, silly=-19, wake=-18.5, lid=-18, gold=-16, jing6=-14.7, outro=-17, glance=-21, newword=-18.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"], *[q["lands"] for q in C["waffles"]], *[q["signLightsUp"] for q in C["jumps"]], *[q["lands"] for q in C["noise"]["lettersJump"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "sky": (make_ir(1.5, 723, hf=1.0, pre=.025, early=((.09, .5, -.6), (.17, .4, .6))), .16), "blue": (make_ir(2.4, 733, hf=.7, pre=.03), .30), "lab": (make_ir(.28, 713, hf=1.5), .08), "hall": (make_ir(2.2, 727, hf=.7, pre=.02), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="toy", tail=1.2, extra=(), low=None, notch=()):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes; notch = midi notes that are cut out of everything
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, notch, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 4) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            for m in notch: x = signal.sosfiltfilt(signal.butter(2, [I.m2f(m - .75), I.m2f(m + .75)], "bandstop", fs=SR, output="sos"), x, axis=-1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    tb = lambda m, r, d, c=0, br=1.0: I.tbrass(m, r, max(d, .11), br, c); xy = lambda m, r, d: I.xylo(m, r); gl = lambda m, r, d: I.glock(m, r, .5); ma = lambda m, r, d: I.marimba(m, r, .35); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); tp = lambda m, r, d: I.toypiano(m, r, max(d, .35)); gb = lambda m, r, d: I.gbell(m, r, max(d, .8))
    def held(ms, f0, f1, g, a=.12, bri=.55, vib=.10, sh=None, tr=0):      # strings; sh = [(place 0..1, loudness)]; tr = tremolo strokes a second
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.trem(m, r_(), F(f1 - f0), tr, bri) if tr else I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, bri); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(nrm(x) * q, f0, g * (np.max(np.abs(nrm(x) * q))), -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tune(w, a, b, voices, notes):                 # the notes that lie between frames a and b, on the time line w; voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            f = w(q)
            if a - .02 <= f < b: [M(fn(m + tr, r_(), max(F(w(q + d) - f) * .95, .08)), f, g, p) for fn, tr, g, p in voices]
    def jingle(k, w, q0, b):                          # THE WORD, in the state it is in at the k-th waffle
        order, cents, br = JINGLES[k]
        for (q, _, d), i in zip(JINGLE, order):
            m, c, f = JINGLE[i][1], cents[i], w(q0 + q); L = F(min(w(q0 + q + d), b) - f) * .95
            if f < b: [M(x, f, g, p) for x, g, p in ((tb(m, r_(), L, c, br), .15, 0), (tb(m - 12, r_(), L, c, .8 * br), .10, -.35), (I.xylo(m + 12 + c / 100, r_()), .10 * br, .35), (tb(m - 5 if m > 80 else m - 8 + (m == 72) * 3, r_(), L, c, .7 * br), .035 * br, .5))]
    def groove(w, q0, q1, chords, g=1.0, brass=1.0, perc=1.0, stop=None):      # THE BAND: the bass bounces (low, high), two wooden spoons, bongos, a box of cereal, the toy brass on the off-beats; chords = [(from sixteenth, name)]
        for q in range(q0, q1):
            f, d = w(q), F(w(q + 1) - w(q)); ro, ch = CH[[c for q_, c in chords if q_ <= q][-1]]
            if stop is not None and f >= stop: break
            if q % 4 in (0, 2): M(I.sbass(ro + (12 if q % 4 else 0), r_(), min(1.3 * d, .19)), f, .21 * g, 0)
            if q % 8 == 7: M(I.sbass(ro + 7, r_(), .10), f, .13 * g, 0)
            if q % 4 == 2: [M(I.tbrass(m + 12, r_(), d * .95, .75), f, .042 * g * brass, p) for m, p in zip(ch, (-.6, .1, .6))]
            M(I.shaker(r_()), f, .022 * perc * (1.4 if q % 4 == 2 else .8), .4)
            if q % 8 in (0, 3, 6): M(I.bongo(67 if q % 8 else 62, r_()), f, .10 * perc, -.35)
            if q % 8 in (4, 7): M(I.bongo(74, r_()), f, .07 * perc, -.2)
            if q % 8 == 4: [M(I.spoon(86 + k, r_()), f + .25 * k, .05 * perc, .25) for k in (0, 3)]
            if q % 4 == 0: M(I.kick(r_()), f, .16 * g)
    s = {q["id"]: q["a"] for q in C["shots"]}; P0 = C["beatP"]; w, Q = beat(C); L = [q["lands"] for q in C["waffles"]]
    # ============ 1. SAY THE WORD: the show opens; the fourth note of the jingle falls on the word itself ============
    def show1():
        groove(w, 0, Q[1], [(0, "C"), (4, "F"), (8, "G"), (12, "G")]); tune(w, 0, s[2], [(xy, 12, .09, .3), (ma, 0, .10, -.2), (lambda m, r, d: tb(m, r, d, 0, .8), 0, .06, .1)], ANSWER)
        [M(I.xylo(m, r_()), w(Q[1] - 4 + k), .06, -.3 + .2 * k) for k, m in enumerate((79, 83, 86, 89)) if w(Q[1] - 4 + k) < s[2]]
    scene("show1", 0, s[2] - .1, show1, .02, .4, "toy", .10)
    scene("jing1", 0, s[2] - .1, lambda: jingle(0, w, 0, s[2]), .02, .4, "toy", .10)
    CHS = {1: [(0, "Am"), (4, "F")], 2: [(0, "Dm"), (4, "G")], 3: [(0, "F"), (4, "G")]}
    for k in (1, 2, 3):                               # the pick-up into the landing belongs to the scene before it: a scene starts with its cut
        a, z, q0 = s[k + 1], s[k + 2], Q[k]
        def show(k=k, a=a, z=z, q0=q0): groove(w, q0, Q[k + 1], [(q0 + x, c) for x, c in CHS[k]], 1.0, 1.0 - .2 * k, 1.0 - .1 * k); M(I.sbass(43, r_(), .15), a, .14); [M(I.bongo(m, r_()), a + (L[k] - a) * u, .09, -.3) for u, m in ((0, 74), (.5, 67))]
        scene(f"show{k + 1}", a, z - .1, show, .02, .4, "toy", .10)
        scene(f"jing{k + 1}", L[k], z - .1, lambda k=k, z=z, q0=q0: jingle(k, w, q0, z), .02, .4, "toy", .10)
    # ============ 2. WAAAFFLE?: only the rhythm is left, on skins and wood ... it slows down with the falling giant ... everything stops ============
    g, tp_, fr = B["giant"], B["tip"], B["freeze"]; e4 = P0 / 4
    def giant():
        pads((30, 37, 42), s[5], g + 2, .05, .5, .1); [M(I.bongo(m, r_()), s[5] + (g - s[5]) * u, .08, -.3) for u, m in ((0, 74), (.5, 67))]
        [[M(fn(r_()), g + q * e4 * 1.25, a * (.6 if q == 6 else 1), p) for fn, a, p in ((lambda r: I.taiko(r, 42, .5, .3), .14, 0), (lambda r: I.woodblock(80.5, r), .12, .3), (lambda r: I.bongo(61.5, r), .12, -.3))] for q, _, _ in JINGLE]
    scene("giant", s[5], fr - .1, giant, .05, 1.0, "sky", .12)
    def slow():                                       # time runs out: the hand drum gets slower, one low chord bends down with the tipping waffle
        n = ns(F(fr - tp_)); u = np.linspace(0, 1, n); [M(I.bend(m - 5 * u ** 1.6, r_(), "clar") * (.35 + .65 * u), tp_, .06, p) for m, p in ((48, 0), (55, -.4), (60, .4), (66, 0))]; f, d = tp_ + 1., 2.4
        while f < fr - 1: M(I.bongo(67, r_()), f, .05, .3); f += d; d *= 1.35
    scene("slow", tp_, fr - .1, slow, .5, .4, "sky", .06)
    # ============ 3. IS THAT EVEN A WORD?!: clicks ============
    ap, z6 = B["apart"], s[7]
    def clicks():                                     # the rhythm once more, quite right ... then its pieces drift apart like the letters: they mean nothing any more
        f0 = s[6] + .5; ev = [(f0 + q * 2.35, 0) for q, _, _ in JINGLE] + [(ap + q, 1) for q in (0, 1.7, 5.2, 6.1, 10.4, 11.9, 12.6, 16.8, 19.1)]
        [M(I.drybit(r_(), (1, .82, 1.15, .7)[i % 4] * (1.1 if k else 1)), f, .10 if not k else .085, (0 if not k else (-.7, .6, -.3, .8, -.6, .2, .7, -.8, .4)[i % 9])) for i, (f, k) in enumerate(ev) if f < z6 - .5]
    scene("clicks", s[6], z6 - .1, clicks, .02, .3, "lab", .08)
    def doubt(): pads((48, 54, 58), s[6], z6 + 2, .05, .35, .25); held((66, 72), ap, z6, .03, sh=[(0, 1), (.4, .5), (1, .9)], tr=10)
    scene("doubt", s[6], z6 - .1, doubt, .4, .8, "sky", .12)
    # ============ 4. NOW THE WEIRD PART: a waffle over the sun: the band goes under it ============
    u_ = lambda f: (f - s[7]) / (s[9] - s[7]); lid = B["lid"]
    def weird():
        e = P0 / 4; ws = lambda q: s[7] + q * e; groove(ws, 0, int((s[9] - s[7]) / e), [(0, "C"), (4, "F"), (8, "Am"), (12, "Dm")], .55, 2.2); tune(ws, s[7], s[9], [(tb, 0, .13, 0), (xy, 12, .05, .3)], SHOW)
    scene("weird", s[7], s[9] - .1, weird, .03, .8, "blue", .2, (), [(0, 9000), (u_(B["dark"]), 7000), (u_(lid), 300), (1, 220), (1.4, 220)])
    def blue(): pads((32, 44, 51, 56, 60, 63, 67, 72), B["dark"], s[9] + 4, .09, .45, .45); pads((29, 41, 48), B["dive"], s[9] + 4, .06, .4, .1); held((51, 56, 63), B["dark"] + 6, s[9] + 2, .035, .4, .4)
    scene("blue", B["dark"], s[9] - .1, blue, 5, .8, "blue", .25)
    # ============ 5. BROKE: the wrong chord ... and five puzzled faces ============
    ck, lk = B["crack"], B["look"]
    def error(): [M(I.tbrass(m, r_(), F(min(9.5, lk - ck - 1)), .55), ck + d, .07, p) for m, d, p in ((54, .0, -.5), (60, .0, .5), (65, .0, -.2), (71, .0, .2))]; M(I.sbass(42, r_(), .3), ck, .14)
    scene("error", ck, lk - .1, error, .02, 1.0, "toy", .06)
    def puzzled(): [M(I.pizz(m, r_(), .3), lk + d, .10, p) for m, d, p in ((54, 0, -.3), (60, 0, .3), (53, 6, -.3), (59, 6, .3))]; pads((42, 48), ck + 8, s[10], .025, .4, .3)
    scene("puzzled", lk - 4, s[10] - .1, puzzled, .5, .5, "lab", .06)
    # ============ 6. THE SAME BRAIN CELLS: an office with a clock; faster and faster; it sinks ============
    a10, a12, a13, a14 = s[10], s[12], s[13], s[14]
    def office(a, z, k, g=1.0, up=0):                 # k = steps a beat
        e, n = fit(C, a, z, k); ro = (48, 53, 50, 55)
        for q in range(n): f = a + q * e; b = ro[q * 4 // n if n >= 8 else 0]; M(I.pizz(b + (12 if q % 2 else 0) + up, r_(), .22), f, .12 * g, -.3); M(I.spoon((84, 79)[q % 2], r_()), f, .04 * g, .4); (M(I.bongo(62 + 5 * (q % 4 == 3), r_()), f, .05 * g, -.5) if q % 2 == 0 else None)
        return e, n
    def hall(): e, n = office(a10, a12, 2); [M(I.toypiano(m + (0 if x < 16 else -2), r_(), .3), a10 + x * e, .045, .3) for r0 in range(0, n, 16) for q, m, _ in OFFICE for x in (r0 + q,) if x < n]
    scene("hall", a10, a12 - .1, hall, .05, .4, "hall", .10)
    def faster(): e, n = office(a12, a13, 4, 1.0, 2); [M(I.toypiano(m + (2, 4)[x * 2 // n], r_(), .25), a12 + x * e, .05, .3) for x in range(n) for q, m, _ in OFFICE if q == x % 16]; held((69, 74), a12, a13, .025, tr=13, sh=[(0, .1), (1, 1)])
    scene("faster", a12, a13 - .1, faster, .05, .4, "hall", .06)
    def tired():                                      # the clockwork runs down, every step lower
        f, d, k = a13 + 0., 3.1, 0; n = ns(F(a14 - B["tired"])); u = np.linspace(0, 1, n)
        while f < a14 - 1: M(I.pizz((62, 57, 60, 55, 57, 52, 53, 48, 48, 43)[min(k, 9)], r_(), .35), f, .12, -.3); M(I.spoon(82 - 2 * k, r_()), f, .035, .4); f += d; d *= 1.24; k += 1
        [M(I.bend(m - 7 * u ** 1.3, r_(), "clar"), B["tired"], .045, p) for m, p in ((57, -.4), (60, .4), (64, 0))]
    scene("tired", a13, a14 - .1, tired, .05, .8, "hall", .12)
    def closing(): pads((41, 48, 53, 56), a14, s[15], .05, .3, .2); [M(I.felt(m, r_(), .9), f, .13, p) for f, m, p in ((a14, 53, -.1), (B["stop"], 48, .1), (B["closed"] + 6, 41, 0))]
    scene("closing", a14, s[15] - .1, closing, .3, 1.0, "hall", .15)
    # ============ 7. SO THE MEANING ... falls OFF ============
    pe, lo, fa, pl = B["peel"], B["loose"], B["falls"], B["plop"]
    def peel(): pads((44, 51, 56, 60, 63, 67), s[15], lo, .05, .35, .3); pads((41, 48, 53, 57, 64), lo - 6, fa + 2, .05, .5, .3); [M(I.gbell(m, r_(), 1.0), pe + (lo - pe) * u, g, p) for u, m, g, p in ((0, 84, .07, .3), (.33, 77, .06, -.3), (.62, 76, .05, .3), (.95, 72, .04, -.3))]      # (the word once more, slowly, note by note, fainter and fainter)
    scene("peel", s[15], s[16] - .1, peel, .5, .8, "blue", .25)
    FP = fallpath(C)
    def fall():
        z = s[17]; t0 = FP[0][0]; pt = [(0, FP[0][1])]
        for (f0, m0), (f1, m1) in zip(FP, FP[1:]): pt += [(F(f0 - t0) + F(f1 - f0) * .45, m0), (F(f1 - t0), m1)]      # each note is held, then slides to the next
        pt += [(F(FP[-1][0] + 5 - t0), FP[-1][1]), (F(z - t0), FP[-1][1] - 5)]; x = I.glideline(pt, r_()); y = I.glideline([(q, m - 12) for q, m in pt], r_(), 1.4); sh = np.interp(np.linspace(0, 1, len(x)), [0, .08, .55, .85, 1], [.3, 1, .9, .55, 0]); M(x * sh, t0, .15, .05); M(y * sh, t0, .08, -.25)
        [M(I.harp(m, r_(), 1.2), f, .07 * (1 - .06 * i), .25) for i, (f, m) in enumerate(FP)]; [M(I.celesta(m + 12, r_(), .8), f + .8, .03 * (1 - .1 * i), -.35) for i, (f, m) in enumerate(FP)]
        ch = ((41, 48, 53, 57, 64, 69), (45, 52, 57, 60, 67, 72), (38, 50, 53, 57, 65, 69), (36, 48, 55, 60, 62, 67)); k = [FP[0][0], FP[2][0], FP[3][0], FP[5][0], z + 2]      # F, A minor, D minor, C with a ninth: wide, wider
        for i, c in enumerate(ch): pads(c, k[i] - (i > 0), k[i + 1] + 2, .060 - .006 * i, .65 - .08 * i, .08 if i == 0 else .15); held(c[3:], k[i], k[i + 1] + 1, .024, .15, .5)
        M(I.felt(29, r_(), 1.5), t0, .16)
    scene("fall", s[16], s[17] - .1, fall, .15, 2.5, "blue", .30)
    # ============ 8. A GREY SQUARE ... AND A FUNNY NOISE ============
    LJ = C["noise"]["lettersJump"]; n0 = LJ[0]["jumps"]
    def empty(): M(I.felt(45, r_(), 1.0), s[17], .16); M(I.felt(51, r_(), 1.0), s[17] + P0 * .5, .08); pads((45, 57), s[17], n0, .03, .25, .3)
    scene("empty", s[17], n0 - .1, empty, .1, .8, "sky", .15)
    def silly(): [M(I.pizz(m, r_(), .2), f, .10, -.2) for f, m in zip(np.linspace(n0, s[18] - 3, 9), (48, 54, 47, 55, 49, 53, 46, 54, 48))]
    scene("silly", n0, s[18] - .1, silly, .02, .4, "lab", .06)
    # ============ 9. IT COMES BACK ============
    wk, aw, lf, sl = B["wake"], B["awake"], B["lidOff"], B["slap"]
    def wake(): pads((43, 50, 55, 59), s[18], lf, .035, .4, .4); [M(add(nrm(I.celesta(m, r_(), .5)), .6 * nrm(I.pizz(m - 12, r_(), .25))), f, .09, p) for f, m, p in ((wk, 67, -.3), (wk + (aw - wk) / 2, 71, .1), (aw, 74, .3), (aw + 3, 79, .4), (aw + 6, 83, .5))]
    scene("wake", s[18], lf - .1, wake, .3, .4, "hall", .10)
    def lidoff(): z = sl; pads((43, 50, 55, 59, 65, 71), lf, z, .06, .9, .25); held((67, 71, 74, 77), lf, z, .035, tr=13, sh=[(0, .15), (1, 1)]); n = 9; [M(add(nrm(I.xylo(m, r_())), .6 * nrm(I.harp(m, r_(), .4))), lf + (z - lf) * k / n, .05 + .004 * k, -.5 + .11 * k) for k, m in enumerate((55, 59, 62, 65, 67, 71, 74, 77, 79))]
    scene("lid", lf, sl - .05, lidoff, .1, .15, "sky", .04, (), [(0, 700), (.8, 9000), (1.4, 9000)])
    w2, n2 = back(C)
    def gold():                                       # a wide golden chord; the light runs outwards
        z = w2(8) + 2; pads((36, 48, 55, 60, 64, 67, 72, 76), sl, z, .07, 1.0, .012); [M(I.stab(m, r_(), F(w2(5) - sl), 1.1), sl, .05, p) for m, p in ((60, -.7), (64, .7), (67, -.3), (72, .3), (76, 0))]; M(I.sbass(36, r_(), .4), sl, .22); M(I.kick(r_()), sl, .2); held((76, 79, 84), sl, z, .03, .03, .9)
        [M(add(nrm(I.celesta(m, r_(), .6)), .5 * nrm(I.glock(m, r_(), .5))), sl + 2 + 1.0 * k, .040, (-1) ** k * (.1 + .1 * k)) for k, m in enumerate((72, 76, 79, 84, 88, 91, 96))]
    scene("gold", sl, w2(8) + 1, gold, .02, 3.0, "hall", .25)
    def jing6():
        jingle(0, w2, 0, w2(12)); f = w2(6); [M(fn(m, r_(), .7), f, g, p) for fn, m, g, p in ((I.gbell, 84, .08, .2), (I.brass, 72, .07, -.2), (I.brass, 76, .05, .3), (I.brass, 79, .05, -.4))]
    scene("jing6", sl, w2(10), jing6, .02, 1.0, "toy", .15)
    gc = B["glance"]
    def outro():                                      # relief: the show goes on, warm and easy
        groove(w2, 8, n2, [(8 + 4 * k, c) for k, c in enumerate(("C", "F", "Am", "G", "C", "G", "C"))], .9, .8, .8, gc); ws = lambda q: w2(8 + q); tune(ws, w2(8), gc - 1, [(xy, 0, .08, .3), (ma, 0, .10, -.2), (lambda m, r, d: tb(m, r, d, 0, .6), 0, .045, 0)], OUTRO); pads((48, 55, 64), w2(8), gc, .02, .5, .2)
    scene("outro", w2(8), gc - .1, outro, .02, .5, "toy", .10)
    # ============ 10. THE LAST LAUGH: a new word ============
    cd = B["card"]; w3 = newword(C)
    def glance(): [M(I.pizz(m, r_(), .3), f, .10, p) for f, m, p in ((gc, 55, -.2), (gc, 59, .2), (B["oh"], 53, 0))]; pads((43, 50), gc, w3(0) + 8, .03, .3, .15)
    scene("glance", gc, B["oh"] + 6, glance, .1, 2.0, "toy", .08)
    def neww(): [([M(fn(m, r_(), max(F(w3(q + d) - w3(q)), .5)), w3(q), g, p) for fn, g, p in ((lambda m, r, d: I.vibes(m, r, d, .4), .16, -.1), (lambda m, r, d: I.felt(m - 12, r, d), .10, .1), (lambda m, r, d: I.tbrass(m, r, d, .35), .05, .2))]) for q, m, d in NEWWORD]; pads((41, 48, 57, 60), w3(0), TOTAL + 3, .035, .4, .15); held((62, 67), w3(2), TOTAL + 1, .022, tr=11, sh=[(0, .05), (.5, .4), (1, 1)])
    scene("newword", w3(0), TOTAL, neww, .02, .12, "toy", .02)
    return BUS
