# The music of "No one has ever shuffled this": A BOUNCY RIVERBOAT STRIDE. B flat major, straight time, beats of 7.5 frames (240 a minute): a round bass left, plucked chords right, wood and brush; the tune is a hollow square-wave reed (lead + clarinet) with a harp behind it.
#   Two tunes: THE RAG (eight beats, loops exactly eleven times through the film) and HISTORY (five wide notes: the card pile in the universe).
#   hook: rag and stride from the very first sample . history: five boards pile up brass, NEW! = HISTORY for the first time . march: the rag on tiptoe plucks, the band STOPS with the cards . ride: the rag a tone higher, everybody in
#   board: a trembling search, NO MATCH = one wide strange chord . grin: dark, low, minor: the smile shrinks . steps: the rag; when the rows of cards change places, its two halves change places . scale: five steps of brass, higher and higher
#   moon: space: glass and pads in G flat . rows: one more player with every wave . bang: nearly nothing ... THE BIG BANG: HISTORY over the whole band . bar: a glitter that runs through time, the rag tired and half as fast; 0 % = everybody stops
#   lose: the tiger's stiff little parade . sky: the four planets and the hush are the five notes of HISTORY . macro: a music box; PILE = the whole band . the last laugh: tiptoe, a breath of glass, the band jumps back in on the grid of frame 0.
#   (The king's own pompous little fanfare that always goes wrong is an effect: build.py, KG.)
# Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HIST = (70, 77, 75, 82, 86)                                # HISTORY: five wide notes
TH = [(0, 74), (.5, 77), (1.5, 82), (2, 79), (3, 71), (3.5, 74), (4, 76), (4.5, 79), (5.5, 84), (6, 81), (6.5, 75), (7, 77)]      # THE RAG, (beat, midi)
TH2 = [((q + 4) % 8, m) for q, m in TH[6:] + TH[:6]]       # ... and with its halves in another order
CH = [(46, (62, 65, 70)), (43, (62, 65, 71)), (48, (64, 67, 70)), (41, (63, 69, 72))]      # two beats each: bass, chord
RISE = (70, 75, 77, 84, 86); RISEB = (46, 51, 48, 53, 46)  # THE CARD MOUNTAINS: five steps
RISEC = ((58, 62, 65), (58, 63, 67), (60, 64, 67), (60, 65, 69), (62, 65, 70))
SPACE = (54, 61, 66, 70, 73, 77)                           # G flat with everything open: the universe
TUNES = {"rag": TH + [(8 + q, m) for q, m in TH[:4]], "rag, halves changed": TH2 + [(8 + q, m) for q, m in TH2[:4]], "history": [(i, m) for i, m in enumerate(HIST + HIST)], "steps": [(i, m) for i, m in enumerate(RISE)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, build=-17.5, history=-13.8, march=-17.5, hold=-27, ride=-14.8, search=-20, nomatch=-14.4, grin=-20.5, steps=-15.8, scale=-15.5, moon=-21, rows=-15.0, hush=-25, bang=-12.6, bar=-17.5, zero=-33, lose=-16.5, crown=-15.0, sky=-15.2, macro=-22, pile=-14.0, laugh=-31, breeze=-29, pickup=-18.3)

def times(C):
    """when the tunes play: -> {name: [frames]} (also read by the checks of build.py)"""
    B, E, s, T = C["beats"], {q["id"]: q["f"] for q in C["events"]}, {q["id"]: q["a"] for q in C["shots"]}, {}
    P = C["beatP"] / 2
    T["hook"] = [q * P for q, _ in TH if q * P < B["burst"] - 1]
    T["new"] = [E["NEW"] + (min(s[3] - 3, E["NEW"] + 15) - E["NEW"]) * k / 4 for k in range(5)]
    T["rise"] = [E[f"GROW{k}"] for k in range(1, 6)]
    e = min(s[12] - 3.5, E["BIGBANG"] + 11.5); T["bang"] = [E["BIGBANG"] + (e - E["BIGBANG"]) * k / 4 for k in range(5)]
    T["sky"] = [E[f"planet{k}"] for k in range(1, 5)] + [E["gasp"]]; return T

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
    sq = lambda m, d: add(nrm(I.lead(m, r_(), max(d, .09), .8)), .55 * nrm(I.clarinet(m, r_(), max(d, .09))))      # THE REED: a hollow square wave
    ALLP = lambda L, f: 1.0
    def groove(a, z, g=1.0, o=0.0, p_=P, tr=0, on=ALLP, k0=0):      # the stride: bass left, chord right; on(player, frame) = how much of a player is there; o = where beat 0 lies
        n = int(np.ceil((a - o) / (p_ / 2) - .05))
        while o + n * p_ / 2 < z - .4:
            f = o + n * p_ / 2; h = n; n += 1; q = lambda L: g * on(L, f); k = h // 2 + k0; lo, c = CH[(k // 2) % 4]
            if h % 2 == 0 and k % 2 == 0:                 # OOM
                b_ = lo + (12 if lo < 42 and (k // 8) % 2 else 0) + tr
                if q("bass") > 0: M(I.tuba(b_, r_(), F(p_ * .8)), f, .11 * q("bass")); M(I.ubass(b_, r_(), .34), f, .20 * q("bass")); M(I.kick(r_(), .2), f, .07 * q("bass"))
                if q("tenth") > 0: M(mr(b_ + 16 if c[1] - lo != 15 else b_ + 15, .3), f, .035 * q("tenth"), -.35)
            elif h % 2 == 0:                              # PAH
                if q("pluck") > 0: [M(tw(m + tr, .3), f + .14 * j, .085 * q("pluck"), -.5 + .1 * j) for j, m in enumerate(c)]
                if q("piano") > 0: [M(I.toypiano(m + tr, r_(), .22), f, .050 * q("piano"), .45) for m in c]
                if q("hand") > 0: M(I.hand(r_(), 60), f, .09 * q("hand"), -.2); M(I.brush(r_(), .1), f, .028 * q("hand"), .2)
            if q("shaker") > 0: M(I.shaker(r_(), .06), f, (.016, .024)[h % 2] * q("shaker"), .55)
            if q("wood") > 0 and h % 4 in (0, 3): M(I.woodblock((77, 82)[h % 2], r_()), f, .040 * q("wood"), -.6)
            if q("counter") > 0 and h % 2: M(pz(c[(h // 2) % 3] + 12 + tr, .2), f, .050 * q("counter"), .3)
    def lead(a, z, g=.13, p=.12, tr=0, o=0.0, voice=None, p_=P, art=.82, back=.45, th=TH, k0=0):      # the rag on the same grid
        n = -1
        while o + (n * 8 - k0) * p_ < z:
            t2 = sorted(th)
            for (q, m), nx in zip(t2, [q for q, _ in t2[1:]] + [8]):
                f = o + (n * 8 + q - k0) * p_
                if a - .3 <= f < z - 1: M((voice or sq)(m + tr, F(min((nx - q) * p_ * art, z - f))), f, g, p); (M(hr(m + tr, .4), f, back * g, -p) if back else None)
            n += 1
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, ms=(58, 62, 65, 70, 74, 77, 82), lo=34): [M(I.harp(m, r_(), 1.2), f + .12 * i, .10 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(I.organ(m, r_(), F(d)), f, .026 * g, (-1) ** i * -.4) for i, m in enumerate(ms[1:5])]; M(I.warmbass(lo + 12, r_(), F(d)), f, .24 * g); M(I.timp(lo + 12, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)      # one warm chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + k), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.4))] for k in range(n_)]
    def grand(ts, z, g=.12, br=I.majestic, dbl=gl): [(M(br(m, r_(), F(max((ts[i + 1] if i < 4 else z) - f, 1.8)) * .95), f, g * (1 + .06 * i), -.1 + .05 * i), M(dbl(m + 12, .5), f, .45 * g, .5 - .2 * i), M(hr(m, .6), f, .6 * g, -.4)) for i, (f, m) in enumerate(zip(ts, HIST))]
    glitter = lambda a, z, ms, step, g=.05, v=None: [M((v or ce)(ms[(k * 3 + k // 4) % len(ms)], .5), a + step * k, g * (.8 + .2 * (k % 3 == 0)), .8 * np.sin(k * .7)) for k in range(int((z - a - .5) / step) + 1)]
    ENDS = lambda n: s[n + 1] - .02
    # ============ THE HOOK: rag and stride from the first sample; when the pile leaps up the harp whirls with it ============
    bu = E["PILELEAPS"]
    scene("hook", 0, ENDS(1), lambda: (groove(0, s[2]), lead(0, s[2], .16), lead(bu, s[2], .06, .6, 12, voice=gl, back=0), [M(hr(m, .5), bu + 1.4 * k, .09, .8 * np.cos(k * .7)) for k, m in enumerate((70, 74, 77, 79, 82, 86, 89, 91, 94, 91, 89, 86, 82))]), .02, .1, tail=.01)
    # ============ HISTORY: five boards, five more players; NEW! ============
    nw = E["NEW"]; bd = [E[f"boardslides{k}"] for k in range(1, 6)]
    scene("build", s[2], nw - .2, lambda: (groove(s[2], bd[0], .9, on=lambda L, f: float(L in ("bass", "pluck", "shaker"))), pads((53, 58, 60, 63), s[2], nw, .04, .5, .2), [M(I.trem(m, r_(), F(nw - f), 15), f, .035, (-1) ** k * .6) for k, (f, m) in enumerate(zip(bd, (65, 69, 72, 75, 77)))], [M(tb(m, .12), f, .08, (-1) ** k * .5) for k, (f, m) in enumerate(zip(bd, (65, 69, 72, 75, 77)))], roll(bd[0], nw, 46, .05)), .05, .2, "hall")
    def history(): bloom(nw, 9, 1.1); grand(T_["new"], s[3], .13); groove(nw + P, s[3], .8, nw, on=lambda L, f: 0 if L == "counter" else 1)
    scene("history", nw, ENDS(2), history, .02, .3, "hall", .04)
    # ============ THE MARCH: on tiptoe; the band stops when the cards stop ============
    st = E["marchstops"]; hf = E["kinghuffs"]
    scene("march", s[3], st + 2, lambda: (groove(s[3], st - 1, .9, s[3], on=lambda L, f: {"piano": 0, "hand": .7, "bass": .8}.get(L, 1)), lead(s[3], st - 1, .13, 0, 0, s[3], pz, back=.6), M(I.ubass(46, r_(), .3), st, .2), [M(pz(m, .2), st, .09) for m in (62, 65, 70)]), .05, .3)
    scene("hold", st + 2, ENDS(3), lambda: (pads((46, 53, 61), st + 2, s[4], .05, .35, .2), [M(pz(m, .2), st + 3 + 3.75 * k, .06, .3 * (-1) ** k) for k, m in enumerate((61, 58, 61, 58, 61))]), .3, .3, "hall")
    # ============ THE RIDE: a tone higher, everybody in ============
    scene("ride", s[4], ENDS(4), lambda: (groove(s[4], s[5], 1.0, s[4], tr=2), lead(s[4], s[5], .15, .1, 2, s[4]), lead(s[4], s[5], .06, -.6, -10, s[4], tb, back=0), lead(s[4], s[5], .05, .7, 14, s[4], gl, back=0)), .02, .1, "hall")
    # ============ THE BOARD looks for a match ... NO MATCH ============
    nm = E["NOMATCH"]
    scene("search", s[5], nm - .3, lambda: ([M(I.trem(m, r_(), F(nm - s[5]), 15), s[5], .04, (-1) ** i * .6) for i, m in enumerate((61, 64, 67, 70))], [M(pz(61 + 3 * k, .1), s[5] + 2 * k, .10, .4 * (-1) ** k) for k in range(int((nm - s[5]) / 2))], M(I.warmbass(43, r_(), F(nm - s[5])), s[5], .12)), .1, .3, "hall")
    scene("nomatch", nm, ENDS(5), lambda: (bloom(nm, 13, 1.0, (54, 61, 65, 68, 70, 77, 80), 30), glitter(nm + 2, s[6], (77, 80, 82, 85, 89, 92), 1.6, .05), groove(nm + 7.5, s[6], .5, nm, on=lambda L, f: float(L in ("shaker", "wood")))), .02, .5, "hall", .05)
    # ============ THE GRIN SHRINKS: dark, low, on tiptoe ============
    gd = E["grinshrinks"]
    scene("grin", s[6], ENDS(6), lambda: (pads((43, 50, 58), s[6], s[7], .05, .3, .1), [M(I.clarinet(m, r_(), .16), s[6] + 3.6 * k, .11, -.2) for k, m in enumerate((55, 58, 62, 61, 58, 54))], [M(I.ubass(m, r_(), .25), s[6] + 7.2 * k, .16) for k, m in enumerate((43, 38, 43))]), .05, .4, "deck", low=[(s[6], 1500), (s[7], 1100)])
    # ============ THE STEPS: 52 cards; the rows change places and so do the halves of the rag ============
    sw = E["SWAP1"]; o7 = s[7]
    scene("steps", s[7], ENDS(7), lambda: (groove(o7, s[8], 1.0, o7, on=lambda L, f: {"counter": 1.4}.get(L, 1)), lead(o7, sw, .15, .1, 0, o7), lead(sw, s[8], .15, -.1, 0, sw, mr, th=TH2, back=.3), lead(sw, s[8], .08, .3, 12, sw, mb, th=TH2, back=0), M(I.timp(46, r_(), .5), E["FIFTYTWO"], .14), [M(I.stab(m, r_(), F(6), .8), E["FIFTYTWO"], .05, (-1) ** i * .6) for i, m in enumerate((58, 62, 65, 70))]), .02, .15)
    # ============ THE CARD MOUNTAINS: five steps of brass, higher and higher ============
    rs = T_["rise"]; at_ = E["ATOMS"]
    def mount():
        pads((46, 53, 58), s[8], rs[0], .05, .4); roll(s[8], rs[0], 41, .05)
        for k, f in enumerate(rs):
            z = max(f + 1.5, rs[k + 1] if k < 4 else s[9]); g = .62 + .12 * k; [M(I.horn(q, r_(), F(z - f) * .95, .8), f, .06 * g, (-1) ** j * .55) for j, q in enumerate(RISEC[k])]; M(I.majestic(RISE[k], r_(), F(z - f) * .95), f, .13 * g, -.1); M(gl(RISE[k] + 12, .4), f, .05 * g, .5); M(I.warmbass(RISEB[k], r_(), F(z - f) * .9), f, .18 * g); M(I.timp(RISEB[k], r_(), .5), f, .15 * g)
            [(M(tw(RISEC[k][j % 3] + 12, .2), f + 1.87 * j, .06 * g, .6 * (-1) ** j), M(I.hand(r_(), 45 + 2 * k), f + 1.87 * j, .06 * g)) for j in range(1, int((z - f) / 1.87))]
        M(I.taiko(r_(), 41, .6, .6), at_, .16); [M(I.harp(m, r_(), 1.0), at_ + .15 * i, .07, (-1) ** i * .6) for i, m in enumerate((70, 74, 77, 82, 86, 89))]
    scene("scale", s[8], ENDS(8), mount, .05, .3, "hall", .05)
    # ============ PAST THE MOON: space, glass, G flat ============
    scene("moon", s[9], ENDS(9), lambda: (pads(SPACE, s[9], s[10], .045, .5, .06), M(I.warmbass(42, r_(), F(s[10] - s[9])), s[9], .16), glitter(s[9], s[10], (78, 82, 85, 89, 90, 94), 2.5, .10), [M(I.woodflute(m, r_(), F(5)), s[9] + 5 * k, .08, .2) for k, m in enumerate((82, 85, 77, 80))]), .1, .4, "space", .05)
    # ============ EVERYBODY SHUFFLES: with every wave one more player ============
    wv = [E[f"WAVE{k}"] for k in (1, 2, 3)]
    def rows():
        groove(s[10], s[11], .95, wv[0], k0=16, on=lambda L, f: {"counter": float(f > wv[0]), "piano": float(f > wv[1] - 1) * 1.2, "wood": 1.3}.get(L, 1)); lead(s[10], s[11], .14, .1, 0, wv[0]); lead(wv[0], s[11], .06, -.7, 12, wv[0], mr, back=0); lead(wv[1], s[11], .055, .7, -12, wv[0], tb, back=0); lead(wv[2], s[11], .05, 0, 12, wv[0], gl, back=0)
        for k, f in enumerate(wv): [M(I.stab(m, r_(), F(4), .7), f, .03 + .008 * k, (-1) ** i * .6) for i, m in enumerate((58, 62, 65, 70))]; M(I.timp(46, r_(), .4), f, .11 + .02 * k)
    scene("rows", s[10], ENDS(10), rows, .02, .15, gain=[(s[10], .8), (wv[0], .85), (wv[1], .95), (wv[2], 1.1)])
    # ============ THE BIG BANG ============
    sp, wl, bb = E["spark"], E["swells"], E["BIGBANG"]
    scene("hush", s[11], bb - 1.2, lambda: (pads((42, 54, 61), s[11], bb, .05, .3, .1), [M(I.trem(m, r_(), F(bb - wl), 14), wl, .045, (-1) ** i * .6) for i, m in enumerate((66, 70, 73, 77))]), .4, .5, "space", .02, low=[(s[11], 800), (wl, 800), (bb, 4000)], gain=[(s[11], .4), (wl, .5), (bb, 1.6)])
    def bang(): bloom(bb, s[12] - bb, 1.35, (58, 62, 65, 70, 74, 77, 82, 86)); grand(T_["bang"], s[12], .17); glitter(bb + 2, s[12], (82, 86, 89, 94, 98), 1.25, .05, gl); M(I.warmbass(34, r_(), F(12)), bb, .16)
    scene("bang", bb, ENDS(11), bang, .02, .3, "space", .06, gain=[(bb, 1), (bb + 7, 1), (bb + 12, .75), (bb + 14, .45), (s[12], .4)])
    # ============ TIME RUSHES BY, the rag is tired; 0 % ============
    ze = E["ZERO"]
    scene("bar", s[12], ze - .2, lambda: (glitter(s[12], ze, (78, 80, 82, 85, 87, 90, 92, 94), .94, .055), pads(SPACE[:4], s[12], ze, .03, .5, .05), lead(s[12], ze, .15, 0, -12, s[12], lambda m, d: I.clarinet(m, r_(), d), 2 * P, back=.3), [M(I.tuba(m, r_(), .3), s[12] + 7.5 * k, .13) for k, m in enumerate((46, 41, 43))]), .05, .2, "space")
    scene("zero", ze + 4, ENDS(12), lambda: (pads((46, 53), ze + 4, s[13], .05, .25, .2), M(I.felt(58, r_(), .6), ze + 6, .08)), .8, .5, "dry")
    # ============ YOU MAY LOSE: the tiger's stiff little parade ============
    cr, si = E["CROWN"], E["beansinks"]; pr = (58, 65, 61, 65, 66, 61, 65, 53)
    scene("lose", s[13], cr - .3, lambda: ([M(I.tuba((46, 41)[k % 2], r_(), .22), s[13] + 7.5 * k, .15) for k in range(4)], [M(I.lowbrass(pr[k % 8], r_(), .13, .8), s[13] + 3.75 * k, .09, -.3) for k in range(int((cr - s[13]) / 3.75))], [M(I.march_snare(r_(), .1), s[13] + 3.75 * k, .035 * (1 + k % 2), .3) for k in range(int((cr - s[13]) / 3.75) + 1)], [M(I.clarinet(m, r_(), .16), si + 3.2 * k, .11, .5) for k, m in enumerate((74, 73, 70, 68))]), .02, .2)
    scene("crown", cr, ENDS(13), lambda: (bloom(cr, 8, .9, (58, 61, 65, 70, 73, 77), 34), [M(tb(m, .14), cr + 3 * k, .09, -.35) for k, m in enumerate((70, 65, 70, 77))]), .02, .3, "deck", .03)
    # ============ THE UNIVERSE HAS NEVER SEEN: the planets are HISTORY ============
    sk = T_["sky"]
    scene("sky", s[14], ENDS(14), lambda: (pads(SPACE, s[14], sk[0] + 2, .045, .5, .1), pads((58, 65, 70, 74, 77, 82), sk[0], s[15], .045, .6, .2), M(I.warmbass(42, r_(), F(sk[0] - s[14] + 2)), s[14], .14), M(I.warmbass(46, r_(), F(s[15] - sk[0])), sk[0], .17), grand(sk, s[15] - 2, .16, dbl=ce), glitter(s[14] + 2, s[15], (82, 86, 89, 91, 94, 98), 2.5, .05)), .05, .8, "space", .06, [(s[14], 900), (sk[0] - 1, 3500), (sk[0] + 1, 14000), (s[15], 12000)])
    # ============ YOUR MESSY LITTLE PILE ============
    pi, wb = E["PILE"], E["pilewobbles"]
    scene("macro", s[15], pi - .3, lambda: (lead(s[15], pi, .13, .1, 0, s[15], mb, back=.4), [M(pz(m, .2), s[15] + 7.5 * k, .10, -.2) for k, m in enumerate((58, 62, 60, 57))]), .05, .3)
    scene("pile", pi, ENDS(15), lambda: (bloom(pi, 9, 1.15), groove(pi + P, s[16], .95, pi), lead(pi + P, s[16], .15, .1, 0, pi), lead(pi + P, s[16], .06, -.6, -12, pi, tb, back=0), lead(pi + P, s[16], .05, .6, 12, pi, gl, back=0)), .02, .2)
    # ============ THE LAST LAUGH: tiptoe, a breeze, flop ... and in time with frame 0 again ============
    bz, fl, ju = E["BREEZE"], E["FLOP"], E["pilejumps"]
    scene("laugh", s[16], bz - .2, lambda: [M(add(nrm(I.pizz(m, r_(), .16)), .4 * nrm(I.clarinet(m - 12, r_(), .07))), s[16] + 2.5 * k, .13, -.3 + .2 * k) for k, m in enumerate((70, 74, 77, 81))], .1, .3)
    scene("breeze", bz, fl - .2, lambda: glitter(bz, fl, (94, 91, 89, 86, 82), 1.4, .09), .1, .3, "hall")
    scene("pickup", fl + 1, TOTAL - .02, lambda: (groove(fl + 1, TOTAL, 1.0, 0), lead(ju - 1, TOTAL, .15, .12)), .3, .1, tail=.01, gain=[(fl, .45), (ju - 1, .55), (TOTAL - 4, 1)])
    return BUS
