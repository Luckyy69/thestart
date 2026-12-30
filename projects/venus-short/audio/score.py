# The music of "Monday lasts four months": A SUNNY RESORT LOUNGE. F with soft sevenths (F, Dm, Gm, C), 52 beats of 12 frames (150 a minute): an upright bass, a small nylon guitar off the beat, brushes, a wood block; the tune is a vibraphone with a nylon string.
#   MONDAY'S MOTIF (MON): four slow, low, yawning notes for a reed, a small tuba and a round bass; the last one sags. TUESDAY'S MOTIF (TUE): the SAME four steps upside down, tiny, quick and bright; it never reaches its last note (TUE_MISSING): something always cuts it off.
#   THE RUNNING JOKE: MONDAY drags the band down: whenever he settles in, the groove itself gets slower and sinks (warp: like a record under a thumb).
#   hook: the groove from the very first sample; TUESDAY looks up and is gone . land: a dead heavy chord, his motif over a half-speed groove . count: one player more every few days, 117 = the band
#   space: weightless, everything holds its breath, one single notch . yawn: a lullaby with his low reed . race: a slow waddling bus, the tune at half speed . bus: he sits next to him
#   back: the groove is stopped and runs BACKWARDS (truly reversed), the tune from its end to its start; MONDAY arrives . dawn: thin and blue, then WEST: the whole band . year: one great sweep round the sun
#   days: two numbers, two chords, a stamp . first: hope climbs ... MONDAY, and the band sags . second: a soft drum roll, stillness . twice: the biggest sag, everybody plays his motif . laugh: TUESDAY once more, cut off; his back plays MONDAY'S motif; its last sagging note leads into frame 0.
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
TH = [(0, 81), (.5, 84), (1.5, 79), (2, 77), (3, 74), (4, 82), (4.5, 79), (5.5, 86), (6, 84), (7, 76)]      # THE TUNE, (beat, midi)
MON = (53, 48, 51, 44)                                     # MONDAY: slow, low, yawning (the last note sags by a tone)
TUE = (77, 82, 79, 86); TUE_MISSING = 89                   # TUESDAY: the same steps upside down; the fifth note, home, never comes
CH = [(41, (57, 60, 64)), (38, (57, 60, 65)), (43, (58, 62, 65)), (36, (58, 60, 64))]      # two beats each: bass, chord
TUNES = {"tune": TH + [(8 + q, m) for q, m in TH[:4]], "monday": [(i, m) for i, m in enumerate(MON * 2)], "tuesday": [(i, m) for i, m in enumerate(TUE * 2)], "tuesday, then monday": [(i, m) for i, m in enumerate(TUE + MON)], "tune backwards": [(-q, m) for q, m in TH[::-1]]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, fall=-24, land=-13.8, count=-15.5, months=-14.0, space=-19.0, notch=-19.5, yawn=-18.5, race=-16.5, bus=-18.0, back=-15.5, rev=-15.0, here=-16.5, dawn=-20.0, west=-13.8, year=-16.0, days=-15.5, stamp=-14.0, first=-16.0, monday=-13.8, second=-31.0, no=-24.0, itis=-20.0, twice=-13.4, hope=-20.0, laugh=-22.5, pickup=-18.5, monday2=-15.5, twice2=-17.0)

def times(C):
    """when the motifs play: {"monday": {scene: [frames]}, "tuesday": {scene: [frames]}} (also read by the checks of build.py)"""
    B, E, s, T = C["beats"], {q["id"]: q["f"] for q in C["events"]}, {q["id"]: q["a"] for q in C["shots"]}, {}; P = C["beatP"]
    T["hook"] = [q * P for q, _ in TH if q * P < s[2] - 1]
    spread = lambda a, z, us=(0, .24, .46, .68): [a + (z - a) * u for u in us]
    T["monday"] = {"land": spread(B["land"] + 5, s[3]), "yawn": spread(B["yawn"], s[6], (0, .3, .55, .78)), "here": spread(B["monHere"] - 10, s[9], (0, .27, .54, .79)), "monday": spread(E["MONDAYONE"], s[13]), "twice": spread(E["MONDAYTWO"], s[15], (0, .22, .45, .66)), "laugh": spread(B["turn1"], B["back"] + 5, (0, .24, .46, .66))}
    T["tuesday"] = {"hook": [B["tueSees"] + 2 * k for k in range(4)], "back": [B["tueHere"] - 8 + 2.6 * k for k in range(4)], "days": [E["STAMP"] + 8 + 3 * k for k in range(4)], "first": [B["hope"] + 5 + 4 * k for k in range(4)], "hope": [B["hopIn"] - 1 + 2.1 * k for k in range(4)]}; return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True); E = {q["id"]: q["f"] for q in C["events"]}
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"prairie": (make_ir(.6, 4061, hf=1.0), .10), "storm": (make_ir(1.9, 4067, hf=.8, pre=.02), .20), "yard": (make_ir(1.1, 4079, hf=.9, pre=.015), .14), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def drag(x, a, w): L = x.shape[1]; u = np.arange(L) / SPF + a; v = np.interp(u, [q[0] for q in w], [q[1] for q in w]); pos = np.concatenate([[0], np.cumsum(v)[:-1]]); return np.stack([np.interp(pos, np.arange(L), c) for c in lp(x, 9000)])
    def scene(name, a, b, fn, fi=.3, fo=.6, room="prairie", tail=.02, low=None, gain=None, warp=None, rev=False):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)], warp = [(frame, speed)]: the record gets slower and sinks, rev = it runs backwards
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, warp, rev, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); buf[0] = buf[0][:, ::-1].copy() if rev else buf[0]; buf[0] = drag(buf[0], a, warp) if warp else buf[0]; u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}; TM, TU = T_["monday"], T_["tuesday"]
    hr = lambda m, d: I.harp(m, r_(), max(d, .35)); mr = lambda m, d: I.marimba(m, r_(), max(d, .3)); pz = lambda m, d: I.pizz(m, r_(), .25); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); gl = lambda m, d: I.glock(m, r_(), .4); ce = lambda m, d: I.celesta(m, r_(), max(d, .5))
    vb = lambda m, d: add(nrm(I.vibes(m, r_(), max(d, .45), .25)), .45 * nrm(I.nylon(m, r_(), max(d, .25))))      # THE LEAD: a vibraphone and a nylon string
    def groove(a, z, g=1.0, o=0.0, tr=0, on=lambda L, f: 1.0, k0=0, st=1.0):      # bass on the beat, guitar behind it, brushes, a wood block; on(player, frame) = how much of a player is there; o = where beat 0 lies; st = 2: half as fast
        Q = P * st; n = int(np.ceil((a - o) / (Q / 4) - .05))
        while o + n * Q / 4 < z - .4:
            f = o + n * Q / 4; h = n % 4; k = n // 4 + k0; n += 1; q = lambda L: g * on(L, f); lo, c = CH[(k // 2) % 4]
            if h == 0 or h == 3 and k % 2:
                b_ = lo + (7 if k % 2 and lo < 42 else -5 if k % 2 else 0) + tr
                if q("bass") > 0: w = 1 if h == 0 else .6; M(I.ubass(b_, r_(), .36 * st), f, .24 * w * q("bass")); (M(I.kick(r_(), .2), f, .08 * q("bass")) if h == 0 else None)
            if h == 2 or h == 1 and k % 2:
                if q("guitar") > 0: [M(I.uke(m + tr, r_(), .22 * st), f + .14 * j, .070 * q("guitar") * (1 if h == 2 else .6), -.45 + .08 * j) for j, m in enumerate(c)]
            if h == 2 and q("brush") > 0: M(I.brush(r_(), .12), f, .075 * q("brush"), .25); M(I.hand(r_(), 60), f, .05 * q("brush"), .15)
            if q("wood") > 0 and (k % 4, h) in ((0, 0), (0, 3), (1, 2), (2, 2), (3, 0)): M(I.rim(r_()), f, .075 * q("wood"), .5)
            if q("shaker") > 0: M(I.shaker(r_(), .06), f, (.030, .015, .024, .018)[h] * q("shaker"), -.6)
            if q("counter") > 0 and h in (1, 3): M(mr(c[(n // 2) % 3] + 12 + tr, .2), f, .070 * q("counter"), -.25)
    def lead(a, z, g=.15, p=.1, tr=0, o=0.0, voice=None, art=.9, back=.4, k0=0, st=1.0):      # the tune on the same grid
        Q = P * st; n = int((a - o) / Q // 8) - 1
        while o + (n * 8 - k0) * Q < z:
            for (q, m), nx in zip(TH, [q for q, _ in TH[1:]] + [8]):
                f = o + (n * 8 + q - k0) * Q
                if a - .3 <= f < z - 1: M((voice or vb)(m + tr, F(min((nx - q) * Q * art, z - f))), f, g, p); (M(hr(m + tr, .4), f, back * g, -p) if back else None)
            n += 1
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, ms=(57, 60, 65, 69, 72, 76, 81), lo=41): [M(I.nylon(m, r_(), 1.0), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(I.vibes(m, r_(), F(d) + .3, .2), f, .045 * g, (-1) ** i * -.4) for i, m in enumerate(ms[2:6])]; M(I.warmbass(lo, r_(), F(d)), f, .22 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)      # one warm chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + 5 * k / n_), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.5))] for k in range(n_)]
    def low(f, m, d, g=.2, p=0.0, sag=0.0): M(I.clarinet(m, r_(), d, m - sag), f, .55 * g, p); M(I.warmbass(m, r_(), d), f, .6 * g, p); M(I.tuba(m, r_(), min(d, .5)), f, .5 * g, p); M(I.felt(m + 12, r_(), d), f, .3 * g, p)      # HIS VOICE IN THE BAND: a low reed, a small tuba, a round bass; an instrument, steady notes
    def monday(key, z, g=.2, p=0.0, tr=0, v=None): fs = TM[key]; [(v or low)(f, m + tr, F((fs[i + 1] if i + 1 < len(fs) else z) - f) * .94, g, p, *(() if v else (2.0 if i == 3 else 0,))) for i, (f, m) in enumerate(zip(fs, MON))]
    def tuesday(key, g=.13, p=.35): [M(add(nrm(I.glock(m, r_(), .3)), .8 * nrm(mb(m, .3)), .5 * nrm(I.nylon(m - 12, r_(), .2))), f, g, p) for f, m in zip(TU[key], TUE)]
    ENDS = lambda n: s[n + 1] - .02
    # ============ THE HOOK: the groove from the first sample; TUESDAY looks up and is gone; something falls; MONDAY ============
    dr, la = s[2], E["MONDAYLANDS"]
    scene("hook", 0, ENDS(1), lambda: (groove(0, s[2]), lead(0, s[2], .16), tuesday("hook", .11, .3)), .02, .1, tail=.01)
    scene("fall", dr, la - .1, lambda: [M(pz(m, .1), dr + .75 * k, .1, .3 - .2 * k) for k, m in enumerate((72, 67, 62, 57))], .02, .1, tail=.01)
    scene("land", la, ENDS(2), lambda: (bloom(la, 7, 1.25, (53, 56, 60, 63, 68, 72), 41), groove(la + 6, s[3] + 20, .75, la, 0, lambda L, f: float(L not in ("counter", "shaker")), st=2.0), monday("land", s[3], .20)), .02, .2, warp=[(la, 1), (s[3] - 9, 1), (s[3], .86)])
    # ============ 117 DAYS: one player more every few days; the band ============
    c0, c1 = E["COUNTER"], E["DAY117"]
    scene("count", c0, c1 - .1, lambda: (groove(c0, c1, 1.0, c0, on=lambda L, f: {"bass": 1, "guitar": float(f > c0 + 3), "brush": float(f > c0 + 6), "wood": 1, "shaker": float(f > c0 + 9), "counter": 0}[L]), [M(mr(m, .25), c0 + (c1 - c0) * k / 14, .07 + .005 * k, .5 * (-1) ** k) for k, m in enumerate((60, 65, 62, 67, 64, 69, 65, 70, 67, 72, 69, 74, 76, 79))], pads((53, 60), c0, c1, .04, .5, .3)), .02, .1, tail=.01)
    scene("months", c1, ENDS(3), lambda: bloom(c1, s[4] - c1, 1.1, (58, 62, 65, 69, 74, 77), 46), .02, .2)
    # ============ SPACE: weightless; everything holds its breath; ONE notch; he yawns: a lullaby with a low reed ============
    wu, nt = E["WINDUP"] - 4, E["NOTCH"]
    scene("space", s[4], nt - .5, lambda: (pads((46, 53, 57, 62, 69), s[4], nt, .045, .5, .15), [M(ce(m, .8), s[4] + 6 * k, .09, .5 * (-1) ** k) for k, m in enumerate((81, 77, 74, 81, 76)) if s[4] + 6 * k < nt - 3], [M(I.ubass(m, r_(), .8), s[4] + 12 * k, .16) for k, m in enumerate((34, 41, 38))], [M(I.trem(m, r_(), F(nt - wu), 12), wu, .035, (-1) ** i * .5) for i, m in enumerate((62, 65, 69))]), .05, .3, "storm", .02, gain=[(s[4], 1), (wu, .8), (nt, 1.15)])
    scene("notch", nt, ENDS(4), lambda: ([M(mb(m, .5), nt + 3 + 2.5 * k, .10, .2) for k, m in enumerate((72, 67, 65))], pads((46, 53, 62), nt, s[5], .03, .4, .1), M(I.ubass(34, r_(), .6), nt, .22)), .02, .3, "storm", .03)
    scene("yawn", s[5], ENDS(5), lambda: (monday("yawn", s[6], .16, 0), [M(mb(m, .6), s[5] + 6 * k, .08, .4 * (-1) ** k) for k, m in enumerate((84, 80, 77, 72))], pads((41, 53, 56, 60), s[5], s[6], .035, .4, .1)), .05, .4, "yard", .03)
    # ============ THE SUNSET RACE: a slow, waddling bus: half the speed, OOM on the beat, the tune on a small squeeze box ============
    acc = lambda m, d: I.accordion(m - 12, r_(), d, .7)
    def oom(a, z, g=1.0): [(M(I.tuba((41, 36, 38, 45, 43, 36)[k % 6], r_(), .3), a + P * k, .16 * g), M(I.ubass((41, 36, 38, 45, 43, 36)[k % 6], r_(), .4), a + P * k, .18 * g), [M(I.uke(m, r_(), .2), a + P * k + P / 2 + .15 * j, .07 * g, -.4) for j, m in enumerate(CH[(0, 0, 1, 1, 2, 3)[k % 6]][1])], M(I.brush(r_(), .1), a + P * k + P / 2, .05 * g, .3)) for k in range(int(np.ceil((z - a) / P)))]
    scene("race", s[6], ENDS(6), lambda: (oom(s[6], s[7]), lead(s[6], s[7], .13, .1, 0, s[6], acc, .85, 0, 0, 1.5), [M(pz(m, .1), E["STONE"] + (B["stone1"] - E["STONE"]) * k / 8, .07, -.7 + .17 * k) for k, m in enumerate((77, 81, 79, 82, 81, 84, 82, 86))]), .02, .15)
    scene("bus", s[7], ENDS(7), lambda: (oom(s[7], s[8], .8), [low(f, m, F(6), .17, .4) for f, m in zip((E["NEIGHBOUR"], E["NEIGHBOUR"] + 7), MON)]), .02, .2, low=[(s[7], 1400), (s[8], 2400)])
    # ============ IT SPINS BACKWARDS: the band is held, then runs the other way; MONDAY arrives instead ============
    sp, rv, mh = B["stop"], E["BACKWARDS"], TM["here"][0]
    scene("back", s[8], sp + .5, lambda: (groove(s[8], sp + 1, 1.0, s[8]), lead(s[8], sp, .12, -.1, 0, s[8]), tuesday("back", .13, .4)), .02, .6, tail=.01, warp=[(s[8], 1), (sp - 4, 1), (sp + .5, .35)])
    scene("rev", rv, mh - .1, lambda: (groove(rv, mh, 1.1, rv), [M(I.cymbal(r_(), .5), rv + 6 * k, .06, .4) for k in range(2)], [M(vb(m, .25), rv + 1.9 * k, .15, -.6 + .2 * k) for k, m in enumerate((81, 84, 79, 77, 74, 82))]), .02, .1, tail=.01, rev=True)
    scene("here", mh, ENDS(8), lambda: (monday("here", s[9], .2, -.3), M(I.timp(41, r_(), .4), B["monHere"], .15), pads((41, 53, 56), mh, s[9], .03, .4, .05)), .05, .2, gain=[(mh, .8), (s[9], 1)])
    # ============ THE WRONG SUNRISE: thin and blue; something climbs behind their backs; WEST! ============
    ws, pk, ri = E["WEST"], E["SUNPEEKS"], B["rise"]
    scene("dawn", s[9], ws - .6, lambda: (pads((50, 57, 62), s[9], ws, .035, .4, .3), pads((65, 69), pk, ws, .03, .5, .3), pads((72, 76), ri, ws, .03, .6, .2), [M(ce(m, .6), s[9] + 1 + 5 * k, .06, .6 * (-1) ** k) for k, m in enumerate((86, 81, 77, 86, 81, 84, 88)) if s[9] + 5 * k < ws - 3], [M(I.ubass(m, r_(), .5), s[9] + 12 * k, .12) for k, m in enumerate((38, 45, 36))]), .1, .2, "yard", .02, gain=[(s[9], .6), (ri, .8), (ws, 1.2)], low=[(s[9], 550), (pk, 800), (ws, 4000)])
    scene("west", ws, ENDS(9), lambda: (bloom(ws, 8, 1.2, (57, 60, 65, 69, 72, 77, 81, 84), 41), groove(ws, s[10], .9, ws), lead(ws, s[10], .13, .1, 0, ws)), .02, .15)
    # ============ THE VENUS YEAR: one great sweep; DAY ONE, DAY TWO, a stamp ============
    go, rd, yb = E["ROUND"], E["ROUNDDONE"], E["YEARBOARD"]
    scene("year", s[10], ENDS(10), lambda: (pads((46, 53, 62, 65), s[10], s[11], .04, .6, .1), [M(hr((58, 62, 65, 69, 74, 77, 81, 86, 89, 86, 81, 77, 74, 69, 65, 62)[int(k)], .5), go + (rd - go) * k / 16, .10, np.sin(2 * np.pi * k / 16) * .8) for k in range(16)], [M(I.ubass(m, r_(), .4), go + (rd - go) * q, .2) for q, m in ((0, 34), (.25, 41), (.5, 46), (.75, 41))], M(I.vibes(77, r_(), .7), yb, .08), [M(I.vibes(m, r_(), .6), rd, .07, (-1) ** i * .4) for i, m in enumerate((65, 70, 74))]), .05, .2, "storm", .02)
    d1, d2, sm = E["DAYONE"], E["DAYTWO"], E["STAMP"]
    scene("days", s[11], sm - .1, lambda: ([M(I.stab(m, r_(), .22, .8), f, .07, (-1) ** i * .5) for f, ms in ((d1, (53, 57, 60, 65)), (d2, (55, 58, 62, 67))) for i, m in enumerate(ms)], M(I.ubass(41, r_(), .4), d1, .24), M(I.ubass(43, r_(), .4), d2, .24), roll(s[11], d1, 45, .035), roll(d2 + 3, sm, 48, .05)), .02, .1, tail=.01)
    scene("stamp", sm, ENDS(11), lambda: (bloom(sm, 5, 1.1, (52, 58, 60, 64, 70, 72), 36), groove(sm + 5, s[12], .7, s[12], on=lambda L, f: float(L != "counter")), tuesday("days", .15, .45)), .02, .2)
    # ============ THE FIRST DAY: hope climbs ... MONDAY, and the band sags ============
    m1, ho = E["MONDAYONE"], B["hope"]
    scene("first", s[12], m1 - .1, lambda: (groove(s[12], m1, .8, s[12], on=lambda L, f: {"counter": float(f > ho), "brush": float(f > ho - 6)}.get(L, 1)), [M(vb(m, .3), s[12] + 6 * k, .12, .1) for k, m in enumerate((72, 74, 77, 76))], tuesday("first", .15, .4), roll(ho + 6, m1, 48, .045)), .02, .1, tail=.01, gain=[(s[12], .75), (m1, 1.15)])
    sagged = lambda e, a, z, v: [(a, 1), (e + 2, 1), (z - 4, v), (z, v)]
    scene("monday", m1, ENDS(12), lambda: (bloom(m1, 6, 1.2, (53, 56, 60, 63, 68, 72), 41), groove(m1, s[13] + 4, .7, m1, 0, lambda L, f: float(L not in ("counter",)))), .02, .2, warp=sagged(m1, m1, s[13], .38))
    # ============ THE SECOND DAY: a soft drum roll, stillness; oh NO; the biggest sag of all ============
    no, m2 = E["NO"], E["MONDAYTWO"]
    scene("second", s[13], no - .2, lambda: ([M(I.hand(r_(), 47 + 6 * k / 26), s[13] + (no - s[13]) * k / 26, .05 + .002 * k, .25 * (-1) ** k) for k in range(26)], [M(I.trem(m, r_(), F(no - B["curl"]), 13), B["curl"], .03, (-1) ** i * .5) for i, m in enumerate((56, 63))], M(I.felt(41, r_(), .8), s[13] + 1, .10)), .1, .2, "yard", .02, gain=[(s[13], .5), (B["curl"], .8), (no, 1.2)])
    scene("no", no, ENDS(13), lambda: (low(no, 41, F(10), .16, 0, 1.0), pads((41, 48), no, s[14], .03, .3, .1)), .05, .4, "yard", .02)
    scene("itis", s[14], m2 - .1, lambda: (roll(s[14], m2, 46, .08, 7), [M(pz(m, .15), s[14] + 3 * k, .10, .3 * (-1) ** k) for k, m in enumerate((65, 63, 61, 60))]), .02, .1, tail=.01, gain=[(s[14], .6), (m2, 1.3)])
    def twice(): bloom(m2, 8, 1.35, (53, 56, 60, 63, 68, 72, 75), 41); groove(m2, s[15] + 4, .7, m2, 0, lambda L, f: float(L != "counter")); [M(I.lowbrass(m, r_(), F(7), .7), m2 + f, .07, -.4) for f, m in ((0, 53), (7, 48))]
    scene("twice", m2, ENDS(14), twice, .02, .3, "yard", .02, warp=sagged(m2, m2, s[15], .5))
    # ============ THE LAST LAUGH: TUESDAY once more, cut off; his back says MONDAY; the sagging motif leads into frame 0 ============
    t1, bk = B["turn1"], B["back"]
    scene("hope", s[15], t1 - .3, lambda: (tuesday("hope", .16, .4), pads((53, 60, 65), s[15], t1, .025, .6, .1), M(I.ubass(41, r_(), .4), s[15], .14)), .05, .2, tail=.01)
    scene("laugh", t1, TOTAL - .02, lambda: (monday("laugh", TOTAL, .22, .1), [M(I.brush(r_(), .1), t1 + 6 * k, .03, .3) for k in range(3)]), .02, .3, tail=.01)
    scene("pickup", bk - 1, TOTAL - .02, lambda: (groove(bk - 1, TOTAL, 1.0, TOTAL, on=lambda L, f: {"bass": 0}.get(L, 1)), [M(vb(m, .2), TOTAL - 6 + 3 * k, .12, .1) for k, m in enumerate((74, 76))]), .3, .1, tail=.01, gain=[(bk - 1, .4), (TOTAL - 5, .8), (TOTAL, 1)])
    # ---- his motif over the sagging band is not dragged: it is the thing that drags
    for key, nm, z in (("monday", "monday2", s[13]), ("twice", "twice2", s[15])): scene(nm, TM[key][0], z - .02, lambda: monday(key, z, .22), .02, .3, tail=.01)
    return BUS
