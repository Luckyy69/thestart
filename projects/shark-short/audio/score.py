# The music of "A tree is the new guy". ONE IDEA: THE STROLL. The shark has one calm, dignified, slightly bored tune (a soft upright bass that walks, a mellow low reed), eight beats long, 150 a minute, B flat.
#   It is worked out ONCE and laid end to end: every round is the same to the last sample. The ages of the world change noisily around it (own scenes, own players, always in the chords of the stroll), it never gets louder, softer, faster or slower.
#   hook: BEAN's museum tour plucks and taps on top of it . rewind: history runs down through five colours . bare: nearly nothing but water . planet: a wide, empty pad . trees: plucky pops, then the whole wood . dinosaurs: a heavy party with drums
#   still: the party stops dead, a warm glow, dusk . gone: only the stroll is left . search: small plucked questions . swimming: his one moment of fame, a tiny band joins him . five: five curtains, five colours, each bigger; SURVIVED = the biggest chord of the film
#   drama: an uproar above the water, shut away when he shuts his eyes . THE ONLY PLACE WHERE THE STROLL STOPS: when he sees a tree (STOPS). Then waves, and THE TREE'S MOTIF (TRN: a shy little wooden flute) . NEW: the band . TRY AGAIN: a dry stop
#   the last laugh: the leaf hangs, the motif slips down, and on exactly that beat he strolls on, in time with frame 0.
# The bass walks in even steps over many different notes: never two low notes to and fro, never quicker (build.py checks that).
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
CELL = 8                                                   # beats
TH = [(0, 70, 1.4), (1.5, 69, .45), (2, 74, 1.35), (3.5, 67, .45), (4, 72, .9), (5, 65, .45), (5.5, 69, .9), (6.5, 63, .45), (7, 62, .85)]      # THE STROLL, (beat, midi, how long)
BASS = [(0, 46, 1), (1, 53, .55), (2, 43, 1), (3, 50, .55), (4, 41, 1), (5, 48, .55), (6, 39, 1), (7, 45, .6)]      # (beat, midi, weight): one step of the bass per beat
CH = [(46, (62, 65, 70)), (43, (62, 67, 70)), (41, (60, 65, 69)), (39, (63, 67, 70))]      # two beats each: bass, chord
TRN = (74, 79, 77, 82)                                     # THE TREE: shy
RUN = (94, 91, 89, 86, 84, 82, 79, 77, 74, 72, 70, 67, 65, 62, 60, 58, 55, 53, 50, 48, 46)      # history, downhill
CURT = ((82, 86, 89), (55, 62, 65), (57, 65, 72), (63, 70, 75), (58, 65, 70, 74))      # ice, dusk, violet, green, orange
TUNES = {"stroll": [(q, m) for q, m, _ in TH] + [(8 + q, m) for q, m, _ in TH[:4]], "stroll bass": [(q, m) for q, m, _ in BASS] + [(8 + q, m) for q, m, _ in BASS[:4]], "tree": [(i, m) for i, m in enumerate(TRN * 2)], "tree slips": list(enumerate((79, 77, 74)))}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(stroll=-20.8, hook=-17.5, rewind=-17.0, bare=-32, planet=-19.0, trees=-16.5, dino=-14.6, party=-14.2, dusk=-28.5, gone=-27, search=-24, swim=-18.5, five=-20.0, stamp=-12.8, drama=-14.8, shy1=-23, shy2=-19.5, proud=-20, newguy=-14.4, dry=-26, slip=-22.5, pickup=-18.0)

def times(C):
    """when the tunes play (also read by the checks of build.py): the stroll's stop and return, the tree's motif"""
    B, s, T, P = C["beats"], {q["id"]: q["a"] for q in C["shots"]}, {}, C["beatP"]; TOTAL = C["total"]
    T["stop"] = B["stop"]; T["back"] = TOTAL - P * round((TOTAL - B["droop"]) / P)      # he strolls on, on the beat of the hanging leaf, so that frame 0 is the first note again
    a, z = B["shy"] - 4, s[15] - 1; T["shy1"] = [B["looksUp"] + 3, B["looksUp"] + 7]; T["shy2"] = [a + (z - a) * u for u in (0, .26, .46, .68)]; T["new"] = [B["badge"] + q for q in (3, 6, 9, 12)]; T["slip"] = [B["droop"] - 1.5 + 3 * k for k in range(3)]; return T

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
    # ============ THE STROLL: one round, closed in itself (what rings over its end rings into its beginning), laid end to end ============
    def reed(m, d): return add(1.0 * nrm(I.mellow(m, r_(), d)), .42 * nrm(lp(I.clarinet(m, r_(), d), 1500)))
    def cell():
        key = hashlib.md5((SRC + repr((LEVEL["stroll"], P))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_cell_{key}.npy")
        if os.path.exists(p): return np.load(p).astype(float)
        R[0] = rng(1951); L = ns(F(CELL * P)); x = np.zeros((2, 3 * L)); put = lambda y, b, g, pn: x.__setitem__((slice(None), slice(k := L + ns(F(b * P)), k + len(y))), x[:, k:k + len(y)] + g * pan(nrm(y), pn))
        for b, m, w in BASS: put(I.ubass(m, r_(), F(P) * 1.15), b, .27 * w ** .6, 0); put(nrm(I.felt(m + 12, r_(), F(P))), b, .045 * w, 0)
        for b, m, d in TH: put(reed(m, F(d * P)), b, .20, .12)
        for b in range(1, CELL, 2): put(lp(I.brush(r_(), .12), 5000), b, .040, -.3)
        y = x[:, :L] + x[:, L:2 * L] + x[:, 2 * L:]; ir, w = ROOM["hall"]; z = np.tile(y, 3); z = z + w * np.stack([signal.fftconvolve(hp(z[c], 200), ir[c])[:3 * L] for c in range(2)]); z = z * 10 ** ((LEVEL["stroll"] - momentary(z).max()) / 20); y = z[:, 2 * L:]; np.save(p, y.astype(np.float32)); return y
    y = cell(); i = np.arange(N); a0 = y[:, i % y.shape[1]]; a1 = y[:, (i - N) % y.shape[1]]; st, bk = ns(F(T_["stop"])), ns(F(T_["back"]))
    BUS["stroll"] = a0 * np.interp(i, [0, st, st + ns(.09)], [1, 1, 0]) + a1 * np.interp(i, [bk - ns(.012), bk - ns(.002)], [0, 1]) * (i > st + ns(.09))
    # ---- the players of the ages
    pz = lambda m, d=.25: I.pizz(m, r_(), d); mr = lambda m, d=.3: I.marimba(m, r_(), d); uk = lambda m, d=.3: I.uke(m, r_(), d); hr = lambda m, d=.5: I.harp(m, r_(), d); vb = lambda m, d=.6: I.vibes(m, r_(), d, .5); gl = lambda m, d=.4: I.glock(m, r_(), d); mb = lambda m, d=.5: I.mbox(m, r_(), d)
    ch = lambda f: CH[int((f % TOTAL + .3) // (2 * P)) % 4]      # the chord of the stroll at frame f
    def grid(a, z, n=4):                              # frames of the n-th notes of the stroll's own beat between a and z: (frame, position in the beat, running number)
        k = int(np.ceil(a / (P / n) - .02))
        while k * P / n < z - .4: yield k * P / n, k % n, k; k += 1
    def pads(a, z, g, up=0, bri=.6):                  # long soft chords, always those of the stroll
        f = a
        while f < z - .5:
            nx = min(z, (np.floor((f + .3) / (2 * P)) + 1) * 2 * P); [M(I.warmpad(m + up, r_(), F(nx - f) + .06, bri, .05), f, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ch(f)[1])]; f = nx
    def bloom(f, d, g=1.0, top=True):                 # one warm chord of the whole band
        lo, c = ch(f); ms = (*(m - 12 for m in c), *c, *((m + 12 for m in c) if top else ())); lo = lo if lo >= 41 else lo + 12
        [M(I.nylon(m, r_(), .9), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:6])]; [M(I.organ(m, r_(), F(d)), f, .022 * g, (-1) ** i * -.4) for i, m in enumerate(ms[2:6])]; M(I.warmbass(lo, r_(), F(d)), f, .20 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)
    def tour(a, z, g=1.0):                            # BEAN's museum tour: light, quick, eager
        for f, h, k in grid(a, z):
            c = ch(f)[1]
            if h == 2: [M(uk(m + 12, .16), f + .12 * j, .060 * g, -.45 + .1 * j) for j, m in enumerate(c)]; M(I.hand(r_(), 58), f, .06 * g, .2)
            if h in (0, 3): M(I.woodblock((82, 0, 0, 77)[h], r_()), f, .045 * g, .5)
            M(pz(c[(0, 2, 1, 2)[h]] + 12 + (12 if h == 3 else 0), .18), f, .075 * g, .35); M(I.shaker(r_(), .06), f, (.014, .009, .022, .012)[h] * g, -.6)
    flute = lambda m, d: add(nrm(I.woodflute(m, r_(), d)), .22 * nrm(I.mbox(m + 12, r_(), max(d, .3))))      # THE TREE
    def shy(fs, z, ms=TRN, g=.16, p=.3, d=.82): [M(flute(m, max(.07, F((fs[i + 1] if i + 1 < len(fs) else z) - f) * d)), f, g, p) for i, (f, m) in enumerate(zip(fs, ms))]
    # ============ THE HOOK, HISTORY ON REWIND ============
    yb = E["YEARSBOARD"]
    scene("hook", 0, ENDS(1), lambda: (tour(0, s[2]), bloom(yb, 6, 1.0)), .02, .1, tail=.01)
    rs, rz = E["REWIND"], E["REWINDSTOPS"]; er = [q["passes"] for q in C["eras"]]
    def rewind():
        v = [lambda m: I.stab(m, r_(), .12, .7), lambda m: hr(m, .3), lambda m: mr(m, .3), lambda m: I.cglass(m, r_(), .4), lambda m: add(nrm(mr(m, .3)), .6 * nrm(I.felt(m, r_(), .3)))]; n = len(RUN) * 2 - 2
        for k in range(n): f = s[2] + (rz - s[2]) * (k / n) ** .92; j = max([i for i, q in enumerate(er) if q is not None and q <= f + .3] or [0]); M(v[j](RUN[k // 2] + (0 if k % 2 else -5)), f, .08 + .04 * k / n, .7 * np.sin(k * .7))
        [M(I.hand(r_(), 50), f, .05 + .04 * (f - s[2]) / 40, -.2) for f, h, k in grid(s[2], rz)]
    scene("rewind", s[2], rz - .1, rewind, .05, .1, tail=.01, gain=[(s[2], .8), (rz, 1.15)])
    # ============ THE BARE PLANET: nothing; the whole planet: wide and empty ============
    scene("bare", rz + 3, ENDS(3), lambda: ([M(I.cglass(m, r_(), .9), f, .05, p) for f, m, p in ((s[3] + 7, 89, -.6), (s[3] + 19, 84, .7), (E["COMINGSOON"] + 8, 82, .5))]), .1, .5, "wide", .05)
    pl = E["SIGN3"]
    scene("planet", s[4], ENDS(4), lambda: (pads(s[4], s[5], .05), pads(s[4], s[5], .02, 12), M(I.warmbass(46, r_(), F(14)), s[4], .12), [M(I.majestic(m, r_(), F(12)), pl, .06, (-1) ** i * .4) for i, m in enumerate(ch(pl)[1])], [M(gl(m, .8), E[q] + 1, .03, p) for q, m, p in (("SIGN2", 82, 0), ("SIGN3", 86, -.5), ("SIGN4", 89, .5))]), .5, .4, "wide", .04)
    # ============ THE TREES: two pops, then the whole wood plucks ============
    p1, p2, w1 = E["POP1"], E["POP2"], E["WOODS"]
    def wood(a, z, g=1.0):
        for f, h, k in grid(a, z):
            c = ch(f)[1]; M(mr(c[(0, 1, 2, 1)[h]] + 12, .25), f, .095 * g, -.45); M(pz((c[2] + 12, c[0] + 24, c[1] + 12, c[2] + 24)[h] - (12 if h % 2 else 0), .2), f, .075 * g, .45)
            if h == 2: [M(uk(m, .2), f + .1 * j, .065 * g, .1 * j) for j, m in enumerate(c)]; M(I.brush(r_(), .1), f, .06 * g, .2)
            if h == 0: M(I.kick(r_(), .2), f, .10 * g); M(I.hoof(72, r_()), f, .05 * g, .5)
            M(I.shaker(r_(), .06), f, (.018, .010, .026, .014)[h] * g, -.6)
    scene("trees", s[5], ENDS(5), lambda: ([M(pz(m, .2), f, .08, q) for f, m, q in ((s[5] + 5, 65, -.4), (s[5] + 8, 70, .4))], shy([p1 + 1, p1 + 3], p2, TRN[:2], .10, -.5), shy([p2 + 1, p2 + 3], w1, TRN[2:], .10, .5), bloom(w1, 6, .9), wood(w1, s[6])), .05, .15, "wood", .02, gain=[(s[5], 1.5), (w1 - .5, 1.5), (w1, 1)])
    # ============ THE DINOSAURS: a heavy party ============
    rh, dn, fz = E["RUSHIN"], E["DINOSAURS"], E["FREEZE"]
    def drums(a, z, g=1.0):
        for f, h, k in grid(a, z):
            lo, c = ch(f); lo = lo if lo >= 41 else lo + 12
            if h == 0: M(I.kick(r_(), .25), f, .17 * g); M(I.tuba(lo + (7 if k // 4 % 2 else 0), r_(), .2), f, .13 * g); M(I.taiko(r_(), 43, .4, .6), f, .12 * g, -.2)
            if h == 2: M(I.taiko(r_(), 52, .3, .7), f, .11 * g, .3); [M(I.toybrass(m, r_(), .12, .8), f, .045 * g, (-1) ** j * .5) for j, m in enumerate(c)]; M(I.brush(r_()), f, .07 * g)
            if h in (1, 3): M(I.hand(r_(), 55 + 3 * (k % 3)), f, .075 * g, -.45); M(I.woodblock(70 + 5 * (h == 3), r_()), f, .04 * g, .5)
            M(I.shaker(r_(), .06), f, .018 * g, -.6)
    scene("dino", s[6], dn - .1, lambda: ([M(I.hand(r_(), 45 + 6 * k / 14), s[6] + (dn - s[6]) * k / 14, .05 + .010 * k, .4 * (-1) ** k) for k in range(14)], [M(I.trem(m, r_(), F(dn - rh), 14), rh, .04, (-1) ** i * .5) for i, m in enumerate(ch(rh)[1])], [M(I.horn(m, r_(), .16, .8), rh + 3.5 * k, .07, -.3) for k, m in enumerate((53, 57, 60, 62))]), .1, .1, "hall", .01, gain=[(s[6], .6), (dn, 1.1)])
    scene("party", dn, fz, lambda: (bloom(dn, 6, .6), drums(dn, fz)), .02, .1, "hall", .02, gain=[(dn, .28), (dn + 4.5, .32), (dn + 8, 1)])
    fl, du = E["FLASH"], B["dusk"]
    scene("dusk", fl - 1, ENDS(7), lambda: (pads(fl - 1, s[8], .06, 0, .7), [M(I.cglass(m, r_(), 1.0), fl + .5 * k, .06, .5 * (-1) ** k) for k, m in enumerate((74, 77, 82, 86))], [M(I.vibes(m, r_(), .6, .7), du + 3.2 * k, .06, -.3) for k, m in enumerate((70, 67, 63, 62))]), .5, .6, "wide", .05, low=[(fl - 1, 1200), (fl + 3, 9000), (du + 3, 6000), (s[8], 1100)])
    # ============ GONE: only his stroll is left ============
    bn = E["BACKNEVER"]
    scene("gone", bn, bn + 14, lambda: [M(I.felt(m, r_(), .6), bn, .10, p) for m, p in ((50, -.2), (57, .2), (62, 0))], .02, 6, "wide", .05)
    se = B["search"]
    scene("search", s[9], ENDS(9), lambda: ([(M(pz(m, .2), f, .10, p), M(pz(m + u, .25), f + 2.2, .10, p)) for f, m, u, p in zip(se, (70, 74, 77), (5, 5, -5), (.4, .1, .4))], M(gl(89, .5), E["SEESHIM"], .05, -.5), M(hr(77, .5), E["SEESHIM"], .08, -.5)), .05, .3)
    # ============ STILL SWIMMING: his one moment of fame: a small band joins him ============
    sh_ = E["STILLHERE"]
    def swim():
        for f, h, k in grid(s[10], s[11]):
            c = ch(f)[1]
            if h == 2: [M(uk(m, .22), f + .12 * j, .075, -.45 + .1 * j) for j, m in enumerate(c)]; M(I.brush(r_(), .12), f, .07, .3)
            if h == 0: M(I.kick(r_(), .2), f, .10); M(I.hoof(74, r_()), f, .035, .5)
            M(I.shaker(r_(), .06), f, (.016, .009, .024, .012)[h], -.6)
        pads(s[10], s[11], .030); [M(I.stab(m, r_(), .18, .8), sh_, .055, (-1) ** i * .5) for i, m in enumerate(ch(sh_)[1])]
        [M(vb(m, .5), f, .10, .5) for f, m in zip(B["notes"], (82, 86, 84, 89))]
    scene("swim", s[10], ENDS(10), swim, .05, .15)
    # ============ FIVE CURTAINS: ice, dusk, violet, green, orange; each one bigger; SURVIVED ============
    c5, sv = B["c"], E["SURVIVED"]
    def five():
        V = [lambda m, d: add(nrm(I.cglass(m, r_(), d)), .5 * nrm(I.celesta(m, r_(), d))), lambda m, d: I.lowbrass(m, r_(), d, .8), lambda m, d: I.organ(m, r_(), d), lambda m, d: add(nrm(mr(m, .4)), .6 * nrm(uk(m, .4))), lambda m, d: I.stab(m, r_(), d, 1.0)]
        for k, f in enumerate(c5):
            z = (c5 + [sv])[k + 1]; [M(V[k](m, F(z - f) * .9), f, .085 + .012 * k, (-1) ** i * .5) for i, m in enumerate(CURT[k])]; M(I.timp((46, 43, 48, 45, 50)[k], r_(), .5), f, .13 + .02 * k); M(I.taiko(r_(), 44, .5, .6), f, .08 + .015 * k)
            n = max(2, round((z - f) / 1.5)); [M(I.hand(r_(), 48 + 2 * k), f + (z - f) * j / n, .030 + .008 * k + .02 * j / n, .35 * (-1) ** j) for j in range(1, n)]
    scene("five", c5[0] - 4, sv - .1, five, .3, .1, "wood", .01, gain=[(c5[0], .75), (sv, 1.1)])
    scene("stamp", sv, ENDS(11), lambda: (bloom(sv, 11, 1.4), [M(I.majestic(m, r_(), F(d)), sv + f, .11, 0) for f, m, d in ((0, 67, 4), (4, 70, 4), (8, 75, 8))], [M(I.hand(r_(), 52), f, .05, .3) for f, h, k in grid(sv + 6, s[12]) if h != 1]), .02, .4, "wood", .04, gain=[(sv, 1), (sv + 7, 1), (s[12], .5)])
    # ============ THE UPROAR above the water; he shuts his eyes and it is shut out ============
    up = E["EYESSHUT"]
    scene("drama", s[12], ENDS(12), lambda: (drums(s[12], s[13], 1.0), [[M(I.trem(m + 12, r_(), F(min(s[13], f + 2 * P) - f), 15), f, .045, (-1) ** i * .6) for i, m in enumerate(ch(f)[1])] for f, h, k in grid(s[12], s[13], 1) if k % 2 == 0], [M(I.taiko(r_(), 46 + 2 * (k % 3), .3, .6), f, .07, .6 * (-1) ** k) for f, h, k in grid(s[12], s[13], 4)], [M(I.stab(m, r_(), .12, 1.0), f, .055, (-1) ** i * .5) for f, h, k in grid(s[12], s[13], 2) if h for i, m in enumerate(ch(f)[1])], [M(I.xylo(m, r_(), .2), s[12] + 1.5 * k, .04, .7 * np.sin(k)) for k in range(int((s[13] - s[12]) / 1.5)) for m in [ch(s[12] + 1.5 * k)[1][k % 3] + 24]]), .05, .3, "wood", .02, low=[(s[12], 15000), (up, 13000), (up + 2.5, 330), (s[13], 300)])
    # ============ TODAY: he stops. Waves. The shy new one ============
    scene("shy1", T_["shy1"][0], ENDS(13), lambda: shy(T_["shy1"], s[14] - 1, TRN[:2], .16, .45), .02, .5, "wide", .05)
    scene("shy2", s[14], ENDS(14), lambda: (pads(s[14], s[15], .028, 0, .5), shy(T_["shy2"], s[15], TRN, .17, .1), [M(I.celesta(m + 12, r_(), .4), f + 2, .035, -.4) for f, m in zip(T_["shy2"], TRN)]), .3, .3, "wide", .05)
    bd, ta = E["NEWBADGE"], E["TRYAGAIN"]
    scene("proud", s[15], bd - .1, lambda: ([M(hr(m, .4), s[15] + (bd - s[15]) * k / 8, .06 + .008 * k, .5 * (-1) ** k) for k, m in enumerate((58, 62, 65, 70, 74, 77, 82, 86))], [M(I.hand(r_(), 52), s[15] + (bd - s[15]) * k / 8, .03 + .006 * k, .2) for k in range(8)]), .05, .1, "wood", .01)
    scene("newguy", bd, ta - .3, lambda: (bloom(bd, 7, 1.15), shy(T_["new"], ta, TRN, .17, .3, .9), [M(gl(m + 12, .4), f, .035, .4) for f, m in zip(T_["new"], TRN)], wood(bd + 6, ta, .55)), .02, .2, "wood", .02)
    # ============ THE LAST LAUGH: the motif slips down, he strolls on; BEAN's tour picks up for frame 0 ============
    scene("slip", s[16], ENDS(16), lambda: shy(T_["slip"], s[17] - 1, (79, 77, 74), .15, .4, .95), .02, .5, "wood", .04)
    scene("pickup", s[17], TOTAL - .02, lambda: tour(s[17], TOTAL), .02, .05, tail=.01)
    return BUS
