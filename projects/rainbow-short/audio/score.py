# The music of "Nobody else can see YOUR rainbow": A FRESH GROOVE IN THE HIGHLANDS, JUST AFTER THE RAIN. A major with a sunny G chord, 168 beats a minute, every beat rolls in three: a plucked harp-like synth, a small hand drum, a warm bass, a wooden flute-like lead.
#   THE RAINBOW'S MOTIF: seven quick rising notes, one per colour; it opens its eyes on the last one. Everything that happens to the rainbow happens to these seven notes:
#   the hook: motif and groove from the very first sample . THE FRIEND: the same seven notes in another order, on wood . the pair: both by turns, left and right . THE MEADOW: ten small variations from left and right that pile up into one warm chord
#   THING: he jumps with the motif, stands on its last note, and sinks: the same notes, but only air . THE DROP: a marimba game: gold in, bounce, seven notes out; THE ROWS: the same, faster and faster, higher and higher . FEW: player after player stops . YOUR EYES: one single clear note
#   ONE STEP: every new arch puts the whole band into another key, like a scenery flat . THE CHASE: the groove at a gallop, the motif on tiptoe ahead of it, one tiny note for every hop of the arch: always just as fast . the end of the arch . NOPE: nothing at all
#   SCARED OF YOU: the motif trembles behind a hill (muffled), and ducks . the last laugh: on tiptoe, two notes at a time, then all seven, proudly, straight into frame 0.
# THE GRID: 642 frames = 60 beats of 10.7 frames. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
MOT = (62, 64, 69, 71, 73, 76, 81)                         # THE RAINBOW: seven notes, one per colour
FRI = tuple(MOT[i] for i in (5, 2, 6, 0, 4, 1, 3))         # THE FRIEND'S: the same seven, another order
T3 = 1 / 3
TH = [(0, 81), (2 * T3, 78), (1, 76), (1 + 2 * T3, 81), (2, 74), (2 + 2 * T3, 78), (3, 71), (4, 79), (4 + 2 * T3, 76), (5, 74), (5 + 2 * T3, 78), (6, 73), (6 + 2 * T3, 71), (7, 69)]      # THE FLUTE'S TUNE, (beat, midi)
CH = [(45, (61, 64, 69)), (50, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69))]      # two beats each: bass, chord
CHAM = (57, 55)                                            # THE CHAMELEON: two deadpan notes
VARS = [MOT, FRI, MOT[::-1], (69, 64, 73, 71, 76, 73, 81), (64, 62, 71, 69, 76, 73, 81), (73, 76, 71, 81, 69, 76, 64), (62, 69, 64, 73, 71, 81, 76), (81, 73, 76, 69, 71, 62, 64), (69, 73, 71, 76, 64, 81, 73), (64, 73, 69, 81, 71, 76, 62)]      # THE MEADOW: ten small variations
KEYS = (3, -2, 5, 1, -4, 0)                                # ONE STEP: the key of each new arch (semitones)
ROWUP = (0, 3, 5, 7)                                       # RAINDROPS: how much higher each row answers
RUNUP = (0, 2, 4)                                          # THE CHASE: gold, rose, teal
TUNES = {"flute": TH + [(8 + q, m) for q, m in TH[:4]], "motif": [(i, m) for i, m in enumerate(MOT + MOT)], "friend": [(i, m) for i, m in enumerate(FRI)], "motif and friend": [(i, m) for i, m in enumerate(MOT + FRI)], **{f"visitor {k + 1}": [(i, m) for i, m in enumerate(v)] for k, v in enumerate(VARS)}}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, friend=-16.0, pair=-17.0, close=-19.5, meadow=-13.8, windup=-18, leap=-16.5, air=-27, after=-19, drop=-19, rows=-15.5, few=-18, clear=-21, still=-19, flat1=-15.5, flat2=-15.5, flat3=-15.5, flat4=-14.5, flat5=-15.5, flat6=-15.5, chase1=-15, chase2=-14.7, chase3=-14.2, gold=-20, nope=-33, hide=-23, hide2=-22, laugh=-27, proud=-18.5, pickup=-20.5)

def times(C):
    """when the motif plays, and how: -> {name: [frames]} (also read by the checks of build.py)"""
    B, s, T = C["beats"], {q["id"]: q["a"] for q in C["shots"]}, {}
    run = lambda a, step, n=7: [a + step * i for i in range(n)]
    T["hook"] = run(0, B["bow"] / 6); T["friend"] = run(B["pan1"], min(2.4, (s[3] - 1 - B["pan1"]) / 7)); T["pairL"] = run(s[3], (B["cross"] - s[3]) / 7); T["pairR"] = run(B["cross"], (s[4] - 1 - B["cross"]) / 7)
    a, e = s[5], B["pops"][4]; T["meadow"] = [[q + (e - q) * i / 7 for i in range(7)] for q in (a + (e - a) * .72 * k / 9 for k in range(10))]
    T["leap"] = run(B["jump6"], (B["stand"] - B["jump6"]) / 6); T["air"] = run(B["sink"], (B["land7"] - B["sink"]) / 7)
    T["drop"] = run(B["out"], min(1.1, (s[9] - B["out"]) / 7.2)); r = B["rows"]; T["rows"] = [run(r[k] + .4, min(q, (r[k + 1] - r[k] - .6) / 6)) for k, q in enumerate((.86, .76, .66, .56))]
    N = [q["f"] for q in C["events"] if q["id"].startswith("NEWARCH")][:6]; T["keys"] = N; T["flats"] = [run(q, min(1.15, (z - q) / 7.5)) for q, z in zip(N, [*N[1:], s[14]])]
    T["tips"] = [q["f"] for q in C["chase"]["tips"]]; T["tremble"] = run(B["tremble"], (B["smile"] - B["tremble"]) / 6); T["tiptoe"] = [q + o for q in B["tiptoe"] for o in (0, 1.5)]; T["proud"] = run(B["proud"], 1.0); return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"meadow": (make_ir(.55, 1019, hf=1.0), .10), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "crystal": (make_ir(2.0, 933, hf=.8, pre=.02), .20), "rain": (make_ir(1.3, 1037, hf=1.2, pre=.02), .20), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="meadow", tail=1.2, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)    # ---- the players
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}
    hr = lambda m, d: I.harp(m, r_(), max(d, .35)); co = lambda m, d: I.color(m, r_(), max(d, .5)); mr = lambda m, d: I.marimba(m, r_(), max(d, .3)); fl = lambda m, d: I.woodflute(m, r_(), max(d, .09)); pz = lambda m, d: I.pizz(m, r_(), .25); vb = lambda m, d: I.vibes(m, r_(), max(d, .5), .6, 3.4)
    def ch(k): return CH[(k // 2) % 4]
    def groove(a, z, g=1.0, o=0.0, p_=P, tr=0, gk=lambda f: 1.0, harp=1.0, drum=1.0, bass=1.0, k0=0, gallop=0.0):      # every beat rolls in three: warm bass, hand drum, harp; o = where beat 0 of the grid lies
        n = int(np.ceil((a - o) / (p_ / 3) - .05))
        while o + n * p_ / 3 < z - .4:
            f = o + n * p_ / 3; k, i = (n // 3) + k0, n % 3; lo, c = ch(k); q = g * gk(f); n += 1
            if i == 0: b_ = lo if k % 2 == 0 else lo + 7 if lo < 48 else lo - 5; M(I.warmbass(b_ + tr, r_(), F(p_ * .72)), f, .17 * bass * q); M(I.ubass(b_ + tr, r_(), .3), f, .15 * bass * q); M(I.hand(r_(), 45), f, .15 * drum * q); M(I.kick(r_(), .2), f, .07 * drum * q)
            if i == 2: M(I.ubass(lo + tr + (12 if lo < 46 else 0), r_(), .16), f, .07 * bass * q); M(I.hand(r_(), 57), f, .10 * drum * q, .25)
            if i == 1: M(I.hand(r_(), 64), f, .045 * drum * q, -.3)
            if gallop: M(I.hoof((67, 74, 72)[i], r_()), f, (.075, .040, .060)[i] * gallop * q, (-.25, .3, .1)[i]); M(I.hand(r_(), (45, 60, 57)[i]), f, .05 * gallop * q)
            M(I.shaker(r_(), .06), f, (.018, .010, .026)[i] * drum * q, .45); M(hr((c[0], c[1], c[2])[i] + 12 * (k % 2 == 1 and i == 2) + tr, .45), f, (.085, .060, .072)[i] * harp * q, (-.45, .1, .5)[i])
            if i == 0 and k % 2 == 0: [M(hr(m + tr, .6), f + .25 * j, .045 * harp * q, (-.5, 0, .5)[j]) for j, m in enumerate(c)]
    def lead(a, z, g=.13, p=.15, tr=0, o=0.0, voice=None, p_=P, line=TH, gk=lambda f: 1.0, art=.88):      # the flute's tune on the same grid
        n = 0
        while o + n * 8 * p_ < z:
            for (q, m), nx in zip(line, [q for q, _ in line[1:]] + [8]):
                f = o + (n * 8 + q) * p_
                if a - .3 <= f < z - 1: M((voice or fl)(m + tr, F(min((nx - q) * p_ * art, z - f))), f, g * gk(f), p); (M(hr(m + tr - 12, .3), f, .35 * g, -p) if voice is None else None)
            n += 1
    def mot(ts, voice=None, g=.12, p=0.0, tr=0, notes=MOT, end=None, grow=.05, spread=0.0):      # the seven notes; the last one opens its eyes: longer, brighter
        for i, (f, m) in enumerate(zip(ts, notes)):
            l_ = i == len(notes) - 1; M((voice or co)(m + tr, .7 if l_ else .4), f, g * (1 + grow * i) * (1.35 if l_ else 1), p + spread * (i / 3 - 1)); (M(I.cglass(m + 12 + tr, r_(), .5), f, .30 * g, p) if l_ and voice is None else None)
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, tr=0, ms=(57, 61, 64, 69, 73, 76, 81), lo=33): [M(I.harp(m + tr, r_(), 1.2), f + .12 * i, .10 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m + tr, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(vb(m + tr, .9), f, .05 * g, (-1) ** i * -.5) for i, m in enumerate(ms[2:])]; M(I.warmbass(lo + 12 + tr, r_(), F(d)), f, .24 * g); M(I.timp(lo + 12 + tr, r_(), .7), f, .16 * g); M(I.taiko(r_(), 40, .5, .5), f, .12 * g)      # one warm chord of the whole band
    # ============ THE HOOK: motif and groove from the first sample; the flute comes in when it has seen him ============
    scene("hook", 0, s[2], lambda: (groove(0, 1.6 * P, harp=.25), groove(1.6 * P, s[2]), mot(T_["hook"], g=.19), lead(2 * P - 1, s[2])), .02, .1, tail=.01)
    pa = B["pan1"]; scene("friend", s[2], s[3] - .02, lambda: (groove(s[2], s[3], .95, gk=lambda f: 1 if f < pa else .75), lead(s[2], pa - 1), mot(T_["friend"], mr, .17, .05, -12, FRI), mot(T_["friend"], lambda m, d: I.clarinet(m, r_(), .10), .035, .05, -12, FRI)), .05, .2, tail=.02)
    scene("pair", s[3], s[4] - .02, lambda: (groove(s[3], s[4], .7), mot(T_["pairL"], g=.13, p=-.65), mot(T_["pairR"], mr, .15, .65, -12, FRI)), .05, .3, tail=.03)
    scene("close", s[4], s[5] - .02, lambda: groove(s[4], s[5], .7, harp=.35, drum=.7), .05, .3, tail=.03)
    # ============ THE MEADOW: ten answers, left, right, left ... and one warm chord ============
    PO = B["pops"][4]; INS = (co, mr, lambda m, d: I.toypiano(m, r_(), .3), pz, lambda m, d: I.xylo(m, r_()), vb, lambda m, d: I.uke(m, r_(), .3), lambda m, d: I.woodflute(m, r_(), .09), lambda m, d: I.mbox(m, r_(), .4), lambda m, d: I.celesta(m, r_(), .4))
    def meadow():
        for k, (ts, v) in enumerate(zip(T_["meadow"], VARS)): mot(ts, INS[k], .028 + .0025 * k, (-1) ** (k + 1) * (.85 - .04 * k), (0, -12, 0, 0, 12, 0, 0, 0, 0, 0)[k], v)
        groove(s[5], PO, .55, harp=.4); [M(I.hand(r_(), 45 + k), PO - 7 + k, .05 + .02 * k) for k in range(7)]; bloom(PO, s[6] - PO, 1.35); groove(PO + 2, s[6], .55, harp=.8); lead(PO + 2, s[6], .10)
    scene("meadow", s[5], s[6] - .02, meadow, .05, 1.2, tail=.10)
    # ============ THING: he jumps with the motif, stands on its last note, and sinks through air ============
    cr, ju, st_, si, la = B["crouch6"], B["jump6"], B["stand"], B["sink"], B["land7"]
    def windup():
        groove(s[6], cr, .7, harp=.6); [M(pz(m, .2), s[6] + 6 + k * P / 3, .06 + .006 * k, .4 * (-1) ** k) for k, m in enumerate((57, 57, 61, 57, 57, 64)) if s[6] + 6 + k * P / 3 < cr]; [M(I.hand(r_(), 45 + k), cr + k * 1.8, .06 + .025 * k) for k in range(int((s[7] - cr) / 1.8))]; [M(I.trem(m, r_(), F(s[7] - cr), 14), cr, .03, p) for m, p in ((64, -.4), (69, .4))]
    scene("windup", s[6], s[7] - .02, windup, .1, .3, tail=.02)
    scene("leap", s[7], si, lambda: (mot(T_["leap"], g=.16, p=.1), M(I.horn(57, r_(), F(si - st_), .7), st_, .10), M(I.woodblock(69, r_()), st_, .10), M(I.warmbass(45, r_(), F(si - st_)), st_, .2), pads((57, 64), s[7], si, .03)), .1, .3, tail=.02)
    scene("air", si, la + 1, lambda: [M(I.airnote(m, r_(), F(la + 1 - f) * .9), f, .12, .35 * (-1) ** i) for i, (f, m) in enumerate(zip(T_["air"], MOT[::-1]))], .1, .6, tail=.05)
    scene("after", la + 1.5, s[8] - .02, lambda: (groove(la + 1.5, s[8], .8, harp=.7), pads((57, 61, 64), la + 1.5, s[8], .04)), .3, .3, tail=.05)
    # ============ THE DROP: gold in ... bounce ... seven out ============
    gi, bo, ou, a9, a10, a11 = B["goldIn"], B["bounce"], B["out"], s[9], s[10], s[11]
    def tickm(a, z, step, g=1.0, tr=0, gk=lambda f: 1.0): [M(mr((57, 64, 57, 66, 57, 64)[k % 6] + tr, .2), a + k * step, .075 * g * gk(a + k * step), .45 * (-1) ** k) for k in range(int(np.ceil((z - a) / step - .1)))]
    def drop():
        tickm(s[8], gi, P / 3, .8); tickm(gi, bo, (bo - gi) / 4); tickm(bo, ou, (ou - bo) / 6, 1.2); pads((54, 61, 66), s[8], ou, .035, .5, .2); pads((45, 57, 64, 69), ou, a9, .05); M(I.warmbass(42, r_(), F(gi - s[8])), s[8], .13); M(I.warmbass(47, r_(), F(bo - gi) * .9), gi, .15); M(I.warmbass(40, r_(), F(ou - bo) * .9), bo, .17); M(I.warmbass(45, r_(), F(a9 - ou) * .9), ou, .2)
        [M(I.hand(r_(), 57), q, .10) for q in (gi, bo)]; [M(I.hand(r_(), 45 + k), ou - 6 + k * 1.2, .04 + .02 * k) for k in range(5)]; mot(T_["drop"], lambda m, d: add(nrm(I.marimba(m, r_(), .35)), .7 * nrm(I.color(m, r_(), .4))), .17, spread=.6); M(I.timp(45, r_(), .5), ou, .15)
    scene("drop", s[8], a9 - .02, drop, .1, .2, "rain", .02)
    # ============ THE ROWS: the same game, faster and faster, higher and higher, and once all together ============
    rw = B["rows"]
    def rows():
        for k, ts in enumerate(T_["rows"]):
            u = ROWUP[k]; e = rw[k + 1]; mot(ts, lambda m, d: add(nrm(I.marimba(m, r_(), .3)), .5 * nrm(I.xylo(m, r_()))), .13 + .012 * k, tr=u, spread=.7); M(I.warmbass((45, 48, 50, 52)[k], r_(), F(e - rw[k]) * .85), rw[k], .20); M(I.hand(r_(), 45), rw[k], .17); [M(I.hand(r_(), 57 + 2 * k), rw[k] + (e - rw[k]) * q, .08, .3) for q in (1 / 3, 2 / 3)[:1 + (k > 0)]]; [M(I.shaker(r_()), rw[k] + (e - rw[k]) * j / 4, .03, .4) for j in range(4)]
        bloom(rw[4], a10 - rw[4], 1.1, 0, (57, 64, 69, 73, 76, 81, 85))
    scene("rows", a9, a10 - .02, rows, .03, .4, "rain", .10)
    # ============ ONLY A FEW: player after player stops ============
    fe = B["few"]; L_ = a11 - a10
    def few():
        groove(a10, fe, .8, gk=lambda f: np.interp(f, [a10, fe], [1, .6]), harp=0); groove(a10, a10 + .7 * L_, .8, gk=lambda f: np.interp(f, [a10, a10 + .7 * L_], [1, .4]), bass=0, drum=0); tickm(a10, a11 - 3, P / 3, .9, gk=lambda f: np.interp(f, [a10, a11], [1, .25])); pads((57, 64), a10, a11, .03, .5, .2)
    scene("few", a10, a11 - .02, few, .1, 2.0, "rain", .05)
    # ============ YOUR eyes: one single clear note ============
    ar, sp, a13 = B["arch11"], B["step1"], s[13]; one = lambda f, g, d=1.3: (M(I.cglass(81, r_(), d), f, g), M(I.celesta(81, r_(), d), f, .5 * g), M(I.felt(69, r_(), .8), f, .15 * g))
    scene("clear", a11, s[12] - .02, lambda: (one(a11, .06), one(ar, .16)), .1, 1.0, "rain", .10)
    # ============ ONE STEP: every new arch = the whole band in another key ============
    K_ = T_["keys"]; scene("still", s[12], K_[0] - .02, lambda: (groove(s[12], K_[0], .8, s[12]), lead(s[12], sp - 1, .10, o=s[12])), .1, .2, tail=.02)
    for k, (f, z) in enumerate(zip(K_, [*K_[1:], s[14]])):
        def flat(f=f, z=z, k=k):
            u = KEYS[k]; big = 1.6 if k == 3 else 1.0; mot(T_["flats"][k], g=.15, tr=u); groove(f, z, 1.0, f, 10.5 if z - f > 7 else z - f, u, k0=0); [M(I.stab(m + u, r_(), F(min(z - f, 8)) * .7, .7), f, .035 * big, (-1) ** i * .6) for i, m in enumerate((57, 61, 64, 69))]; M(I.timp(45 + u, r_(), .4), f, .13 * big)
            if z - f > 14: lead(f + 10, z, .11, tr=u, o=f + 10.5, p_=10.5)
            if k == 3: bloom(f, z - f, .7, u)
        scene(f"flat{k + 1}", f, z - .02, flat, .03, .2, tail=.02)
    # ============ THE CHASE: a gallop; the motif tiptoes ahead, one tiny note per hop of the arch ============
    G0, PG = s[14], 10.5; tp = T_["tips"]
    for n_, a, z, u in (("chase1", s[14], s[15], RUNUP[0]), ("chase2", s[15], s[16], RUNUP[1]), ("chase3", s[16], s[17], RUNUP[2])):
        scene(n_, a, z - .02, lambda a=a, z=z, u=u: (groove(a, z, 1.0, G0, PG, u, gallop=1.25, harp=.8, drum=.9), lead(a, z, .105, -.35, u, G0, p_=PG), [M(add(nrm(I.pizz(MOT[i % 7] + 12 + u, r_(), .13)), .5 * nrm(I.xylo(MOT[i % 7] + 12 + u, r_(), .12))), f, .155, (.5, .8)[i % 2]) for i, f in enumerate(tp) if a - .3 <= f < z - .4]), .03, .2, tail=.02)
    # ============ the end of the arch ... NOPE ============
    en, li, si_, a18, a19 = B["endLands"], B["lift"], B["sign"], s[18], s[19]
    def gold(): pads((50, 57, 62, 66), s[17], a18, .05, .7, .1); [M(I.hand(r_(), 45 + k), s[17] + k * 1.5, .05 + .02 * k) for k in range(int((en - s[17]) / 1.5))]; [M(co(m, .5), en + 1 + k * 3.2, .10, .4) for k, m in enumerate(MOT[:4])]; mot([li + k * .9 for k in range(7)], pz, .09, .5, 12, grow=-.06); [M(I.timp(45, r_(), .25), a18 - 8 + k * 1.3, .03 + .018 * k) for k in range(6)]
    scene("gold", s[17], a18 - .02, gold, .1, .3, tail=.05)
    scene("nope", si_ + 1, a19 - .02, lambda: pads((45, 52), si_ + 1, a19, .05, .3, .2), 1.0, .5, "dry", .02)
    # ============ SCARED OF YOU: behind the hill ============
    pk, d1, sm_, d2, p2, a21 = B["peek"], B["duck1"], B["smile"], B["duck2"], B["peek2"], s[21]
    shiver = lambda m, f, L, g, p=.45: (M(I.trem(m, r_(), F(L), 15, .8), f, g, p), M(pz(m, .2), f, .8 * g, p))
    def hide(): pads((50, 57, 62, 66), a19, s[20], .05, .5, .3); [M(I.pizz((50, 57, 54, 57)[k % 4], r_(), .25), a19 + k * P / 2, .09, -.3) for k in range(int((s[20] - a19) / P * 2))]; [shiver(m, pk + k * 3.4, 3.4, .10) for k, m in enumerate(MOT[:4]) if pk + k * 3.4 < d1 - 1]
    scene("hide", a19, s[20] - .02, hide, .4, .4, "hall", .05, [(a19, 1500), (pk, 800), (d1, 700), (d1 + 1, 420), (s[20], 420)])
    def hide2(): pads((50, 57, 62), s[20], a21, .045, .5, .2); [shiver(m, f, T_["tremble"][1] - T_["tremble"][0] if i < 6 else d2 - f, .12) for i, (f, m) in enumerate(zip(T_["tremble"], MOT))]; M(I.felt(38 + 12, r_(), .7), s[20], .12); [M(I.pizz(m, r_(), .2), p2 + q, .10, .4) for q, m in ((0, 62), (2, 64))]
    scene("hide2", s[20], a21 - .02, hide2, .2, .5, "hall", .05, [(s[20], 800), (sm_ - 2, 900), (sm_, 1500), (d2 - .5, 1500), (d2 + 1.5, 380), (p2, 600), (a21, 700)])
    # ============ THE LAST LAUGH: on tiptoe ... and proudly ============
    pr, tu = B["proud"], B["turn"]
    scene("laugh", a21, pr - .02, lambda: (pads((52, 59), a21, pr, .03, .4, .1), [M(add(nrm(I.pizz(m, r_(), .16)), .5 * nrm(I.xylo(m, r_(), .15))), f, .13 + .01 * i, .5 - .16 * i) for i, (f, m) in enumerate(zip(T_["tiptoe"], MOT))]), .3, .3, tail=.03)
    scene("proud", pr, TOTAL - .02, lambda: (mot(T_["proud"], g=.17, spread=.4), mot([q + .5 for q in T_["proud"]], hr, .08, tr=12, spread=-.4), bloom(pr, 7, .9, ms=(57, 61, 64, 69, 73)), pads((57, 61, 64, 69), pr, TOTAL, .04), [M(hr(m, .3), TOTAL - 7.13 + k * P / 3 * .5, .035, .3 * (-1) ** k) for k, m in enumerate((67, 71, 74, 79))]), .05, .2, tail=.01)
    scene("pickup", tu, TOTAL - .02, lambda: groove(tu, TOTAL, 1.0, 0, k0=2), .3, .1, tail=.01, gain=[(tu, .55), (TOTAL - 3, 1)])
    return BUS
