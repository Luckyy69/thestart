# The music of "Two people are fighting over one cake": A GARDEN-PARTY WALTZ THAT TURNS INTO SWING AND BEHAVES LIKE A DUEL. C major, one pulse = 7.8 frames (80 pulses in the film): waltz = 3 pulses a bar, swing = 4.
#   THE DUEL: BEAN's cheerful pluck (from the left) dips and climbs, the LADY's stiff little reed (from the right) answers with two equal notes and a drop. In the swing the same notes come twice as fast.
#   THE COUNT: five wide notes for the big numbers (253 PAIRS, 99.9 PERCENT). THE CLIMB: one step of brass for every new portrait.
#   hook: the duel in waltz time from the very first sample, the wall falls = the whole garden band . boards: one chord for each of them, a stare . hill: the band is far below, a flute alone . doors: the count starts to run, DAYS = swing . how: dark, everything stands still
#   compare: swing, the two shout across the crowd . trio, hall: brass steps up . pairs: a flood, THE COUNT, the big swing . stairs: evening, one more horn with every row . level: a long climb to the biggest hit, THE COUNT . school: a light waltz, down it goes
#   nose: the duel alone, stiff and dry . close: quicker, CAKE = silence . the last laugh: two halves, and for once both play TOGETHER; a third instrument (toy brass) wants to join in; snap: the waltz is back on the grid of frame 0.
#   (The cake's own tiny nervous motif is an effect: build.py, CKM.)
# Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
W3 = [(0, 76, 0), (1, 72, 0), (1.5, 79, 0), (2, 84, 0), (3, 77, 1), (4, 77, 1), (5, 71, 1), (6, 77, 0), (7, 74, 0), (7.5, 79, 0), (8, 86, 0), (9, 79, 1), (10, 79, 1), (11, 67, 1)]      # THE DUEL in waltz time: (pulse, midi, who: 0 = BEAN, 1 = the lady)
S4 = [((q // 3) * 2 + {0: 0, 1: .66, 1.5: 1, 2: 1.66 if w == 0 else 1}[q % 3], m, w) for q, m, w in W3]      # ... and in swing: twice as fast
CW = [(48, (60, 64, 67)), (43, (59, 65, 67)), (50, (60, 62, 65)), (40, (60, 64, 67))]      # one bar each: bass, chord
CS = [(48, (58, 64, 69)), (43, (59, 65, 69)), (50, (60, 65, 69)), (43, (59, 64, 65))]      # the swing: two pulses each
COUNT = (72, 67, 77, 76, 84)                               # THE COUNT: five wide notes
CLIMB = (60, 64, 65, 69, 71, 76); CLIMBB = (48, 45, 41, 50, 43, 48)      # six portraits, six steps
TRIO = ((60, 64), (62, 65), (64, 67))
FAR = (53, 60, 65, 67, 72, 76)                             # F with everything open: the hillside of the year
TUNES = {"duel": [(q, m) for q, m, _ in W3] + [(12 + q, m) for q, m, _ in W3[:4]], "BEAN alone": [(q, m) for q, m, w in W3 if not w], "the lady alone": [(q, m) for q, m, w in W3 if w], "count": list(enumerate(COUNT + COUNT)), "climb": list(enumerate(CLIMB)), "flute on the hill": list(enumerate((79, 84, 81, 77)))}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.6, garden=-14.4, fifty=-15.6, boards=-14.2, hill=-19, count=-18, days=-14.2, how=-22, compare=-15.4, trio=-15.4, hall=-15.4, flood=-17.5, pairs=-13.6, stairs=-15.0, climb=-17.0, percent=-12.6, school=-17.0, nose=-18.5, close=-17.0, cake=-16.0, hold=-29, nervous=-32, peace=-21, third=-21, pickup=-16.6)

def times(C):
    """when the tunes play: -> {name: [frames]} (also read by the checks of build.py)"""
    E, s, T, P = {q["id"]: q["f"] for q in C["events"]}, {q["id"]: q["a"] for q in C["shots"]}, {}, C["beatP"] / 2
    T["hook"] = [(q * P, m, w) for q, m, w in W3 if q * P < s[3] - 1]
    spread = lambda a, z: [a + (z - a) * k / 4 for k in range(5)]
    T["pairs"] = spread(E["PAIRS"], min(s[11] - 4, E["PAIRS"] + 15)); T["percent"] = spread(E["PERCENT"], min(s[13] - 4, E["PERCENT"] + 12)); T["hall"] = [E[f"frame{k}"] for k in range(1, 7)]; return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"] / 2; os.makedirs(cache, exist_ok=True); E = {q["id"]: q["f"] for q in C["events"]}
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"deck": (make_ir(.45, 2063, hf=1.1), .09), "hall": (make_ir(1.7, 2927, hf=.8, pre=.02), .17), "space": (make_ir(2.6, 2933, hf=.8, pre=.03), .26), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="deck", tail=.02, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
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
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}
    hr = lambda m, d: I.harp(m, r_(), max(d, .35)); mr = lambda m, d: I.marimba(m, r_(), max(d, .3)); pz = lambda m, d: I.pizz(m, r_(), .25); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); gl = lambda m, d: I.glock(m, r_(), .4); ce = lambda m, d: I.celesta(m, r_(), max(d, .5)); tb = lambda m, d: I.toybrass(m, r_(), max(d, .09), .9); tw = lambda m, d: I.uke(m, r_(), .3)
    ALLP = lambda L, f: 1.0
    plk = lambda m, d: add(nrm(I.uke(m, r_(), .32)), .55 * nrm(I.pizz(m, r_(), .28)), .22 * nrm(I.glock(m, r_(), .22)))      # BEAN: a cheerful pluck
    reed = lambda m, d: add(nrm(I.clarinet(m, r_(), max(min(d, .16), .08))), .35 * nrm(I.accordion(m, r_(), max(min(d, .16), .08), .8)))      # THE LADY: a stiff little reed, always short
    wh = lambda m, d: I.woodflute(m, r_(), max(d, .12))
    def low_(b_, d, f, g): M(I.tuba(b_, r_(), d), f, .10 * g); M(I.ubass(b_, r_(), .34), f, .20 * g)
    def waltz(a, z, g=1.0, o=0.0, tr=0, on=ALLP):         # OOM pah pah; on(player, frame) = how much of a player is there; o = where bar 1 lies
        n = int(np.ceil((a - o) / P - .05))
        while o + n * P < z - .4:
            f = o + n * P; k, b = n // 3, n % 3; lo, c = CW[k % 4]; n += 1; q = lambda L: g * on(L, f)
            if b == 0:
                if q("bass") > 0: low_(lo + tr, F(P * .8), f, q("bass")); M(I.kick(r_(), .2), f, .06 * q("bass"))
            else:
                if q("pluck") > 0: [M(I.uke(m + tr, r_(), .24), f + .14 * j, .070 * q("pluck"), -.2 + .15 * j) for j, m in enumerate(c)]
                if q("squeeze") > 0: [M(I.accordion(m + tr, r_(), .10, .8), f, .036 * q("squeeze"), .25) for m in c]
                if q("hand") > 0: M(I.hand(r_(), 58 + 3 * b), f, .07 * q("hand"), -.2)
            if q("shaker") > 0: [M(I.shaker(r_(), .06), f + h, (.020, .014)[h > 0] * q("shaker"), .5) for h in (0, P / 2)]
            if q("wood") > 0 and b == 2: M(I.woodblock(79, r_()), f + P / 2, .036 * q("wood"), -.5)
    def swing(a, z, g=1.0, o=0.0, tr=0, on=ALLP, k0=0):   # a walking bass, brushes, the band on the back foot
        n = int(np.ceil((a - o) / P - .05)); WALK = (0, 4, 7, 9)
        while o + n * P < z - .4:
            f = o + n * P; k = n + k0; lo, c = CS[(k // 2) % 4]; n += 1; q = lambda L: g * on(L, f)
            if q("bass") > 0: b_ = lo + (0 if k % 2 == 0 else (7 if lo < 48 else -5)) + tr; low_(b_, F(P * .7), f, .95 * q("bass")); M(I.kick(r_(), .18), f, .05 * q("bass"))
            if q("brush") > 0: M(I.brush(r_(), .1), f, (.022, .040)[k % 2] * q("brush"), .3); M(I.shaker(r_(), .06), f + .66 * P, .022 * q("brush"), .5)
            if q("band") > 0 and f + .66 * P < z - .5: [M(I.toybrass(m + tr, r_(), .08, .8), f + .66 * P, .040 * q("band"), -.35 + .25 * j) for j, m in enumerate(c)]; [M(I.uke(m + tr, r_(), .2), f + .66 * P, .050 * q("band"), .35 - .25 * j) for j, m in enumerate(c)]
            if q("snap") > 0 and k % 2: M(I.rim(r_()), f, .050 * q("snap"), -.3)
    def duel(a, z, g=.14, o=0.0, th=W3, tr=0, g0=1.0, g1=1.0, v0=None, v1=None, side=.45, L=12, k0=0):      # the two of them: BEAN left, the lady right
        n = -1; t2 = sorted(th); L = 12 if th is W3 else 8
        while o + (n * L - k0) * P < z:
            for (q, m, w), nx in zip(t2, [q[0] for q in t2[1:]] + [L]):
                f = o + (n * L + q - k0) * P
                if a - .3 <= f < z - .6 and (g0, g1)[w]: M(((v0 or plk), (v1 or reed))[w](m + tr, F(min((nx - q) * P * (.9, .55)[w], z - f))), f, g * (g0, g1)[w] * (1, .8)[w], (-side, side)[w])
            n += 1
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, ms=(55, 60, 64, 67, 72, 76, 84), lo=36): [M(I.harp(m, r_(), 1.2), f + .12 * i, .10 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(I.organ(m, r_(), F(d)), f, .026 * g, (-1) ** i * -.4) for i, m in enumerate(ms[1:5])]; M(I.warmbass(lo + 12, r_(), F(d)), f, .24 * g); M(I.timp(lo + 12, r_(), .7), f, .16 * g); M(I.taiko(r_(), 43, .5, .5), f, .12 * g)      # one warm chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + k), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.4))] for k in range(n_)]
    def grand(ts, z, g=.12, br=I.majestic): [(M(br(m, r_(), F(max((ts[i + 1] if i < 4 else z) - f, 1.8)) * .95), f, g * (1 + .06 * i), -.1 + .05 * i), M(gl(m + 12, .5), f, .45 * g, .5 - .2 * i), M(hr(m, .6), f, .6 * g, -.4)) for i, (f, m) in enumerate(zip(ts, COUNT))]
    glitter = lambda a, z, ms, step, g=.05, v=None: [M((v or ce)(ms[(k * 3 + k // 4) % len(ms)], .5), a + step * k, g * (.8 + .2 * (k % 3 == 0)), .8 * np.sin(k * .7)) for k in range(int((z - a - .5) / step) + 1)]
    ENDS = lambda n: s[n + 1] - .02
    ENDS = lambda n: s[n + 1] - .02
    chord = lambda f, ms, d, g, v=None: [M((v or (lambda m, d_: I.stab(m, r_(), d_, .8)))(m, F(d)), f, g, (-1) ** i * .5) for i, m in enumerate(ms)]
    # ============ THE HOOK: the duel in waltz time, only the two and a small band; the wall falls: the whole garden plays ============
    wf, wd = E["WALLFALLS"], E["WALLDOWN"]
    scene("hook", 0, wd - .1, lambda: (waltz(0, wd, 1.0, on=lambda L, f: {"squeeze": .5, "wood": 1.3}.get(L, 1)), duel(0, wd, .19), roll(wf, wd, 43, .05)), .02, .15)
    scene("garden", wd, ENDS(1), lambda: (chord(wd, (55, 60, 64, 67), 8, .05), M(I.timp(48, r_(), .6), wd, .15), waltz(wd, s[2], 1.05, on=lambda L, f: {"squeeze": 1.3}.get(L, 1)), duel(wd - 1, s[2], .19), duel(wd - 1, s[2], .055, tr=12, v0=gl, v1=gl, side=.7), [M(hr(m, .6), wd + 1.3 * k, .07, .7 * np.cos(k * .8)) for k, m in enumerate((67, 72, 76, 79, 84, 88, 91, 88, 84, 79))]), .02, .15, "hall", .01)
    # ============ TWO OF THEM: the waltz on tiptoe, a counter-line that searches ============
    scene("fifty", s[2], ENDS(2), lambda: (waltz(s[2], s[3], .95, on=lambda L, f: {"squeeze": float(f > E["FIFTY"]), "bass": .9}.get(L, 1)), duel(s[2], s[3], .17), [M(mr(m, .25), f, .055, (-1) ** k * .6) for k, (f, m) in enumerate(zip(B["pairHops"], (72, 76, 74, 77, 76, 79, 81)))]), .02, .15)
    # ============ TWO BOARDS: one chord for each of them, then a stare ============
    bo, tu, gl_ = E["BOARDS"], E["turntoeachother"], C["boards"]["glare"]
    def boards():
        roll(s[3], bo, 43, .05); bloom(bo, max(tu - bo, 5), 1.1); chord(tu, (60, 64, 67, 72), 4, .06, lambda m, d: I.uke(m, r_(), .3)); chord(tu + 3.9, (59, 65, 68, 71), 2.5, .06, lambda m, d: I.clarinet(m, r_(), .10)); low_(48, .3, tu, .7); low_(43, .2, tu + 3.9, .7)
        [M(I.trem(m, r_(), F(s[4] - gl_), 15), gl_, .05, (-1) ** i * .5) for i, m in enumerate((59, 65, 68))]
    scene("boards", s[3], ENDS(3), boards, .02, .3, "hall", .03)
    # ============ THE HILLSIDE OF THE YEAR: the garden is far below, one flute over open strings ============
    fb, w1 = E["FLYBACK"], E["MONTHWAVE1"]
    scene("hill", s[4], ENDS(4), lambda: (pads(FAR[:5], s[4], s[5], .045, .6, .15), M(I.warmbass(41, r_(), F(w1 - s[4])), s[4], .15), M(I.warmbass(43, r_(), F(s[5] - w1)), w1, .15), glitter(fb, s[5], (72, 76, 79, 84, 88, 91), 2.6, .055, hr), [M(wh(m, F(d)), f, .13, .1) for f, m, d in ((fb, 79, 6), (fb + 7, 84, 13), (w1, 81, 10), (E["monthwave2"], 77, 9))]), .05, .3, "space", .04, [(s[4], 2500), (fb, 3000), (w1, 12000), (s[5], 9000)])
    # ============ 365 DAYS: the count runs; DAYS: swing ============
    da = E["DAYS"]; run_ = C["doors"]["counterRuns"]
    scene("count", s[5], da - .2, lambda: (swing(s[5], da, .8, s[5], on=lambda L, f: {"band": 0, "snap": 1.4}.get(L, 1)), [M(mr(m, .2), s[5] + 1.95 * k, .07 + .004 * k, .5 * (-1) ** k) for k, m in enumerate((60, 64, 62, 65, 64, 67, 65, 69, 67, 71, 74)) if s[5] + 1.95 * k < da - 1]), .02, .15)
    scene("days", da, ENDS(5), lambda: (bloom(da, 7, 1.0), swing(da + P, s[6], 1.0, da, k0=0), [M(plk(m, .2), f, .13, -.5) for f, m in ((B["look5"][0], 84), (B["look5"][1], 86))], [M(reed(m, .12), f + 2.6, .11, .5) for f, m in ((B["look5"][0], 77), (B["look5"][1], 71))]), .02, .15, "hall", .02)
    # ============ SO HOW? dark, everything stands still ============
    ho = E["HOW"]
    scene("how", s[6], ENDS(6), lambda: (pads((45, 52, 57), s[6], s[7], .05, .3, .1), M(I.ubass(45, r_(), .4), s[6], .16), chord(ho, (53, 59, 64), 14, .07, lambda m, d: I.horn(m, r_(), d, .4)), M(I.ubass(41, r_(), .5), ho, .20), [M(I.clarinet(m, r_(), .13), f, .10, .3) for f, m in zip(B["blinks"], (64, 62, 59))]), .05, .4, "deck", low=[(s[6], 1000), (ho, 1500), (s[7], 1000)])
    # ============ EVERYBODY COMPARES: swing; the two shout across the crowd ============
    hw = [E[f"HEADWAVE{k}"] for k in range(1, 6)]
    scene("compare", s[7], ENDS(7), lambda: (swing(s[7], s[8], 1.0, s[7], on=lambda L, f: {"band": .8 + .12 * sum(f > q for q in hw)}.get(L, 1)), duel(s[7], s[8], .17, s[7], S4), [M(tb(m, .1), f, .07, (-1) ** k * .7) for k, (f, m) in enumerate(zip(hw, (67, 69, 71, 72, 76)))]), .02, .15, "hall", .01)
    # ============ THREE PORTRAITS, SIX PORTRAITS: brass steps ============
    t3 = [E[f"TRIOPAIR{k}"] for k in (1, 2, 3)]
    def trio():
        swing(s[8], s[9], .9, s[8], on=lambda L, f: 0 if L == "band" else 1); [M(pz(m, .2), s[8] + 1.7 * k, .10, -.4) for k, m in enumerate((67, 71))]
        for k, f in enumerate(t3): z = t3[k + 1] if k < 2 else s[9]; [M(I.majestic(m + 12 * j, r_(), F(z - f) * .9), f, (.10, .05)[j], (-.35, .35)[i]) for j in (0, 1) for i, m in enumerate(TRIO[k])]; M(gl(TRIO[k][1] + 24, .4), f, .05)
        [M(hr(m, .5), E["grins"] + 1.2 * k, .07, .5 - .25 * k) for k, m in enumerate((72, 76, 79, 84, 88))]
    scene("trio", s[8], ENDS(8), trio, .02, .15, "hall", .01)
    def hall():
        fr = T_["hall"]; swing(s[9], s[10], .95, s[9], on=lambda L, f: {"bass": 0, "band": 0, "snap": 1.4}.get(L, 1))
        for k, f in enumerate(fr):
            z = fr[k + 1] if k < 5 else s[10]; g = .8 + .08 * k; M(I.majestic(CLIMB[k] + 12, r_(), F(z - f) * .95), f, .13 * g, -.1); [M(I.horn(CLIMB[k] - j, r_(), F(z - f) * .9, .7), f, .05 * g, (-1) ** j * .5) for j in (0, 3 if k in (1, 2, 4) else 5)]; low_(CLIMBB[k], F(min(z - f, 5) * .9), f, .9 * g); M(gl(CLIMB[k] + 24, .3), f, .045 * g, .5)
    scene("hall", s[9], ENDS(9), hall, .02, .15, "hall", .01)
    # ============ THE FLOOD ... 253 PAIRS: THE COUNT over the big swing ============
    pa = E["PAIRS"]
    scene("flood", s[10], pa - .2, lambda: ([M(I.trem(m, r_(), F(pa - s[10]), 15), s[10], .04, (-1) ** i * .6) for i, m in enumerate((55, 59, 62, 65))], [M(tw(m, .2), f, .07, (-1) ** k * .6) for k, (f, m) in enumerate(zip(C["pairs"]["rowsSlideIn"], (67, 71, 74, 69, 72, 76, 71, 74, 77, 79, 83)))], M(I.warmbass(43, r_(), F(pa - s[10])), s[10], .15), roll(s[10] + 2, pa, 43, .05)), .02, .2, "hall", gain=[(s[10], .6), (pa, 1.2)])
    scene("pairs", pa, ENDS(10), lambda: (bloom(pa, 9, 1.1), grand(T_["pairs"], s[11], .14), swing(pa + P, s[11], 1.0, pa)), .02, .15, "hall", .02)
    # ============ SEVENTY: evening, one more horn with every row ============
    rw = C["seventy"]["rowsPopUp"]; se, cw = E["SEVENTY"], E["crowdwave"]; EV = (53, 57, 60, 64, 65, 69, 72)
    scene("stairs", s[11], ENDS(11), lambda: (swing(s[11], s[12], .95, s[11], tr=-2, on=lambda L, f: {"band": float(f > se)}.get(L, 1)), [M(I.horn(m, r_(), F(s[12] - f), .6), f, .055, (-1) ** k * .5) for k, (f, m) in enumerate(zip(rw, EV))], M(I.timp(41, r_(), .6), se, .18), chord(se, (53, 57, 60, 65), 6, .05), M(I.warmbass(41, r_(), F(cw - se)), se, .16), [M(hr(m, .5), cw + 1.3 * k, .09, -.7 + .16 * k) for k, m in enumerate((65, 69, 72, 76, 77, 81, 84, 88))]), .02, .2, "hall", .02, [(s[11], 2500), (se, 9000), (s[12], 9000)])
    # ============ THE METER CLIMBS ... 99.9 PERCENT ============
    le, pe = E["LEVELSTARTS"], E["PERCENT"]
    def climb():
        n = int((pe - le) / (P / 2)); pads((43, 50, 55), s[12], pe, .05, .5, .1); [M(I.trem(m, r_(), F(pe - le), 14), le, .035, (-1) ** i * .6) for i, m in enumerate((62, 65, 71))]
        for k in range(n): f = pe - (n - k) * P / 2; m = (55, 59, 62, 65, 67, 71, 74, 77, 79, 83)[min(9, k * 10 // n)]; M(tw(m, .2), f, .09 + .004 * k, .5 * (-1) ** k); M(I.hand(r_(), 43 + k), f, .05 + .006 * k); (M(I.ubass(43, r_(), .25), f, .14) if k % 2 == 0 else None)
    scene("climb", s[12], pe - .8, climb, .05, .25, "hall", .02, [(s[12], 700), (le, 900), (pe, 9000)], [(s[12], .55), (le, .6), (pe, 1.35)])
    scene("percent", pe, ENDS(12), lambda: (bloom(pe, min(12, s[13] - pe - 2), 1.35, (55, 60, 64, 67, 72, 76, 79, 84), 36), grand(T_["percent"], s[13] - 1, .17), glitter(pe + 2, s[13], (79, 84, 88, 91, 96), 1.3, .045, gl), M(I.warmbass(36, r_(), F(12)), pe, .15)), .02, .4, "space", .05, gain=[(pe, 1), (pe + 7, 1), (pe + 13, .6), (s[13], .5)])
    # ============ SOMEWHERE IN YOUR SCHOOL: a light waltz in F; down it goes ============
    di = E["DIVE"]; dn = (88, 84, 81, 79, 77, 76, 72, 69, 67, 65)
    scene("school", s[13], ENDS(13), lambda: (waltz(s[13], s[14], .8, s[13], tr=5, on=lambda L, f: {"squeeze": 0, "bass": .8}.get(L, 1)), [M(wh(m, F(P * d)), s[13] + P * q, .13, .1) for q, m, d in ((0, 81, .6), (.75, 84, .8)) if s[13] + P * q < di], [M(ce(m, .4), di + (s[14] - di) * k / 10, .08, .6 * np.cos(k)) for k, m in enumerate(dn)]), .03, .2)
    # ============ NOSE TO NOSE: the duel alone, stiff and dry ============
    sl = C["nose"]["slides"]
    scene("nose", s[14], ENDS(14), lambda: ([M(plk(m, .2), f, .19, -.5) for f, m in ((s[14], 76), (s[14] + 2.6, 72), (sl[0], 79), (sl[2], 86), (sl[2] + 3, 83))], [M(reed(m, .12), f, .17, .5) for f, m in ((sl[1], 77), (sl[1] + 3, 77), (sl[1] + 6, 71), (sl[2] + 7, 68))], [M(I.trem(m, r_(), F(s[15] - s[14]), 14), s[14], .022, (-1) ** i * .6) for i, m in enumerate((50, 56, 59))], [M(I.ubass(43, r_(), .25), s[14] + P * k, .14) for k in range(int((s[15] - s[14]) / P) + 1)], [M(I.rim(r_()), s[14] + P * (k + .5), .04) for k in range(int((s[15] - s[14]) / P))]), .02, .2)
    # ============ OVER ONE ... CAKE! quicker and quicker; then nobody moves ============
    ca = E["CAKE"]; s5 = C["close"]["slides"]
    scene("close", s[15], ca - .3, lambda: ([M((plk, reed)[k % 2](m, .12), f, .17, (-.5, .5)[k % 2]) for k, (f, m) in enumerate(zip(sorted([s[15], s5[0], s5[0] + 3, s5[1], s5[1] + 2.5, s5[2], s5[2] + 2]), (79, 77, 84, 77, 86, 71, 88)))], [M(I.trem(m, r_(), F(ca - s[15]), 15), s[15], .035, (-1) ** i * .6) for i, m in enumerate((56, 59, 65))], roll(s[15], ca, 43, .06)), .02, .15, gain=[(s[15], .7), (ca, 1.2)])
    scene("cake", ca, ca + 7, lambda: (chord(ca, (55, 60, 64, 67, 72), 5, .07), M(I.timp(48, r_(), .5), ca, .18), M(I.warmbass(36, r_(), F(6)), ca, .18), [M(hr(m, .5), ca + .12 * i, .07) for i, m in enumerate((72, 76, 79, 84))]), .02, 3)
    scene("hold", ca + 5, ENDS(15), lambda: (pads((43, 50), ca + 5, s[16], .05, .3, .3), [M(pz(m, .15), ca + 9 + 3.9 * k, .10, .4 * (-1) ** k) for k, m in enumerate((55, 56, 55))]), .8, .3)
    # ============ THE LAST LAUGH: nervous; two halves: for once they play TOGETHER; a third one; snap: the waltz of frame 0 ============
    sp, pc, th, tp, sk, sn = (E[q] for q in ("SPLIT", "peace", "thirdrises", "THIRD", "thirdsinks", "SNAP"))
    scene("nervous", s[16], sp - .2, lambda: [M(I.trem(m, r_(), F(sp - s[16]), 16), s[16], .05, (-1) ** i * .5) for i, m in enumerate((67, 68))], .1, .2)
    scene("peace", sp, th + .5, lambda: (pads((60, 64, 67, 72), sp, th + 1, .035, .6, .06), M(I.warmbass(48, r_(), F(th - sp)), sp, .12), [(M(plk(m, .25), f, .13, -.5), M(reed(m - 8 + (m == 79) * 1, .16), f, .11, .5)) for f, m in ((sp + 1, 84), (pc - .4, 79), (pc + 2, 84))]), .05, .4, "hall", .02)
    scene("third", th, sn - .2, lambda: ([M(I.felt(43, r_(), .4), th, .12)], [M(tb(m, .10), f, .12, 0) for f, m in ((tp, 76), (tp + 1.8, 72), (tp + 3.2, 79))], [M(I.trem(m, r_(), F(sn - tp), 15), tp, .03, (-1) ** i * .5) for i, m in enumerate((59, 65, 68))]), .1, .2)
    o_ = TOTAL - 12 * P
    scene("pickup", sn, TOTAL - .02, lambda: (chord(sn, (59, 65, 67), 3, .06), waltz(sn, TOTAL, 1.0, o_, on=lambda L, f: {"squeeze": .5}.get(L, 1)), duel(sn, TOTAL, .19, o_), M(I.ubass(43, r_(), .3), sn, .18), [M(plk(m, .1), f, .12, -.4) for f, m in ((TOTAL - 5.2, 71), (TOTAL - 2.6, 74))], roll(sn, TOTAL, 43, .035)), .02, .1, tail=.01)
    return BUS
