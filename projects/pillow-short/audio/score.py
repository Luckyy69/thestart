# The music of "The cold side of the pillow": TWO CLIMATES over the same roots, G.
#   HOT: a slow heavy groove: low marimba, a lazy shaker, a tired round synth; every note droops while it rings.
#   COLD: relaxed, half island, half ice: glassy bells, a soft bass, a light brush, small chords on the gaps.
#   MOTIF: four notes (G, D, B, A). HOT SIDE and COLD SIDE have the same ones: one sags, one sparkles (build.py plays them alone; both grooves begin with them).
#   EVERY FLIP: the old climate is cut on the landing and the new one starts on that very sample.
#   the weird part: moonlight pad, a dive . cool DOWN: chords that step down . HEATER: a warm tone that rises . all night: the cold tune slows, sags and wilts into the hot groove . FINALLY: a bright stab . BEDTIME: a lullaby chord . the last laugh: it wilts again
# THE GRID: 810 frames = 72 beats of 11.25 frames (160 BPM, felt as a lazy 80); every scene is pinned to the beats of the picture, re-read on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at, sag, tired

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
MOTIF = (79, 74, 83, 81)
COLDT = [(0, 79, 1), (1, 74, 1), (2, 83, 1), (3, 81, 1.8), (5, 76, .5), (5.5, 78, .5), (6, 74, 1.6), (8, 79, 1), (9.5, 74, .5), (10, 81, 1), (11, 83, 1), (12.5, 78, .5), (13, 76, 1.8)]      # (unit, midi, units)
HOTT = [(0, 67, 1), (1, 62, 1), (2, 71, 1), (3, 69, 2), (6, 65, 1), (7, 62, 1.6), (9, 60, 1), (10, 65, 1), (11, 59, 2)]
WILT = (79, 74, 83, 81, 78, 74, 81, 76, 79, 71, 74, 69, 71, 67)
STEPS = (79, 76, 74, 69, 62)
ROWS = (83, 79, 74, 71)
TUNES = {"motif": [(k, m, 1) for k, m in enumerate(MOTIF)], "the quarrel": [(k, m, 1) for k, m in enumerate((67, 62, 79, 74, 71, 69, 83, 81))], "cold": COLDT, "cold, round": COLDT + COLDT, "hot": HOTT, "hot, round": HOTT + HOTT, "hot motif, then cold": HOTT[:4] + COLDT, "wilt": [(k, m, 1) for k, m in enumerate(WILT)], "steps": [(k, m, 1) for k, m in enumerate(STEPS)], "rows": [(k, m, 1) for k, m in enumerate(ROWS)]}
CCH = [(43, (62, 66, 71, 74)), (40, (62, 67, 71, 74)), (48, (64, 67, 71, 74)), (50, (64, 66, 69, 74))]      # cold: (bass, chord), four units each
HCH = [(43, (59, 62, 65, 69)), (41, (57, 60, 63, 67))]
def wilts(C):
    """-> [(name, first frame, last frame, gap at the start, gap at the end)]: how the cool tune gets slower"""
    B = C["beats"]; L = C["laugh"]["shown"]; return [("wilt", C["night"]["shown"], B["bandOn"], 5.0, 12.5), ("wilt2", L, C["laugh"]["below"], 3.6, 8.0)]
def wilt_times(a, z, g0, g1):
    t, q = [], a
    while q < z - 2.2: t.append(q); q += g0 + (g1 - g0) * (q - a) / (z - a)
    return t
def flips(C):
    """-> [(climate before, climate after, frame of the landing)]: the switch lies exactly on it"""
    B = C["beats"]; return [("hotA", "coldA", B["BOOM"]), ("turn", "coldB", B["land"]), ("comfy", "hotC", B["hotBack"]), ("hotC", "coldC", C["dorm"]["flips"]["bean"][1])]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hotA=-15.5, coldA=-15, float=-16.5, weird=-19, moon=-18, dive=-19, ctrl=-19, steps=-17, heat=-19, rise=-17, warm=-16, wilt=-16, hotB=-17.5, turn=-19.5, coldB=-16, finally_=-13.5, bed=-18, lull=-17, raft=-14.5, jump=-18, raft2=-14.5, comfy=-16, hotC=-15.5, coldC=-15.5, wilt2=-17, below=-20)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"ice": (make_ir(1.6, 733, hf=1.1, pre=.02, early=((.045, .5, -.6), (.083, .4, .6))), .15), "moon": (make_ir(2.4, 735, hf=.7, pre=.03), .22), "warm": (make_ir(.5, 713, hf=.5), .10), "hall": (make_ir(1.8, 727, hf=.8, pre=.02), .18), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="ice", tail=1.2, low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    P0 = C["beatP"]; DEAD = .01; ub = lambda m, d=.4: I.ubass(m, r_(), d); pz = lambda m, d=.3: I.pizz(m, r_(), d)
    def bell(m, d=.8): return add(nrm(I.glock(m, r_(), d)), .45 * nrm(I.gbell(m, r_(), d)), .30 * nrm(I.vibes(m, r_(), d)))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def cold(a, z, g=1.0, tune=1.0, k0=0, soft=0, P=P0):      # COLD: soft bass on one and a little push, small chords on the gaps, a light brush, glass bells
        k = 0
        while a + k * P < z - .6:
            f = a + k * P; q = k + k0; b, ch = CCH[(q // 4) % 4]; d = F(P)
            if q % 4 == 0: M(ub(b, d * 1.4), f, .22 * g)
            if q % 4 == 2: M(ub(b + 7 if b < 45 else b - 5, d * .7), f + .5 * P, .17 * g)
            if q % 4 == 3: M(ub(b, d * .6), f + .5 * P, .14 * g)
            if q % 2: [M(I.nylon(m, r_(), d * .6), f + .22 * i, .062 * g, p) for i, (m, p) in enumerate(zip(ch, (-.6, .6, -.3, .3)))]; M(I.vibes(ch[-1], r_(), .3), f, .03 * g, .4)
            if not soft: [M(I.brush(r_(), .08), f + h * P, w * g, .35) for h, w in ((0, .030 if q % 2 else .016), (.56, .018))]; M(I.triangle(r_(), .25), f + .5 * P, .006 * g, -.5)
            for u, m, dd in COLDT:
                if u // 1 == q % 16: M(bell(m, max(.35, dd * d * 1.6)), f + (u % 1) * P, .150 * g * tune, (-.25, .25)[int(2 * u) % 2]) if f + (u % 1) * P < z - 1 else None
            k += 1
    def hot(a, z, g=1.0, tune=1.0, k0=0, P=P0):       # HOT: heavy feet, a shaker that is always a little late, and everything hangs down
        k = 0
        while a + k * P < z - .6:
            f = a + k * P; q = k + k0; b, ch = HCH[(q // 4) % 2]; d = F(P)
            for on, m, dd, w in ((q % 4 == 0, b, 1.7, .26), (q % 4 == 1, b + 7, .8, .0), (q % 4 == 2, b + 7, 1.2, .18), (q % 4 == 3, b + 10, .9, .14)):
                if on and w: M(add(nrm(sag(I.marimba(m, r_(), d * dd), .8)), .45 * nrm(sag(I.marimba(m + 12, r_(), d * dd), .8))), f, w * g)
            if q % 4 == 0: M(I.kick(r_()), f, .20 * g); M(sag(I.warmbass(b, r_(), d * 1.8), .6), f, .12 * g)
            [M(I.shaker(r_(), .10), f + h * P, w * g, .4) for h, w in ((.14, .030), (.62, .018))]
            if q % 2: [M(tired(m, d * 1.5, 1.2), f + .3 * i, .050 * g, p) for i, (m, p) in enumerate(zip(ch, (-.5, .5, -.25, .25)))]
            for u, m, dd in HOTT:
                if u // 1 == q % 12 and f < z - 1: M(add(nrm(sag(I.marimba(m, r_(), max(.4, dd * d)), 1.4)), .7 * nrm(tired(m, max(.4, dd * d), 1.4))), f, .13 * g * tune, .1)
            k += 1
    def wilt(a, z, g0, g1, g=1.0):                    # the cool tune gets slower, hangs lower, and turns to wood
        ts = wilt_times(a, z, g0, g1)
        for k, f in enumerate(ts):
            u = (f - a) / (z - a); d = F((g0 + (g1 - g0) * u)) * 2.2; m = WILT[k % len(WILT)]; s = .1 + 2.6 * u ** 1.3
            M(sag(bell(m, max(d, .3)), s), f, .14 * g * (1 - .95 * u), (-.3, .3)[k % 2]); M(add(nrm(sag(I.marimba(m - 12, r_(), max(d, .3)), s)), .6 * nrm(tired(m - 12, max(d, .3), s))), f, .13 * g * (.1 + .9 * u), .1)
            b, ch = CCH[k // 4 % 4]
            if k % 2 == 0: M(sag(ub(b, max(d, .3)), .5 * s), f, .22 * g)
            else: [M(sag(I.nylon(c, r_(), max(d, .25)), s), f, .05 * g * (1 - .6 * u), p) for c, p in zip(ch[:3], (-.6, .6, 0))]; M(I.shaker(r_(), .09), f + .2, .025 * g * u, .4)
    s = {q["id"]: q["a"] for q in C["shots"]}; W = {n: (a, z, g0, g1) for n, a, z, g0, g1 in wilts(C)}; T0 = TOTAL
    # ============ THE HOOK: hot, in the middle of the flip, over the loop ... and exactly on the landing it is cold ============
    ld = B["BOOM"]; back = C["laugh"]["back"]
    def hotA(): pads((43, 53, 59, 65), back, T0 + ld, .05, .5, .1); M(add(nrm(sag(I.marimba(50, r_(), .4), .8)), .5 * nrm(tired(62, .3, 1))), T0 - P0 / 2, .2); hot(T0 - P0, T0 + ld, 1.0, 0, 3); [M(add(nrm(sag(I.marimba(m, r_(), .45), 1.4)), .7 * nrm(tired(m, .45, 1.4))), T0 + k * ld / 4, .14, .1) for k, m in enumerate((67, 62, 71, 69))]      # (the motif: four notes from frame 0 to the landing)
    scene("hotA", back, T0 + ld, hotA, 11, .2, "warm", DEAD)
    scene("coldA", ld, s[4] - .1, lambda: cold(ld, s[4]), .01, .4, "ice", .10)
    def float_(): cold(s[4], s[5], .8, 1.0, 5, 1); pads((62, 66, 71, 78), s[4], s[5], .035, .8, .3); [M(I.gbell(m, r_(), .9), s[4] + 3 + 5.2 * i, .03, (-1) ** i * .5) for i, m in enumerate((86, 90, 93, 88, 95, 90, 86, 93, 98)) if s[4] + 3 + 5.2 * i < s[5] - 2]
    scene("float", s[4], s[5] - .1, float_, .05, .4, "ice", .12)
    # ============ NOW THE WEIRD PART: the lamp goes, the moon comes, down we go ============
    lo, dv = B["lampOut"], B["dive"]
    scene("weird", s[5], lo - .3, lambda: [(M(ub(m, .4), s[5] + k * P0 / 2, .2), M(bell(q, .3), s[5] + k * P0 / 2, .05, .2)) for k, (m, q) in enumerate(((43, 79), (42, 74)))], .05, .4, "ice", .04)
    def moon(): pads((50, 57, 64, 69, 73), lo, dv + 1, .05, .5, .1); [M(I.glass(m, r_(), F(dv - lo), .08), lo, .04, p) for m, p in ((76, -.5), (81, .5))]; M(ub(38, .5), lo, .2)
    scene("moon", lo, dv, moon, .3, .6, "moon", .15)
    def dive(): n = ns(F(s[6] - dv)); u = np.linspace(0, 1, n); [M(I.bend(m - 17 * u ** 1.2, r_(), "clar") * np.interp(u, [0, .85, 1], [1, .8, .2]), dv, .07, p) for m, p in ((69, -.4), (73, .4), (76, 0))]; [M(I.vibes(m, r_(), .3), dv + 1.6 * i, .05, (-.4, .4)[i % 2]) for i, m in enumerate((81, 76, 73, 69, 64, 61, 57))]
    scene("dive", dv, s[6] - .1, dive, .2, .5, "moon", .06)
    # ============ the control room; cool DOWN: the chords step down ============
    def ctrl(): e = P0; [(M(ub((43, 38)[k % 2], .3), s[6] + k * e, .2), M(pz((62, 66)[k % 2], .16), s[6] + (k + .5) * e, .06, .3), M(I.brush(r_(), .07), s[6] + (k + .5) * e, .02, -.3)) for k in range(int((s[7] - s[6]) / e) + 1) if s[6] + (k + .5) * e < s[7] - 1]; [M(I.vibes(m, r_(), .8), s[6] + q * e, .06, .2) for q, m in ((0, 74), (1.5, 71), (2, 69))]
    scene("ctrl", s[6], s[7] - .1, ctrl, .05, .4, "warm", .06)
    def steps():
        fs = [s[7], *B["steps"], s[8]]; chs = [(67, 71, 74, 81), *[(m - 12, m - 8 if i % 2 else m - 9, m - 5, m) for i, m in enumerate(STEPS)]]; bs = (43, 43, 40, 38, 33, 31)
        for i, (a, z) in enumerate(zip(fs, fs[1:])): pads(chs[i], a, z + .5, .05, .7, .02); [M(I.vibes(m, r_(), max(.3, F(z - a))), a + .3 * j, .05, (-.5, .5, -.2, .2)[j]) for j, m in enumerate(chs[i])]; M(ub(bs[i], max(.25, F(z - a) * .8)), a, .24)
    scene("steps", s[7], s[8] - .1, steps, .05, .5, "ice", .06)
    # ============ a little HEATER: a warm tone rises ============
    hp_, ho = B["heater"], B["heaterOn"]
    def heat(): pads((55, 62, 66, 71), s[8], hp_ + .5, .05, .5, .1); [M(I.vibes(m, r_(), .6), s[8] + q * P0, .06, p) for q, m, p in ((0, 71, -.2), (.75, 74, .2), (1.5, 78, 0))]; M(ub(43, .5), s[8], .2)
    scene("heat", s[8], hp_ - .1, heat, .1, .4, "moon", .08)
    def rise(): n = ns(F(ho - hp_)); u = np.linspace(0, 1, n); [M(I.bend(m + 12 * u ** 1.3, r_(), "clar") * (.35 + .65 * u), hp_, .08, p) for m, p in ((50, 0), (55, -.4), (59, .4), (62, 0))]
    scene("rise", hp_, ho - .2, rise, .2, .3, "warm", .03)
    def warm(): d = F(s[9] - ho); [M(I.horn(m, r_(), d, .4), ho, .07, p) for m, p in ((55, -.3), (62, .3), (67, -.5), (71, .5), (74, 0))]; pads((43, 55, 62, 71), ho, s[9], .05, .5, .03); M(I.timp(43, r_(), .5), ho, .14); [M(I.marimba(m, r_(), .4), ho + 2 + 3 * i, .05, .2 * (-1) ** i) for i, m in enumerate((67, 71, 74, 71, 67))]
    scene("warm", ho, s[9] - .1, warm, .02, .6, "warm", .08)
    # ============ all night: the cool tune wilts into the hot one; so when you flip it ... ============
    a, z, g0, g1 = W["wilt"]; scene("wilt", a, z - .1, lambda: wilt(a, z, g0, g1), .05, .5, "ice", .08, ((0, 8000), (.4, 3500), (1, 800)))
    lc, l2 = B["flip"], B["land"]
    scene("hotB", z, lc - .1, lambda: hot(z, lc, 1.0, .9), .02, .3, "warm", .02)
    def turn(): hot(lc, l2, .7, 0, 0, P0 * .8); n = ns(F(l2 - lc)); u = np.linspace(0, 1, n); [M(I.bend(m + 9 * u ** 1.5, r_(), "clar") * (.25 + .75 * u), lc, .04, p) for m, p in ((43, 0), (50, -.5), (53, .5), (59, 0))]; [M(I.march_snare(r_()), lc + (l2 - lc) * i / 14, .008 + .005 * i, -.2) for i in range(14)]
    scene("turn", lc, l2, turn, .05, .2, "warm", DEAD, ((0, 800), (1, 1300)))      # (muffled, until the landing opens it)
    scene("coldB", l2, s[13] - .1, lambda: cold(l2, s[13], .9), .01, .4, "ice", .06)
    # ============ FINALLY! ... BEDTIME ============
    fi, bd = B["finally"], B["bedtime"]
    def fin():
        z = bd; d = F(5); [M(I.toybrass(m, r_(), d, .8), fi, .06, p) for m, p in ((62, -.6), (66, .6), (71, -.3), (74, .3), (79, 0))]; [M(I.gbell(m, r_(), .9), fi + .6 * i, .06, (-.5, .5)[i % 2]) for i, m in enumerate((79, 83, 86, 91))]; M(I.timp(43, r_(), .5), fi, .18); M(I.cymbal(r_(), .7), fi, .04); cold(fi + 5, z, .8, 1.0, 8, 0, (z - fi - 5) / 2)
    scene("finally_", fi, bd - .1, fin, .02, .4, "hall", .06)
    def bed(): pads((43, 55, 62, 66, 71), bd, s[14], .05, .45, .02); M(ub(43, .8), bd, .26); M(I.felt(55, r_(), .9), bd, .12)
    scene("bed", bd, s[14] - .1, bed, .05, .6, "moon", .20)
    def lull(): pads((43, 55, 59, 62, 69), s[14], s[15], .055, .5, .06); [M(I.musicbox(m, r_(), .7), s[14] + .5 + q, .07, p) for q, m, p in ((0, 71, -.3), (2.5, 74, .3), (5, 69, 0), (8, 67, .1))]; M(ub(43, .5), s[14], .18)
    scene("lull", s[14], s[15] - .1, lull, .1, .5, "moon", .10)
    # ============ the raft: the cold groove at its best ============
    jp, sp = B["jump"], B["splash"]
    scene("raft", s[15], jp - .1, lambda: cold(s[15], jp, 1.0, 1.1), .02, .4, "ice", .12)
    scene("jump", jp, sp - .1, lambda: ([M(I.harp(m, r_(), .5), jp + .9 * i, .05 + .004 * i, -.5 + .1 * i) for i, m in enumerate((62, 66, 69, 71, 74, 78, 81, 83, 86, 90))], pads((50, 62, 69, 76), jp, sp, .04, .8, .1)), .05, .3, "ice", .04)
    scene("raft2", sp, s[17] - .1, lambda: cold(sp, s[17], 1.0, 1.0, 8), .01, .4, "ice", .08)
    # ============ not picky: he has settled down ... and up he goes; OVERHEATING ============
    su, hb = B["sucked"], B["hotBack"]
    def comfy(): cold(s[17], su, .9, 1.0, 0); n = ns(F(hb - su)); u = np.linspace(0, 1, n); [M(I.bend(m + 14 * u ** 1.4, r_(), "clar") * (.4 + .6 * u), su, .07, p) for m, p in ((62, -.4), (66, .4), (71, 0))]
    scene("comfy", s[17], hb, comfy, .02, .2, "ice", DEAD)
    fb = C["dorm"]["flips"]["bean"][1]
    def hotC(): sg = B["sign"]; hot(hb, fb, 1.0, 1.0); [M(I.toybrass(m, r_(), F(4), .5), sg, .055, p) for m, p in ((59, -.5), (65, .5), (69, -.2), (74, .2))]; M(I.timp(43, r_(), .4), sg, .15)
    scene("hotC", hb, fb, hotC, .01, .2, "warm", DEAD)
    # ============ the comment; THE LAST LAUGH: it wilts again; under the pillow ============
    scene("coldC", fb, s[20] - .1, lambda: cold(fb, s[20], .95), .01, .4, "ice", .05)
    a2, z2, h0, h1 = W["wilt2"]; scene("wilt2", a2, z2 - .1, lambda: wilt(a2, z2, h0, h1), .05, .5, "ice", .06, ((0, 8000), (.4, 3500), (1, 800)))
    def below(): pads((43, 50, 62, 69), s[21], back, .045, .3, .1); [M(ub(m, .3), s[21] + q, .16) for q, m in ((0, 43), (10, 41)) if s[21] + q < back - 2]
    scene("below", s[21], back - .1, below, .1, .5, "moon", .05)
    return BUS
