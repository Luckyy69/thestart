# The music of "Dessert": A SMALL SALON-SWING BAND ON A NIGHT TRAIN: brushes, a plucked upright bass, vibraphone, muted brass. It rides on the rails: RAILS (below) is one map of beats for the whole film; the wheels click on it and the band plays on it.
#   the hook: up-tempo swing in B flat; FULL!: the band slows down and sinks . outside: one heavy step . the crumb: no music at all (one absurd low note, build.py) . but then: something shimmers .
#   DESSERT!: a huge golden chord in D flat with harp runs; the pipes of the locomotive's whistle play it with the band: the train sings . suddenly: it hangs in the air . ROOM!: the swing jumps back in at double energy .
#   the weird part: E major, wide, low and warm . the warehouse: a dull bass . the cinema: THE SAME FOUR NOTES again and again, slower, duller, lower in spirit . the study: bright and tidy; the same pie = one note four times; four courses = four instruments .
#   +60%: the rising scale of the plates (build.py) and then the whole band . the tastes: four colours (build.py) over one bass . RESET: no music at all, then it starts afresh, from the first note .
#   something NEW!: THE BAND CHANGES KEY: the theme in D flat, everybody . the outro goes on with it and is eaten away . THE LAST LAUGH: no music at all, only the rails; then the golden chord in miniature, which leads into frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats); swing: the off-beat sits on .67
THEME = [(0, 70, .6), (.67, 74, .3), (1, 79, .9), (2, 77, .6), (2.67, 73, .3), (3, 74, .9), (4, 75, .6), (4.67, 79, .3), (5, 82, .9), (6, 81, .6), (6.67, 77, .3), (7, 74, .9)]      # two rising steps, a blue note, and once more a little higher
THEMEH = [(0, "Bb6"), (2, "G7"), (4, "Cm7"), (6, "F7")]
NEWKEY = 3                                           # something NEW!: the whole band, three semitones up: D flat, the key of the golden chord
PICKUP = [(-.67, 65, .3), (-.33, 69, .3)]
WEIRD = [(0, 68, .6), (.67, 63, .3), (1, 66, .6), (1.67, 59, .5)]
BORED = [65, 60, 63, 58]                             # THE SAME FOUR NOTES
STUDY = [(0, 72, .4), (.5, 76, .4), (1, 74, .4), (1.5, 79, .4), (2, 77, .4), (2.5, 71, .4)]
SCALE = [58, 60, 62, 65, 67, 70, 72, 74, 77, 79, 82, 84, 86, 89, 91, 94, 96]      # the towers of plates, one step for every plate; the last one = SIXTY!
GOLD = (53, 56, 61, 65, 68, 72, 75, 77)              # THE GOLDEN CHORD: D flat major nine
CH = {"Bb6": (46, (10, 2, 5, 7)), "G7": (43, (7, 11, 5, 9)), "Cm7": (48, (0, 3, 7, 10)), "F7": (41, (5, 9, 3, 7)), "E9": (40, (4, 8, 11, 3)), "C": (48, (0, 4, 7, 2)), "Db9": (49, (1, 5, 8, 0)), "Ab7": (44, (8, 0, 3, 6))}
TUNES = {"theme": PICKUP + THEME, "theme new": [(q, m + NEWKEY, d) for q, m, d in THEME], "weird": WEIRD, "bored": [(k, m, 1) for k, m in enumerate(BORED * 3)], "study": STUDY, "scale": [(k, m, 1) for k, m in enumerate(SCALE)]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]
def rails(B, S):
    """THE MAP OF BEATS: [from, to, beats, how loud the wheels are]; from the picture's own beats, so it moves with them"""
    c = lambda k: S[k - 1]["a"]; T = S[-1]["b"]
    return [(B["plate"], B["groan"], 2, 2.6), (B["groan"], c(2), 1, 2.6), (c(2), c(3), 1, 2.2), (c(3), c(4), 2, 1.3), (c(4), c(5), 1, 1.3), (c(5), c(6), 2, 1.3), (c(6), c(7), 3, 1.4), (c(7), B["room"], 1, 1.6), (B["room"], c(8), 3, 2.6), (c(8), B["burst"], 1, 3.6), (B["burst"], c(9), 2, 2.4),
            (c(17), c(18), 4, 2.4), (c(18), c(19), 3, 2.2), (c(19), B["flip"], 1, 2.4), (B["flip"], c(20), 2, 3.0), (c(20), B["tell"], 4, 2.4), (B["tell"], c(21), 2, 2.2), (c(21), c(22), 3, .40), (c(22), c(23), 1, 1.6), (c(23), T + B["plate"], 1, 2.0)]
def clacks(B, S): return [(a + (b - a) * (i + q) / n, g * h) for a, b, n, g in rails(B, S) for i in range(n) for q, h in ((0, 1), (.17, .65), (.5, .9), (.67, .55))]      # da-dum, da-dum: two axles, on the beat and on the swung off-beat

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.5, sink=-20, out=-21, warm=-23, gold=-14.5, sudden=-22, there=-22, room=-12, weird=-19.5, crates=-21, cinema=-19.5, bored=-18.5, study=-19, same=-22, courses=-20, bars=-20, sixty=-17, tastes=-20, hits=-20, fresh=-17, second=-18, wants=-18.5, gather=-17, master=-3, outro=-17, eaten=-18, mini=-24)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"salon": (make_ir(.5, 611, hf=1.4, pre=.012), .10), "hall": (make_ir(2.6, 623, hf=.6, pre=.03), .34), "wood": (make_ir(.22, 613, hf=1.6), .07), "box": (make_ir(.9, 641, hf=2.2, pre=.018), .14), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="salon", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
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
        for i, m in enumerate(ms): p = -.7 + 1.4 * i / max(len(ms) - 1, 1); M(add(nrm(I.section(m, r_(), d, .012, .10, 1.1 * bright)), .75 * nrm(I.brass(m, r_(), d, bright)) if 55 <= m < 82 else .8 * nrm(I.horn(m, r_(), d)), .5 * nrm(I.vibes(m, r_(), max(d, .5)))), f, .15 * g, p)
        M(I.ubass(bass, r_(), min(d, .8)), f, .28 * g * low); M(I.taiko(r_(), 41, .9), f, .26 * g * low)
    def crash(f, g, d=1.6): x = lp(I.cymbal(r_(), d), 9000); M(x, f, g, -.35); M(lp(I.cymbal(r_(), d), 9000), f, g, .35)
    def roll(f0, f1, m, g0, g1, step=1.35, fn=I.timp):
        n = max(2, int((f1 - f0) / step))
        for i in range(n): u = i / n; M(fn(m, r_(), .35), f0 + (f1 - f0) * u, g0 + (g1 - g0) * u ** 1.6, .15)
    def gliss(f0, f1, ms, g, p0=-.6, p1=.6, fn=I.harp):
        for i, m in enumerate(ms): u = i / max(len(ms) - 1, 1); M(fn(m, r_()), f0 + (f1 - f0) * u, g * (.6 + .4 * u), p0 + (p1 - p0) * u)
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):   # tremolo strings that grow
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.12):
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99, tr0=0):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr + tr0, r_(), max(F(d * bp) * .96, .08)), a + q * bp, g, p)
    mb, vb, rd, hn, br, vn, fl = (lambda m, r, d: I.mutebrass(m, r, d)), (lambda m, r, d: I.vibes(m, r, max(d, .5))), I.reed, I.horn, (lambda m, r, d: I.brass(m, r, d, 1.1)), (lambda m, r, d: I.section(m, r, d, .018)), I.panflute
    mar, pz, cel, hp_, gk = (lambda m, r, d: I.marimba(m, r)), (lambda m, r, d: I.pizz(m, r, .4)), (lambda m, r, d: I.celesta(m, r)), (lambda m, r, d: I.harp(m, r)), (lambda m, r, d: I.glock(m, r))
    def band(a, bp, q0, q1, H, tr=0, e=1.0, dbl=False, comp=I.vibes, bass=True):      # THE RHYTHM SECTION from beat q0 to q1: walking bass, brushes, off-beat chords; e = energy; dbl = the bass walks in eighths
        for q in range(int(np.floor(q0)), int(np.ceil(q1))):
            if not q0 - .01 <= q < q1: continue
            f = a + q * bp; ro, pcs = chord_at(H, q); ro += tr; nx = chord_at(H, q + 1)[0] + tr; w = [ro, near([(p_ + tr) % 12 for p_ in pcs[1:]], ro + 3, 2)[q % 2], ro + 7, nx + (1 if nx < ro else -1)][q % 4] if q % 2 else ro
            if bass: M(I.ubass(w - (12 if w > 50 else 0), r_(), F(bp) * .95), f, .24 * e, -.05)
            if bass and dbl: M(I.ubass(ro + 7 - (12 if ro > 45 else 0), r_(), F(bp) * .4), f + .5 * bp, .16 * e, -.05)
            M(I.swish(r_(), F(bp) * .85, .3), f, .030 * e, .25); q % 2 and M(I.brush(r_()), f, .075 * e, .3); M(I.brush(r_(), .07), f + .67 * bp, .038 * e, .35)
            if dbl: M(I.brush(r_(), .07), f + .33 * bp, .03 * e, .35); M(I.brush(r_()), f + .5 * bp, .05 * e, .3)
            for j, m in enumerate(near([(p_ + tr) % 12 for p_ in pcs], 58, 4)): M(comp(m, r_(), F(bp) * .5), f + .67 * bp, .032 * e, -.5 + .2 * j)
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    H = THEMEH; Dbp = (1, 3, 5, 8, 10); seq = lambda a, step, ms, fn, g, p0=-.5, p1=.5, d=.4: [M(fn(m, r_(), d), a + i * step, g, p0 + (p1 - p0) * i / max(len(ms) - 1, 1)) for i, m in enumerate(ms)]
    # ============ 1. THE HOOK: up-tempo swing; FULL!: it slows down and sinks ============
    bk, pl, gr = B["back"] - TOTAL, B["plate"], B["groan"]
    def hook():
        b0 = pl - bk; tune(PICKUP, pl, b0, [(mb, 0, .10, .2), (vb, 0, .08, -.3)]); [M(I.swish(r_(), F(b0 / 3), .8), bk + i * b0 / 3, .035 + .01 * i, .25) for i in range(3)]; [M(I.ubass(m, r_(), F(b0) * .4), bk + i * b0 / 3, .2 + .08 * i) for i, m in enumerate((41, 43, 45))]; roll(bk + b0 / 2, pl - .5, 0, .03, .09, 1.2, lambda m, r, d: I.brush(r, .06)); held((57, 63, 67), bk, pl - .4, .03, .15, .5)
        b = (gr - pl) / 2; tutti(pl, F(b) * .5, (58, 62, 65, 67, 70, 74), 46, .8); band(pl, b, 0, 2, H, 0, 1.2); tune(THEME, pl, b, [(mb, 0, .15, .2), (vb, 0, .10, -.3), (mb, -12, .07, .4)], -.01, 1.9)
    scene("hook", bk, gr - .1, hook, .6, .4, "salon", .06)
    def sink():                                         # the same tune, but the train is too heavy: longer and longer steps, and every note hangs down
        n = CUT(2) - gr
        for q, m, d, i in ((0, 77, .30, 0), (.30, 73, .28, 1), (.58, 70, .42, 2)):
            L = ns(F(d * n)); u = np.linspace(0, 1, L); M(I.bend(m - (1.2 + .9 * i) * u ** 1.6, r_()) * np.interp(u, [0, .05, .8, 1], [0, 1, .7, 0]), gr + q * n, .11, .2); M(I.bend(m - 12 - (1.2 + .9 * i) * u ** 1.6, r_(), "clar") * np.interp(u, [0, .05, .8, 1], [0, 1, .7, 0]), gr + q * n, .10, -.3); M(I.ubass((43, 41, 38)[i], r_(), F(d * n) * .95), gr + q * n, .22); M(I.swish(r_(), F(d * n) * .8, .5), gr + q * n, .03, .25)
    scene("sink", gr, CUT(2) - .1, sink, .05, .4, "salon", .06)
    def out():                                          # one heavy step: oom ... pah
        a, n = CUT(2), CUT(3) - CUT(2); [M(I.tuba(m, r_(), F(n * .30)), a + q * n, .16, -.2) for m, q in ((34, 0), (29, .5))]; [M(I.reed(m, r_(), F(n * .16)), a + q * n, .04, p) for q in (.33, .83) for m, p in ((62, -.3), (65, .2), (70, .5))]; [M(I.brush(r_()), a + q * n, .05, .3) for q in (.33, .83)]
    scene("out", CUT(2), CUT(3) - .3, out, .05, .5, "salon", .06)
    # (57 .. 88, the crumb: no music at all: the low note has the stage)
    # ============ 2. BUT THEN ... DESSERT! ============
    dr, ck = next(q["f"] for q in C["events"] if q["id"] == "DOORS"), B["cakeStop"]
    def warm(): a = CUT(4); swell((56, 60, 63, 66), a, dr, .05, .1, .7, 12); swell((68, 72, 75), a + 3, dr, .03, .05, .7, 14); n = 9; seq(a + 2, (dr - a - 2) / n, near((8, 0, 3, 6), 56, n), hp_, .06); M(I.taiko(r_(), 44, .5), dr - 4, .06); M(I.taiko(r_(), 44, .5), dr - 2, .10)
    scene("warm", CUT(4), dr - .1, warm, .2, .15, "salon", .03)
    def gold():
        e = CUT(6); n1, n2 = ck - dr, e - ck; tutti(dr, F(n1) * 1.0, GOLD, 37, .8, 1.0, 1.4); [M(I.pipe(m, r_(), F(e - dr) * .98), dr, .10, p) for m, p in ((61, -.5), (68, .5), (72, -.2), (77, .25), (80, 0))]; tutti(ck, F(n2) * .8, tuple(m for m in GOLD if m > 53) + (80,), 37, .8, 1.1, 1.4); [M(I.pipe(m, r_(), F(n2) * .98), ck, .07, p) for m, p in ((84, -.4), (89, .4))]
        gliss(dr + 1, ck - .5, near(Dbp, 49, 17), .075, -.7, .7); gliss(ck + 1, ck + n2 * .5, near(Dbp, 61, 13), .07, .7, -.7); gliss(ck + n2 * .5, e - 1, near(Dbp, 61, 13)[::-1], .055, -.7, .7); crash(dr, .03); crash(ck, .045); seq(ck + 1, 1.5, (89, 92, 96, 92, 96, 101), gk, .025)
    scene("gold", dr, CUT(6) - .1, gold, .03, .6, "hall", .30)
    rm, sk = B["room"], CUT(7)
    def sudden(): a = CUT(6); held((61, 68, 72, 75), a, sk, .045, .15, .4); b = (sk - a) / 3; seq(a, b / 3, (61, 68, 72, 77, 73, 80, 77, 84, 80), vb, .07, -.5, .5, .6); [M(I.ubass(m, r_(), F(b) * .9), a + q * b, .14) for q, m in ((0, 37), (1, 44), (2, 44))]; swell((73, 77, 80), B["eyes"], sk, .02, .1, .6, 12)
    scene("sudden", CUT(6), sk - .2, sudden, .2, .4, "salon", .06)
    def there(): swell((57, 60, 63, 65, 69), sk, rm - .4, .05, .1, .8, 14); roll(sk + 1, rm - .5, 0, .02, .09, 1.1, lambda m, r, d: I.brush(r, .06)); seq(sk, (rm - sk) / 8, (53, 55, 57, 58, 60, 62, 63, 65), pz, .06)
    scene("there", sk, rm - .15, there, .1, .12, "wood", .02)
    # ============ 3. ROOM!: the swing jumps back in, double energy ============
    def room():
        b = (CUT(8) - rm) / 3; tutti(rm, F(b) * .5, (58, 62, 65, 67, 70, 74, 79), 46, 1.0, 1.2); band(rm, b, 0, 3, H, 0, 1.5, True); tune(THEME, rm, b, [(mb, 0, .15, .25), (mb, -5, .06, .45), (br, -12, .09, -.4), (vb, 12, .08, -.2), (vb, 0, .06, -.3)], -.01, 2.9); tutti(rm + 2.67 * b, F(b) * .25, (59, 65, 67, 71, 74), 43, .35)
    scene("room", rm, CUT(8) - .1, room, .03, .3, "salon", .06)
    # (the tunnel: no music, the rails roar)
    # ============ 4. THE WEIRD PART: E major, wide, low, warm . the warehouse . the cinema ============
    bu, nx = B["burst"], CUT(9)
    def weird(): held((40, 47, 52, 56, 59, 63), bu, nx, .055, .3, .4, .05); b = (nx - bu) / 2; [M(I.ubass(m, r_(), F(b)), bu + q * b, .22) for q, m in ((0, 40), (1, 35))]; tune(WEIRD, bu, b, [(vb, 0, .12, -.2), (hn, -12, .08, .3), (vb, 12, .04, .4)]); [M(I.swish(r_(), F(b) * .8, .5), bu + i * b, .025, .3) for i in range(2)]
    scene("weird", bu, nx - .2, weird, .3, .7, "hall", .12)
    def crates(): a, e = nx, C["cuts"][C["cuts"].index(nx) + 1]; n = e - a; [M(I.ubass(m, r_(), .5), a + n * i / 6, .20) for i, m in enumerate((40, 47, 39, 46, 38, 45))]; [M(I.marimba(m, r_(), .4), a + n * (i + .5) / 6, .06, .3 * (-1) ** i) for i, m in enumerate((56, 59, 55, 58, 54, 57))]
    scene("crates", nx, C["cuts"][C["cuts"].index(nx) + 1] - .1, crates, .1, .4, "box", .08)
    def phrase(a, step, k):                              # THE SAME FOUR NOTES; k = how often he has already heard it: slower and duller each time
        for i, m in enumerate(BORED): d = F(step) * .95; L = max(d, .12); x = add(nrm(I.vibes(m, r_(), max(L, .16), min(1, .10 + .22 * k))), (.8 - .19 * k) * nrm(I.mutebrass(m, r_(), L)), (.2 + .15 * k) * nrm(I.clarinet(m, r_(), L))); M(lp(x, PHC[k], 2), a + i * step, .16, -.15); M(lp(I.ubass(46 if i % 2 == 0 else 41, r_(), L), 160), a + i * step, .05, .1)
    PHC = (5200, 2600, 1300, 750, 420); UPC, sl = C["cuts"][C["cuts"].index(nx) + 1], [q for q in C["inside"]["slides"] if q > nx + 40]; bo = B["bored"]
    PH = [(UPC, sl[0]), (sl[0], sl[1]), (sl[1], CUT(10)), (CUT(10), bo), (bo, CUT(11))]; ST = [(b - a) / 4.1 for a, b in PH]
    for i in (3, 2, 1, 0): ST[i] = min(ST[i], .92 * ST[i + 1])      # (each time slower than the last)
    global PHRASES; PHRASES = [(a, s_, c) for (a, _), s_, c in zip(PH, ST, PHC)]
    def cinema(): [phrase(a, s_, k) for k, (a, s_, _) in enumerate(PHRASES[:4])]
    scene("cinema", UPC, bo - .1, cinema, .05, .4, "box", .04)
    def bored(): phrase(PHRASES[4][0], PHRASES[4][1], 4)
    scene("bored", bo, CUT(11) - .1, bored, .05, .6, "box", .05)
    # ============ 5. THE STUDY: bright and tidy ... one note four times ... four instruments ============
    st, sp, dc, ba, sx_ = CUT(11), CUT(12), CUT(13), CUT(14), B["barB"]
    def study(): b = (sp - st) / 3; tune(STUDY, st, b, [(cel, 0, .09, -.2), (pz, 0, .08, .3), (vb, -12, .06, 0)]); [(M(I.ubass(m, r_(), F(b) * .9), st + i * b, .16), M(I.brush(r_()), st + (i + .5) * b, .05, .3)) for i, m in enumerate((48, 43, 41))]
    scene("study", st, sp - .15, study, .05, .4, "wood", .05)
    def same(): b = (dc - sp) / 2; [M(I.ubass(36, r_(), F(b) * .5), sp + i * b, .10) for i in range(2)]; held((48, 55), sp, dc, .03, .2, .3, .02)
    scene("same", sp, dc - .15, same, .1, .4, "wood", .04)
    def courses(): b = (ba - dc) / 4; band(dc, b, 0, 4, [(0, "Bb6"), (1, "G7"), (2, "Cm7"), (3, "F7")], 0, .8, comp=I.pizz)
    scene("courses", dc, ba - .1, courses, .05, .3, "salon", .06)
    def bars():
        n = 8; [(M(I.ubass(m, r_(), .3), ba + (sx_ - ba) * i / n, .14), M(I.brush(r_(), .07), ba + (sx_ - ba) * i / n, .04 + .008 * i, .3)) for i, m in enumerate((41, 41, 43, 43, 45, 45, 47, 48))]; swell((57, 63, 65, 69), ba, sx_ - .3, .025, .1, .7, 13)
    scene("bars", ba, sx_ - .15, bars, .05, .15, "salon", .03)
    ct = CUT(15)
    def sixty():
        b = (ct - sx_) / 3; tutti(sx_, F(b) * .6, (58, 62, 65, 67, 70, 74, 79, 82), 46, .9, 1.1); band(sx_, b, 0, 3, [(0, "Cm7"), (2, "F7")], 0, 1.2)
        for (q, m, d), (fn, tr) in zip([t_ for t_ in THEME if 3.9 < t_[0] < 7], ((mb, 0), (vb, 12), (rd, 0), (hp_, 12), (mb, 0))): [M(f_(m + t_, r_(), max(F(d * b), .1)), sx_ + (q - 4) * b, g, p) for f_, t_, g, p in ((fn, tr, .13, .3), (vn, 0, .07, -.4))]
    scene("sixty", sx_, ct - .1, sixty, .03, .4, "salon", .08)
    # ============ 6. THE CONTROL ROOM: one bass under four colours . hits the ... RESET (nothing) . and afresh ============
    ht, rs, fr, so = CUT(16), B["reset"], C["words"]["button"], CUT(17)
    def tastes(): n = 8; [M(I.ubass((38, 38, 45, 38)[i % 4], r_(), .28), ct + (ht - ct) * i / n, .16) for i in range(n)]; [M(I.brush(r_(), .07), ct + (ht - ct) * (i + .5) / n, .04, .3) for i in range(n)]
    scene("tastes", ct, ht - .1, tastes, .05, .2, "wood", .04)
    def hits(): swell((50, 56, 59, 65), ht, rs - .5, .05, .1, .8, 14); roll(ht, rs - .8, 43, .02, .12, 1.2)
    scene("hits", ht, rs - .2, hits, .1, .1, "salon", .02)
    # (590 .. 605: no music at all: the button has the stage)
    def fresh(): b = (so - fr) / 2; tune(THEME, fr, b, [(vb, 0, .14, -.2), (cel, 12, .06, .3)], -.01, 1.95); [(M(I.ubass(m, r_(), F(b) * .8), fr + q * b, .16), M(I.brush(r_()), fr + (q + .67) * b, .05, .3)) for q, m in ((0, 46), (1, 41))]
    scene("fresh", fr, so - .1, fresh, .03, .3, "salon", .05)
    # ============ 7. NO SECOND STOMACH: a light stroll . something ... NEW!: the band changes key ============
    wa, some, fl_, tl = CUT(18), CUT(19), B["flip"], B["tell"]
    def second(): b = (wa - so) / 4; band(so, b, 0, 4, H, 0, .9); tune(THEME, so, b, [(pz, 0, .10, -.3), (mb, -12, .07, .3)], -.01, 3.95)
    scene("second", so, wa - .15, second, .05, .4, "salon", .06)
    def wants(): b = (some - wa) / 3; held((56, 60, 63, 67), wa, some, .03, .2, .4); band(wa, b, 0, 3, [(0, "Cm7"), (2, "F7")], 0, .6); tune(THEME, wa - 4 * b, b, [(vb, 0, .11, 0), (hn, -12, .05, .3)], 3.99, 6.95)
    scene("wants", wa, some - .1, wants, .1, .3, "salon", .05)
    def gather(): n = fl_ - some; swell((56, 60, 63, 66, 72), some, fl_ - .3, .05, .1, .9, 14); roll(some, fl_ - .5, 44, .02, .16, 1.2); roll(some, fl_ - .5, 0, .02, .09, 1.2, lambda m, r, d: I.brush(r, .06)); gliss(some + n * .45, fl_ - .4, near((8, 0, 3, 6), 56, 15), .07, .7, -.7)
    scene("gather", some, fl_ - .15, gather, .1, .12, "salon", .02)
    K = NEWKEY; ho = CUT(20); mb_ = (ho - fl_) / 2
    def master():                                       # THE BIGGEST MOMENT: everybody, in the new key
        tutti(fl_, F(mb_) * .5, (56, 61, 65, 68, 70, 73, 77, 82), 37, 1.0, 1.2, 2.6); tutti(fl_ + mb_, F(mb_) * .55, (56, 61, 65, 70, 73, 77, 82), 44, .9, 1.2, 1.2); tutti(fl_ + 1.67 * mb_, F(mb_) * .3, (59, 62, 65, 68, 74, 78), 46, .7, 1.2, 1.0); band(fl_, mb_, 0, 2, H, K, 1.6, True); [M(I.tuba(m, r_(), F(9)), fl_, g, p) for m, g, p in ((37, .9, -.1), (44, .55, .2), (49, .4, 0))]; M(I.timp(37, r_(), .7), fl_, .9); M(lp(I.taiko(r_(), 41, .9), 400), fl_, .9)      # (its weight is low: it stays out of the way of the word)
        tune(THEME, fl_, mb_, [(br, K, .15, -.35), (mb, K, .14, .35), (vn, K + 12, .11, .5), (vb, K + 12, .10, -.5), (br, K - 12, .09, .1), (gk, K + 24, .035, 0)], -.01, 1.95); crash(fl_, .06); gliss(fl_ + .5, fl_ + .8 * mb_, near(Dbp, 73, 12), .05, .7, -.7); [M(I.pipe(m, r_(), F(ho - fl_) * .95), fl_, .05, p) for m, p in ((73, -.5), (77, .5), (80, 0))]
    scene("master", fl_, ho - .1, master, .02, .4, "hall", .10)
    ob = (tl - ho) / 4
    def outro(): band(ho, ob, 0, 4, [(0, "G7"), (2, "Cm7")], K, 1.0); tune(THEME, ho - 2 * ob, ob, [(mb, K, .12, .25), (vb, K, .10, -.3), (vb, K + 12, .04, -.3)], 1.99, 5.95); held((56, 61, 65), ho, ho + 2 * ob, .02, .1, .4)
    scene("outro", ho, tl - .1, outro, .05, .3, "salon", .06)
    lg = CUT(21)
    def eaten(): b = (lg - tl) / 2; band(tl, b, 0, 2, [(0, "F7")], K, .8, bass=True); tune(THEME, tl - 6 * b, b, [(vb, K, .10, 0)], 5.99, 7.6)      # (tier by tier the band gets thinner)
    scene("eaten", tl, lg - .3, eaten, .05, 1.5, "wood", .02)
    # (803 .. 836: no music at all: only the rails)
    # ============ 8. THE GOLDEN CHORD IN MINIATURE ============
    ou = B["lights"]
    def mini():
        e = TOTAL + bk; [M(add(nrm(I.celesta(m + 12, r_(), .9)), .7 * nrm(I.musicbox(m + 12, r_())), .5 * nrm(I.vibes(m, r_(), .8))), ou + .25 * i, .09, -.6 + .2 * i) for i, m in enumerate(GOLD[1:])]; [M(I.pipe(m, r_(), F(e - ou) * .95), ou, .05, p) for m, p in ((73, -.4), (80, .4), (84, 0))]; gliss(ou + 2, e - .5, near(Dbp, 73, 9), .045, -.6, .6); M(I.ubass(37, r_(), .3), ou, .18)
    scene("mini", ou, TOTAL + bk - .1, mini, .03, .4, "hall", .10)
    return BUS
