# The music of "Built": two worlds. A POMPOUS CHAMPIONSHIP MARCH (brass, timpani, snare) for the arena, and THE CHAIR'S OWN TUNE: crooked, limping, in a major key, on home-made mallets that are never quite in tune. Synthesized instruments only (instruments.py). No voices, no singing.
#   the hook: the blocks slam into a brass chord, the march struts off . TERRIBLE!: a sour chord, everybody stops . crooked, wobbly: the chair's tune alone . YOU built it!: a warm cello under it . LOVE it!: lush strings carry the crooked tune ... 0.0: cut off (the flap is in build.py) .
#   the weird part: low, warm, far away in E . one study: marimba and pizzicato in D, folding . UGLY!: one limp chord . strangers: a cool bass and a brush . five cents: tiptoe, nothing, one coin . the makers: a harp and a cello . TWENTY-THREE!: a little fanfare .
#   the gala: a glittering show band . your brain thinks it's a: the drum roll . MASTERPIECE!: the crooked tune in full orchestra, the biggest moment of the film . not a bad chair: the second half of the tune, warm . YOUR: everything melts . only the koala does not: tiptoe .
#   the outro: march and crooked tune are friends . the leaf falls: the band thins out ... silence . no music at all in the last laugh; the stacking blocks and a snare lead into frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats)
CROOK = [(0, 72, .5), (.75, 69, .22), (1, 65, .6), (2, 71, .2), (2.28, 72, .5), (3, 74, .8), (4, 69, .5), (4.75, 67, .22), (5.22, 70, .4), (6, 64, .5), (6.75, 65, 1.1)]      # it limps: a wrong note that climbs onto the right one, a step that comes too late
CROOKH = [(0, "F"), (2, "C7"), (3, "Bb"), (4, "F"), (5, "Gm"), (6, "C7"), (6.7, "F")]
MARCH = [(0, 65, .7), (.75, 69, .2), (1, 72, .7), (1.75, 70, .2), (2, 77, .9), (3, 74, .45), (3.5, 70, .45), (4, 72, .7), (4.75, 67, .2), (5, 70, .7), (5.75, 69, .2), (6, 65, 1.2)]
MARCHH = [(0, "F"), (2, "Bb"), (3.5, "Eb"), (4, "F"), (5, "C7"), (6, "F")]
FOLD = [(0, 78, .3), (.5, 74, .3), (1, 81, .5), (1.75, 79, .2), (2, 73, .3), (2.5, 76, .3), (3, 74, .3), (3.5, 69, .3), (4, 71, .3), (4.5, 78, .3), (5, 76, .5), (5.75, 74, .2), (6, 79, .3), (6.5, 73, .3), (7, 74, .6)]      # the paper world
FOLDH = [(0, "D"), (2, "A7"), (3, "D"), (4, "G"), (5, "Em"), (6, "A7"), (7, "D")]
WEIRD = [(0, 59, .9), (1, 63, .4), (1.5, 61, .9), (2.5, 56, 1.4)]
SHOW = [(0, 79, .35), (.67, 76, .2), (1, 81, .3), (1.67, 82, .2), (2, 84, .35), (2.67, 79, .2), (3, 75, .3), (3.67, 76, .5), (4, 72, .3)]      # the gala, swung
SHOWH = [(0, "C"), (2, "A7"), (3, "D7"), (3.5, "G7"), (4, "C")]
FANF = [(0, 74, .22), (.33, 78, .22), (.67, 74, .22), (1, 81, .8), (2, 78, .3), (2.5, 79, .3), (3, 86, 1.2)]      # twenty-three
CH = {"F": (41, (5, 9, 0)), "C7": (36, (0, 4, 7, 10)), "Bb": (46, (10, 2, 5)), "Gm": (43, (7, 10, 2)), "Eb": (39, (3, 7, 10)), "D": (38, (2, 6, 9)), "A7": (45, (9, 1, 4, 7)), "G": (43, (7, 11, 2)), "Em": (40, (4, 7, 11)), "E": (40, (4, 8, 11)), "C": (36, (0, 4, 7)), "D7": (38, (2, 6, 9, 0)), "G7": (43, (7, 11, 2, 5)), "Bm": (47, (11, 2, 6))}
TUNES = {"crook": CROOK, "march": MARCH, "fold": FOLD, "weird": WEIRD, "show": SHOW, "fanfare": FANF}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-16.0, sour=-15.5, crook=-20, built=-17.5, love=-12.5, weird=-19, paper=-20, ugly0=-20, limp=-18.5, cool=-21, cents=-23.5, makers=-19.5, p23=-11.5, gala=-14.5, roll=-14.5, master=-6.0, warm=-18, your=-14.8, koala=-24, outro=-18)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"arena": (make_ir(1.1, 611, hf=1.0, pre=.024), .15), "sky": (make_ir(3.0, 623, hf=.6, pre=.03), .40), "hall": (make_ir(1.7, 617, hf=.9, pre=.018), .20), "wood": (make_ir(.22, 613, hf=1.6), .07), "paper": (make_ir(.35, 641, hf=1.3), .09), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="arena", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 3.0, 'high'), 160, -1.5, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- little helpers of the orchestra
    def tutti(f, d, ms, bass, g=1.0, bright=1.0, low=1.0):       # everybody on one chord
        for i, m in enumerate(ms):
            p = -.7 + 1.4 * i / max(len(ms) - 1, 1); M(add(nrm(I.section(m, r_(), d, .012, .10, 1.1 * bright)), .75 * nrm(I.brass(m, r_(), d, bright)) if 55 <= m < 82 else .4 * nrm(I.recorder(m, r_(), d)) if m >= 82 else .8 * nrm(I.horn(m, r_(), d))), f, .15 * g, p)
        M(I.dbass(bass, r_(), min(d, .6)), f, .25 * g * low); M(I.timp(bass if bass >= 38 else bass + 12, r_(), .8), f, .27 * g * low)
    def crash(f, g, d=1.6): x = lp(I.cymbal(r_(), d), 9000); M(x, f, g, -.35); M(lp(I.cymbal(r_(), d), 9000), f, g, .35)
    def roll(f0, f1, m, g0, g1, step=1.35, fn=I.timp):
        n = max(2, int((f1 - f0) / step))
        for i in range(n): u = i / n; M(fn(m, r_(), .35), f0 + (f1 - f0) * u, g0 + (g1 - g0) * u ** 1.6, .15)
    def gliss(f0, f1, ms, g, p0=-.6, p1=.6, fn=I.harp):
        for i, m in enumerate(ms): u = i / max(len(ms) - 1, 1); M(fn(m, r_()), f0 + (f1 - f0) * u, g * (.6 + .4 * u), p0 + (p1 - p0) * u)
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):   # tremolo strings that grow
        for i, m in enumerate(ms): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.12):
        for i, m in enumerate(ms): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99, tr0=0):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr + tr0, r_(), max(F(d * bp) * .96, .08)), a + q * bp, g, p)
    vn, pz = (lambda m, r, d: I.section(m, r, d, .018)), (lambda m, r, d: I.pizz(m, r, .4)); bar, mar, cel, gk, xy, cl = (lambda m, r, d: I.chairbar(m, r)), (lambda m, r, d: I.marimba(m, r)), (lambda m, r, d: I.celesta(m, r)), (lambda m, r, d: I.glock(m, r)), (lambda m, r, d: I.xylo(m, r)), I.clarinet
    br, hn, tp = (lambda m, r, d: I.brass(m, r, d, 1.1)), I.horn, (lambda m, r, d: I.muted(m, r, d))
    def oompah(a, b0, b1, h, bp=BP, g=1.0, drums=1.0, tr=0):      # tuba and snare, chest out
        for i in range(int(np.ceil(b0 * 2 - .01)), int(np.ceil(b1 * 2 - .01))):
            q = i / 2; ro, pcs = chord_at(h, q % 8); f = a + q * bp; ro += tr
            if i % 2 == 0: M(I.tuba(ro if i % 4 == 0 or ro < 42 else ro - 5, r_(), F(bp) * .42), f, .17 * g, -.1); M(I.timp(ro if ro >= 38 else ro + 12, r_(), .5), f, .13 * g * drums, .1)
            else: [M(I.horn(m + tr, r_(), F(bp) * .3, .8), f, .055 * g, -.45 + .15 * j) for j, m in enumerate(near(pcs, 55)[:3])]
            M(I.march_snare(r_()), f, (.05 if i % 2 else .03) * g * drums, .25); i % 4 == 3 and [M(I.march_snare(r_(), .06), f + bp * k, .03 * g * drums, .25) for k in (.17, .33)]
    # ============ 1. THE HOOK: the last blocks slam into a brass chord; the march struts off ... TERRIBLE!: a sour stop ============
    ls, wd, cr, wb = B["lastSlam"], B["wide"], C["cuts"][1], C["cuts"][2]; r0 = B["restack"] + 1 - TOTAL
    def hook():
        roll(r0, ls - .4, 53, .015, .13, 1.1); n = 14; [M(I.march_snare(r_(), .07), f, .012 + .045 * (i / n) ** 1.5, .25) for i, f in enumerate(np.linspace(r0, ls - .5, n, endpoint=False))]
        [M(I.brass(m, r_(), F(ls - f) * .9), f, .06 + .02 * k, -.2) for k, (f, m) in enumerate(((0, 60), (3, 65), (5, 69)))]; bp = (wd - ls) / 2.02
        tutti(ls, F(bp) * .62, (57, 60, 65, 69, 72, 77), 41, 1.0, 1.15, 1.2); crash(ls, .055); tune(MARCH[1:5], ls, bp, [(br, 0, .12, .1), (br, -12, .08, -.3), (hn, -5, .06, .4)], -9, 2 - .01); oompah(ls, .5, 1.9, MARCHH, bp, 1.1)
    scene("hook", r0, wd - .2, hook, 1, .4, "arena", .10)
    def sour():                                         # everybody plays a different idea of the same chord
        for i, m in enumerate((53, 59, 60, 66, 71, 73)): M(add(nrm(I.brass(m, r_(), .20, 1.0)), .7 * nrm(I.section(m, r_(), .22, .008))), wd, .11, -.6 + .24 * i)
        M(I.timp(42, r_(), .22), wd, .24); M(I.dbass(41, r_(), .2), wd, .14); L = wd + 12
        for i, m in enumerate((54, 53, 50, 49)): M(I.pizz(m - 5, r_(), .4), L + i * (cr - L) / 4.2, .06, -.2); M(I.clarinet(m, r_(), .16), L + i * (cr - L) / 4.2, .035, .2)
    scene("sour", wd, cr - .3, sour, .03, .8, "wood", .15)
    # ============ 2. THE CHAIR: alone, crooked, wobbly ... YOU built it! ... LOVE it! ============
    yo, bu, sl, lo, z2 = C["cuts"][3], B["built"], C["cuts"][4], B["love"], B["zero2"]
    def small(a, b0, b1, bp, g=1.0, bass=True):         # the tune on the chair's own bars, a dry wooden bass that sits between two chairs
        tune(CROOK, a, bp, [(bar, 0, .15 * g, -.1), (bar, -12, .05 * g, -.25)], b0 - .01, b1 - .02)
        if bass:
            for i in range(int(np.ceil(b0)), int(np.ceil(b1 - .01))): ro, pcs = chord_at(CROOKH, i % 8); M(I.pizz(ro if i % 2 == 0 else ro + 7, r_(), .3), a + i * bp, .08 * g, .2); M(G.tok(r_(), -3 + 5 * (i % 2)), a + (i + .54) * bp, .025 * g, .45)
    b4 = (yo - cr) / 4.0; scene("crook", cr, yo - .3, lambda: small(cr, 0, 4, b4), .05, .6, "wood", .08)
    def built():
        small(yo, 0, .2, 1, 1, False); b = (lo - bu) / 4.3; tune(CROOK, yo - 4 * (bu - yo) / 2 + (0), (bu - yo) / 2, [(bar, 0, .13, -.1)], 4 - .01, 5.9); held((53, 57), yo, bu, .03, .2, .4)
        tune(CROOK, bu, b, [(bar, 0, .13, -.1), (vn, -12, .07, -.3), (vn, 0, .035, .3)], -.01, 3.98); held((41, 53, 57, 60), bu, sl, .045, .2, .45); held((36, 52, 58, 60, 64), sl, lo, .055, .1, .5); roll(lo - 9, lo - .5, 48, .015, .10); gliss(lo - 7, lo, near((0, 4, 7, 10), 55, 12), .05)
    scene("built", yo, lo - .1, built, .05, .3, "arena", .10)
    def love():
        b = (z2 - .3 - lo) / 3.9; tune(CROOK, lo, b, [(vn, 0, .11, -.3), (vn, 12, .10, .3), (bar, 12, .05, 0), (hn, -12, .06, .1)], -.01, 3.9); held((41, 48, 53, 57, 60, 65, 69), lo, z2, .055, .03, .7, .2); [M(I.harp(m, r_(), .8), lo + .7 * i, .06, -.6 + .1 * i) for i, m in enumerate((53, 57, 60, 65, 69, 72, 77, 81, 84, 89))]; M(I.timp(41, r_(), .8), lo, .16)
    scene("love", lo, z2 - .15, love, .05, .3, "arena", .01)
    # ============ 3. THE WEIRD PART: low, warm, far away in E ============
    w, s0, s1, st = B["weird"], B["sun0"], B["sun1"], B["study"]
    def weird():
        held((40, 47, 52, 56), w, st, .07, .3, .35, .05); [M(x, s0, .05, p) for x, p in ((I.bend(np.linspace(68, 56, ns(F(s1 - s0))), r_()), -.3), (I.bend(np.linspace(71, 59, ns(F(s1 - s0))), r_()), .3))]; M(I.timp(40, r_(), 1.2), s1, .22); M(I.dbass(28 + 12, r_(), .8), s1, .12)
        tune(WEIRD, w, (st - 1 - w) / 3.9, [(hn, 0, .10, -.2), (cl, -12, .06, .25)]); swell((64, 68, 71, 75), s1, st, .025, .1, .6, 9); [M(I.marimba(m, r_(), .9), s1 + 4 + 4 * i, .05, .4 - .2 * i) for i, m in enumerate((56, 63, 59, 66))]; M(I.glass(80, r_(), F(st - s1), .3), s1, .025, .4)
    scene("weird", w, st - .3, weird, .3, 1.0, "sky", .12)
    # ============ 4. THE PAPER WORLD ============
    pe, an, ug, sr, fi, ce, bt = C["cuts"][7], C["cuts"][8], B["ugly"], B["strangers"], B["five"], B["cents"], B["but"]
    def paper():
        bp = BP
        for rep in (0, 1): tune(FOLD, st, bp, [(mar, 0, .11, -.2), (pz, 0, .06, .25)], -.01, (an - st) / bp - .05) if rep == 0 else None
        for i in range(int((an - st) / bp * 2)): q = i / 2; ro, pcs = chord_at(FOLDH, q % 8); M(I.pizz(ro + (0 if i % 4 == 0 else 7) if i % 2 == 0 else near(pcs, 57)[i // 2 % 3], r_(), .3), st + q * bp, .075 if i % 2 == 0 else .05, .1 if i % 2 == 0 else .4); M(I.marimba(near(pcs, 50)[(i * 2) % 3], r_(), .3), st + q * bp, .04, -.45); i % 2 and M(I.shaker(r_(), .05), st + q * bp, .012, .6)
        gliss(B["popup"] - 1, B["popup"] + 14, near((2, 6, 9, 4), 57, 14), .05); held((50, 57, 62), st, pe, .025, .3, .4)
    scene("paper", st, an - .3, paper, .1, .8, "paper", .10)
    def ugly0(): swell((57, 61, 64, 67), an, ug - .5, .05, .10, .7, 12); [M(I.pizz(m, r_(), .3), an + i * (ug - an) / 6, .05 + .012 * i, -.3 + .1 * i) for i, m in enumerate((57, 61, 64, 67, 69, 73))]; roll(ug - 8, ug - .6, 45, .02, .10)
    scene("ugly0", an, ug - .3, ugly0, .1, .3, "paper", .02)
    def limp():                                         # after the limp chord (build.py): they are so happy with themselves
        a = ug + 9; b = (sr - a) / 3.2; tune([(0, 78, .3), (.5, 74, .3), (1, 81, .4), (1.75, 80, .2), (2, 81, .3), (2.5, 74, .5)], a, b, [(cl, -12, .07, -.2), (pz, -12, .06, .2), (mar, 0, .05, .1)]); [M(I.pizz(m, r_(), .3), a + i * b, .06, 0) for i, m in enumerate((38, 45, 38))]
    scene("limp", ug + 8, sr - .3, limp, .3, .6, "paper", .08)
    def cool():
        b = (fi - sr) / 6; W = (47, 50, 52, 54, 57, 54, 52)
        for i in range(6): f = sr + i * b; M(I.dbass(W[i], r_(), .34), f, .17, -.1); M(I.brush(r_(), .14 if i % 2 == 0 else .08), f, .03 if i % 2 == 0 else .05, .4); M(I.brush(r_(), .06), f + .67 * b, .03, .4); i % 2 and [M(I.pizz(m, r_(), .2), f, .035, .3) for m in (62, 66, 69)]
        tune([(1.67, 78, .3), (2, 74, .5), (3.67, 76, .3), (4, 71, .8)], sr, b, [(tp, -12, .05, -.35), (I.glock, 0, .012, -.35)])
    scene("cool", sr, fi - .3, cool, .05, .7, "paper", .10)
    def cents(): swell((61, 64, 67), fi, ce - .8, .03, .25, .6, 14); [M(I.pizz(m, r_(), .3), fi + 6.4 * i, .08, 0) for i, m in enumerate((45, 46))]; [M(I.pizz(m, r_(), .4), f, .07 - .008 * i, -.1) for i, (m, f) in enumerate(zip((54, 52, 49, 45), np.linspace(B["droop"] + 3, bt - 4, 4)))]
    scene("cents", fi, bt - .3, cents, .1, .6, "paper", .08)
    md, tw = C["paper"]["makersMelt"][0], C["cuts"][12]
    def makers():
        b = (tw - bt) / 4; tune([(0, 66, .9), (1, 69, .4), (1.5, 67, .4), (2, 71, .9), (3, 73, .8)], bt, b, [(vn, -12, .08, -.2), (mar, 0, .04, .2)]); held((50, 57, 62), bt, bt + 2 * b, .035, .25, .4); held((43, 55, 59, 62), bt + 2 * b, bt + 3 * b, .04, .15, .4); swell((45, 57, 61, 64, 67, 73), bt + 2.6 * b, tw - .3, .035, .10, .8, 13); [M(I.harp(m, r_(), .9), md + 2.1 * i, .05, -.4 + .1 * i) for i, m in enumerate((62, 66, 69, 74, 78, 81, 78, 83))]; roll(tw - 9, tw - .5, 45, .02, .14)
    scene("makers", bt, tw - .2, makers, .2, .3, "paper", .05)
    be, p2 = B["because"], B["price23"] + 2
    def p23():
        M(add(nrm(I.pizz(57, r_(), .2)), .6 * nrm(I.pizz(64, r_(), .2))), tw, .06); b = (be - .5 - p2) / 4.0; tutti(p2, F(b) * .5, (62, 66, 69, 74, 78, 81), 38, .8, 1.1, 1.1); tune(FANF, p2, b, [(br, 0, .13, .1), (br, -4 - 1, .07, -.3), (vn, 0, .06, -.4), (gk, 12, .03, .4), (mar, 0, .05, 0)]); crash(p2, .035, 1.0)
        for q, ms, ba in ((1, (57, 62, 66), 38), (2, (55, 59, 62), 43), (3, (57, 62, 66, 69, 74, 78), 38)): tutti(p2 + q * b, F(b) * (.4 if q < 3 else .75), ms, ba, .6, 1, 1)
        [M(I.march_snare(r_()), p2 + q * b, .05, .2) for q in (0, .33, .67, 1, 1.5, 2, 2.5, 2.67, 2.83, 3)]
    scene("p23", tw, be - .2, p23, .1, .6, "arena", .08)
    # ============ 5. THE GALA: a glittering show band, a drum roll ... MASTERPIECE! ============
    yb, ma, nb = B["brain"], B["frameLand"], B["notBad"]
    def gala():
        b = (yb - be) / 5; tune(SHOW, be, b, [(tp, 0, .09, -.3), (br, -12, .07, .2), (vn, 0, .05, -.5), (xy, 12, .035, .5)], -.01, 4.4)
        for i in range(5): ro, pcs = chord_at(SHOWH, i); f = be + i * b; M(I.dbass(ro if ro >= 38 else ro + 12, r_(), .3), f, .15); M(I.dbass((ro if ro >= 38 else ro + 12) + 7, r_(), .2), f + .5 * b, .09); [M(I.brass(m, r_(), .12), f + .67 * b, .055, -.5 + .3 * j) for j, m in enumerate(near(pcs, 60)[:4])]; M(I.conga(r_(), "l"), f, .09); M(I.tamb(r_()), f + .5 * b, .03, .5); M(I.tamb(r_(), .06), f + .84 * b, .02, .5); i % 2 and M(I.march_snare(r_()), f, .06, .2)
        gliss(be, be + 7, near((0, 4, 7, 9), 72, 12), .05, -.6, .6, I.glock); crash(be, .03, 1.2)
    scene("gala", be, yb - .3, gala, .05, .6, "hall", .15)
    def roll_():
        L = ma - yb; n = int(L / .95); [M(I.march_snare(r_(), .07), yb + i * L / n, .02 + .075 * (i / n) ** 2, .15 * (-1) ** i) for i in range(n)]; roll(yb, ma - .4, 43, .015, .17, 1.2); held((43, 55, 59), yb, ma - .3, .035, .4, .4); swell((62, 65, 67, 71, 74), yb + 6, ma - .3, .05, .06, .9, 14); tune(CROOK, yb, L / 4.2, [(cel, 7, .05, -.1), (vn, -5, .05, .2)], -.01, 2.9)
        gliss(ma - 9, ma - .2, near((7, 11, 2, 5), 55, 16), .07)
    scene("roll", yb, ma - .15, roll_, .2, .25, "hall", .03)
    def master():                                       # THE CROOKED TUNE, IN FULL ORCHESTRA
        b = (nb - ma) / 4.05; V = [(br, 7, .17, -.1), (br, -5, .12, .3), (vn, 7, .12, -.45), (vn, 19, .10, .45), (hn, -5, .12, -.2), (gk, 19, .035, .5), (bar, 7, .06, 0)]; tune(CROOK, ma, b, V, -.01, 3.98)
        for q, ms, ba, g, d in ((0, (55, 60, 64, 67, 72, 76, 79, 84), 36, 1.15, .7), (1, (55, 60, 64, 72), 43, .7, .7), (2, (53, 59, 62, 67, 74), 43, .85, .8), (3, (57, 60, 65, 69, 77, 81), 41, 1.0, .95)): tutti(ma + q * b, F(b) * d, ms, ba, g, 1.15, 2.0)
        crash(ma, .10); crash(ma + 3 * b, .06); gliss(ma, ma + 7, near((0, 4, 7), 72, 12), .05, -.6, .6, I.glock); gliss(ma + 8, nb - 3, near((0, 4, 7, 9), 60, 16), .045); [M(I.march_snare(r_()), ma + q * b, .06, .2) for q in (.75, 1, 1.5, 1.75, 2, 2.5, 2.75, 3, 3.25, 3.5, 3.75)]
    scene("master", ma, nb - .3, master, .02, .7, "hall", .12)
    # ============ 6. YOUR CHAIR: the second half of the tune, warm ... everything melts ... only the koala does not ============
    c5, yr, kl, hs = C["cuts"][17], B["your"], B["koala"], B["end"]
    def warm():
        b = (c5 - nb) / 4.1; tune(CROOK, nb - 4 * b, b, [(cl, 0, .06, -.2), (vn, -12, .07, .2), (bar, 0, .07, 0)], 3.99, 8); held((41, 53, 57, 60), nb, nb + b, .045, .15, .45); held((43, 55, 58, 62), nb + b, nb + 2 * b, .045, .1, .45); held((36, 52, 58, 60), nb + 2 * b, c5, .045, .1, .45)
    scene("warm", nb, c5 - .2, warm, .2, .6, "arena", .12)
    def your():
        held((48, 55, 58, 64), c5, yr, .04, .1, .5); gliss(c5 + 1, yr, near((0, 4, 7, 10), 60, 10), .05); held((41, 53, 57, 60, 65, 69, 72, 77), yr, kl, .055, .03, .7, .22); [M(I.harp(m, r_(), 1.0), yr + .9 * i, .06, -.6 + .1 * i) for i, m in enumerate((53, 57, 60, 65, 69, 72, 77, 81, 84, 89, 93))]; tune([(0, 72, .5), (.75, 69, .25), (1, 65, .9)], yr, (kl - yr) / 2.1, [(vn, 12, .08, .3), (cel, 12, .05, -.2), (hn, 0, .06, 0)]); M(I.timp(41, r_(), .8), yr, .14)
    scene("your", c5, kl - .2, your, .1, .4, "arena", .05)
    scene("koala", kl, hs - .3, lambda: [M(I.pizz(m, r_(), .3), kl + i * (hs - kl) / 3.2, .1, -.1) for i, m in enumerate((41, 36, 41))], .05, .6, "wood", .08)
    lf, la = B["leaf0"], B["laugh"]
    def outro():
        n = (la - hs) / BP; oompah(hs, 0, (lf + 4 - hs) / BP, MARCHH, BP, .75, .6); tune(CROOK, hs, BP, [(bar, 0, .13, -.15), (cl, 0, .035, .3)], -.01, (lf - hs) / BP + .1); tune(MARCH, hs, BP, [(hn, -12, .055, .2)], -.01, (lf - hs) / BP); held((53, 57, 60), lf - 2, la - 8, .03, .2, .4); [M(I.celesta(m, r_()), lf + 4 * i, .03, .3) for i, m in enumerate((84, 81, 77))]
    scene("outro", hs, la - 4, outro, .1, 14, "arena", .10)
    return BUS
