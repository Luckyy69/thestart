# The music of "Bass": THE GROOVE is the star: an island beat (drum on every beat, the clack on 3 + 3 + 2), an off-beat pluck, logs, a steel pan, and under it a deep round bass line that never stands still. 120.42 BPM: exactly the picture's grid (beat k = frame k * beatP).
#   the hook: the groove in full swing, a dead stop on "still", and it comes back . the hippo's button: the groove builds . MOVE!: everybody . LIGHTS OFF: it stops dead; then no music at all: only the water .
#   the weird part: the groove comes back in the dark: another key that shares no note with the first one, half as many drums, glass that glows . the dive: eight steps down, each one lower, to the colossal speaker .
#   nobody could HEAR it: nothing . ON / OFF: the groove like a switch . when it was ON: it builds; TWELVE percent MORE: one layer more and a scale of twelve steps up . nobody knew why: the bass and a question . in his head: the beat tilts from side to side with the platform .
#   just HEAR the beat: the groove through a wall, the wall gets thinner ... FEELS it: the wall is gone: the biggest moment of the film . the outro: light . the lights go out: nothing; one bass note; and when the lights come on the groove grows into frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, json, os, re, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats); everything is two bars = 8 beats long
BASS = [(0, 29, .62), (.75, 41, .22), (1.5, 38, .42), (2.25, 36, .22), (2.5, 29, .48), (3.25, 39, .22), (3.5, 36, .42), (4, 34, .62), (4.75, 46, .22), (5.5, 43, .42), (6, 36, .55), (6.75, 40, .22), (7, 43, .42), (7.5, 38, .22), (7.75, 28, .22)]      # F mixolydian: down at home, an octave up, and always one foot in the air
THEME = [(0, 72, .4), (.5, 77, .22), (.75, 79, .5), (1.5, 81, .5), (2.25, 77, .22), (2.5, 74, .5), (3.25, 75, .22), (3.5, 72, .45), (4, 74, .5), (4.75, 82, .5), (5.5, 79, .45), (6, 76, .5), (6.75, 72, .22), (7, 74, .45), (7.5, 70, .4)]
LOGS = [(0, 65, .3), (.75, 69, .3), (1.5, 62, .3), (2.25, 65, .3), (3, 72, .3), (3.5, 69, .3), (4, 62, .3), (4.75, 70, .3), (5.5, 65, .3), (6.25, 67, .3), (7, 64, .3), (7.5, 72, .3)]
DBASS = [(0, 37, .7), (1.5, 37, .4), (2.25, 35, .22), (2.5, 37, .6), (3.5, 40, .42), (4, 30, .7), (5.5, 30, .4), (6.25, 32, .22), (6.5, 35, .6), (7.5, 32, .42)]      # C sharp minor, five notes: not one of them belongs to the bright key
DTHEME = [(0, 73, .7), (.75, 80, .7), (1.5, 78, .9), (2.5, 76, .7), (3.25, 71, 1), (4.5, 78, .7), (5.25, 73, .7), (6, 80, .5), (6.5, 76, 1.2)]
THINK = [(0, 69, .3), (.5, 72, .3), (1, 70, .3), (1.75, 64, .3), (2, 67, .3), (2.75, 71, .3), (3, 65, .4)]
DIVE = [73, 68, 64, 61, 56, 52, 49, 44]              # eight steps down ... and the ninth is the colossal speaker
SCALE = [65, 67, 69, 70, 72, 74, 75, 77, 79, 81, 82, 84]      # TWELVE steps up
CHD = [(0, (5, 9, 0, 2)), (4, (10, 2, 5)), (6, (0, 4, 7, 10))]; CHN = [(0, (1, 4, 8)), (4, (6, 11, 1)), (6.5, (11, 4, 6))]
TUNES = {"bass": BASS * 2, "theme": THEME * 2, "logs": LOGS * 2, "dark bass": DBASS * 2, "dark theme": DTHEME * 2, "think": THINK, "dive": [(k, m, 1) for k, m in enumerate(DIVE)]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return [c for k, c in h if q >= k - .01][-1]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(grow=-19.5, hook=-14, hook2=-15.3, wait=-24, build=-19, move=-14, dark=-20, night=-19, concert=-15.5, lab=-20.5, dive=-17, on1=-13.5, on2=-13.5, tip=-23, on3=-16, more=-14, nobody=-18, why=-20, think=-21.5, room=-19, balance=-15, hear=-17, rise=-17, drop=-3.2, outro=-17, note=-24)

def play(C, N, cache):
    """-> ({scene name: stereo bus}, [bass notes: scene, frame, midi, seconds])"""
    B, WF, WE, BP, TOTAL = C["beats"], C["words"], C["wordEnds"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True); roll = np.array(C["frames"]["roll"])
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R, BUS, buf, orig, LOW, ALLLOW = [None], {}, [None], [0], [], []; r_ = lambda: rng(int(R[0].integers(1 << 30)))
    ROOM = {"day": (make_ir(.7, 611, hf=1.3, pre=.012), .07), "night": (make_ir(2.6, 623, hf=.7, pre=.03), .26), "deep": (make_ir(3.2, 629, hf=.9, pre=.02), .30), "dry": (make_ir(.18, 613, hf=1.6), .05)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def low(m, f, d, g, br=1.0): M(I.rbass(m, r_(), d, br), f, g); LOW.append([round(float(f), 3), m, round(float(d), 3)])      # a note of THE BASS
    def scene(name, a, b, fn, fi=.05, fo=.3, room="day", tail=.05, post=None, more=0):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, LEVEL[name], more, BP, [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy"); LOW.clear()
        if os.path.exists(p) and os.path.exists(p + ".json"): x = np.load(p).astype(float); LOW.extend(json.load(open(p + ".json")))
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            x = x + w * np.stack([signal.fftconvolve(hp(x[c], 260), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if post: x = post(x, a + np.arange(x.shape[1]) / SPF)
            x = shelf(x, 2200, 2.0, 'high'); x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20)
            for q in os.listdir(cache):
                if q.startswith(f"m_{name}_"): os.remove(os.path.join(cache, q))
            np.save(p, x.astype(np.float32)); json.dump(LOW, open(p + ".json", "w"))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x); ALLLOW.extend([name, *q] for q in LOW)
    # ============ THE GROOVE: patterns of two bars on the picture's beat grid; o = the beat that is "one"; lay = {player: how loud (a number, or a function of the frame)} ============
    def groove(a, b, o, lay, dark=False):
        def each(pat, g):                             # a note that lies up to 1.6 frames before the first picture of the scene starts with that picture
            for cyc in range(int(np.floor((a / BP - o) / 8)) - 1, int(np.ceil((b / BP - o) / 8)) + 1):
                for q, *v in pat:
                    f = (o + 8 * cyc + q) * BP
                    if a - 1.6 <= f < b - .6: f = max(f, a); k = g(f) if callable(g) else g; k > .004 and v[-1](f, q, k, *v[:-1])
        n16 = [i / 4 for i in range(32)]; H = CHN if dark else CHD
        for who, g in lay.items():
            if who == "kick": each([(q, lambda f, q, k: M(I.kick(r_()), f, .34 * k)) for q in (range(8) if not dark else (0, 2, 3.5, 4, 6))], g)
            elif who == "clack": each([(q + 2 * i, w, lambda f, q, k, w: M(I.clack(r_()), f, .17 * k * w, .08)) for i in range(4) for q, w in ((.75, .8), (1.5, 1))] if not dark else [(q, 1, lambda f, q, k, w: M(I.clack(r_()), f, .12 * k)) for q in (1, 3, 5, 7)], g)
            elif who == "shaker": each([(q, lambda f, q, k: M(I.shaker(r_(), .06), f, (.055 if q % 1 == .5 else .022 if q % .5 else .03) * k, .5)) for q in n16], g)
            elif who == "bass": each([(q, m, d, lambda f, q, k, m, d: low(m, f, min(F(d * BP), F(b - f)), .42 * k, .8 if dark else 1.0)) for q, m, d in (DBASS if dark else BASS)], g)
            elif who == "skank": each([(q + .5, lambda f, q, k: M(I.skank(near(chord_at(H, q), 64, 3), r_()), f, (.105 if q % 2 == .5 else .085) * k, -.42)) for q in range(8)], g)
            elif who == "logs": each([(q, m, lambda f, q, k, m: (M(I.marimba(m, r_(), .35), f, .10 * k, .5), M(I.logdrum(m - 12, r_(), .25), f, .05 * k, .4))) for q, m, d in LOGS], g)
            elif who == "congas": each([(q + 4 * i, s_, w, lambda f, q, k, s_, w: M(I.conga(r_(), s_), f, .12 * k * w, -.5)) for i in range(2) for q, s_, w in ((.5, "s", .6), (1, "o", .8), (1.25, "o", .6), (2.25, "s", .5), (2.75, "l", .9), (3, "o", .9), (3.5, "o", .7), (3.75, "s", .5))], g)
            elif who == "tune": each([(q, m, d, lambda f, q, k, m, d: M(I.steel(m, r_(), max(.3, F(d * BP) * 1.3)), f, .17 * k, .12)) for q, m, d in THEME], g)
            elif who == "tune2": each([(q, m, d, lambda f, q, k, m, d: (M(I.steel(m + 12, r_(), .4), f, .07 * k, -.55), M(I.steel(m - 5 if (m - 5) % 12 in (0, 2, 4, 5, 7, 9, 10) else m - 4, r_(), .5), f, .09 * k, .6))) for q, m, d in THEME], g)
            elif who == "horns": each([(q, d, lambda f, q, k, d: [M(I.horns(near(chord_at(H, q), 60 + 5 * (p > 0), 3), r_(), F(d * BP)), f, .13 * k, p) for p in (-.6, .6)]) for q, d in ((0, .3), (1.5, .4), (3.5, .45), (4, .3), (5.5, .4), (7, .2), (7.5, .4))], g)
            elif who == "glass": each([(q, d, lambda f, q, k, d: M(I.glow(near(chord_at(H, q), 61, 3), r_(), F(min(d * BP, b - f)), .15), f, .11 * k, -.1)) for q, d in ((0, 4), (4, 2.5), (6.5, 1.5))], g)
            elif who == "glowtune": each([(q, m, d, lambda f, q, k, m, d: (M(I.glock(m + 12, r_(), .9), f, .05 * k, -.4), M(I.steel(m, r_(), 1.0), f, .10 * k, .15), M(I.steel(m, r_(), .6), f + .75 * BP, .035 * k, .7))) for q, m, d in DTHEME], g)
            elif who == "shoes": each([(q, lambda f, q, k: (M(I.woodblock(62, r_()), f, .09 * k, 0), M(G.tok(r_(), -5), f, .05 * k, 0))) for q in range(8)], g)
            else: raise KeyError(who)
    def crash(f, g, d=1.4): M(lp(I.cymbal(r_(), d), 9000), f, g, -.4); M(lp(I.cymbal(r_(), d), 9000), f, g, .4)
    def stab(f, g, d=.35, ms=(65, 69, 72, 74), bs=29, dl=.9): [M(I.horns([m + t for m in ms], r_(), d), f, .16 * g * k, p) for p, t, k in ((-.65, 0, 1), (.65, 0, 1), (0, 12, .7))]; low(bs, f, dl, .46 * g); M(I.kick(r_(), .4, .9), f, .42 * g); M(I.taiko(r_(), 41, .8), f, .22 * g)
    up = lambda f0, f1, g0=0.0, g1=1.0: (lambda f: g0 + (g1 - g0) * float(np.clip((f - f0) / (f1 - f0), 0, 1)))
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    # ============ 0. INTO FRAME 0 AND THE HOOK ============
    L0 = B["lights"] - TOTAL; S0, T0, OUT = B["freeze"], B["thaw"], CUT(2); one2 = round(T0 / BP)
    scene("grow", L0, 0, lambda: groove(L0, 0, 0, {"kick": up(L0, 0, .5, 1), "bass": up(L0, 0, .5, 1), "shaker": up(L0, -2, .1, 1), "skank": up(L0, 0, 0, 1), "logs": up(L0, 0, .2, 1), "tune": up(L0, 0, 0, .8), "clack": up(L0, 0, 0, .8)}), .05, .15)
    FULL = {"kick": 1, "bass": 1, "clack": 1, "shaker": 1, "skank": 1, "logs": .7, "tune": 1}
    def hook(): groove(0, S0, 0, FULL); crash(0, .025); M(I.horns((65, 69, 72, 77), r_(), .3), 0, .10, 0)
    scene("hook", 0, S0, hook, .02, .2, tail=.02)
    scene("hook2", T0, OUT, lambda: groove(T0, OUT, one2 - 2, {**FULL, "congas": 1, "horns": .8, "tune2": .5}), .02, .4)
    # ============ 1. THE BUTTON, MOVE!, LIGHTS OFF ============
    P1, MV, OFF = B["press1"], B["move"], B["lightsOff"]; om = int(round(MV / BP))
    scene("wait", OUT, P1, lambda: groove(OUT, P1, 0, {"shaker": 1, "shoes": .8}), .1, .3, "dry", .02)
    scene("build", P1, MV, lambda: (groove(P1, MV, om - 8, {"bass": up(P1, MV, .7, 1), "kick": up(P1, MV, .3, 1), "shaker": 1, "logs": up(P1, MV, .5, 1), "congas": up(P1 + 8, MV), "clack": up(MV - 12, MV)}), low(29, P1, .5, .45), [M(I.conga(r_(), "o"), f, .05 + .12 * i / 6, -.3 + .1 * i) for i, f in enumerate(np.arange(MV - 1.5 * BP, MV - 1, BP / 4))]), .03, .3)
    def move(): stab(MV, 1.1, .3); crash(MV, .05); groove(MV, OFF, om, {**FULL, "congas": 1, "horns": .8, "tune2": .8, "logs": 1})
    scene("move", MV, OFF, move, .02, .2, tail=.02)
    # (lights off .. the sun: no music at all: only the water)
    # ============ 2. THE WEIRD PART: another key, half the drums, glass ============
    SUN, WN, CO, SC_, DV = B["sunset"], CUT(7), CUT(8), CUT(9), CUT(10); od = int(np.ceil(SUN / BP - .01)); NIGHT = {"glass": 1, "bass": 1, "glowtune": .9, "kick": .7, "shaker": .35}
    scene("dark", SUN, WN, lambda: groove(SUN, WN, od, {**NIGHT, "kick": up(SUN, WN, .2, .7), "glowtune": up(SUN, WN - 8, .5, 1)}, True), .3, .3, "night", .06)
    scene("night", WN, CO, lambda: groove(WN, CO, od, {**NIGHT, "clack": .6}, True), .05, .3, "night", .06)
    def concert(): groove(CO, SC_, od, {**NIGHT, "kick": 1.2, "clack": 1, "bass": 1.2, "shaker": .8, "horns": .6}, True); low(37, CO, .6, .5); M(I.taiko(r_(), 37), CO, .3); M(I.glow((61, 68, 73, 76), r_(), .9, .02), CO, .16)
    scene("concert", CO, SC_, concert, .02, .3, "night", .06)
    scene("lab", SC_, DV, lambda: (groove(SC_, DV, od, {"glass": .7, "bass": .9, "shaker": .3}, True), [M(I.musicbox(m, r_(), .3), f, .05, (-1) ** i * .5) for i, (m, f) in enumerate(zip((85, 80, 83, 88, 78, 85, 80, 83), np.arange(np.ceil(SC_ / BP * 2) / 2 * BP, DV - 2, BP / 4 * 1.5)))]), .05, .3, "night", .04)
    BO, LI = B["bottom"], CUT(11); q0 = round(DV / BP * 4); steps = [max(DV, (q0 + k) * BP / 4) for k in range(max(6, int(round((BO - DV) / (BP / 4)))))]; lad = np.interp(np.linspace(0, 1, len(steps)), np.linspace(0, 1, len(DIVE)), np.arange(len(DIVE))).round().astype(int)
    def dive():
        for i, (f, k) in enumerate(zip(steps, lad)):
            m, d = DIVE[k], F(BP / 4) * (.96 if i < len(steps) - 1 else .9); M(I.steel(m, r_(), d), f, .22, 0); M(I.marimba(m, r_(), d), f, .14, 0); M(I.rbass(m, r_(), d), f, .16 + .03 * i)
        low(25, BO, 1.0, .5); low(37, BO, .9, .4); M(I.glow((49, 56, 61, 64), r_(), F(LI - BO), .02), BO, .16); M(I.taiko(r_(), 34, 1.0), BO, .3)
    scene("dive", DV, LI, dive, .02, .8, "deep", .02)
    # (listen: nobody could HEAR it: no music at all)
    # ============ 3. ON / OFF ............ WHEN IT WAS ON, TWELVE PERCENT MORE ============
    for nm, a, b in (("on1", B["on1"], B["off1"]), ("on2", B["on2"], B["off2"])): scene(nm, a, b, lambda: (groove(a, b, int(round(a / BP)), {**FULL, "congas": .8, "horns": .6}), M(I.horns((65, 69, 72, 77), r_(), .25), a, .12, 0), low(29, a, .35, .4)), .02, .12, "dry", .01)
    H2, P2, SCA, TW, NO, WHY, TH, RO = CUT(14), B["press2"], CUT(15), B["twelve"], CUT(16), CUT(17), CUT(18), CUT(19); o3 = int(np.ceil(P2 / BP))
    scene("tip", H2, P2, lambda: groove(H2, P2, o3, {"shaker": .8, "shoes": 1}), .1, .3, "dry", .02)
    BASE = {"kick": 1, "bass": 1, "clack": .8, "shaker": 1, "skank": .8, "logs": .6}
    scene("on3", P2, SCA, lambda: (groove(P2, SCA, o3, BASE), low(29, P2, .45, .4)), .02, .15)
    MO = WF["more"]
    def more():
        groove(SCA, NO, o3, {**BASE, "tune": lambda f: float(f >= TW - 1), "tune2": lambda f: .8 * float(f >= TW - 1), "horns": lambda f: .9 * float(f >= TW - 1), "congas": lambda f: float(f >= TW - 1)}); stab(TW, .9, .3)
        for i, m in enumerate(SCALE): M(add(nrm(I.steel(m, r_(), .3)), .6 * nrm(I.marimba(m, r_(), .3)), .3 * nrm(I.glock(m + 12, r_(), .4))), TW + (MO - TW) * i / len(SCALE), .20 + .012 * i, -.6 + 1.2 * i / 11)
        M(I.horns((69, 72, 77, 81), r_(), .35), MO, .16, 0); crash(MO, .03)
    scene("more", SCA, NO, more, .02, .3)
    scene("nobody", NO, WHY, lambda: groove(NO, WHY, o3, {"kick": .8, "bass": 1, "shaker": .7, "logs": 1}), .03, .3)
    scene("why", WHY, TH, lambda: (groove(WHY, TH, o3, {"kick": .5, "bass": 1, "shaker": .6}), [M(I.pizz(m, r_(), .3), WHY + 4 + q * BP, .11, p) for m, q, p in ((60, .25, -.4), (63, .5, .4), (66, .75, -.4))]), .05, .3)
    ot = int(np.ceil(TH / BP))
    scene("think", TH, RO, lambda: (groove(TH, RO, ot, {"shaker": .5, "bass": .7}), [(M(I.marimba(m, r_(), .3), (ot - 1 + q) * BP, .12, (-1) ** i * .5), M(I.woodblock(m + 12, r_()), (ot - 1 + q) * BP, .04, (-1) ** i * -.5)) for i, (q, m, d) in enumerate(THINK) if TH <= (ot - 1 + q) * BP < RO - 1]), .05, .4, "dry", .05)
    # ============ 4. IN HIS HEAD: the bass wave rolls in, the beat tilts with the platform ============
    BW, SH, CL = B["bassWave"], CUT(20), CUT(21); ob = int(round(BW / BP))
    def room(): [M(I.musicbox(m, r_(), .3), f, .05, p) for m, f, p in ((77, RO, -.4), (81, RO + BP / 4, .4))]; low(29, BW, .9, .5); groove(BW, SH, ob, {"kick": up(BW, SH, .5, 1), "bass": .9, "logs": up(BW, SH, .3, 1), "shaker": .6})
    scene("room", RO, SH, room, .05, .2, "dry", .02)
    def tilt(x, fr):                                  # THE BEAT SLIDES TO THE LOW SIDE of the platform (roll > 0 = its right side is up)
        p = np.clip(-np.interp(fr, np.arange(TOTAL), roll) / .2, -1, 1) * .8; m = x.mean(0); th = (p + 1) * np.pi / 4; return .25 * x + .85 * np.stack([m * np.cos(th), m * np.sin(th)]) * np.sqrt(2)
    scene("balance", SH, CL, lambda: groove(SH, CL, ob, {"kick": 1, "bass": 1, "clack": .8, "shaker": 1, "logs": 1, "skank": .8, "tune": lambda f: .9 * float(f > SH + 10)}), .02, .3, "dry", .02, tilt, [round(float(q), 4) for q in roll[SH:CL + 1]])
    # ============ 5. YOU DON'T JUST HEAR THE BEAT ... YOUR BODY FEELS IT ============
    GI, BIG, FE, TOP, EN = B["givein"], B["big"], WF["feels"], B["liftTop"], CUT(23); og = int(round(BIG / BP + .3)); HU = BIG - 2
    def wall(x, fr): w = np.clip((fr - CL - 6) / (GI - CL - 6), 0, 1) ** 1.6; far = signal.sosfilt(signal.butter(3, 420, fs=SR, output="sos"), x, axis=-1); return far * (1 - w) * 1.15 + x * w
    scene("hear", CL, HU, lambda: groove(CL, HU, og - 8, {**BASE, "tune": .7, "congas": .6, "shoes": .6}), .05, .15, "day", .01, wall)
    def rise():
        n = 9; [M(I.conga(r_(), "o"), GI + (HU - GI) * i / n, .06 + .13 * i / n, .4 * (-1) ** i) for i in range(n)]; ms = near((5, 9, 0, 2, 7), 60, 12); [M(I.steel(m, r_(), .3), GI + (HU - GI) * i / len(ms), .06 + .10 * i / len(ms), -.6 + .1 * i) for i, m in enumerate(ms)]
    scene("rise", GI, HU, rise, .02, .15, "day", .01)
    def drop():
        stab(BIG, 1.25, .40, (65, 69, 72, 77), 29, .35); crash(BIG, .07, 1.8); f1 = og * BP; [M(I.kick(r_()), f, .25) for f in (f1 - BP / 4,) if f > BIG + 1.2]; stab(f1, .9, .3); low(41, max(BIG + 2, f1 - BP / 4), .10, .3)
        groove(f1, EN, og, {"kick": 1.35, "bass": 1.25, "clack": 1.1, "shaker": 1.1, "skank": 1, "logs": 1, "congas": 1.1, "tune": 1.3, "tune2": 1.2, "horns": 1.3}); stab(f1 + BP / 2, 1.5, .30, (65, 70, 74, 77), 34, .4); crash(f1 + BP / 2, .06); stab(f1 + 2.25 * BP, 1.2, .3, (67, 72, 76, 79), 36, .3); stab(TOP, .8, .35, (69, 72, 77, 81), 29, .5); crash(TOP, .05)
    scene("drop", BIG, EN, drop, .015, .3, "day", .04)
    # ============ 6. THE OUTRO, THE SILENCE, ONE NOTE ============
    LA = B["laugh"]; scene("outro", EN, LA, lambda: groove(EN, LA, og, {"kick": .8, "bass": 1, "clack": .6, "shaker": 1, "skank": .9, "logs": .9, "tune": .7}), .03, .15, "day", .01)
    fn_ = np.ceil(max(B["ring"] + 3, WE["below"] - .8) / BP) * BP; C["bassNote"] = float(fn_); en_ = B["lights"]
    scene("note", fn_, en_, lambda: (low(29, fn_, F(en_ - fn_), .5, .8), M(I.rbass(41, r_(), F(en_ - fn_), .7), fn_, .14)), .02, 3, "day", .02)
    return BUS, ALLLOW
