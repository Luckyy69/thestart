# The music of "Thunder is just late": A DUSTY PRAIRIE GROOVE. E with a flat seventh (E, D, A, B), 54 beats of 12 frames (150 a minute): a round plucked bass on the beat, a muted twang guitar behind it, wooden hooves in the sixteenths; the tune is a twangy steel string with a harp.
#   THE TUNE (eight beats of guitar). LIGHTNING'S MOTIF: five notes in 0.13 s, vain, always the same (build.py plays it: LMO). THUNDER'S MOTIF: four slow, low, warm, shy notes (THN).
#   THE RUNNING JOKE: THUNDER ALWAYS COMES IN TOO LATE. The band plays its chord, stops and waits; then he comes, alone. Only once are the two brothers together: on the word TOGETHER.
#   hook + heat: the groove from the very first sample, the proud sun gets a fat brass, 28,000 = the first big chord, then it all sinks . sky: galloping, a dead stop . choir: warm organ steps that climb . close: everything trembles ... stillness
#   BOOM: the biggest chord with thunder that rolls away left and right . yard: dark, a chord creeps up with every thump . giant: THUNDER! = the band, a gap, his motif . door: the groove comes back; TOGETHER: both motifs at once
#   start: a drum roll, GO: one brother is gone and so is the band . finish: a bored vibraphone . walk: the band picks his motif on tiptoe, he comes along behind it, step by step . count: tiptoe, one more player per number
#   mile: every landing is one note of his motif, nearer and louder; ONE MILE = the band . angry: dark and trembling; the light goes on: his motif as a lullaby . late: the band races up and plays its ending ... without him. He lands in the gap.
#   the last laugh: tiptoe, two shy notes, tiny boom, the band jumps back in on the grid of frame 0.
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
TH = [(0, 76), (.5, 68), (1, 71), (1.5, 74), (2.5, 78), (3, 69), (4, 73), (4.5, 81), (5.5, 78), (6, 71), (6.5, 75), (7, 66)]      # THE TUNE, (beat, midi)
LMN = (83, 80, 88, 85, 95)                                 # LIGHTNING: too quick to count
THN = (47, 52, 50, 44)                                     # THUNDER: slow, low, shy
CH = [(40, (56, 59, 64)), (38, (57, 62, 66)), (45, (57, 61, 64)), (47, (57, 63, 66))]      # two beats each: bass, chord
STEP = (52, 55, 58, 62)                                    # the yard: a chord that creeps up with every thump
TUNES = {"tune": TH + [(8 + q, m) for q, m in TH[:4]], "lightning": [(i, m) for i, m in enumerate(LMN * 2)], "thunder": [(i, m) for i, m in enumerate(THN * 2)], "both": [(i, m) for i, m in enumerate(LMN + THN)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, heat=-15.2, shame=-16.8, sky=-14.6, pose=-21.5, choir=-17.5, close=-18.5, boom=-12.6, yard=-19.5, giant=-15.5, door=-17.0, both=-13.8, start=-16, gone=-25, finish=-19.5, walk=-18.0, count=-17.5, miles=-15.5, mile=-13.8, angry=-19.5, sweet=-18.5, trip=-15.0, late=-15.0, after=-20, laugh=-25, pickup=-15.5)

def times(C):
    """when the tunes play: -> {name: ...} (also read by the checks of build.py). thunder = {scene: (frame of the band's cue, [frames of his four notes])}"""
    B, E, s, T = C["beats"], {q["id"]: q["f"] for q in C["events"]}, {q["id"]: q["a"] for q in C["shots"]}, {}; P = C["beatP"]
    T["hook"] = [q * P for q, _ in TH if q * P < s[2] - 1]
    spread = lambda a, z, us=(0, .24, .48, .74): [a + (z - a) * u for u in us]
    T["end"] = min(B["trip"] + 11, B["land"] - 9)            # the band's ending, without him
    st = [q["f"] for q in C["steps"] if q["shot"] == 12 and q["f"] < s[13] - 2][:4]
    T["thunder"] = {"giant": (E["THUNDER"], spread(E["SHY"], s[9])), "both": (E["TOGETHER"], spread(E["TOGETHER"], s[10], (0, .2, .4, .65))), "walk": (s[12], st), "miles": (None, [E["THREE"], E["FOUR"], E["FIVE"], E["MILE"]]), "sweet": (E["LIGHTON"], spread(B["smile"], s[16])), "after": (T["end"], spread(E["LATEBOARD"] + 2, s[17]))}; return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True); E = {q["id"]: q["f"] for q in C["events"]}
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"prairie": (make_ir(.55, 3061, hf=1.0), .10), "storm": (make_ir(2.0, 3067, hf=.8, pre=.02), .20), "yard": (make_ir(1.1, 3079, hf=.9, pre=.015), .14), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="prairie", tail=.02, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}; TT = T_["thunder"]
    hr = lambda m, d: I.harp(m, r_(), max(d, .35)); mr = lambda m, d: I.marimba(m, r_(), max(d, .3)); pz = lambda m, d: I.pizz(m, r_(), .25); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); gl = lambda m, d: I.glock(m, r_(), .4); vb = lambda m, d: I.vibes(m, r_(), max(d, .6), .5)
    tw = lambda m, d: add(nrm(I.twang(m, r_(), max(d, .25), .8, .25)), .35 * nrm(I.nylon(m, r_(), max(d, .25))))      # THE LEAD: a steel string
    def groove(a, z, g=1.0, o=0.0, tr=0, on=lambda L, f: 1.0, k0=0):      # bass on the beat, guitar behind it, hooves in the sixteenths; on(player, frame) = how much of a player is there; o = where beat 0 lies
        n = int(np.ceil((a - o) / (P / 4) - .05))
        while o + n * P / 4 < z - .4:
            f = o + n * P / 4; h = n % 4; k = n // 4 + k0; n += 1; q = lambda L: g * on(L, f); lo, c = CH[(k // 2) % 4]
            if h == 0:
                b_ = lo + (7 if k % 2 and lo < 44 else -5 if k % 2 else 0) + tr
                if q("bass") > 0: M(I.ubass(b_, r_(), .36), f, .24 * q("bass")); M(I.tuba(b_, r_(), .16), f, .06 * q("bass")); M(I.kick(r_(), .2), f, .09 * q("bass"))
            if h == 2:
                if q("guitar") > 0: [M(I.twang(m + tr, r_(), .16, .5, .1), f + .12 * j, .070 * q("guitar"), -.45 + .08 * j) for j, m in enumerate(c)]
                if q("brush") > 0: M(I.brush(r_(), .12), f, .075 * q("brush"), .25); M(I.hand(r_(), 58), f, .06 * q("brush"), .15)
            if q("hoof") > 0 and h != 1: M(I.hoof((70, 0, 65, 74)[h], r_()), f, (.055, 0, .050, .038)[h] * q("hoof"), .5 if h else .4)
            if q("shaker") > 0: M(I.shaker(r_(), .06), f, (.014, .009, .022, .012)[h] * q("shaker"), -.6)
            if q("counter") > 0 and h in (1, 3): M(pz(c[(n // 2) % 3] + 12 + tr, .2), f, .055 * q("counter"), -.25)
    def lead(a, z, g=.15, p=.1, tr=0, o=0.0, voice=None, art=.9, back=.4, k0=0):      # the tune on the same grid
        n = int((a - o) / P // 8) - 1
        while o + (n * 8 - k0) * P < z:
            for (q, m), nx in zip(TH, [q for q, _ in TH[1:]] + [8]):
                f = o + (n * 8 + q - k0) * P
                if a - .3 <= f < z - 1: M((voice or tw)(m + tr, F(min((nx - q) * P * art, z - f))), f, g, p); (M(hr(m + tr, .4), f, back * g, -p) if back else None)
            n += 1
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, ms=(56, 59, 64, 68, 71, 76, 80), lo=40): [M(I.twang(m, r_(), 1.0, .7, .3), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(I.organ(m, r_(), F(d)), f, .022 * g, (-1) ** i * -.4) for i, m in enumerate(ms[1:5])]; M(I.warmbass(lo, r_(), F(d)), f, .22 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)      # one warm chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + 5 * k / n_), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.5))] for k in range(n_)]
    def big(f, m, d, g=.2, p=0.0): M(I.horn(m, r_(), d, .7), f, g, p); M(I.mellow(m, r_(), d), f, .75 * g, p); M(I.warmbass(m, r_(), d), f, .4 * g, p); M(I.felt(m + 12, r_(), d), f, .35 * g, p)      # HIS VOICE IN THE BAND: horn, a warm wooden reed, a felt piano; an instrument, steady notes
    def late(key, z, g=.2, p=0.0, n=4, v=None): fs = TT[key][1][:n]; [(v or big)(f, m, F((fs[i + 1] if i + 1 < len(fs) else z) - f) * .93, g, p) for i, (f, m) in enumerate(zip(fs, THN))]
    ENDS = lambda n: s[n + 1] - .02
    # ============ THE HOOK and THE HEAT: one groove from the first sample; the proud sun; 28,000 ============
    hb, nn = E["HEATBOARD"], E["N28000"]
    scene("hook", 0, ENDS(1), lambda: (groove(0, s[2]), lead(0, s[2], .16)), .02, .1, tail=.01)
    scene("heat", s[2], nn - .1, lambda: (groove(s[2], nn, 1.0, on=lambda L, f: {"counter": float(f > B["boltIn"])}.get(L, 1)), lead(s[2], nn, .13), [M(I.lowbrass(m, r_(), F(d), .8), f, .075, -.3) for f, m, d in ((s[2], 52, 4), (hb, 57, 5), (hb + 6, 56, 5))], [M(mr(m, .3), B["barBolt0"] + (nn - B["barBolt0"]) * k / 8, .09, .1 * k - .4) for k, m in enumerate((64, 66, 68, 71, 74, 76, 80, 83))]), .02, .1, tail=.01, gain=[(s[2], 1.75), (B["boltIn"], 1.6), (nn, 1)])
    scene("shame", nn, ENDS(2), lambda: (bloom(nn, 8, 1.1), groove(nn + 6, s[3], .8, on=lambda L, f: float(L != "counter")), [M(I.lowbrass(m, r_(), .16, .7), B["hide0"] + 3 * k, .09, -.2) for k, m in enumerate((59, 57, 54))]), .02, .2, low=[(nn, 420), (nn + 2, 700), (B["sweat"] + .5, 14000), (s[3], 14000)])      # (the chord opens like a sunrise, behind the little word before SUN)
    # ============ THROUGH THE SKY: a gallop; DEAD STOP ============
    st, rp = E["DEADSTOP"], E["RIP"]
    scene("sky", s[3], st - .1, lambda: (groove(s[3], st, 1.0, st, 2), lead(s[3], st, .14, .1, 2, st, k0=2), [M(pz(m, .1), rp + 1.5 * k, .075, .8 * np.sin(k * .8)) for k in range(int((st - rp) / 1.5)) for m in [(78, 73, 81, 76, 85, 78, 88, 81)[k % 8]]], pads((54, 61, 64), s[3], st, .035, .6, .1)), .02, .1, "yard", .01)
    scene("pose", st, ENDS(3), lambda: ([M(I.twang(m, r_(), .5, .7, .4), st + .15 * j, .12, -.4 + .2 * j) for j, m in enumerate((54, 61, 66, 70))], M(I.ubass(42, r_(), .5), st, .25), pads((54, 61, 66), st + 5, s[4], .035, .5, .2), [M(pz(m, .2), st + 9 + 3 * k, .07, .3) for k, m in enumerate((73, 78))]), .02, .4, "storm", .03)
    # ============ THE AIR: warm organ steps climb with the heat; everything trembles; stillness ============
    h0, h1, sl, bo = B["heat0"], B["heat1"], E["SILENCE"], E["BOOM"]
    scene("choir", s[4], ENDS(4), lambda: ([[M(I.organ(m + k, r_(), F(5)), s[4] + (s[5] - s[4]) * k / 5, .055 + .006 * k, (-1) ** i * .5) for i, m in enumerate((52, 59, 64, 68))] for k in (0, 1, 2, 3, 4)], [M(I.hoof(70 + k % 3, r_()), s[4] + 3 * k, .06, .4 * (-1) ** k) for k in range(int((s[5] - s[4]) / 3) + 1)], [M(I.ubass(40 + k, r_(), .3), s[4] + (s[5] - s[4]) * k / 5, .2) for k in range(5)]), .05, .2, "yard", .03)
    scene("close", s[5], sl - .3, lambda: ([M(I.trem(m, r_(), F(sl - s[5]), 14), s[5], .045, (-1) ** i * .6) for i, m in enumerate((57, 63, 66, 72))], [M(I.trem(m, r_(), F(sl - B["hot"]), 16), B["hot"], .045, (-1) ** i * -.6) for i, m in enumerate((75, 78))], roll(s[5], sl, 48, .07)), .05, .15, "dry", .01, gain=[(s[5], .55), (sl, 1.3)])
    # ============ BOOM ============
    def boom():
        bloom(bo, 12, 1.35, (52, 59, 64, 68, 71, 76, 80, 83)); [M(I.majestic(m, r_(), F(d)), bo + f, .12, 0) for f, m, d in ((0, 64, 5), (5, 71, 5), (10, 76, 8))]; M(G.roll(rng(4101), 1.15, 1300, 260), bo + 2, .16, -.75); M(G.roll(rng(4102), 1.2, 1100, 220), bo + 4, .16, .75)
    scene("boom", bo, ENDS(6), boom, .02, .5, "storm", .06, gain=[(bo, 1), (bo + 8, 1), (bo + 20, .55), (s[7], .4)])
    # ============ THE YARD: four thumps, a chord creeps up; THE GIANT; the band waits for him ============
    th = B["thumps"]
    scene("yard", s[7], ENDS(7), lambda: (pads((40, 47), s[7], s[8], .06, .3, .1), [[M(I.wideb(m + 3 * 0, r_(), F(min(9.5, s[8] - f)), .5), f, .05 + .012 * k, (-1) ** i * .5) for i, m in enumerate((STEP[k] - 12, STEP[k] - 5, STEP[k]))] for k, f in enumerate(th)], [M(I.trem(STEP[k] + 12, r_(), F(min(9, s[8] - f)), 13), f, .025, .4) for k, f in enumerate(th)]), .1, .2, "yard", .03, low=[(s[7], 1100), (s[8], 1900)])
    tn, so = E["THUNDER"], E["STEPSOUT"]
    scene("giant", s[8], ENDS(8), lambda: (pads((38, 50, 57), s[8], tn, .05, .4, .05), roll(s[8], tn, 41, .06), bloom(tn, 6.5, 1.0, (52, 59, 64, 67, 71, 76)), late("giant", s[9], .17)), .03, .3, "yard", .03, gain=[(s[8], .9), (tn, 1), (tn + 6.5, .8), (s[9], .8)])
    # ============ THEY LEAVE HOME TOGETHER: the only time he is on time ============
    to = E["TOGETHER"]
    scene("door", s[9], to - .1, lambda: (groove(s[9], to, .9, to, on=lambda L, f: {"bass": .8, "counter": 0}.get(L, 1)), [M(hr(m, .4), E["JUMP"] + (to - E["JUMP"]) * k / 6, .09, .5 * (-1) ** k) for k, m in enumerate((64, 66, 68, 71, 74, 75))], lead(s[9], to, .12, .1, 0, to, k0=2)), .05, .1)
    scene("both", to, ENDS(9), lambda: (bloom(to, 6, 1.0), groove(to + 3, s[10], .9, to), late("both", s[10], .17, .2), [M(add(nrm(tw(m, .3)), .4 * nrm(I.glock(m, r_(), .3))), f, .13, -.4) for f, ms in zip(TT["both"][1], (LMN, (83,), (80,), (88, 95))) for i, m in enumerate(ms) for f in [f + .96 * i]]), .02, .2)
    # ============ THE RACE: a drum roll; GO; the band is as gone as he is ============
    go, gn = E["GO"], E["GONE"]
    scene("start", s[10], gn + 1.8, lambda: (roll(s[10], go, 48, .10, 8), pads((52, 57, 64), s[10], go, .04, .5, .1), [M(I.stab(m, r_(), .15, .8), go, .08, (-1) ** i * .5) for i, m in enumerate((52, 59, 64, 68))], M(I.ubass(40, r_(), .3), go, .25)), .05, .3)
    scene("gone", gn + 3, ENDS(10), lambda: (pads((52, 59), gn + 3, s[11], .04, .3, .2), M(I.felt(47, r_(), .5), B["looks"] + 3, .10)), .5, .4)
    scene("finish", s[11], ENDS(11), lambda: ([M(vb(m, .7), s[11] + 6 * k, .12, -.3) for k, m in enumerate((64, 71, 68, 62))], [M(I.ubass(m, r_(), .4), s[11] + 12 * k, .18) for k, m in enumerate((40, 38))], [M(I.brush(r_(), .12), s[11] + 6 + 12 * k, .05, .3) for k in range(2)]), .02, .3)
    # ============ SOUND IS SLOW: the band has his motif already, he comes along behind it ============
    ws = TT["walk"][1]; ww = s[12]
    def walk():
        for i, (m, f) in enumerate(zip(THN, (0, 2.2, 4.4, 6.6))): M(pz(m + 24, .2), ww + f, .13, -.5); M(I.hoof(77, r_()), ww + f, .04, -.5)
        [(M(I.ubass(40 - 2 * (k % 2), r_(), .4), f, .15), M(I.carpet(r_()), f, .05)) for k, f in enumerate(ws)]; late("walk", s[13] - .3, .19, -.2)
        [M(pz(m + 24, .2), f + 4.5, .055, .5) for f, m in zip(ws, THN)]
    scene("walk", s[12], ENDS(12), walk, .02, .4)
    # ============ COUNTING: tiptoe, one more player with every number; THE MILE ROAD ============
    n1, n2 = E["ONE"], E["TWO"]
    scene("count", s[13], ENDS(13), lambda: (groove(s[13], s[14], .95, n1, on=lambda L, f: {"bass": .8, "hoof": 1.2, "shaker": 1, "guitar": float(f > n1 - 1), "counter": 1.2 * float(f > n2 - 1), "brush": float(f > n2 - 1)}[L]), [M(I.stab(m, r_(), .2, .7), f, .05, (-1) ** i * .5) for f, ms in ((n1, (52, 59, 64)), (n2, (54, 62, 66))) for i, m in enumerate(ms)]), .02, .15)
    mi = E["MILE"]; ml = TT["miles"][1]
    def miles():
        groove(s[14], mi, .55, ml[0], on=lambda L, f: float(L in ("hoof", "shaker", "guitar")))
        for k, f in enumerate(ml[:3]): z = ml[k + 1]; big(f, THN[k], F(z - f) * .9, .13 + .035 * k); [M(I.horn(q, r_(), F(z - f) * .9, .8), f, .035 + .012 * k, (-1) ** j * .5) for j, q in enumerate(((59, 64, 68), (57, 64, 69), (62, 66, 69))[k])]; M(gl((83, 86, 90)[k], .3), f, .05, .5)
        roll(ml[2] + 6, mi, 47, .06)
    scene("miles", s[14], mi - .1, miles, .05, .1, "yard", .01)
    scene("mile", mi, ENDS(14), lambda: (bloom(mi, 8, 1.15, (56, 59, 64, 68, 71, 76, 80), 40), big(mi, THN[3], .5, .16), groove(mi + 3, s[15], .85, mi)), .02, .3, "yard", .04)
    # ============ NOT ANGRY: dark, trembling; the light goes on: a lullaby of his four notes ============
    li = E["LIGHTON"]
    scene("angry", s[15], li - .1, lambda: (pads((40, 47, 55), s[15], li, .055, .35, .15), [M(I.trem(m, r_(), F(li - s[15]), 12), s[15], .032, (-1) ** i * .6) for i, m in enumerate((55, 58))], [M(I.wideb(m, r_(), F(9)), s[15] + 9.6 * k, .07) for k, m in enumerate((40, 41, 43))]), .05, .2, "storm", .02, low=[(s[15], 900), (li, 1300)])
    def soft(f, m, d, g, p): M(mb(m + 24, .6), f, 1.0 * g, p + .2); M(I.mellow(m + 12, r_(), d), f, .6 * g, p)
    scene("sweet", li, ENDS(15), lambda: ([M(hr(m, .9), li + .5 * k, .10, .5 * (-1) ** k) for k, m in enumerate((52, 59, 64, 68, 71))], pads((52, 59, 64, 68), li, s[16], .045, .6, .05), late("sweet", s[16], .16, 0, 4, soft)), .02, .4, "yard", .03)
    # ============ ALWAYS LATE: the band races up and ends ... he lands in the gap ============
    tr, en, la = E["TRIPS"], T_["end"], E["LANDS"]
    def trip(): p_ = (en - s[16]) / 8; [(M(tw(m, .15), s[16] + p_ * k, .13, .1), M(I.twang(m - 12, r_(), .12, .5, .1), s[16] + p_ * k, .07, -.4), M(I.hoof((70, 74)[k % 2], r_()), s[16] + p_ * k, .06, .4)) for k, m in enumerate((64, 66, 68, 69, 71, 73, 75, 74))]; [M(I.ubass(m, r_(), .2), s[16] + 2 * p_ * k, .2) for k, m in enumerate((40, 42, 44, 45))]; [M(I.stab(m, r_(), .16, .9), en, .10, (-1) ** i * .5) for i, m in enumerate((52, 59, 64, 68, 76))]; M(I.ubass(40, r_(), .25), en, .28); M(I.kick(r_()), en, .14); M(I.brush(r_()), en, .12)
    scene("trip", s[16], en + 4.5, trip, .02, .8)
    scene("late", la, la + 7.5, lambda: (bloom(la, 7, 1.0, (52, 56, 59, 64, 68, 71)), M(G.roll(rng(4103), .4, 900, 260, n=3), la + 1, .12, .5)), .02, 2.5, "yard", .03)
    scene("after", TT["after"][1][0] - .1, ENDS(16), lambda: (late("after", s[17], .18, .25), [M(pz(m, .2), E["EYEROLL"] + 1.3 * k, .05, -.6) for k, m in enumerate((76, 80, 83, 80, 76))]), .05, .4)
    # ============ THE LAST LAUGH: tiptoe, two shy notes ... and in time with frame 0 again ============
    br, b2, bk = E["BREATH"], E["TINYBOOM"], B["boltBack"]
    scene("laugh", s[17], br, lambda: ([M(pz(m, .2), s[17] + 2 * k, .11, -.3 + .2 * k) for k, m in enumerate((71, 74))], [big(E["beams"] + 3 * k, m, .10, .13, .4) for k, m in enumerate(THN[:2])], pads((52, 59, 64), s[17], br, .02, .5, .1)), .1, .3)
    scene("pickup", b2 + 3, TOTAL - .02, lambda: (groove(b2 + 3, TOTAL, 1.0, TOTAL), lead(b2 + 3, TOTAL, .15, .1, 0, TOTAL)), .3, .1, tail=.01, gain=[(b2 + 3, .35), (bk - 2, .65), (bk + 2, 1)])
    return BUS
