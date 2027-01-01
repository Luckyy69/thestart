# The music of "Sloth beats dolphin". ONE IDEA, TWO BANDS: THE GROOVE and THE SHOW.
#   THE GROOVE (the sloth): four bars of three slow beats, G major, 50 sways a minute: an upright bass, a soft guitar that always comes a little late, a warm wooden vibraphone that hums to itself. Worked out ONCE and laid end to end: every round is the
#   same to the last sample; it never hurries. Only how near we stand to it changes (GNEAR, hard at the cuts).
#   THE SHOW (the dolphin): a pompous sports theme (DOL) for brass, snare and kettledrums, four quick beats to the bar: it runs ACROSS the threes of the groove, and it always cuts in and is always cut off at a picture cut.
#   hook: both at once . close: strings wind up, SCORE . clock: the show ticks itself into a panic . raft: a triumph . forty: cut! only the groove, warm, and FORTY is his . heart: the groove stands back, a hectic toy pattern that is braked away, then nearly nothing between two beats
#   swim: a small band sails along with the groove . land: the band stops dead, the groove does not notice . lunch: canteen music on top of the groove, a little slower each time . prize: the biggest fanfare, it hears itself, goes under water, silence
#   FORGOT: the show winds itself up for the great answer, and collapses, note by note, down the stairs. Only the groove is left . laugh: one more fanfare for nothing; the groove wins; a snare picks up for frame 0.
# Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
CELL = 12                                                  # beats (four bars of three)
LATE = .16                                                 # he is always a little late
TH = [(0, 64, 1.7), (2, 62, .8), (3, 67, 2.6), (6, 66, 1.3), (7.5, 69, 1.3), (9, 62, 1.7), (11, 60, .8)]      # THE GROOVE's tune, (beat, midi, how long)
BASS = [(0, 43, 1), (2, 50, .6), (3, 48, 1), (5, 43, .6), (6, 47, 1), (8, 45, .6), (9, 50, 1), (11, 45, .6)]      # (beat, midi, weight)
CH = [(43, (59, 62, 64, 67)), (48, (60, 64, 67, 71)), (47, (62, 66, 69, 71)), (50, (60, 62, 66, 69))]      # a bar each: bass, chord
DOL = [(0, 74, .6), (.75, 79, .2), (1, 71, .2), (1.25, 83, .7), (2, 81, .2), (2.25, 76, .7), (3, 78, .4), (3.5, 86, .5)]      # THE SHOW: the dolphin's fanfare, one bar of four quick beats
FALL = ((0, 83), (1.5, 79), (3.1, 76), (5.0, 71), (7.2, 69), (9.8, 62), (13, 55))      # ... and how it falls down the stairs (frames after FORGOT)
TUNES = {"groove": [(q, m) for q, m, _ in TH] + [(12 + q, m) for q, m, _ in TH[:4]], "groove bass": [(q, m) for q, m, _ in BASS] + [(12 + q, m) for q, m, _ in BASS[:4]], "show": [(q, m) for q, m, _ in DOL] + [(4 + q, m) for q, m, _ in DOL[:4]], "show falls": list(FALL)}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(groove=-17.6, hook=-15.8, close=-17.5, clock=-19.0, raft=-15.5, forty=-20, heart=-18.5, brake=-20, pause=-30, swim=-18.5, land=-17.5, lunch=-21.5, prize=-15.0, windup=-19, fall=-20, rise=-25, fanfare=-22.5, sink=-30, pickup=-18.5)
GNEAR = {1: -6, 2: -7, 3: -7, 4: -7, 5: 0, 6: -6, 7: -8, 8: -14, 9: 1, 10: 1, 11: 0, 12: 0, 13: 0, 14: -7, 15: -2, 16: -2.5, 17: -5, 18: -12, 19: -3}      # dB, per shot: how near we stand to the groove

def times(C):
    """read by the checks of build.py too: where the groove falls silent (the dead silence under water) and on which beat it is there again"""
    B, T, P, TOTAL = C["beats"], {}, C["beatP"], C["total"]
    T["stop"] = B["dive1"]; T["back"] = TOTAL - P * round((TOTAL - B["todo"]) / P); return T      # after the silence it is laid from the end of the film backwards, so that frame 0 is its first beat again

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True); E = {q["id"]: q["f"] for q in C["events"]}
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"hall": (make_ir(.7, 4061, hf=1.0), .09), "wide": (make_ir(2.2, 4067, hf=.8, pre=.02), .24), "wood": (make_ir(.9, 4079, hf=.9, pre=.010), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="hall", tail=.02, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G_ = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G_) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    s = {q["id"]: q["a"] for q in C["shots"]}; s[max(s) + 1] = TOTAL; T_ = times(C); ENDS = lambda n: s[n + 1] - .02
    # ============ THE GROOVE: one round, closed in itself (what rings over its end rings into its beginning), laid end to end ============
    def cell():
        key = hashlib.md5((SRC + repr((LEVEL["groove"], P))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_cell_{key}.npy")
        if os.path.exists(p): return np.load(p).astype(float)
        R[0] = rng(1951); L = ns(F(CELL * P)); x = np.zeros((2, 3 * L)); put = lambda y, b, g, pn: x.__setitem__((slice(None), slice(k := L + ns(F(b * P)), k + len(y))), x[:, k:k + len(y)] + g * pan(nrm(y), pn))
        for b, m, w in BASS: put(I.ubass(m, r_(), F(P) * 1.9 * w), b, .30 * w ** .6, 0); put(I.felt(m + 12, r_(), F(P)), b, .05 * w, 0)
        for bar, (_, c) in enumerate(CH):
            for b, g in ((1, 1.0), (2, .6)): [put(I.nylon(m, r_(), F(P) * 1.1), 3 * bar + b + LATE * .5 + .05 * j, .055 * g, -.45 + .12 * j) for j, m in enumerate(c)]
            put(lp(I.brush(r_(), .16), 4200), 3 * bar + 1, .050, -.3); put(lp(I.brush(r_(), .14), 3600), 3 * bar + 2, .028, .3); put(I.hand(r_(), 47, .25), 3 * bar + 2.5 + LATE, .050, .35)
        for b, m, d in TH: put(add(1.0 * nrm(I.vibes(m, r_(), F(d * P) + .25, .45, 3.2)), .55 * nrm(I.marimba(m, r_(), .5)), .30 * nrm(lp(I.clarinet(m, r_(), F(d * P)), 1300))), b + (LATE if b else 0), .20, .12)
        y = x[:, :L] + x[:, L:2 * L] + x[:, 2 * L:]; ir, w = ROOM["hall"]; z = np.tile(y, 3); z = z + w * np.stack([signal.fftconvolve(hp(z[c], 200), ir[c])[:3 * L] for c in range(2)]); z = z * 10 ** ((LEVEL["groove"] - momentary(z).max()) / 20); y = z[:, 2 * L:]; np.save(p, y.astype(np.float32)); return y
    y = cell(); i = np.arange(N); a0 = y[:, i % y.shape[1]]; a1 = y[:, (i - N) % y.shape[1]]; st, bk = ns(F(T_["stop"])), ns(F(T_["back"]))
    raw = a0 * np.interp(i, [0, st - ns(.02), st + ns(.10)], [1, 1, 0]) + a1 * np.interp(i, [bk - ns(.012), bk - ns(.002)], [0, 1]) * (i > st + ns(.10))
    xs, ys = [], []
    for n in GNEAR: xs += [s[n] + (.3 if n > 1 else 0), s[n + 1] - .3]; ys += [GNEAR[n]] * 2
    ys[-1] = GNEAR[19]; xs += [TOTAL]; ys += [GNEAR[1]]; BUS["_raw"] = raw; BUS["groove"] = raw * 10 ** (signal.fftconvolve(np.pad(np.interp(i / SPF, xs, ys), ns(.03), mode="wrap"), np.ones(ns(.06) + 1) / (ns(.06) + 1), "valid")[:N] / 20)
    # ---- the players of the show
    pz = lambda m, d=.25: I.pizz(m, r_(), d); mr = lambda m, d=.3: I.marimba(m, r_(), d); uk = lambda m, d=.3: I.uke(m, r_(), d); hr = lambda m, d=.5: I.harp(m, r_(), d); vb = lambda m, d=.6: I.vibes(m, r_(), d, .5); gl = lambda m, d=.4: I.glock(m, r_(), d)
    ch = lambda f: CH[int(((f if f < T_["stop"] else f - TOTAL) + .3) // (3 * P)) % 4]      # the chord of the groove at frame f
    near = lambda f, n=2: round(f / P * n) * P / n    # the nearest n-th note of the groove's beat
    def grid(a, z, n=4):                              # frames of the n-th notes of the groove's own beat between a and z: (frame, position in the beat, running number)
        k = int(np.ceil(a / (P / n) - .02))
        while k * P / n < z - .4: yield k * P / n, k % n, k; k += 1
    def pads(a, z, g, up=0, bri=.6):                  # long soft chords, always those of the groove
        f = a
        while f < z - .5: nx = min(z, (np.floor((f + .3) / (3 * P)) + 1) * 3 * P); [M(I.warmpad(m + up, r_(), F(nx - f) + .06, bri, .05), f, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ch(f)[1])]; f = nx
    def bloom(f, d, g=1.0, soft=False):               # one warm chord of the whole band (soft: plucked and struck, no brass: that one belongs to the sloth)
        lo, c = ch(f); ms = (*(m - 12 for m in c[:3]), *c, *(m + 12 for m in c[:3])); [M(I.nylon(m, r_(), .9), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]
        if soft: [M(vb(m, .9), f + .2 * i, .06 * g, (-1) ** i * .5) for i, m in enumerate(ms[3:])]; [M(I.warmpad(m, r_(), F(d), .7, .02), f, .035 * g, (-1) ** i * .6) for i, m in enumerate(ms[:7])]
        else: [M(I.toybrass(m, r_(), F(d), .9), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[3:8])]; [M(I.horn(m, r_(), F(d), .7), f, .05 * g, (-1) ** i * -.4) for i, m in enumerate(ms[:5])]
        M(I.warmbass(lo, r_(), F(d)), f, .20 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)
    def brass(m, d, g, f): M(add(nrm(I.toybrass(m, r_(), d, 1.0)), .45 * nrm(I.horn(m - 12, r_(), d, .8)), .22 * nrm(I.glock(m + 12, r_(), .25))), f, g, .15)
    def show(o, a, z, g=1.0, drum=1.0, tune=1.0, q=1.0):     # THE SHOW from its own first beat o: only what falls between a and z (q = .5: the fanfare twice as quick)
        for bar in range(40):
            f0 = o + 4 * P * bar
            if f0 >= z: break
            for rep in range(round(1 / q)):
                for b, m, d in DOL:
                    f = f0 + (4 * rep + b) * P * q
                    if a - .2 <= f < z - 1: brass(m, min(F(d * P * q) * .92, F(z - f)), .17 * tune * g, f)
            for k in range(16):                       # a hectic snare, never at rest; stabs on the off-beats; kettledrums strut below
                f = f0 + k * P / 4
                if not a - .2 <= f < z - .6: continue
                lo, c = ch(f); M(I.march_snare(r_(), .10), f, (.060, .022, .034, .040)[k % 4] * g * drum, -.3); M(I.ehat(r_()), f, .014 * g * drum, .5)
                if k % 4 == 0: M(I.timp((lo, lo + 7)[k // 4 % 2] if lo < 48 else lo, r_(), .3), f, .12 * g * drum); M(I.tuba(lo if lo >= 43 else lo + 12, r_(), .16), f, .11 * g)
                if k % 4 == 2: [M(I.stab(m, r_(), .10, .9), f, .042 * g, (-1) ** j * .6) for j, m in enumerate(c)]; M(I.kick(r_(), .15), f, .05 * g * drum)
    E_ = E; roll_ = lambda a, z, g0, g1, step=1.5: [M(I.march_snare(r_(), .09), a + k * step, g0 + (g1 - g0) * k * step / (z - a), .2 * (-1) ** k) for k in range(int((z - a) / step))]
    # ============ THE HOOK: both bands at once ============
    scene("hook", 0, ENDS(1), lambda: show(0, 0, s[2]), .02, .1, tail=.01)
    sc = E["SCOREBOARD"]
    def close():
        n = int((sc - s[2]) / 1.5)
        for k in range(n): u = k / n; f = s[2] + (sc - s[2]) * u; c = ch(f)[1]; M(pz(c[k % 4] + 12 + (12 if u > .5 else 0), .16), f, .05 + .05 * u, .6 * np.sin(k)); M(I.hand(r_(), 50 + 8 * u), f, .03 + .05 * u, -.2)
        [M(I.trem(m + 12, r_(), F(sc - s[2]), 15), s[2], .035, (-1) ** i * .6) for i, m in enumerate(ch(s[2])[1])]; bloom(sc, 5, .55); show(near(sc + 3, 2), sc + 2, s[3], .8)
    scene("close", s[2], ENDS(2), close, .05, .1, tail=.01, gain=[(s[2], .7), (sc - 1, 1.1), (sc, 1)])
    # ============ THE CLOCK: the show ticks itself into a panic: always the same four notes, higher and higher ============
    tn, sh_ = E["TENOCLOCK"], E["SHOOTSUP"]
    def clock():
        for f, h, k in grid(s[3], tn):
            u = (f - s[3]) / (tn - s[3]); c = ch(f)[1]; M(I.xylo(c[k % 4] + 12 + 12 * (u > .55), r_(), .18), f, .05 + .05 * u, .5 * (-1) ** k); M(I.woodblock(84 if k % 2 else 77, r_()), f, .05, -.5); M(I.march_snare(r_(), .08), f, .02 + .03 * u, .2)
            if h == 0: M(I.timp(43, r_(), .3), f, .08 + .06 * u); M(I.tuba(43, r_(), .15), f, .08)
            if h == 2: [M(I.stab(m + (12 if u > .55 else 0), r_(), .10, .6 + .5 * u), f, .040 + .02 * u, (-1) ** j * .6) for j, m in enumerate(c)]
        bloom(tn, sh_ - tn + 1, .5); [M(I.toybrass(m, r_(), .08, 1), sh_ + 1.0 * k, .09 + .01 * k, .2) for k, m in enumerate((67, 71, 74, 79, 83))]
    scene("clock", s[3], ENDS(3), clock, .05, .1, tail=.01, gain=[(s[3], .65), (tn - 2, 1.1), (tn, 1)])
    ld = E["LANDS"]
    scene("raft", s[4], ENDS(4), lambda: ([M(hr(m, .3), s[4] + 1.5 * k, .08, .5 * (-1) ** k) for k, m in enumerate((67, 71, 74, 79, 83, 86, 91))], roll_(s[4], ld, .03, .08), bloom(ld, 5, 1.0), show(near(ld + 4), ld + 3, s[5], .8)), .05, .08, tail=.01, gain=[(s[4], .8), (ld, 1)])
    # ============ CUT: only the sloth is left. FORTY is his ============
    ro, fo = E["CLOCKROLLS"], E["FORTY"]
    scene("forty", s[5] + 1, ENDS(5), lambda: ([M(I.celesta(ch(f)[1][k % 4] + 24, r_(), .4), f, .03 + .004 * k, .6 * np.sin(k)) for k, f in enumerate(np.arange(ro + 2, fo - 1, 3))], bloom(fo, 16, 1.0, True)), .1, .8, "wood", .05, gain=[(s[5], .8), (fo - 1, .8), (fo, 1)])
    # ============ THE HEART ROOM: a hectic toy pattern round the picture's drum; it is braked away ============
    hb, br, th = C["heart"]["BEATS"], E["BRAKE"], E["BEATTHIRD"]
    def heart():
        for k, a in enumerate([hb[0] - 8] + hb[:-2]):
            z = (hb)[k]; n = 8 if z <= br else 0
            for j in range(1, n):
                f = a + (z - a) * j / n
                if f >= s[6]: M(I.woodblock((79, 84, 79, 88)[j % 4], r_(), .06), f, .05, .5 * (-1) ** j); M(I.toypiano(ch(f)[1][(j + k) % 4] + 12, r_(), .15), f, .05, -.4 * (-1) ** j)
                if f >= s[6] and j % 2 == 0: M(I.hand(r_(), 57, .1), f, .05, .2); M(I.ehat(r_()), f, .022, -.3)
    scene("heart", s[6], ENDS(6), heart, .05, .1, "dry", .01)
    sl = hb[5]
    def brake():
        f, d, k = s[7], 1.1, 0
        while f < th - 8: M(I.woodblock(79 - k, r_(), .07), f, .06, .5 * (-1) ** k); M(I.toypiano(ch(f)[1][k % 4] + 12 - 12 * (f > sl), r_(), .2), f, .05, -.4); f += d; d *= 1.27; k += 1      # the pattern runs down: every step longer than the one before
    scene("brake", s[7], ENDS(7), brake, .05, .4, "dry", .01)
    scene("pause", s[8] + 6, ENDS(8), lambda: [M(vb(m, .9), f, .05, p) for f, m, p in ((hb[-1] + 6, 74, .1), (hb[-1] + 10, 71, -.1))], .3, .3, "wood", .05)
    # ============ THE FERRY: a small band sails along with the groove; on land it stops dead ============
    def sail(a, z, g=1.0):
        for f, h, k in grid(a, z):
            c = ch(f)[1]; M(uk(c[(0, 2, 1, 3)[h]] + 12, .22), f, (.085, .05, .07, .06)[h] * g, .45); M(I.shaker(r_(), .06), f, (.030, .014, .024, .018)[h] * g, -.6)
            if h == 2: M(I.brush(r_(), .1), f, .05 * g, .3); M(mr(c[1] + 12, .2), f, .06 * g, -.4)
            if h == 0: M(I.kick(r_(), .2), f, .08 * g); M(I.hoof(74, r_()), f, .04 * g, .5)
        pads(a, z, .030 * g, 0, .7)
    tx, sd_ = E["THREEX"], E["STOPDEAD"]
    scene("swim", s[9], ENDS(9), lambda: (sail(s[9], s[10]), bloom(tx, 8, .35, True)), .05, .1, "wood", .01)
    scene("land", s[10], sd_ - .1, lambda: sail(s[10], sd_), .02, .1, "wood", .01)
    # ============ THE LONGEST LUNCH: canteen music: a little organ over the groove, and it loses heart ============
    d1, dk, d10, d30 = E["DAY1"], E["nightfalls"], E["DAY10"], E["DAY30"]
    def lunch(): [M(I.organ(ch(f)[1][(0, 2, 3, 1)[k % 4]] + 12, r_(), .14, .5), f, .06, .4) for f, h, k in grid(s[11], s[13], 2)]; [M(I.organ(ch(f)[1][(0, 2, 3, 1)[k % 4]] + 12, r_(), .3, .4), f, .05, .4) for f, h, k in grid(s[13], s[14], 1)]; [M(I.cglass(m, r_(), .8), f, .05, p) for f, m, p in ((dk + 2, 86, -.5), (dk + 6, 83, .5), (d10 + 6, 90, -.5))]; bloom(d30, 12, .9, True)
    scene("lunch", s[11], ENDS(13), lunch, .1, .4, "wood", .02, low=[(s[11], 7000), (dk, 7000), (dk + 7, 1500), (s[12], 1500), (s[12] + 1, 7000), (s[14], 6000)])
    # ============ THE PRIZE GIVING: the biggest fanfare; everybody looks down and it hears itself; it goes under water ============
    hd, dv, si = E["HEADSDOWN"], E["DIVE"], E["SILENCE"]
    scene("prize", s[14], si, lambda: (show(near(s[14]), s[14], hd + 1, 1.0, q=.5), show(near(s[14]), hd + 1, si, .55, .8, q=.5)), .05, 4, "hall", .03, low=[(s[14], 15000), (hd, 15000), (hd + 2, 6000), (C["prize"].get("throughTheSurface") or dv + 4, 4000), ((C["prize"].get("throughTheSurface") or dv + 4) + 2, 600), (si, 260)])
    # ============ FORGOT: the show winds itself up for the great answer, and falls down the stairs ============
    td, fg = s[15], E["FORGOT"]
    scene("windup", td, fg - .1, lambda: (roll_(td, fg, .02, .09), [M(I.toybrass(m, r_(), .10, 1), f, .08, .2) for f, m in ((fg - 6, 67), (fg - 4, 71), (fg - 2, 74))], [M(I.trem(m, r_(), F(fg - td), 14), td, .035, (-1) ** i * .5) for i, m in enumerate((62, 66, 69, 72))]), .5, .1, "hall", .01, gain=[(td, .5), (fg, 1.15)])
    scene("fall", fg, fg + 20, lambda: (bloom(fg, 3, .8), [M(add(nrm(I.toybrass(m, r_(), F(1.6 + .25 * k), 1.0 - .09 * k)), .6 * nrm(I.pizz(m - 12, r_(), .25))), fg + f, .17 - .014 * k, .5 * (-1) ** k) for k, (f, m) in enumerate(FALL)]), .02, 2, "hall", .05)
    # ============ THE LAST LAUGH: he rises: a fanfare for nothing; the groove wins; the snare picks up for frame 0 ============
    ri, ff_, sk_ = E["RISES"], E["FANFARE"], E["SINKS"]
    scene("rise", s[17], ENDS(17), lambda: ([M(hr(m, .3), ri + (ff_ - ri) * k / 7, .07 + .01 * k, .5 * (-1) ** k) for k, m in enumerate((55, 59, 62, 67, 71, 74, 79))], roll_(ri, ff_, .02, .07)), .05, .1, "wood", .01)
    scene("fanfare", s[18], ENDS(18), lambda: (bloom(ff_, 5, .4), show(near(ff_), s[18], s[19], q=.5)), .02, .1, tail=.01)
    scene("sink", s[19], ENDS(19), lambda: [M(vb(m, .6), sk_ + 2.2 * k, .07 - .008 * k, -.3) for k, m in enumerate((74, 71, 67))], .1, .5, "wood", .01)
    scene("pickup", TOTAL - 9, TOTAL - .02, lambda: (roll_(TOTAL - 9, TOTAL, .03, .07), [M(I.tuba(50, r_(), .12), TOTAL - 6, .08)], brass(74, .09, .08, TOTAL - 3)), .05, .05, tail=.01)
    return BUS
