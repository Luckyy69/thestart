# The music of "Never annoy a crow". TWO TUNES: THE FILE (the crows) and THE PICNIC (BEAN).
#   THE FILE: four bars of four, G minor with a bright sixth, swung, always a little too calm: a plucked bass on tiptoe, brushed clicks, a smug muted reed that never plays on the one. Worked out ONCE and laid end to end, so every round is the
#   same to the last sample; only how near we stand to it changes (GNEAR, hard at the cuts). WRONG cuts it off; after the one blink it is laid from the end of the film backwards: it runs exactly into frame 0.
#   THE PICNIC (PIC): a harmless little plucked tune without a third, so it fits over the crows' bass. It is broken off when the crumb lands on the boss's hat; it comes back in full when BEAN shares his crumbs; once more, very small, when he says sorry.
#   Over the groove: archive = a small organ and a celesta . wall = the marimba hangs pictures . walk / years = the scientists' clockwork march, one colour per season . peek = plucked tension . facade = a stab per turning head, higher each time . scream = the band answers the caws
#   nest = a lullaby . school = a march that is much too strict . gifts = a small music box, alone . bread = the grand entrance, and it struts, until WRONG: nothing.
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
CELL = 16                                                  # beats (four bars of four)
LATE = 0.0
TH = [(1, 74, .40), (1.67, 70, .30), (2, 72, .55), (3, 67, .70), (5, 76, .40), (5.67, 72, .30), (6, 74, .55), (7, 79, .70), (9, 77, .40), (9.67, 74, .30), (10, 70, .55), (11, 72, .70), (13, 69, .40), (13.67, 74, .30), (14, 66, 1.2)]      # THE FILE's tune, (beat, midi, how long)
BASS = [(0, 43, 1), (1.67, 50, .5), (2, 46, .9), (3, 43, .6), (4, 48, 1), (5.67, 55, .5), (6, 52, .9), (7, 48, .6), (8, 46, 1), (9.67, 53, .5), (10, 50, .9), (11, 46, .6), (12, 45, 1), (13.67, 52, .5), (14, 54, .9), (15, 50, .6), (15.67, 42, .6)]      # (beat, midi, weight)
CH = [(43, (58, 62, 64, 67)), (48, (58, 60, 64, 67)), (46, (58, 62, 65, 69)), (50, (60, 62, 66, 69))]      # a bar each: bass, chord
PIC = [(0, 79, .5), (.5, 84, .4), (1, 86, .5), (1.5, 81, .4), (2, 88, .5), (2.5, 86, .4), (3, 79, .5), (3.5, 84, .4), (4, 81, .5), (4.5, 74, .4), (5, 79, .9)]      # THE PICNIC
GIFT = [(0, 76, .5), (.5, 79, .5), (1, 84, .5), (1.5, 79, .5), (2, 88, .5), (2.5, 84, .5), (3, 86, .5), (3.5, 91, .9)]      # THE PRESENTS
TUNES = {"file": [(q, m) for q, m, _ in TH] + [(CELL + q, m) for q, m, _ in TH[:4]], "file bass": [(q, m) for q, m, _ in BASS] + [(CELL + q, m) for q, m, _ in BASS[:4]], "picnic": [(q, m) for q, m, _ in PIC], "gift": [(q, m) for q, m, _ in GIFT]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(groove=-17.0, hook=-15.8, archive=-20, wall=-18.5, walk=-19, mask=-20, years=-18, peek=-21, facade=-17.5, scream=-16.5, nest=-21, egg=-21, school=-18.5, chicks=-18.5, nice=-18, gifts=-18, sorry=-22, bread=-17.8, tally=-25)
GNEAR = {1: -5, 2: 0, 3: 0, 4: -3, 5: -4, 6: -3, 7: -6, 8: -1, 9: -3, 10: -3, 11: -6, 12: -3, 13: -4, 14: -2, 15: -5, 16: -6, 17: -15, 18: -15, 19: -3, 20: -4, 21: -4, 22: 0, 23: -2, 24: -1.5}      # dB, per shot: how near we stand to the groove

def times(C):
    """read by the checks of build.py too: where the music breaks off (the crumb; WRONG) and on which beat it is there again"""
    B, T, P, TOTAL = C["beats"], {}, C["beatP"], C["total"]; E_ = {q["id"]: q["f"] for q in C["events"]}
    T["stop"] = E_["WHIP"]; T["plop"], T["in"] = B["plop"], C["beatP"] * 2; T["back"] = TOTAL - P * round((TOTAL - T["stop"] - 19) / P); return T      # after the silence it is laid from the end of the film backwards, so that frame 0 is its first beat again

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
    reed = lambda m, d: lp(add(1.0 * nrm(I.clarinet(m, r_(), d)), .30 * nrm(I.mutebrass(m, r_(), d, .6, m)), .35 * nrm(I.marimba(m, r_(), .3))), 2300)
    def cell():
        key = hashlib.md5((SRC + repr((LEVEL["groove"], P))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_cell_{key}.npy")
        if os.path.exists(p): return np.load(p).astype(float)
        R[0] = rng(1951); L = ns(F(CELL * P)); x = np.zeros((2, 3 * L)); put = lambda y, b, g, pn: x.__setitem__((slice(None), slice(k := L + ns(F(b * P)), k + len(y))), x[:, k:k + len(y)] + g * pan(nrm(y), pn))
        for b, m, w in BASS: put(I.ubass(m, r_(), F(P) * .80 * w ** .5), b, .30 * w ** .6, 0); put(I.pizz(m + 12, r_(), .2), b, .05 * w, 0)
        for b in range(CELL):
            if b % 2: put(lp(I.brush(r_(), .12), 4600), b, .060, -.3); [put(I.mute(m, r_(), .14), b + .02 * j, .040, -.45 + .12 * j) for j, m in enumerate(CH[b // 4][1])]
            else: put(lp(I.swish(r_(), .16), 4200), b, .020, .3)
            put(I.rim(r_()), b + .67, .030 if b % 4 != 3 else .050, .4); put(I.hand(r_(), 50, .12), b, .030 if b % 4 else .050, .1)
        for b, m, d in TH: put(reed(m, F(d * P)), b, .17, .15)
        y = x[:, :L] + x[:, L:2 * L] + x[:, 2 * L:]; ir, w = ROOM["hall"]; z = np.tile(y, 3); z = z + w * np.stack([signal.fftconvolve(hp(z[c], 200), ir[c])[:3 * L] for c in range(2)]); z = z * 10 ** ((LEVEL["groove"] - momentary(z).max()) / 20); y = z[:, 2 * L:]; np.save(p, y.astype(np.float32)); return y
    y = cell(); i = np.arange(N); a0 = y[:, i % y.shape[1]]; a1 = y[:, (i - N) % y.shape[1]]; pl, in_, st, bk = (ns(F(T_[q])) for q in ("plop", "in", "stop", "back"))
    raw = a0 * np.interp(i, [0, pl - ns(.006), pl + ns(.012), in_ - ns(.012), in_ - ns(.002), st - ns(.012), st], [1, 1, 0, 0, 1, 1, 0]) + a1 * np.interp(i, [bk - ns(.012), bk - ns(.002)], [0, 1]) * (i > st)
    xs, ys = [], []
    for n in GNEAR: xs += [s[n] + (.3 if n > 1 else 0), s[n + 1] - .3]; ys += [GNEAR[n]] * 2
    xs, ys = [0, 2, T_["plop"], T_["in"] - .3, *xs[1:], TOTAL], [GNEAR[24], GNEAR[1], GNEAR[1], -1, -1, *ys[2:], GNEAR[24]]      # (the hook: under the picnic first, then close behind him)
    BUS["_raw"] = raw; BUS["groove"] = raw * 10 ** (signal.fftconvolve(np.pad(np.interp(i / SPF, xs, ys), ns(.03), mode="wrap"), np.ones(ns(.06) + 1) / (ns(.06) + 1), "valid")[:N] / 20)
    # ---- the other players
    pz = lambda m, d=.25: I.pizz(m, r_(), d); mr = lambda m, d=.3: I.marimba(m, r_(), d); uk = lambda m, d=.3: I.uke(m, r_(), d); hr = lambda m, d=.5: I.harp(m, r_(), d); vb = lambda m, d=.6: I.vibes(m, r_(), d, .5); gl = lambda m, d=.4: I.glock(m, r_(), d)
    ch = lambda f: CH[int(((f if f < T_["stop"] else f - TOTAL) + .3) // (4 * P)) % 4]      # the chord of the groove at frame f
    near = lambda f, n=2: round(f / P * n) * P / n    # the nearest n-th note of the groove's beat
    def grid(a, z, n=4):                              # frames of the n-th notes of the groove's own beat between a and z: (frame, position in the beat, running number)
        k = int(np.ceil(a / (P / n) - .02))
        while k * P / n < z - .4: yield k * P / n, k % n, k; k += 1
    def pads(a, z, g, up=0, bri=.6):                  # long soft chords, always those of the groove
        f = a
        while f < z - .5: nx = min(z, (np.floor((f + .3) / (4 * P)) + 1) * 4 * P); [M(I.warmpad(m + up, r_(), F(nx - f) + .06, bri, .05), f, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ch(f)[1])]; f = nx
    def bloom(f, d, g=1.0, soft=False):               # one warm chord of the whole band (soft: plucked and struck)
        lo, c = ch(f); ms = (*(m - 12 for m in c[:3]), *c, *(m + 12 for m in c[:3])); [M(I.nylon(m, r_(), .9), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]
        if soft: [M(vb(m, .9), f + .2 * i, .06 * g, (-1) ** i * .5) for i, m in enumerate(ms[3:])]; [M(I.warmpad(m, r_(), F(d), .7, .02), f, .035 * g, (-1) ** i * .6) for i, m in enumerate(ms[:7])]
        else: [M(I.toybrass(m, r_(), F(d), .9), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[3:8])]; [M(I.horn(m, r_(), F(d), .7), f, .05 * g, (-1) ** i * -.4) for i, m in enumerate(ms[:5])]
        M(I.warmbass(lo, r_(), F(d)), f, .20 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)
    E_ = E; roll_ = lambda a, z, g0, g1, step=1.5: [M(I.march_snare(r_(), .09), a + k * step, g0 + (g1 - g0) * k * step / (z - a), .2 * (-1) ** k) for k in range(int((z - a) / step))]
    def picnic(o, a, z, g=1.0, q=1.0, up=0, glk=.5): [(M(add(1.0 * nrm(uk(m + up, .35)), .6 * nrm(pz(m + up, .25)), glk * nrm(gl(m + up, .35))), o + b * P * q, .17 * g, .15), M(mr(m - 12 + up, .25), o + b * P * q, .05 * g, -.3)) for b, m, d in PIC if a - .2 <= o + b * P * q < z - 1]
    # ============ THE PICNIC, and a crumb ============
    def hook():
        picnic(0, 0, T_["plop"], 1.1, .5)
        for k in range(5): M(I.shaker(r_(), .05), 3 * k, .035, -.5); [M(uk(m, .2), 3 * k, .035, .5) for m in ((67, 74) if k % 2 else (62, 69))]
    scene("hook", 0, T_["plop"] + .2, hook, .02, .2, "dry", .01)
    # ============ THE ARCHIVE: a small organ that is very sure of itself; the marimba hangs pictures ============
    scene("archive", s[2], ENDS(2), lambda: ([M(I.organ(m, r_(), .16, .5), f, .045, (-1) ** i * .5) for f, h, k in grid(s[2], s[3], 2) if k % 4 in (1, 3) for i, m in enumerate(ch(f)[1])], [M(I.celesta(ch(f)[1][k % 4] + 24, r_(), .35), f, .035, .6 * np.sin(k)) for f, h, k in grid(s[2], E["STAMPFACE"] - 2, 2)], bloom(E["STAMPFACE"], 7, .5, True)), .05, .1, "wood", .01)
    scene("wall", s[3], ENDS(3), lambda: ([M(mr(ch(f)[1][(0, 2, 1, 3)[k % 4]] + 12 * (1 + (f > s[3] + 12)), .25), f, .08 + .002 * k % .02, .6 * (-1) ** k) for f, h, k in grid(s[3], s[4], 4)], [M(I.organ(m, r_(), .12, .6), f, .05, (-1) ** i * .5) for f, h, k in grid(s[3], s[4], 1) for i, m in enumerate(ch(f)[1])]), .05, .1, "wood", .01)
    # ============ SCIENCE: a clockwork march; the mask puffs itself up ============
    def march(a, z, g=1.0, col=None):
        for f, h, k in grid(a, z, 2):
            c = ch(f)[1]; M(I.woodblock((72, 79)[k % 2], r_(), .08), f, .06 * g, -.4); M(I.tuba(ch(f)[0] + (12 if ch(f)[0] < 43 else 0), r_(), .14), f, .10 * g) if k % 2 == 0 else [M(I.stab(m, r_(), .09, .7), f, .035 * g, (-1) ** j * .6) for j, m in enumerate(c)]
            M((col or mr)(c[(0, 2, 3, 1)[k % 4]] + 12, .25), f, .10 * g, .3)
    stp = E["STOP"]
    scene("walk", s[4], stp, lambda: march(s[4], stp), .05, .1, "wood", .01); scene("mask", s[5], ENDS(5), lambda: (roll_(s[5], E["MASKON"], .03, .07), bloom(E["MASKON"], 6, .45), [M(I.tuba(m, r_(), .25), f, .12) for f, m in ((near(E["YEAR1"] + 3), 46), (near(E["YEAR1"] + 8), 43))]), .05, .1, "hall", .01)
    wp, ten = B["wipes"], E["YEAR10"]; col = lambda f: (lambda m, d: I.glock(m, r_(), d)) if wp[0] <= f < wp[1] else (lambda m, d: I.harp(m, r_(), d)) if wp[1] <= f < wp[2] else (lambda m, d: I.nylon(m, r_(), d))
    def years():
        for f, h, k in grid(s[6], ten, 4): c = ch(f)[1]; u = (f - s[6]) / (ten - s[6]); M(col(f)(c[k % 4] + 12 + 12 * (u > .5), .3), f, .07 + .04 * u, .6 * np.sin(k)); M(I.woodblock(79 + 5 * (k % 2), r_(), .07), f, .05, -.4); M(I.tuba(ch(f)[0], r_(), .1), f, .09) if h == 0 else None
        bloom(ten, 7, .8)
    scene("years", s[6], ENDS(6), years, .05, .1, tail=.01, gain=[(s[6], .7), (ten - 1, 1.1), (ten, 1)])
    # ============ THE MASK PEEKS OUT; EVERY HEAD TURNS; THE CAWS ============
    scene("peek", s[7], ENDS(7), lambda: ([M(pz(ch(f)[1][(0, 1)[k % 2]], .16), f, .07, .3 * (-1) ** k) for f, h, k in grid(s[7], s[8], 2)], [M(I.trem(m + 12, r_(), F(s[8] - s[7]), 13), s[7], .035, (-1) ** i * .6) for i, m in enumerate(ch(s[7] + 6)[1][:3])]), .2, .1, "wood", .01, gain=[(s[7], .7), (s[8], 1.2)])
    tu = B["turns"]; scene("facade", s[8], ENDS(8), lambda: ([[M(I.stab(m + 12 * (i > 2), r_(), .12, .7 + .1 * i), f, .035 + .012 * i, (-1) ** j * .6) for j, m in enumerate(ch(f)[1][:2 + i // 2])] for i, f in enumerate(tu)], [M(I.timp(43 + 2 * i, r_(), .3), f, .07 + .02 * i) for i, f in enumerate(tu)], roll_(E["ALLSTARE"], s[9], .015, .09)), .05, .1, "hall", .01)
    def scream():
        for k, f in enumerate((E["CAW1"], E["CAWB1"])): bloom(f, 4, .7)
        for f, h, k in grid(s[9], s[11], 2): M(I.tuba(ch(f)[0] + 12 * (ch(f)[0] < 45), r_(), .14), f, .13); M(I.march_snare(r_(), .09), f, .05, -.2); M(I.march_snare(r_(), .07), f + 3, .03, .2); [M(I.stab(m, r_(), .1, 1), f + 3, .04, (-1) ** j * .6) for j, m in enumerate(ch(f)[1])]
    scene("scream", s[9], ENDS(10), scream, .02, .1, "hall", .01)
    # ============ NOT BORN YET: a lullaby; one eye; a school that is much too strict ============
    scene("nest", s[11], ENDS(11), lambda: ([M(I.mbox(ch(f)[1][(0, 2, 1, 3)[k % 4]] + 24, r_(), .6), f, .07, .5 * np.sin(k)) for f, h, k in grid(s[11], s[12], 1)], pads(s[11], s[12], .05, 0, .5)), .3, .3, "wood", .01)
    scene("egg", s[12], ENDS(12), lambda: ([M(pz(ch(f)[1][k % 3], .14), f, .07, .3 * (-1) ** k) for f, h, k in grid(E["EGGEYE"] + 2, s[13], 2)], bloom(E["NOTBORN"], 6, .6, True)), .05, .1, "wood", .01)
    def school(a, z, g=1.0):
        for f, h, k in grid(a, z, 2): M(I.march_snare(r_(), .08), f, (.07, .03)[k % 2] * g, -.2); M(I.toypiano(ch(f)[1][(0, 2, 1, 3)[k % 4]] + 12, r_(), .2), f, .08 * g, .3); M(I.tuba(ch(f)[0] + 12 * (ch(f)[0] < 45), r_(), .12), f, .09 * g) if k % 2 == 0 else None
    scene("school", s[13], ENDS(13), lambda: school(s[13], s[14]), .05, .1, "wood", .01); hz = E["HATSON"]
    scene("chicks", s[14], ENDS(14), lambda: (school(s[14], hz - 1), roll_(hz - 7, hz, .02, .06), bloom(hz, 7, .5)), .05, .1, "wood", .01)
    # ============ BE NICE: THE PICNIC in full; the presents: a music box, alone ============
    o_p = near(s[15] + 6, 1)
    def nice():
        picnic(o_p, s[15], s[17], 1.0); picnic(o_p + 5.5 * P, s[15], s[17], .9)
        for f, h, k in grid(s[15], s[17], 2): M(I.shaker(r_(), .06), f, .022 + .02 * (k % 2), -.5); [M(uk(m, .25), f, .035, .5 - .1 * j) for j, m in enumerate(ch(f)[1][1:])] if k % 2 else M(I.hand(r_(), 52, .15), f, .05)
        pads(s[15], s[17], .025)
    scene("nice", s[15], ENDS(16), nice, .2, .2, "wood", .01); o_g = P * round(s[17] / P)
    scene("gifts", s[17], ENDS(18), lambda: ([(M(I.mbox(m, r_(), 1.0), o_g + b * P, .16, .1), M(I.celesta(m - 12, r_(), .5), o_g + b * P, .04, -.3)) for b, m, d in GIFT], [M(hr(m, .8), o_g + 2 * P * k, .06, -.3 + .3 * k) for k, m in enumerate((60, 64))], pads(s[17], s[19], .02, 12, .4)), .05, .8, "wide", .02)
    # ============ SORRY: the picnic tune on tiptoe; THE SANDWICH: a grand entrance ============
    scene("sorry", s[19], ENDS(19), lambda: picnic(near(s[19] + 2, 1), s[19], s[20], 1.0, 1, -12, .15), .05, .2, "dry", .01); br = E["SANDWICH"]
    def bread():
        roll_(s[20], br, .03, .10); [M(I.toybrass(m, r_(), .12, 1), br - 8 + 2 * k, .10 + .01 * k, .2) for k, m in enumerate((62, 67, 69, 74))]; bloom(br, 6, .5)
        for f, h, k in grid(br + 3, T_["stop"], 2): M(I.tuba(ch(f)[0] + 12 * (ch(f)[0] < 45), r_(), .16), f, .13) if k % 2 == 0 else [M(I.toybrass(m, r_(), .10, .9), f, .055, (-1) ** j * .6) for j, m in enumerate(ch(f)[1])]; M(I.march_snare(r_(), .09), f, .05, -.2); M(I.march_snare(r_(), .07), f + 3, .03, .2); M(I.glock(ch(f)[1][k % 4] + 24, r_(), .25), f, .04, .5)
    scene("bread", s[20], T_["stop"], bread, .05, .12, "hall", .01, gain=[(s[20], .7), (br - 1, 1), (br, 1)])
    # ============ THE LAST LAUGH: a small dry organ up to the second stroke, which stands alone; the groove runs on into frame 0 ============
    scene("tally", s[23], ENDS(23), lambda: [M(I.organ(m, r_(), .12, .5), f, .05, (-1) ** i * .5) for f, h, k in grid(s[23], E["SECONDSTROKE"] - 1, 2) if k % 2 for i, m in enumerate(ch(f)[1])], .05, .1, "wood", .01)
    return BUS
