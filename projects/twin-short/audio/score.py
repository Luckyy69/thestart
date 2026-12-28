# The music of "Mirrors do NOT flip left and right": A VAIN LITTLE PALACE BALL. D major, 138.5 BPM (585 frames = 45 beats of 13): plucked strings, a light harpsichord-like synth, a soft plucked bass, a small brushed drum.
# THE IDEA: A MIRRORED MELODY. BEAN plays a short phrase (PH) on ONE side of the stereo field (SIDE), the twin answers at once on the SAME side with the same phrase in glass.
#   they DON'T!: the boards fall, the music is dead; only the moose (two low notes, always the same: build.py) . lean / SAME: phrase and answer, then both together, with something broad below . UP, UP: the same climb twice, wood and glass
#   FRONT and BACK: a sweep of harp and glass into two wide chords . IN, OUT: phrase, answer . the brain's theatre: a small square toy march in F, sure of itself, driven by the steps of the cardboard; the X board ends it
#   the push through the glass: a soft rising glass swell . INSIDE OUT: the proud chord, and the same phrase with every interval turned upside down . last laugh, small . a run straight up into frame 0.
# Every scene is pinned to the beats of the picture, re-read on every build, has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
PH = [(0, 81), (.5, 74), (.75, 78), (1, 79), (1.5, 76)]      # THE PHRASE, (beat, midi)
PH2 = [(0, 83), (.5, 76), (.75, 79), (1, 81), (1.5, 78)]     # its second half, a step higher
INV = [(q, 152 - m) for q, m in PH]                          # INSIDE OUT: every interval upside down (mirrored on E, so it stays in the key)
TOY = (77, 72, 81, 77, 84, 81, 79, 72, 82, 77, 86, 82, 79, 84, 76, 72)      # the brain's little march
SIDE = -.58                                                 # the side of the dance floor where the phrase and its answer sound
two = lambda *ps: [(2 * i + q, m) for i, p in enumerate(ps) for q, m in p]
TUNES = {"phrase and answer": two(PH, PH), "second half and answer": two(PH2, PH2), "both halves": two(PH, PH2), "phrase, answer, second half": two(PH, PH, PH2, PH2), "inside out": two(PH, INV), "inside out, home": two(INV, PH, PH), "the brain's march": [(k, m) for k, m in enumerate(TOY + TOY[:4])]}
D_, A_, G_, E_ = (50, (62, 66, 69)), (45, (61, 64, 67)), (43, (62, 67, 71)), (52, (64, 67, 71))

def toygrid(C):
    """the march walks with the cardboard: its steps are the beat"""
    B = C["beats"]; st = [q + 6 for q in B["steps"]]; d = float(np.median(np.diff(st))); a, z = C["shots"][8]["a"], B["xDrops"] - 4; f0 = st[0] - d * int((st[0] - a - .5) // d); return d, [round(f0 + d * k, 3) for k in range(int((z - f0) // d) + 1)]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(ball=-17.5, ballB=-16.5, ballT=-17.0, except_=-20, lean=-19, leanB=-17.5, leanT=-18, same=-18.5, sameB=-17, up=-19.5, what=-20, sweep=-9.9, inout=-20, inB=-18, outT=-18, toy=-19, back=-19.5, backB=-18, backT=-18.5, push=-16, proud=-10.3, laugh=-25, home=-18)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"ball": (make_ir(.9, 919, hf=1.0, pre=.012), .11), "hall": (make_ir(1.9, 927, hf=.8, pre=.02), .17), "blue": (make_ir(2.2, 933, hf=.7, pre=.03), .22), "box": (make_ir(.22, 913, hf=1.1), .08), "land": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="ball", tail=1.2, low=None, live=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens or shuts; live = tables of the picture it follows
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, live, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    ub = lambda m, d=.3: I.ubass(m, r_(), d); cb = lambda m, d=.4: I.cemb(m, r_(), d); gl = lambda m, d=.6: I.glas(m, r_(), d); pz = lambda m, d=.35: I.pizz(m, r_(), d)
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bell(m, d=.6): return add(nrm(I.celesta(m, r_(), d)), .6 * nrm(I.glock(m, r_(), d)), .35 * nrm(I.gbell(m - 12, r_(), d)))
    s = {q["id"]: q["a"] for q in C["shots"]}; harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    def bent(ms, f0, f1, dm, g, kinds=("str", "clar", "str")):      # a chord whose pitch follows dm(frames)
        n = ns(F(f1 - f0)); fr = f0 + np.arange(n) / SPF; [M(I.bend(m + dm(fr), r_(), kinds[i % 3]), f0, g, (-.5, .5, 0, .3)[i % 4]) for i, m in enumerate(ms)]
    def ball(a, z, prog, g=1.0, arp=1.0, low=0.0):        # THE BALL BAND: bass on the beat, plucked chords after it, a harpsichord that ripples, a brush
        k = 0
        while a + k * P < z - .5:
            lo, ch = prog[k % len(prog)]; f = a + k * P; h = P / 2; q4 = P / 4; last = lambda t: t < z - 1.0
            M(ub(lo, .32), f, .23 * g); M(cb(ch[2], .2), f, .035 * g, .45); M(I.brush(r_()), f, .10 * g, .15); M(I.hand(r_(), 50, .12), f, .035 * g, -.1)
            if low: M(I.oom(lo - 12 if lo > 48 else lo, r_(), .26), f, .16 * low * g)
            if last(f + h): [M(pz(m, .25), f + h, .075 * g, p) for m, p in zip(ch, (-.1, .35, .7))]; M(I.brush(r_()), f + h, .15 * g, .3)
            for i in (1, 3):
                if last(f + i * q4): M(I.brush(r_(), .07), f + i * q4, .055 * g, .45); M(cb((ch[0], ch[1])[i // 2] + 12, .16), f + i * q4, .045 * arp * g, (.7, .3)[i // 2])
            k += 1
    def phrase(ps, a, z, voice, g=.12, p=SIDE, beat=None, tr=0):
        bt = beat or P
        for (q, m), nx in zip(ps, [q for q, _ in ps[1:]] + [2]):
            if a + q * bt < z - .7: M(voice(m + tr, max(.16, F((nx - q) * bt) * 1.5)), a + q * bt, g * (1.15 if q in (0, 1) else 1), p)
    bean = lambda m, d: add(nrm(cb(m, d)), .75 * nrm(pz(m, d)), .25 * nrm(cb(m - 12, d))); twin = lambda m, d: gl(m, max(d, .3))
    def glide(ms, f0, f1, g, p=0.0): M(I.gbend(ms) * np.linspace(0, 1, len(ms)) ** 1.6, f0, g, p)
    W = 2 * P                                         # one phrase
    # ============ the hook: the ball, from the very first sample ============
    z1, fl = s[2], B["fall"]
    scene("ball", 0, z1, lambda: (ball(0, z1, (D_, A_), 1), [M(cb(m, .2), z1 - 3 + 1.5 * i, .06, .3) for i, m in enumerate((74, 73))]), .004, .3, "ball", .10)
    scene("ballB", 0, W, lambda: phrase(PH, 0, W, bean), .004, .5, "ball", .15)
    scene("ballT", W, z1, lambda: phrase(PH, W, z1, twin), .02, .5, "ball", .10)
    def exc():
        [(M(pz(m, .3), f, .13, p), M(cb(m + 12, .2), f, .04, p)) for f, m, p in zip(np.linspace(z1, B["eyesUp"], 5)[:4], (71, 69, 67, 64), (-.3, .3, -.3, .3))]; n = 6
        for i in range(n): f = B["eyesUp"] + (fl - B["eyesUp"]) * i / n; [M(cb(m, .15), f, .05 + .012 * i, .4 * (-1) ** i) for m in ((61, 67), (64, 70))[i % 2]]
    scene("except_", z1, fl - .2, exc, .05, .15, "dry", .01)          # ... and dead
    # ============ lean: phrase, answer on the SAME side; SAME: both at once, and something broad below ============
    a3, a4, a5 = s[3], s[4], s[5]
    scene("lean", a3, a4, lambda: ball(a3, a4, (E_, D_), .9), .05, .4, "ball", .1)
    scene("leanB", a3, a3 + W, lambda: phrase(PH2, a3, a3 + W, bean), .02, .5, "ball", .12); scene("leanT", a3 + W, a4, lambda: phrase(PH2, a3 + W, a4, twin), .02, .4, "ball", .08)
    scene("same", a4, a5, lambda: ball(a4, a5, (D_, A_, D_), 1, .8, 1), .05, .4, "ball", .1)
    scene("sameB", a4, a5, lambda: (phrase(PH, a4, a5, bean, .10), phrase(PH, a4, a5, twin, .09), phrase([(0, 74), (.5, 78)], a4 + W, a5, bean, .10), phrase([(0, 74), (.5, 78)], a4 + W, a5, twin, .09)), .02, .4, "ball", .1)
    # ============ UP: a climb in wood; UP: the same climb in glass ============
    a6, a7, a8, a9 = s[6], s[7], s[8], s[9]; CL = (62, 66, 69, 74, 78)
    def up():
        for x0, x1, x2, v, g in ((a5, B["up1"], B["mooseLooks"], bean, .11), (B["mooseBlinks"], B["up2"], a6, twin, .11)):
            [M(v(m, .4), x0 + (x1 - x0) * i / 5, g * (.6 + .08 * i), SIDE + .12 * i) for i, m in enumerate(CL)]; [M(v(m, .7), x1, g * k, p) for m, k, p in ((81, 1, SIDE), (74, .5, .2), (69, .4, .5))]; M(ub(50, .5), x1, .20)
        pads((50, 57, 62, 66), a5, a6, .035, .5, .2); [M(I.brush(r_()), f, .07, .3) for f in np.arange(a5, a6 - 1, P / 2)]
    scene("up", a5, a6, up, .1, .5, "hall", .15)
    def what():
        wh, ct = B["whip"], B["catch"]; [(M(pz(m, .25), f, .13, p), M(cb(m, .25), f, .06, p)) for f, m, p in ((a6, 64, -.3), (B["shrug"], 67, .3), ((B["shrug"] + wh) / 2, 70, -.3))]; [M(I.stab(m, r_(), .3), ct, .06, p) for m, p in ((61, -.5), (67, .5), (70, 0), (76, .2))]; M(ub(45, .4), ct, .2)
        n = 10; [M(I.harp((61, 64, 67, 70, 73, 76, 79, 82, 85, 88)[i], r_(), .35), ct + 5 + (a7 - ct - 5) * i / n, .04 + .005 * i, -.6 + .12 * i) for i in range(n)]
    scene("what", a6, a7 - .1, what, .05, .3, "ball", .06)
    # ============ FRONT and BACK: the grand sweep ============
    fr, bk = B["front"], B["back"]
    def sweep():
        hs = (62, 67, 69, 71, 74, 76, 79, 81, 83, 86, 88, 91); harp(hs, a7, fr, .075); [M(gl(m, .5), a7 + (fr - a7) * i / 12, .035 + .003 * i, -.8 + .14 * i) for i, m in enumerate(hs)]; glide(np.linspace(67, 79, ns(F(fr - a7))), a7, fr, .05)
        for f0, f1, lo, ms, g in ((fr, bk, 43, (59, 62, 67, 71, 74, 79), .8), (bk, a8, 38, (57, 62, 66, 69, 74, 78, 81), 1.0)):
            d = F(f1 - f0) * 1.02; [(M(I.toybrass(m, r_(), d, .8), f0, .055 * g, p), M(I.section(m, r_(), d, .02, .1, .8), f0, .035 * g, -p), M(gl(m + 12, .8), f0, .03 * g, p)) for m, p in zip(ms, (-.85, .85, -.6, .6, -.35, .35, 0))]; M(ub(lo, .6), f0, .22 * g); M(I.timp(lo + 12, r_(), .6), f0, .16 * g)
        harp((74, 78, 81, 86, 90, 93), bk + 2, bk + 9, .05); M(I.cymbal(r_(), .8), bk, .035)
    scene("sweep", a7, a8, sweep, .05, .8, "hall", .12)
    # ============ IN, OUT ============
    z8 = a9 - a8; lk = max(a8 + W, B["lookOut"] - 5)
    scene("inout", a8, a9, lambda: ball(a8, a9, (G_, D_, E_, A_), .85, .7), .05, .5, "ball", .1)
    scene("inB", a8, lk, lambda: phrase(PH2, a8, lk, bean), .02, .5, "ball", .1); scene("outT", lk, a9, lambda: phrase(PH2, lk, a9, twin), .02, .5, "ball", .1)
    # ============ the brain's theatre: small, square, sure of itself ... wrong ============
    d_, grid = toygrid(C); xd = B["xDrops"]
    def toy():
        for k, f in enumerate(grid):
            m = TOY[k % 16]; M(I.toypiano(m, r_(), .3), f, .13, .25 * (-1) ** k); M(I.woodblock(72 if k % 2 == 0 else 79, r_()), f, .05, -.3); lo, ch = ((53, (57, 60)), (48, (58, 64)), (46, (58, 62)), (48, (58, 64)))[k // 4 % 4]
            M(pz(lo if k % 4 == 0 else lo - 5 if k % 4 == 2 else ch[0], .22), f, .13 if k % 2 == 0 else .06); M(pz(ch[1], .2), f, .06, .2) if k % 2 else None
            if k % 2 == 0 and f + d_ / 2 < xd - 4: M(I.rim(r_()), f + d_ / 2, .03, .4)
        [M(I.toypiano(m, r_(), .25), a9 + .1, .10, p) for m, p in ((65, -.2), (69, .2), (72, 0))] if grid[0] - a9 > 1 else None
    scene("toy", a9, xd - .3, toy, .02, .5, "box", .02)
    # ============ back at the mirror ============
    a11, a12, a13, a14 = s[11], s[12], s[13], s[14]
    scene("back", a11, a12, lambda: ball(a11, a12, (D_, A_), .9), .05, .4, "ball", .1)
    scene("backB", a11, a11 + W, lambda: phrase(PH, a11, a11 + W, bean, .12, -SIDE), .02, .5, "ball", .1); scene("backT", a11 + W, a12, lambda: phrase(PH, a11 + W, a12, twin, .12, -SIDE), .02, .5, "ball", .08)
    # ============ THROUGH THE GLASS; INSIDE OUT ============
    pu, ou = B["push"], B["out"]
    def push():
        n = ns(F(ou - a12)); u = np.arange(n) / n; [glide(m0 + (m1 - m0) * u ** 1.3 + .12 * u * np.sin(2 * np.pi * 7 * np.arange(n) / SR), a12, ou, g, p) for m0, m1, g, p in ((57, 69, .07, -.6), (64, 73, .06, .6), (69, 79, .06, -.3), (73, 85, .05, .3))]
        k, f, e = 0, float(a12), 3.6
        while f < ou - .8: M(gl((69, 73, 76, 79, 81, 85, 88, 91, 93, 97)[min(k, 9)], .4), f, .035 + .007 * k, .6 * (-1) ** k); M(I.brush(r_()), f, .010 + .003 * k, 0); f += e; e = max(1.2, e * .86); k += 1
    scene("push", a12, ou - .3, push, .5, .25, "blue", .03)
    def proud():
        d = F(a13 - ou); [(M(I.toybrass(m, r_(), d), ou, .065, p), M(I.section(m, r_(), d, .015, .1, .9), ou, .035, -p), M(cb(m + 12, .7), ou, .04, p)) for m, p in zip((50, 57, 62, 66, 69, 74, 78), (0, -.8, .8, -.55, .55, -.3, .3))]; M(ub(38, .6), ou, .22); M(I.timp(50, r_(), .6), ou, .2); M(I.cymbal(r_(), .8), ou, .04); harp((74, 78, 81, 86, 90, 93, 98), ou, ou + 5, .05)
        bt = (a13 - ou) / 2.15; phrase(INV, ou + .1 * bt, a13, lambda m, d: add(nrm(gl(m + 12, .5)), .8 * nrm(I.toybrass(m, r_(), max(.12, d), 1.0)), .6 * nrm(cb(m, .4))), .15, 0, bt); [M(I.brush(r_()), ou + bt * q, .08, .3) for q in (.5, 1, 1.5)]; M(I.timp(45, r_(), .4), ou + bt, .12); M(ub(45, .4), ou + bt, .2)
    scene("proud", ou, a13, proud, .01, .3, "hall", .10)
    # ============ the last laugh; up again into frame 0 ============
    scene("laugh", a13, a14, lambda: (M(pz(50, .3), a13, .16), [M(pz(m, .2), a13 + 3.25, .08, p) for m, p in ((62, -.4), (66, .4))], [M(I.brush(r_()), f, .06, .2) for f in np.arange(a13, a14 - 1, P / 4)], M(pz(45, .3), a14 - 3.25, .12)), .02, .4, "ball", .06)      # (small: the stage belongs to the moose in glass)
    def home():
        n = 8; T0 = TOTAL
        for i, m in enumerate((69, 71, 73, 74, 76, 73, 76, 79)): f = a14 + (T0 - a14) * i / n; M(bean(m, .2), f, .10 + .006 * i, SIDE * i / n); M(gl(m, .25), f, .05 + .008 * i, SIDE * i / n)
        for i in range(4): f = a14 + (T0 - a14) * i / 4; M(ub((45, 52, 45, 49)[i], .25), f, .17); M(I.brush(r_()), f, .09, .2); M(I.brush(r_()), f + (T0 - a14) / 8, .12, .3); [M(pz(m, .2), f + (T0 - a14) / 8, .06, p) for m, p in ((61, -.1), (64, .4), (67, .7))]
    scene("home", a14, TOTAL - .05, home, .05, .2, "ball", .01)
    return BUS
