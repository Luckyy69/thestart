# The music of "You too": A TREETOP RESTAURANT AT GOLDEN EVENING (marimba, warm gut strings, soft hand drums, a round bass; a light sway in 3 + 3 + 2) with ONE polite motif in two parts, in F:
#   THE QUESTION (the waiter): two small steps up, a bow, and it stays open on the leading note.   THE ANSWER ("you too"): the same gesture one step higher, and it goes home (its last two notes ARE "you TOO").
#   the hook: the question . MEAL: the warm chord . YOU TOO!: the answer, proud, much too early, a semitone too high, on two slams . the total stop: no music at all . WHY: one string folds.
#   the WEIRD part: the question sinks under a cloud . the brain kitchen: pizzicato, pots and pans in double tempo; the word plates are the question, note by note; the five slabs are the answer, note by note; HALFWAY: the answer over the top of half a question; the question's end arrives when the answer has left.
#   barely ANYTHING: nothing . the wall: a grand, shabby organ . THANKS / BYE / YOU TOO: three little gags with the answer . everybody says it . the race: MOUTH plays the answer in no time, BRAIN gets as far as one single slow note.
#   THE LAST LAUGH: the question, very politely (its last two notes are the panda's two nods) . the dignified pause: no music . a pick-up ... and the question begins again on frame 0.
# THE GRID: 768 frames = 64 beats at 150 BPM; every scene stretches its own beats a hair so that its cuts fall on them.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (eighth, midi, eighths)
QUESTION = [(0, 72, 1.5), (1.5, 77, .5), (2, 79, 1), (3, 74, 1), (4, 76, 2.5)]                                  # enjoy-your-meal?
ANSWER = [(0, 74, 1.5), (1.5, 79, .5), (2, 81, 1), (3, 72, 1), (4, 77, 3)]                                    # ... you TOO
WRONG = 1                                                                                                    # the first YOU TOO! is a semitone too high
SPIN = [(0, 65, .5), (.5, 72, .5), (1, 69, .5), (1.5, 77, .5), (2, 67, .5), (2.5, 76, .5), (3, 72, .5), (3.5, 64, .5), (4, 74, .5), (4.5, 69, .5), (5, 77, .5), (5.5, 65, .5), (6, 70, .5), (6.5, 79, .5), (7, 64, .5), (7.5, 72, .5)]      # the kitchen: precise and hectic
FAST = (74, 79, 81, 72, 77, 81, 84, 89)                                                      # MOUTH: the answer in no time, and on, and on
TUNES = {"question": QUESTION, "answer": ANSWER, "both": QUESTION + ANSWER, "round": QUESTION + QUESTION, "answers": ANSWER + ANSWER, "spin": SPIN + SPIN, "fast": [(k, m, 1) for k, m in enumerate(FAST)]}
CH = {"F": (41, (57, 60, 64, 67)), "Gm": (43, (58, 62, 65, 69)), "C": (36, (58, 62, 64, 69)), "Dm": (38, (57, 60, 65, 69)), "Bb": (46, (58, 62, 65, 69))}      # bass, upper voices
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)
def nods(B):                                          # the panda's question before the last laugh: it begins when he thinks, its last two notes are his nods
    a = B["thinks"]; n1, n2 = B["nod1"], B["nod2"]; e = (n1 - a) / 3; return [(a, 72), (a + 1.5 * e, 77), (a + 2 * e, 79), (n1, 74), (n2, 76)]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-16.5, meal=-15.5, say=-20, youtoo=-14, why=-24, weird=-19, hatch=-20.5, kitchen=-18, build=-17, half=-16.5, late=-20.5, tidy=-42, tiptoe=-22, organ=-14.5, grab=-20, stamp=-17.5, thanks=-19, bye=-19, again=-18.5, choir=-19, race=-20, go=-16.5, finish=-15, slow=-22, ending=-20, lid=-26, pickup=-22.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"dry": (None, 0), "tree": (make_ir(1.1, 911, hf=1.3, pre=.018, early=((.05, .4, -.6), (.09, .35, .6))), .16), "kitchen": (make_ir(.35, 913, hf=1.5, pre=.006), .10), "vast": (make_ir(2.2, 917, hf=.8, pre=.03), .24), "hall": (make_ir(1.8, 919, hf=.9, pre=.015), .26), "head": (make_ir(.7, 921, hf=1.2), .12)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="tree", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 2) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            x = shelf(x, 2200, 1.0, 'high'); x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    mar = lambda m, r, d: I.marimba(m, r, max(d, .45)); gut = lambda m, r, d: I.gut(m, r, max(d, .6)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .15), .4)); cel = lambda m, r, d: I.celesta(m, r, max(d, .5)); harp = lambda m, r, d: I.harp(m, r, max(d, .8)); org = lambda m, r, d: I.organ(m, r, max(d, .1)); st_ = lambda m, r, d: I.section(m, r, max(d, .15), .02, .1, .8)
    def pads(ms, f0, f1, g, bri=.5, a=.05): [M(I.wideb(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def strum(ms, f, g, fn=I.harp, d=1.0, step=.35): [M(fn(m, r_(), d), f + step * i, g, -.6 + 1.2 * i / max(1, len(ms) - 1)) for i, m in enumerate(ms)]
    def tune(notes, a, e, voices, q0=-9, q1=99, key=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of eighth 0, e = frames per eighth
        for q, m, d in notes:
            if q0 <= q < q1: [M(fn(m + tr + key, r_(), max(F(d * e) * .95, .07)), a + q * e, g, p) for fn, tr, g, p in voices]
    def sway(a, e, n, chords, g=1.0, key=0, drums=1.0, hands=True):      # THE SWAY of the restaurant: 3 + 3 + 2 eighths: a round bass, gut strings, soft hands; chords = [(eighth, name)]
        for k in range(n):
            nm = [c for q, c in chords if q <= k][-1]; bs, up = CH[nm]; z = k % 8
            if z in (0, 3, 6): M(I.ubass(bs + (0, 0, 0, 7, 0, 0, 12)[z] + key, r_(), F(e * 2.4)), a + k * e, .17 * g, -.05)
            if z in (1, 2, 4, 5, 7): m1, m2 = up[(k * 2) % 4], up[(k * 2 + 1) % 4]; M(I.gut(m1 + key, r_(), .5), a + k * e, .040 * g, -.5); M(I.gut(m2 + key, r_(), .5), a + k * e + .2, .040 * g, .5)
            if hands: M(I.hand(r_(), (48, 57, 60, 50, 57, 60, 48, 60)[z], .2, .3), a + k * e, (.10, .03, .045, .08, .03, .045, .085, .05)[z] * g * drums, (.25, .4)[k % 2]); M(I.shaker(r_(), .07), a + k * e, (.018, .010)[k % 2] * g * drums, -.35)
    CUT = lambda k: C["shots"][k - 1]["a"]; s = {k: CUT(k) for k in range(1, 23)}; s[23] = TOTAL; P0 = C["beatP"]
    WAITER = [(mar, 0, .125, .15), (gut, -12, .055, -.3), (cel, 12, .018, .45)]                                     # who plays the question
    # ============ 1. THE HOOK: lid up, a warm chord, the question ============
    ml = B["meal"]
    def hook():
        e, n = fit(C, 0, ml, 2); strum((53, 57, 60, 64, 67, 72), 0, .055, I.harp, 1.4, .12); pads((41, 48, 57, 64), 0, ml, .030, .5, .02); sway(0, e, n, [(0, "F"), (3, "Gm"), (4, "C")]); tune(QUESTION, 0, e, WAITER)
        [M(I.gut(m, r_(), .4), ml - e * (3 - k) / 1.5, .05, -.3 + .3 * k) for k, m in enumerate((67, 70, 74))]
    scene("hook", 0, ml - .1, hook, .02, .4, "tree", .15)
    say, yu, to, stp = s[3], B["you"], B["too"], B["stop"]
    def meal(): e, n = fit(C, ml, say, 2); pads((41, 48, 53, 57, 60, 64, 67), ml, say, .045, .8, .015); strum((53, 57, 60, 64, 67, 72, 76, 79), ml, .06, I.harp, 1.2, .22); M(I.ubass(41, r_(), .9), ml, .2); sway(ml, e, n, [(0, "F")], .5); M(I.marimba(77, r_(), .8), ml, .09); M(I.taiko(r_(), 41, .6, .15), ml, .10)
    scene("meal", ml, say - .1, meal, .02, .5, "tree", .15)
    pk = yu - 6                                       # the pick-up of the answer: he cannot wait
    def sayit():                                      # he fills up: the chord leans forward
        e, n = fit(C, say, pk, 2); [M(I.ubass(36 + (0, 7)[k % 2], r_(), F(e) * .9), say + k * e, .13) for k in range(n)]; [M(I.gut(m, r_(), .3), say + k * e, .035, (-1) ** i * .5) for k in range(n) for i, m in enumerate((58, 64, 67 + (k > n // 2)))]; [M(I.hand(r_(), 50 + 2 * (k % 3), .18, .3), say + k * e / 2, .025 + .05 * k / (2 * n), .3) for k in range(2 * n)]; pads((48, 55, 58, 64), say, pk, .03, .5, .4)
    scene("say", say, pk - .1, sayit, .1, .3, "tree", .06)
    def youtoo():                                     # THE ANSWER: proud, much too early, a semitone too high: its last two notes are the two slams
        PROUD = [(I.brass, 0, .06, .2), (mar, 0, .09, -.2), (I.horn, -12, .06, -.4), (cel, 12, .03, .4)]; k = WRONG
        for f, m in zip((pk, pk + 3, pk + 4.5), (74, 79, 81)): [M(fn(m + tr + k, r_(), .16), f, g * .8, p) for fn, tr, g, p in PROUD]
        [M(fn(72 + tr + k, r_(), F(to - yu) * .9), yu, g, p) for fn, tr, g, p in PROUD]; pads((36 + k, 48 + k, 55 + k, 58 + k, 64 + k), yu, to, .05, .9, .01); M(I.taiko(r_(), 37, .5, .3), yu, .14)
        [M(fn(77 + tr + k, r_(), F(stp - to) * .9), to, g * 1.2, p) for fn, tr, g, p in PROUD]; pads((41 + k, 48 + k, 53 + k, 57 + k, 60 + k, 65 + k, 69 + k), to, stp, .065, 1.1, .008); [M(I.brass(m + k, r_(), F(stp - to) * .85, .9), to, .045, p) for m, p in ((57, -.6), (60, .6), (65, -.3), (69, .4))]; M(I.taiko(r_(), 41 + k, .7, .4), to, .20)
        q = (stp - to) / 4; [M(I.marimba(m + k, r_(), .3), to + q * j, .06, .3 * (-1) ** j) for j, m in ((1, 72), (2, 77), (3, 81))]; [M(I.hand(r_(), 50, .2, .4), to + q * j, .07, .2) for j in (1, 1.5, 2, 3, 3.5)]
    scene("youtoo", pk, stp - .3, youtoo, .02, .5, "tree", .02)
    # ============ 2. (the total stop: NO MUSIC) ... WHY?! ============
    wy = B["why"]
    def why(): a, b = wy, s[6]; e = (b - a) / 4; M(I.sagpluck(66, r_(), .55, 10), a, .09, -.1); M(I.sagpluck(54, r_(), .55, 8), a, .07, .1); [M(I.pizz(m, r_(), .25), a + e * k, .06, .2 * (-1) ** k) for k, m in ((1, 50), (2, 49), (3, 44))]
    scene("why", wy, s[6] - .2, why, .02, .4, "dry", .005)
    # ============ 3. NOW THE WEIRD PART: under the cloud ============
    co = B["cover"]
    def weird():
        a = s[6]; e = (co - a) / 5; tune(QUESTION, a, e, [(mar, 0, .09, .15), (gut, -12, .06, -.3), (st_, 0, .035, .3)], -.01, 4.9); pads((41, 48, 56, 60), a, co, .05, .9, .02); pads((37, 44, 49, 53, 56, 60, 63), co - 2, s[7], .075, 1.0, .1); M(I.felt(37, r_(), .7), co, .13)
    scene("weird", s[6], s[7] - .1, weird, .1, .8, "vast", .20, (), [(0, 9000), (.12, 8000), ((co - s[6]) / (s[7] - s[6]), 290), (1.6, 270)])
    # ============ 4. THE KITCHEN FOR SENTENCES: double tempo ============
    def hatch():                                      # the dive: a pizzicato that finds its speed
        a, b = s[7], s[8]; t0, k = a, 0
        while t0 < b - .5: M(I.pizz((53, 60, 65, 69, 72, 77, 81)[min(k, 6)] + (0, 1)[k % 2] * 0, r_(), .2), t0, .05 + .01 * min(k, 6), .4 * (-1) ** k); t0 += max(1.4, 3.6 - .45 * k); k += 1
        pads((37, 44, 53, 60), a, b, .04, .4, .1)
    scene("hatch", s[7], s[8] - .1, hatch, .1, .3, "head", .06)
    HARM = ("F", "C", "Dm", "Gm")
    def mad(a, b, key=0, g=1.0, dens=1.0, pans=True):      # hectic and precise: pizzicato in sixteenths, a bass that trots, pots and pans that keep the time
        x, n = fit(C, a, b, 4); base = {"F": 0, "C": -5, "Dm": -3, "Gm": 2}
        for k in range(n):
            f = a + k * x; h = HARM[(k // 8) % 4]; bs = CH[h][0]; m = SPIN[k % 16][1]
            M(I.pizz(m + key, r_(), .16), f, (.075 if k % 4 == 0 else .05) * g, .45 * (-1) ** k)
            if k % 2 == 0: M(I.ubass(bs + key + (12 if k % 4 else 0), r_(), F(x * 1.6)), f, .15 * g, 0)
            if k % 4 == 2: [M(I.pizz(u + key, r_(), .14), f, .028 * g, p) for u, p in zip(CH[h][1], (-.6, -.2, .2, .6))]
            if pans and (k % 8 in (0, 3, 6) or (dens > 1 and k % 2)): M(I.panhit(r_(), (1, 1.26, 1.5, .84)[(k * 3) % 4], .16, .7), f, (.055 if k % 8 == 0 else .035) * g, (-.5, .1, .6)[k % 3])
            if k % 4 == 2: M(I.hand(r_(), 60, .12, .6), f, .05 * g, .2)
            M(I.shaker(r_(), .045), f, .016 * g * (1.4 if k % 2 else 1), -.3)
    scene("kitchen", s[8], s[9] - .1, lambda: mad(s[8], s[9]), .05, .3, "kitchen", .06)
    def built(): mad(s[9], s[10], 0, 1, 2); pads((48, 55, 58, 64), s[9], s[10], .03, .7, 1.0)
    scene("build", s[9], s[10] - .1, built, .05, .3, "kitchen", .06)
    snd, m3 = B["send"], B["plate3"] + 4; ab = C["halfway"]["boardYOUTOO"]; al = C["halfway"]["lidOn"]
    def half():                                       # HALFWAY: half a question ... and the whole answer over the top of it
        a = s[10]; mad(a, snd, 0, .75, 2); [M(mar(m, r_(), .4), f, .10, .3) for f, m in ((a + 1, 72), (a + 3.5, 77), (B["half"] + 6, 79))]; e = (al - ab) / 5
        tune(ANSWER, ab, e, [(I.brass, 0, .065, -.3), (mar, 0, .085, -.2), (st_, 0, .04, .3), (I.horn, -12, .05, .4)]); pads((41, 53, 57, 60, 65), al - e, snd, .05, .8, .02)
    scene("half", s[10], snd - .1, half, .03, .3, "kitchen", .06)
    def late():                                       # the answer has left; the end of the question arrives
        b = s[11]; x = 3; k = 0
        while snd + 4 + k * x < m3: M(I.pizz((77, 72, 69)[k % 3] - 0, r_(), .15), snd + 4 + k * x, .05, .3 * (-1) ** k); k += 1
        M(I.pizz(41, r_(), .3), snd, .1); M(mar(74, r_(), .4), m3, .11, .25); M(gut(62, r_(), .5), m3, .05); M(mar(76, r_(), .5), m3 + 3, .11, .25); M(gut(64, r_(), .5), m3 + 3, .05); [M(I.pizz(m, r_(), .3), m3 + 6, .035, p) for m, p in ((58, -.4), (60, .4), (64, 0))]
    scene("late", snd, s[11] - .3, late, .02, .5, "kitchen", .02)
    # ============ 5. IT BARELY BUILDS ANYTHING ... THE WALL ============
    def tidy(): pads((41, 48, 53), s[11] + 6, s[12], .05, .2, .5)                                                       # nearly nothing: one low, dark, tidy tone
    scene("tidy", s[11] + 6, s[12] - .1, tidy, 4, 2, "dry", .005)
    sl, sd = B["slide"], B["slid"]
    def tiptoe(): e, n = fit(C, s[12], sl, 2); [M(I.pizz((53, 60, 57, 55)[k % 4], r_(), .25), s[12] + k * e, .07, .25 * (-1) ** k) for k in range(n)]; pads((36, 48, 55, 58), sl - 4, sd, .05, .5, .5); [M(I.taiko(r_(), 41, .2, .05), sl + (sd - sl) * k / 10, .02 + .008 * k) for k in range(10)]
    scene("tiptoe", s[12], sd - .2, tiptoe, .05, .3, "head", .02)
    def organ():                                      # GRAND ... and shabby: the pipes no longer agree
        a, b = sd, s[13]; [M(I.organ(m, r_(), F(b - a), .02), a, .06 if m > 45 else .09, p) for m, p in ((29, 0), (41, 0), (48, -.4), (53, .4), (57, -.6), (60, .6), (65, -.2), (69, .3), (72, 0))]; e = (b - a) / 6; [M(I.organ(m, r_(), F(d * e), .01), a + q * e, .045, .1) for q, m, d in ((2, 77, 1), (3, 79, 1), (4, 81, 2))]; M(I.taiko(r_(), 41, .8, .2), a, .14)
    scene("organ", sd, s[13] - .1, organ, .01, .5, "hall", .25)
    bx, bo, sp = B["boxOut"], B["boxOn"], B["stamp"]
    def grab(): e, n = fit(C, s[13], bo, 2); [M(I.ubass((41, 48, 45, 43, 41, 36, 40, 36)[k % 8], r_(), F(e) * .9), s[13] + k * e, .13) for k in range(n)]; [M(I.gut(m, r_(), .3), s[13] + (k + .5) * e, .04, p) for k in range(n) for m, p in ((60, -.5), (64, .5), (69, 0))]; [M(I.hand(r_(), 60, .12, .4), s[13] + (k + .5) * e, .05, .3) for k in range(n)]; pads((48, 55, 58, 64), bx + 8, bo, .035, .6, .7)
    scene("grab", s[13], bo - .1, grab, .05, .3, "head", .05)
    def stamp(): strum((48, 55, 58, 62, 64, 70), bo, .05, I.gut, .6, .15); M(I.ubass(36, r_(), .4), bo, .16); [M(I.organ(m, r_(), F(s[15] - sp) * .95, .008), sp, .05, p) for m, p in ((41, 0), (53, -.5), (60, .5), (65, -.2), (69, .3))]; M(I.ubass(41, r_(), .4), sp, .18); M(mar(77, r_(), .5), sp, .08); e = (sp - bo) / 4; [M(I.pizz(m, r_(), .2), bo + e * k, .05, .3 * (-1) ** k) for k, m in ((1, 67), (2, 70), (3, 72))]
    scene("stamp", bo, s[15] - .1, stamp, .02, .4, "head", .08)
    # ============ 6. THREE GAGS WITH THE SAME ANSWER ============
    def thanks():                                     # to a door: a neat little musical box, and the door bows on the last note
        a, b = s[15], s[16]; e = (B["doorNods"] - a) / 4; tune(ANSWER, a, e, [(lambda m, r, d: I.mbox(m, r, .5), 12, .085, .1), (pz, -12, .06, -.3)]); [M(I.pizz(m, r_(), .2), a + e * k, .05, -.3) for k, m in ((0, 53), (1, 57), (2, 52), (3, 48), (4, 53))]; M(I.mbox(65 + 12, r_(), .4), B["doorNods"] + 3.4, .05, .4)
    scene("thanks", s[15], s[16] - .1, thanks, .02, .4, "tree", .06)
    def bye():                                        # to a guest who walks the same way: two players in the same step, exactly side by side, forever
        a, b = s[16], s[17]; e = (B["sameWay"] - a) / 2; tune(ANSWER[:2], a, e, [(I.clarinet, -12, .06, -.4), (I.clarinet, -5, .05, .4), (pz, -12, .06, -.4)]); w = (b - B["sameWay"]) / 5; [(M(I.clarinet(m, r_(), F(w) * .6), B["sameWay"] + w * k, .06, -.45), M(I.clarinet(m + 7, r_(), F(w) * .6), B["sameWay"] + w * k, .055, .45), M(I.ubass(m - 19, r_(), F(w) * .8), B["sameWay"] + w * k, .13)) for k, m in enumerate((67, 60, 65, 60, 65))]
    scene("bye", s[16], s[17] - .1, bye, .02, .3, "tree", .05)
    cl = B["clap"] + 2
    def again():                                      # to the panda, once more: proud again ... the lid cuts it off, and one string is ashamed
        a, b = s[17], s[18]; e = (cl - a) / 4; tune(ANSWER, a, e, [(I.brass, 0, .06, .2), (mar, 0, .09, -.2), (I.horn, -12, .05, -.4)], -.01, 3.9); pads((36, 48, 55, 58), a, cl, .04, .7, .02); M(I.sagpluck(65, r_(), F(b - B["regret"]), 7), B["regret"], .08, -.2); M(I.sagpluck(53, r_(), F(b - B["regret"]), 5), B["regret"], .07, .2)
    scene("again", s[17], s[18] - .1, again, .02, .4, "tree", .06, (cl,))
    AL = [B["all1"], B["all2"], B["all3"], B["all4"]]; sm = B["smile"]
    def choir():                                      # everybody has said it: one warm voice more with every board
        a, b = s[18], s[19]; pads((41, 48), a, sm, .04, .4, .1); M(I.felt(41, r_(), .5), a, .1); M(gut(57, r_(), .5), a + 4, .05)
        for f, m, p in zip(AL, (69, 67, 60, 65), (-.6, .6, -.3, .3)): M(gut(m, r_(), .9), f, .08, p); M(mar(m + 12, r_(), .5), f, .07, p); M(I.wideb(m - 12, r_(), F(b - f), .5, .04), f, .035, p)
        strum((53, 57, 60, 64, 67, 72), sm, .05, I.harp, .9, .25); M(I.ubass(41, r_(), .7), sm, .17); e = (b - sm) / 2; [M(I.ubass(m, r_(), .3), sm + e, .12) for m in (36,)]; M(I.hand(r_(), 48, .2, .3), sm, .08, .2)
    scene("choir", s[18], s[19] - .1, choir, .1, .4, "tree", .08, tuple(AL))
    # ============ 7. TOO FAST ============
    go, fi = B["go"], B["finish"]
    def race(): e, n = fit(C, s[19], go, 2); [M(I.pizz((48, 48, 50, 48, 52)[k % 5], r_(), .2), s[19] + k * e, .07 + .006 * k, -.3) for k in range(n)]; [M(I.hand(r_(), 50 + k // 3, .15, .3), s[19] + k * e / 2, .02 + .004 * k, .3) for k in range(2 * n)]; pads((36, 48, 55, 58), s[19], go, .035, .5, .5)
    scene("race", s[19], go - .1, race, .05, .2, "head", .03)
    def fast():                                       # MOUTH has finished the answer before anybody breathes in
        n = len(FAST); e = (fi + 3 - go) / n; [M(add(nrm(I.pizz(m, r_(), .15)), .8 * nrm(I.xylo(m, r_(), .2)), .5 * nrm(I.marimba(m - 12, r_(), .2))), go + k * e, .08 + .002 * k, -.45 + .1 * k) for k, m in enumerate(FAST)]; [M(I.ubass(m, r_(), F(e * 2.5)), go + 2 * k * e, .14) for k, m in enumerate((41, 43, 45, 48))]; [M(I.shaker(r_(), .04), go + k * e, .03, .3) for k in range(n)]
    scene("go", go, fi + 2.9, fast, .02, .2, "head", .01, (fi,))
    f0 = fi + 3; sb = B["blink"]
    def finish(): d = F(sb - f0); pads((41, 53, 57, 60, 65, 69), f0, sb - .5, .05, 1.0, .01); [M(I.brass(m, r_(), d * .8, .9), f0, .05, p) for m, p in ((65, -.4), (69, .4), (77, 0))]; M(mar(89, r_(), .3), f0, .06); M(I.taiko(r_(), 41, .5, .3), f0, .14); [M(I.gut(m, r_(), .3), f0 + 3 + 1.5 * k, .04, .3) for k, m in enumerate((72, 77, 81))]
    scene("finish", f0, sb - .5, finish, .02, 1.5, "head", .02)
    def slow(): M(add(nrm(I.vibes(50, r_(), F(s[21] - sb), .6, 3.0)), .7 * nrm(I.warmbass(38, r_(), F(s[21] - sb))), .35 * nrm(I.marimba(50, r_(), .5))), sb, .15, .2)                      # BRAIN: one single slow note (the first one of the answer)
    scene("slow", sb, s[21] - .1, slow, .05, .8, "head", .06)
    # ============ 8. THE LAST LAUGH ============
    th, tb, dn = B["thinks"], s[22], B["lidDown"]
    def ending():                                     # the golden evening again, and the question, very politely: its last two notes are two nods
        a = s[21]; e, n = fit(C, a, th, 2); pads((41, 48, 57, 64), a, th, .025, .4, .2); sway(a, e, n, [(0, "F"), (3, "Gm")], .8, 0, .7); [M(gut(m, r_(), .6), a + q * e, .05, .3) for q, m in ((0, 69), (1.5, 72))]
        for f, m in nods(B): M(mar(m, r_(), .7), f, .13, .15); M(gut(m - 12, r_(), .8), f, .06, -.3)
        M(I.ubass(43, r_(), .5), th, .12); M(I.ubass(36, r_(), .5), B["nod1"], .14); pads((48, 55, 58, 62), B["nod1"], tb, .025, .4, .2); [M(I.hand(r_(), 57, .15, .2), f, .035, .3) for f in np.linspace(th, B["nod2"], 7)]
    scene("ending", s[21], tb - .1, ending, .1, .5, "tree", .10)
    def lid(): [M(I.gut(m, r_(), .4), tb + 1 + .3 * i, .05, p) for i, (m, p) in enumerate(((48, -.3), (55, .3), (58, 0)))]
    scene("lid", tb, dn - .4, lid, .1, 1.0, "tree", .01)
    nx, bw = B["lidNext"], C["laugh"]["bow"][0]
    def pickup():                                     # ... and it all begins again: the sway comes back under the bow and leans into frame 0
        a = nx; e, n = fit(C, a, TOTAL, 2); u = lambda f: .05 + .95 * ((f - a) / (TOTAL - a)) ** 1.6; pads((36, 48, 55, 58, 62, 64), a + 5, TOTAL, .035, .5, .40)
        for k in range(2 * n): f = a + k * e / 2; M(I.hand(r_(), (50, 57, 60, 57)[k % 4], .18, .25), f, .055 * u(f), .3); (M(I.gut((60, 64, 67, 70, 72, 74, 76, 79, 82)[k % 9], r_(), .5), f, .06 * u(f), -.6 + .2 * k) if f > bw else None)
        [M(I.ubass(m, r_(), F(e) * .95), a + k * e, .14 * u(a + k * e)) for k, m in zip(range(n), (36, 43, 40, 36))]
    scene("pickup", nx, TOTAL, pickup, 1.5, .25, "tree", .15)
    return BUS
