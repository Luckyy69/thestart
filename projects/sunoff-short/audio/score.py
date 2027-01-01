# The music of "If the sun disappeared". ONE IDEA: THE LUNCH TUNE. Eight sunny, bouncy beats in D (marimba, small guitar, a cheeky reed, oom-pah), 150 a minute, worked out ONCE and laid end to end.
#   The joke: the sun is gone at frame 43 and the tune does not notice: every round is the same to the last sample, out into space and round the empty place, far too cheerful ... until CLICK. There it stops dead.
#   night: the same tune, small, slow, soft, on a music box . post office: the tune is back, busy . STAMP: it stops dead again . there?: its first notes as a question . tell: only sneaking . eight: everybody, the whole band, then they hold their breath and the clock ticks
#   THE SNEAK (SNK): the sun's steps, four tiny dry sly notes. In the last laugh its last note is frame 0.
# The scenes change around the tune (own scenes, own players, always in its chords). Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
CELL = 8                                                   # beats
TH = [(0, 74, .42), (.5, 78, .42), (1.5, 71, .42), (2, 76, .8), (3, 69, .42), (4, 67, .42), (4.5, 71, .42), (5.5, 74, .42), (6, 73, .8), (7, 76, .42)]      # THE LUNCH TUNE, (beat, midi, how long)
BASS = [(0, 50, 1), (1, 45, .7), (2, 45, 1), (3, 52, .7), (4, 43, 1), (5, 50, .7), (6, 45, 1), (7, 49, .8)]      # (beat, midi, weight)
CH = [(50, (62, 66, 69)), (45, (61, 64, 69)), (43, (62, 67, 71)), (45, (61, 64, 67))]      # two beats each: bass, chord
SNK = (62, 65, 61, 57)                                     # THE SNEAK: dry, sly
ASK = [(f, m) for f, m, _ in TH[:4]]                       # the question: the tune's first notes, slowly
TUNES = {"lunch": [(q, m) for q, m, _ in TH] + [(8 + q, m) for q, m, _ in TH[:4]], "lunch bass": [(q, m) for q, m, _ in BASS] + [(8 + q, m) for q, m, _ in BASS[:4]], "sneak": [(i, m) for i, m in enumerate(SNK * 2)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(lunch=-21.5, hook=-23.5, sneak1=-24, rev=-22.5, route=-22.5, tan=-23.5, earth=-22.0, rise=-21, night=-26, post=-21.5, proud=-21.0, sag=-30, there=-23, tell=-23, roll=-21, eight=-22.5, wait=-25, laugh=-34, sneak2=-26, pickup=-25)
def swell(u): return .30 + .70 * np.clip(u, 0, 1) ** 1.5      # the last beat: the tune comes back from far away into frame 0

def times(C):
    """when the tunes play (also read by the checks of build.py)"""
    B, s, P, TOTAL = C["beats"], {q["id"]: q["a"] for q in C["shots"]}, C["beatP"], C["total"]; E = {q["id"]: q["f"] for q in C["events"]}; T = {}
    up = lambda f: TOTAL - P / 2 * np.floor((TOTAL - f) / (P / 2) + .02)      # the next half beat of the tune that ends in frame 0
    T["on"] = [(0, E["CLICK"]), (up(s[9]), E["STAMP"]), (up(E["BOARD800B"]), s[14] - 5), (TOTAL - P, TOTAL)]      # THE LUNCH TUNE plays here, always on its grid
    T["night"] = [s[8] + 1 + 18 * q for q, _, _ in TH if s[8] + 1 + 18 * q < s[9] - 3]; T["sneak1"] = [*B["tip"], B["plop"]]; z = B["innocent"]; T["sneak2"] = [z + (TOTAL - z) * k / 3 for k in range(3)]      # (the fourth step is frame 0)
    a, b = s[12] + 2, E["BOARD800B"] - 6; T["tell"] = [a, B["look12"] - 9, B["look12"] - 4, B["look12"]]; T["ask"] = [B["up"] - 7 + k for k in (0, 7, 18, 26)]; return T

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
    s = {q["id"]: q["a"] for q in C["shots"]}; T_ = times(C); ENDS = lambda n: s[n + 1] - .02
    # ============ THE LUNCH TUNE: one round, closed in itself (what rings over its end rings into its beginning), laid end to end ============
    def reed(m, d): return add(1.0 * nrm(I.marimba(m, r_(), .4)), .55 * nrm(I.uke(m, r_(), .35)), .50 * nrm(lp(I.clarinet(m, r_(), d), 1900)))
    def cell():
        key = hashlib.md5((SRC + repr((LEVEL["lunch"], P))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_cell_{key}.npy")
        if os.path.exists(p): return np.load(p).astype(float)
        R[0] = rng(2207); L = ns(F(CELL * P)); x = np.zeros((2, 3 * L)); put = lambda y, b, g, pn: x.__setitem__((slice(None), slice(k := L + ns(F(b * P)), k + len(y))), x[:, k:k + len(y)] + g * pan(nrm(y), pn))
        for b, m, w in BASS: put(I.ubass(m, r_(), F(P) * .8), b, .20 * w, 0); put(I.felt(m + 12, r_(), F(P)), b, .04 * w, 0)
        for b, m, d in TH: put(reed(m, F(d * P)), b, .22, .10)
        for b in range(CELL):                         # oom-PAH
            [put(I.uke(m, r_(), .16), b + .5 + .012 * i, .045, -.42 + .08 * i) for i, m in enumerate(CH[b // 2][1])]; put(I.brush(r_(), .1), b + .5, .030, .35); put(I.woodblock(86, r_()), b, .016, .5); put(I.shaker(r_(), .06), b + .25, .008, -.6); put(I.shaker(r_(), .06), b + .75, .010, -.6)
        y = x[:, :L] + x[:, L:2 * L] + x[:, 2 * L:]; ir, w = ROOM["hall"]; z = np.tile(y, 3); z = z + w * np.stack([signal.fftconvolve(hp(z[c], 200), ir[c])[:3 * L] for c in range(2)]); z = z * 10 ** ((LEVEL["lunch"] - momentary(z).max()) / 20); y = z[:, 2 * L:]; np.save(p, y.astype(np.float32)); return y
    y = cell(); i = np.arange(N); a0 = y[:, i % y.shape[1]]; a1 = y[:, (i - N) % y.shape[1]]; BUS["lunch"] = np.zeros((2, N))
    for k, (a, z) in enumerate(T_["on"]):             # the first stretch counts from frame 0, the others to the end; each one stops dead (40 ms)
        ia, iz = ns(F(a)), ns(F(z)); end = z >= TOTAL; g = (np.interp(i, [ia - ns(.012), ia - ns(.002)], [0, 1]) if a else 1.0) * (swell((i - ia) / (iz - ia)) if end else np.interp(i, [iz - ns(.03), iz + ns(.01)], [1, 0])); BUS["lunch"] += (a1 if k else a0) * g
    # ---- the players
    pz = lambda m, d=.25: I.pizz(m, r_(), d); mr = lambda m, d=.3: I.marimba(m, r_(), d); uk = lambda m, d=.3: I.uke(m, r_(), d); hr = lambda m, d=.5: I.harp(m, r_(), d); vb = lambda m, d=.6: I.vibes(m, r_(), d, .5); gl = lambda m, d=.4: I.glock(m, r_(), d); mb = lambda m, d=.5: I.mbox(m, r_(), d)
    half = (TOTAL / P) % CELL                         # (the tune that ends in frame 0 stands elsewhere in its round)
    def ch(f):                                        # the chord of the tune at frame f
        b = f % TOTAL / P + .03; b = b if f < C["beats"]["click"] else b - half; return CH[int(b % CELL // 2)]
    def grid(a, z, n=4):                              # frames of the n-th notes of the beat between a and z: (frame, position in the beat, running number)
        k = int(np.ceil(a / (P / n) - .02))
        while k * P / n < z - .4: yield k * P / n, k % n, k; k += 1
    def pads(a, z, g, up=0, bri=.6):                  # long soft chords, always those of the tune
        f = a
        while f < z - .5:
            nx = f + 1
            while nx < z and ch(nx) is ch(f): nx += 1
            [M(I.warmpad(m + up, r_(), F(nx - f) + .06, bri, .05), f, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ch(f)[1])]; f = nx
    def bloom(f, d, g=1.0, top=True):                 # one warm chord of the whole band
        lo, c = ch(f); ms = (*(m - 12 for m in c), *c, *((m + 12 for m in c) if top else ()))
        [M(I.nylon(m, r_(), .9), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:6])]; [M(I.organ(m, r_(), F(d)), f, .022 * g, (-1) ** i * -.4) for i, m in enumerate(ms[2:6])]; M(I.warmbass(lo, r_(), F(d)), f, .20 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)
    def sneak(fs, ms=SNK, g=.16, p=.3): [(M(add(1.0 * nrm(pz(m, .16)), .6 * nrm(mr(m, .2)), .5 * nrm(pz(m + 12, .12))), f, g, p), M(I.woodblock(m + 21, r_()), f, .35 * g, p)) for f, m in zip(fs, ms)]
    def busy(a, z, v, g=1.0, p=.45, every=1):         # quick small notes of the chord in one colour
        for f, h, k in grid(a, z):
            if k % every == 0: M(v(ch(f)[1][(0, 1, 2, 1)[k // every % 4]] + 12), f, .07 * g, p * (-1) ** k)
    # ============ THE HOOK: the tune, and his steps on tiptoe; PLOP: nobody notices ============
    def hooks():
        pads(0, s[2], .022); busy(0, s[2], lambda m: mr(m, .2), .8, .5)
    scene("hook", 0, ENDS(1), hooks, .02, .1, tail=.01)
    scene("sneak1", B["tip"][0], ENDS(1), lambda: sneak(T_["sneak1"]), .01, .3, "dry", .02)
    # ============ THEY TAN ON: cheerful; the board 8:00 ============
    b8 = E["BOARD800"]
    def band(a, z, g=1.0):
        for f, h, k in grid(a, z):
            lo, c = ch(f)
            if h == 0: M(I.kick(r_(), .2), f, .11 * g); M(I.tuba(lo if k // 4 % 2 == 0 else lo + 7, r_(), .16), f, .09 * g)
            if h == 2: [M(I.toybrass(m, r_(), .10, .8), f, .040 * g, (-1) ** j * .5) for j, m in enumerate(c)]; M(I.brush(r_()), f, .07 * g, .2)
            if h in (1, 3): M(I.hand(r_(), 56 + 3 * (k % 3)), f, .050 * g, -.45)
            M(I.shaker(r_(), .06), f, (.018, .010, .024, .013)[h] * g, -.6)
    scene("rev", s[2], ENDS(2), lambda: (band(s[2], b8 - 1, .7), busy(s[2], b8 - 1, lambda m: vb(m, .3), .7), bloom(b8, 8, .7), band(b8 + 6, s[3], .8)), .02, .1, tail=.02)
    # ============ THE POST ROUTE: the same tune in space: glass and a wide pad, the last one: a warm chord ============
    wy = E["LASTONE"]
    scene("route", s[3], ENDS(3), lambda: (pads(s[3], s[4], .045, 0, .7), busy(B["pan0"], wy, lambda m: I.cglass(m + (12 if m < 78 else 0), r_(), .35), .9, .7), [M(hr(m, .5), wy + .8 * k, .10, -.4 + .2 * k) for k, m in enumerate((*ch(wy)[1], ch(wy)[1][0] + 12, ch(wy)[1][1] + 12))], M(I.timp(ch(wy)[0], r_(), .6), wy, .16), [M(I.horn(m, r_(), F(12), .7), wy, .045, (-1) ** i * .4) for i, m in enumerate(ch(wy)[1])]), .1, .15, "wide", .03)
    # ============ TANNING: lazy vibes ============
    scene("tan", s[4], ENDS(4), lambda: ([[M(vb(m, .7), f, .07, (-1) ** i * .5) for i, m in enumerate(ch(f)[1])] for f, h, k in grid(s[4], s[5]) if h == 2], [M(I.hand(r_(), 58), f, .05, -.4) for f, h, k in grid(s[4], s[5]) if h != 2], [M(uk(m + 12, .2), E["CROCLANDS"] + .3 * i, .08, .4) for i, m in enumerate(ch(E["CROCLANDS"])[1])]), .05, .15)
    # ============ EARTH SKATES ON: a skating rink organ, far too cheerful; BACK SOON ============
    sg = E["BACKSOON"]
    def rink(a, z, g=1.0):
        for f, h, k in grid(a, z):
            c = ch(f)[1]
            if h == 2: [M(I.organ(m, r_(), .11), f, .050 * g, (-1) ** j * .45) for j, m in enumerate(c)]; M(I.brush(r_(), .1), f, .05 * g)
            M(I.organ(c[(0, 2, 1, 2)[h]] + 12, r_(), .09), f, .035 * g, .5)
            if h == 0: M(gl(c[k // 4 % 3] + 24, .3), f, .030 * g, -.5); M(I.kick(r_(), .2), f, .08 * g)
    scene("earth", s[5], ENDS(6), lambda: (pads(s[5], s[7], .020), rink(s[5], sg - 1), bloom(sg, 9, .45), rink(sg + 6, s[7], .8)), .03, .1, "hall", .02)
    # ============ THE LAST CARD: everybody smiles at it; the band climbs ... and CLICK cuts everything off ============
    ck = E["CLICK"]
    scene("rise", s[7], ck - .1, lambda: (band(s[7], ck, .8), [[M(I.trem(m + 12, r_(), F(ck - s[7] - 2), 13), s[7] + 2, .030, (-1) ** i * .6) for i, m in enumerate(ch(s[7] + 2)[1])]], [M(hr(m, .3), E["LASTCARDLANDS"] + (ck - E["LASTCARDLANDS"]) * k / 8, .07 + .006 * k, .5 * (-1) ** k) for k, m in enumerate((62, 66, 69, 74, 78, 81, 86, 90))]), .03, .05, "hall", .01, gain=[(s[7], .6), (ck, 1.2)])
    # ============ NIGHT: the lunch tune, small, slow and soft ============
    def night():
        fs = T_["night"]; pads(s[8], s[9], .020, 0, .4)
        for f, (q, m, _) in zip(fs, TH): M(add(1.0 * nrm(mb(m + 12, .9)), .5 * nrm(I.celesta(m, r_(), .9)), .5 * nrm(I.felt(m, r_(), .8))), f, .17, .05)
        [M(I.felt(m, r_(), 1.0), f, .07, 0) for f, m in ((fs[0], 50), (fs[0] + 36, 45))]
    scene("night", s[8], ENDS(8), night, .3, .5, "wide", .05)
    # ============ THE POST OFFICE OF LIGHT: wooden and busy; NEW! ============
    nw, sp = E["NEWCARD"], E["STAMP"]
    def office(a, z, g=1.0):
        busy(a, z, lambda m: pz(m, .16), 1.1, .5)
        for f, h, k in grid(a, z): M(I.woodblock((79, 84, 91, 84)[h], r_()), f, (.05, .02, .04, .02)[h] * g, .5 * (-1) ** k)
    scene("post", s[9], ENDS(9), lambda: (office(s[9], s[10]), [[M(gl(m + 24, .6), nw + 1.2 * i, .050, .4), M(I.horn(m, r_(), F(12), .8), nw, .05, (-1) ** i * .5), M(uk(m + 12, .5), nw + .2 * i, .08, -.3)] for i, m in enumerate(ch(nw)[1])], M(I.timp(ch(nw)[0], r_(), .6), nw, .14), band(nw + 4, s[10], .6)), .05, .1)
    scene("proud", s[10], sp - .1, lambda: (office(s[10], sp, .9), band(s[10], sp, .7), [M(I.hand(r_(), 48 + k), sp - 12 + k, .05 + .006 * k, .3 * (-1) ** k) for k in range(12)], [M(gl(m, .3), s[10] + 2 + 3 * k, .035, .5 * (-1) ** k) for k, m in enumerate((86, 90, 93, 90, 86, 90, 93, 97))]), .03, .05, "hall", .01, gain=[(s[10], .7), (sp, 1.1)])
    scene("sag", B["sag"], ENDS(10), lambda: [M(I.tuba(m, r_(), .22), B["sag"] + 4 * k, .12, -.1) for k, m in enumerate((55, 52, 45))], .01, .3, "dry", .03)
    # ============ STILL THERE?: the tune's first notes as a question, the picture opens ============
    def there():
        pads(s[11], s[12], .035, 0, .6); pads(B["pull0"], s[12], .016, 12)
        [M(add(nrm(I.woodflute(m, r_(), F(d))), .3 * nrm(mb(m + 12, .5))), f, .15, .1) for f, (q, m), d in zip(T_["ask"], ASK, (5, 8, 7, 12))]
        n = 9; [M(hr(m, .6), B["pull0"] + (B["pull1"] - B["pull0"]) * k / n, .05 + .004 * k, .6 * (-1) ** k) for k, m in enumerate((57, 62, 64, 69, 73, 76, 81, 85, 88))]
    scene("there", s[11], ENDS(11), there, .2, .3, "wide", .05)
    # ============ I WILL TELL YOU: only sneaking; then a roll, and EIGHT MINUTES: everybody ============
    e8 = E["BOARD800B"]
    scene("tell", s[12], ENDS(12), lambda: (sneak(T_["tell"], SNK, .17, 0), [M(I.hand(r_(), 52), f, .03, -.4) for f, h, k in grid(s[12], s[13]) if h in (0, 2)], pads(s[12], s[13], .014, 0, .4)), .02, .1, "dry", .02)
    scene("roll", s[13], e8 - .1, lambda: ([M(I.hand(r_(), 46 + k), s[13] + (e8 - s[13]) * k / 9, .05 + .009 * k, .4 * (-1) ** k) for k in range(9)], [M(I.trem(m, r_(), F(e8 - s[13]), 14), s[13], .04, (-1) ** i * .5) for i, m in enumerate(ch(s[13])[1])]), .05, .05, "hall", .01, gain=[(s[13], .6), (e8, 1.1)])
    scene("eight", e8, e8 + 11, lambda: (bloom(e8, 10, 1.3), band(e8 + 5, e8 + 11, .6)), .02, 1, "hall", .02)
    scene("wait", e8 + 11, s[14] - 5, lambda: (pads(e8 + 11, s[14] - 5, .03), busy(e8 + 11, s[14] - 5, lambda m: pz(m, .14), .8, .4, 2)), .1, .1, "hall", .02)
    # ============ THE LAST LAUGH: everybody stares, only the clock (build.py); three steps on tiptoe, and the fourth is frame 0 ============
    scene("laugh", s[14], TOTAL - P, lambda: ([M(I.warmpad(m, r_(), F(TOTAL - P - s[14]), .4, .1), s[14], .05, (-1) ** i * .6) for i, m in enumerate((57, 61, 64, 69))], M(I.felt(45, r_(), .9), s[14], .12)), .5, .6, "wide", .05)
    scene("sneak2", T_["sneak2"][0], TOTAL - .02, lambda: sneak(T_["sneak2"]), .01, .05, "dry", .01)
    scene("pickup", TOTAL - P, TOTAL - .02, lambda: (pads(TOTAL - P, TOTAL, .022), busy(TOTAL - P, TOTAL, lambda m: mr(m, .2), .8, .5)), .1, .05, tail=.01, gain=[(TOTAL - P, .3), (TOTAL, 1)])
    return BUS
