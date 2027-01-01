# The music of "The 3000-year-old honey". TWO PEOPLE: AN OLD GENTLEMAN and A SMALL WORKER (who turn out to be twelve).
#   THE JAR: a dignified, warm, dry theme in F major: low wooden plucks and bars, a slow sway with a limp (long-short), six chords of two beats. Worked out ONCE and laid end to end, the same to the last sample every time: he has had 3,000 years of practice.
#   THE BEE: a quick, diligent, proud little motif in quarter-beats (BEE), one small reed with a soft hum under it (never a buzz). She is alone on DAY 1, in her huge empty tank, in her whole life; with the squares on the toast eleven others join her, one by one;
#   at TWELVE the whole band is there: full, joyful, slightly too big.
#   THE GERMS: a boastful gym beat in D minor; from the first drooping muscle on every step takes longer, sits lower and is weaker; one last attempt, a long way down, GYM CLOSED.
#   TOO SWEET: the twelve only hold a soft humming chord; every disappointed bee takes her own voice out of it with one small dry sagging note (that note is in build.py). What is left is the jar, alone, and he runs straight into frame 0.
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
CELL = 12                                                  # beats (six chords of two beats)
TH = [(0, 60, 1.5), (1.5, 57, .5), (2, 58, 1.5), (3.5, 55, .5), (4, 57, 1.5), (5.5, 62, .5), (6, 60, 2), (8, 55, 1.5), (9.5, 58, .5), (10, 52, 1), (11, 55, 1)]      # THE JAR's tune, (beat, midi, how long)
BASS = [(0, 41, 1), (1.5, 48, .5), (2, 43, 1), (3.5, 50, .5), (4, 50, 1), (5.5, 45, .5), (6, 41, 1), (7.5, 48, .5), (8, 46, 1), (9.5, 43, .5), (10, 48, 1), (11, 43, .7)]      # (beat, midi, weight)
CH = [(41, (57, 60, 65)), (43, (58, 62, 67)), (50, (57, 62, 65)), (41, (57, 60, 65)), (46, (58, 62, 67)), (48, (58, 64, 67))]      # two beats each: bass, chord
BEE = [(0, 77, .22), (.25, 81, .22), (.5, 79, .22), (.75, 82, .22), (1, 84, .42), (1.5, 81, .22), (1.75, 79, .22), (2, 82, .22), (2.25, 79, .22), (2.5, 81, .22), (2.75, 77, .22), (3, 79, .42), (3.5, 84, .45)]      # THE BEE, four quick beats: two of diligence, two of pride
SIXTH = {77: 69, 79: 70, 81: 72, 82: 74, 84: 76}           # the second reed: a sixth below
GERM = [(0, 50), (.75, 57), (1, 53), (1.5, 55), (2, 50), (2.5, 48), (3, 53), (3.5, 45)]      # THE GERMS' riff, one bar
TIRED = (50, 48, 45, 45, 43)                             # ... and what is left of it when they lose their breath
DOWN = ((0, 62), (1.4, 57), (3.1, 53), (5.1, 50), (7.5, 45))      # how the last attempt ends (frames after DEFLATE)
TILES = (65, 69, 67, 72, 70, 77, 74, 72, 76, 79, 81, 84)     # the note with which each of the twelve joins (one golden square each)
SAD = (84, 81, 82, 77, 79, 74, 76, 72, 69, 70, 65, 60)       # ... and the one with which she gives up
FC = (41, (57, 60, 65, 69)); DM = (50, (57, 62, 65, 69))
TUNES = {"jar": [(q, m) for q, m, _ in TH] + [(12 + q, m) for q, m, _ in TH[:4]], "jar bass": [(q, m) for q, m, _ in BASS] + [(12 + q, m) for q, m, _ in BASS[:4]], "bee": [(q, m) for q, m, _ in BEE] + [(4 + q, m) for q, m, _ in BEE[:4]], "second reed": [(q, SIXTH[m]) for q, m, _ in BEE], "germs": GERM + [(4 + q, m) for q, m in GERM[:4]], "germs give up": list(DOWN), "twelve join": list(enumerate(TILES)), "twelve give up": list(enumerate(SAD))}

def hum(m, r, d, a=.035):
    """a bee, heard kindly: a round steady tone (four soft overtones, nothing above 1.6 kHz) that shivers a little, nine times a second; no rasp, no insect"""
    t = tt(d); f = I.m2f(m); y = sum(g * np.sin(2 * np.pi * k * f * t + r.uniform(0, 6)) for k, g in ((1, 1), (2, .42), (3, .16), (4, .05)) if k * f < 1600); return fades(y * (1 - .22 * (.5 - .5 * np.cos(2 * np.pi * 9 * t))), min(a, d * .3), min(.06, d * .3))
# THE TWELVE: who plays what (every bee has her own instrument, and keeps it)
def voice(k, m, r, d):
    f = (lambda: I.clarinet(m, r, d), lambda: I.pizz(m, r, max(d, .2)), lambda: I.xylo(m, r, .25), lambda: I.toybrass(m, r, d, .8), lambda: I.marimba(m, r, .3), lambda: I.organ(m, r, d, .6), lambda: I.uke(m, r, .3), lambda: I.horn(m, r, d, .7), lambda: I.glock(m, r, .35), lambda: I.accordion(m, r, d, .8), lambda: I.musicbox(m, r, .35), lambda: I.woodflute(m, r, d))[k]
    return nrm(f())
def sag(x, semis=-5.0, wait=.25):
    """the same note, but the air goes out of it"""
    n = len(x); u = np.arange(n) / n; sp = 2 ** (semis * np.clip((u - wait) / (1 - wait), 0, 1) ** 1.3 / 12); return np.interp(np.concatenate([[0], np.cumsum(sp)[:-1]]), np.arange(n), x)

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(groove=-16.8, hook=-17.5, years=-17, eat=-18.5, bad=-17.5, desert=-15.5, gym=-17.5, trot=-29, day1=-17.0, tank=-21, life=-17, party=-18, spoon=-17, toast=-18.5, tiles=-16, twelve=-13.2, said=-22, humming=-31.5, pickup=-22)
GNEAR = {1: 0, 2: -3, 3: 0, 4: -2, 5: -70, 6: -70, 7: -70, 8: -70, 9: -70, 10: -70, 11: 0, 12: -70, 13: -70, 14: -70, 15: -6, 16: -9.5, 17: -6}      # dB, per shot: how near we stand to the jar

def times(C):
    """read by the checks of build.py too"""
    s = {q["id"]: q["a"] for q in C["shots"]}; return {"switch": s[13]}      # up to here the jar is laid from frame 0 on, from here on backwards from the end of the film, so that frame 0 is his first beat again (he is silent where the two meet)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True); E = {}; [E.setdefault(q["id"], q["f"]) for q in C["events"]]
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"hall": (make_ir(.7, 4061, hf=1.0), .09), "wide": (make_ir(2.2, 4067, hf=.8, pre=.02), .24), "wood": (make_ir(.9, 4079, hf=.9, pre=.010), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="hall", tail=.02, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3], C["sweet"]["SMILESDROP"] if name in ("tiles", "twelve", "humming") else 0))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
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
    # ============ THE JAR: one round, closed in itself, laid end to end ============
    def cell():
        key = hashlib.md5((SRC + repr((LEVEL["groove"], P))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_cell_{key}.npy")
        if os.path.exists(p): return np.load(p).astype(float)
        R[0] = rng(3000); L = ns(F(CELL * P)); x = np.zeros((2, 3 * L)); put = lambda y, b, g, pn: x.__setitem__((slice(None), slice(k := L + ns(F(b * P)), k + len(y))), x[:, k:k + len(y)] + g * pan(nrm(y), pn))
        for b, m, w in BASS: put(I.ubass(m, r_(), F(P) * 1.5 * w), b, .26 * w ** .5, -.05); put(I.woodbox(m + 12, r_(), .3), b, .07 * w, -.1)
        for i, (_, c) in enumerate(CH):
            [put(I.nylon(m, r_(), .45, .5), 2 * i + 1 + .03 * j, .060, -.45 + .15 * j) for j, m in enumerate(c)]; [put(I.nylon(m, r_(), .25, .5), 2 * i + 1.5 + .02 * j, .032, -.45 + .15 * j) for j, m in enumerate(c[1:])]
            put(I.hand(r_(), 47, .22), 2 * i + 1, .050, .3); put(lp(I.brush(r_(), .12), 3800), 2 * i + 1.5, .030, .4); put(I.hoof(62, r_()), 2 * i, .030, -.4)
        for b, m, d in TH: put(add(1.0 * nrm(I.nylon(m, r_(), F(d * P) * .9 + .15, .45)), .85 * nrm(I.marimba(m, r_(), .5)), .45 * nrm(I.mellow(m, r_(), F(d * P) * .95)), .30 * nrm(I.woodbox(m + 12, r_(), .25))), b, .25, .12)
        y = x[:, :L] + x[:, L:2 * L] + x[:, 2 * L:]; ir, w = ROOM["wood"]; z = np.tile(y, 3); z = z + .5 * w * np.stack([signal.fftconvolve(hp(z[c], 200), ir[c])[:3 * L] for c in range(2)]); z = z * 10 ** ((LEVEL["groove"] - momentary(z).max()) / 20); y = z[:, 2 * L:]; np.save(p, y.astype(np.float32)); return y
    y = cell(); i = np.arange(N); sw = ns(F(T_["switch"])); raw = np.where(i < sw, y[:, i % y.shape[1]], y[:, (i - N) % y.shape[1]])
    xs, ys = [], []
    for n in GNEAR: xs += [s[n] + (.3 if n > 1 else 0), s[n + 1] - .3]; ys += [GNEAR[n]] * 2
    ys[-1] = GNEAR[17]; xs += [TOTAL]; ys += [GNEAR[1]]; BUS["_raw"] = raw; BUS["groove"] = raw * 10 ** (signal.fftconvolve(np.pad(np.interp(i / SPF, xs, ys), ns(.03), mode="wrap"), np.ones(ns(.06) + 1) / (ns(.06) + 1), "valid")[:N] / 20) * np.interp(i, [sw - ns(.05), sw - ns(.02), sw + ns(.02), sw + ns(.05)], [1, 0, 0, 1])
    # ---- the players
    pz = lambda m, d=.25: I.pizz(m, r_(), d); mr = lambda m, d=.3: I.marimba(m, r_(), d); uk = lambda m, d=.3: I.uke(m, r_(), d); hr = lambda m, d=.5: I.harp(m, r_(), d); vb = lambda m, d=.6: I.vibes(m, r_(), d, .5)
    ch = lambda f: CH[int(((f if f < T_["switch"] else f - TOTAL) + .3) // (2 * P)) % 6]      # the jar's chord at frame f
    near = lambda f, n=2: round(f / P * n) * P / n    # the nearest n-th note of the beat
    def grid(a, z, n=4, o=0):                         # frames of the n-th notes of the beat counted from o, between a and z: (frame, position in the beat, running number)
        k = int(np.ceil((a - o) / (P / n) - .02))
        while o + k * P / n < z - .4: yield o + k * P / n, k % n, k; k += 1
    def pads(a, z, g, bri=.6):                        # long soft chords, always those of the jar
        f = a
        while f < z - .5: nx = min(z, (np.floor((f + .3) / (2 * P)) + 1) * 2 * P); [M(I.warmpad(m, r_(), F(nx - f) + .06, bri, .05), f, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ch(f)[1])]; f = nx
    def bloom(f, d, g=1.0, soft=False, c=None):       # one warm chord of everybody (soft: plucked and struck only)
        lo, c = c or ch(f); ms = (*(m - 12 for m in c[1:]), *c, *(m + 12 for m in c)); [M(I.nylon(m, r_(), .9), f + .14 * i, .085 * g, (-1) ** i * .6) for i, m in enumerate(ms)]
        if soft: [M(vb(m, .9), f + .2 * i, .06 * g, (-1) ** i * .5) for i, m in enumerate(ms[2:])]; [M(I.warmpad(m, r_(), F(d), .7, .02), f, .035 * g, (-1) ** i * .6) for i, m in enumerate(ms[:7])]
        else: [M(I.toybrass(m, r_(), F(d), .9), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[2:8])]; [M(I.horn(m, r_(), F(d), .7), f, .05 * g, (-1) ** i * -.4) for i, m in enumerate(ms[:5])]
        M(I.warmbass(lo, r_(), F(d)), f, .20 * g); M(I.timp(lo if lo >= 43 else lo + 12, r_(), .7), f, .16 * g); M(I.taiko(r_(), 41, .5, .5), f, .12 * g)
    def reed(m, d, g, f, p=0.0): M(add(1.0 * nrm(I.clarinet(m, r_(), d)), .55 * nrm(pz(m, .2)), .25 * nrm(I.xylo(m, r_(), .15))), f, g, p)      # the bee herself
    def bee(o, a, z, g=1.0, q=1.0, up=0, play=None, notes=BEE):      # her motif from o on, only what falls between a and z
        for rep in range(20):
            for b, m, d in notes:
                f = o + (rep * 4 + b) * P * q
                if a - .2 <= f < z - 1: (play or reed)(m + up, min(F(d * P * q), F(z - f)), .17 * g, f)
    def legs(a, z, g=1.0, o=0, c=None):               # quick small accompaniment: bass, off-beats, a shaker
        for f, h, k in grid(a, z, 4, o):
            lo, cc = c or ch(f); M(I.shaker(r_(), .06), f, (.030, .014, .024, .018)[h] * g, -.6)
            if h == 0: M(I.ubass(lo if k % 8 == 0 else lo + 7, r_(), .22), f, .13 * g); M(I.kick(r_(), .15), f, .05 * g)
            if h == 2: [M(uk(m, .18), f + .05 * j, .050 * g, .45 - .2 * j) for j, m in enumerate(cc)]; M(I.brush(r_(), .1), f, .04 * g, .3)
    roll_ = lambda a, z, g0, g1, step=1.5: [M(I.march_snare(r_(), .09), a + k * step, g0 + (g1 - g0) * k * step / (z - a), .2 * (-1) ** k) for k in range(int((z - a) / step))]
    # ============ THE HOOK: he opens his eyes: one warm chord, and off he sways ============
    scene("hook", 0, ENDS(1), lambda: (bloom(0, 8, .5, True), legs(0, s[2], .8), [M(hr(m, .4), .4 + .8 * k, .06, .6 * (-1) ** k) for k, m in enumerate((65, 69, 72, 77, 81))]), .01, .1, "wood", .01)
    # ============ 3,000 YEARS: day, night, day: the same little wheel, higher and quicker, to the full number ============
    c0, fu = B["count0"], E["3000YEARS"]
    def years():
        f, k = s[2], 0
        while f < fu - .7: u = (f - s[2]) / (fu - s[2]); c = ch(f)[1]; M(hr(c[k % 3] + (12 if u < .5 else 24), .25), f, .06 + .05 * u, .7 * np.sin(k * .8)); M(I.celesta(c[(k + 1) % 3] + 24, r_(), .2), f, .025 + .02 * u, -.5); f += 2.4 - 1.1 * u; k += 1
        pads(s[2], fu, .035); roll_(fu - 12, fu, .01, .06); bloom(fu, 6, .75)
    scene("years", s[2], ENDS(2), years, .1, .1, "hall", .01, gain=[(s[2], .6), (fu - 1, 1), (fu, 1.1)])
    scene("eat", s[3], ENDS(3), lambda: (legs(s[3], s[4], 1.0), pads(s[3], s[4], .03), bloom(E["PLATE"], 5, .45, True)), .05, .1, "wood", .01)
    sh = E["SHINE"]
    def bad():
        for k, q in enumerate(B["poof"]): [M(sag(nrm(I.accordion(m - 2 * k, r_(), .32, .6)), -3), q, .05, (-.6, 0, .6)[k]) for m in (60, 65, 69)]; M(pz(41, .3), q, .10)
        [M(I.trem(m, r_(), F(sh - s[4]), 12), s[4], .022, (-1) ** i * .6) for i, m in enumerate((65, 69))]; bloom(sh, 9, 1.0); [M(I.celesta(m, r_(), .6), sh + 1 + 1.2 * k, .05, .6 * (-1) ** k) for k, m in enumerate((77, 81, 84, 89))]; legs(sh + 6, s[5], .8)
    scene("bad", s[4], ENDS(4), bad, .05, .1, "wood", .01, gain=[(s[4], .7), (sh - 1, .7), (sh, 1)])
    # ============ THE GYM BEAT: boastful ... and it loses its breath ============
    dr, wa = B["droop"], E["0WATER"]
    def puffed(f, q, h, lv, sg=0.0):                  # one quarter-beat of it: h = semitones lower, lv = how strong, sg = how much every note sags
        bar = q % 16 / 4; stamp_ = q % (2 if h else 4) == 0      # (out of breath: one tired note for every step)
        clap = q % 8 == 4
        for b, m in GERM:
            if (abs(b - bar) < .01 if not h else b == 0):
                if h: m = TIRED[min(len(TIRED) - 1, int(h))]
                x = add(nrm(I.tuba(m, r_(), .20)), .7 * nrm(I.toybrass(m, r_(), .17, .9)), .5 * nrm(I.sbass(m, r_(), .16))); M(x if not h else sag(x, -sg), f, .22 * lv, 0)
        if stamp_: M(I.kick(r_(), .22), f, .20 * lv); M(I.taiko(r_(), 41, .3, .6), f, .12 * lv)
        if clap: M(I.brush(r_(), .13), f, .13 * lv, .15); M(I.hand(r_(), 55, .14), f, .10 * lv, -.15)
        if q % 2 == 0: M(I.ehat(r_()), f, .028 * lv, .4)
        if q % 4 == 2 and lv > .6: [M(I.stab(m, r_(), .09, .8), f, .045 * lv, (-1) ** j * .6) for j, m in enumerate(DM[1])]
    def desert():
        f, q = s[5], 0
        while f < s[6] - 1.5:
            t_ = max(0, f - dr[0]) / (s[6] - dr[0]); puffed(f, q, 5 * t_ ** .8, 1 if not t_ else .62 - .40 * t_, 4 * t_); f += 3 * (1 + 1.5 * t_); q += 1
    scene("desert", s[5], ENDS(5), desert, .02, .15, "dry", .01, gain=[(wa - 1.2, 1), (wa - .6, .12), (wa + 4, .12), (wa + 5, 1)])      # (0 WATER: even the beat stops to read it)
    pu, po, cl = E["PUMPUP"], E["DEFLATE"], E["GYMCLOSED"]
    def gym():
        f, k = pu, 0
        while f < po - 1: u = (f - pu) / (po - pu); m = (50, 53, 57)[k % 3] + (0, 2, 5, 7)[min(3, int(u * 4))]; M(add(nrm(I.tuba(m, r_(), .15)), .8 * nrm(I.toybrass(m, r_(), .12, 1))), f, .09 + .10 * u, .2 * (-1) ** k); M(I.hand(r_(), 48 + 10 * u), f, .05 + .05 * u, -.2); f += 3.4 - 1.5 * u; k += 1
        [M(I.trem(m, r_(), F(po - pu), 13), pu, .035, (-1) ** i * .6) for i, m in enumerate((57, 62, 65))]; roll_(po - 10, po, .02, .07)
        for k, (q, m) in enumerate(DOWN): M(sag(add(nrm(I.tuba(m, r_(), F(2.2))), .8 * nrm(I.toybrass(m, r_(), F(2.2), .9 - .1 * k)), .4 * nrm(hum(m + 12, r_(), F(2.2)))), -3 - .6 * k), po + q, .20 - .025 * k, .3 * (-1) ** k)
    scene("gym", s[6], cl - .1, gym, .1, .2, "dry", .01, gain=[(s[6], .7), (pu + 4, .7), (po - 1, 1.1), (po, 1), (cl, .8)])
    scene("trot", cl + 2.5, ENDS(6), lambda: [(M(pz(m, .15), f, .06, -.2 - .1 * k), M(I.woodblock(79 - 3 * (k % 2), r_(), .05), f, .03, -.3)) for k, (f, m) in enumerate(zip(np.arange(cl + 3, s[7] - .5, 1.9), (50, 57, 50, 55, 50, 53)))], .02, .3, "wood", .01)      # four tiny feet go home
    # ============ ONE BEE ============
    scene("day1", s[7], ENDS(7), lambda: (bee(s[7], s[7], s[8], 1.0), M(hum(65, r_(), F(s[8] - s[7])), s[7], .050, -.1), M(hum(72, r_(), F(s[8] - s[7])), s[7], .024, .2), legs(s[7], s[8], .8, s[7], FC), M(I.timp(53, r_(), .4), E["DAY1"], .09)), .02, .1, "wood", .01)
    li, em = E["TINYTILE"], E["looksupatfull"]
    def tank():                                       # so little, in such a big room
        M(hum(65, r_(), F(em - s[8])), s[8], .05, -.5); [M(pz(m, .2), s[8] + 3 * k, .08, -.5) for k, m in enumerate((77, 81, 79, 82))]
        bee(li + 2, li + 2, em, .55, 1.0, 0, lambda m, d, g, f: M(I.musicbox(m, r_(), .3), f, g, -.3)); [M(I.warmpad(m, r_(), F(s[9] - em), .35, .12), em, .05, p) for m, p in ((41, 0), (53, -.7), (60, .7), (69, -.4))]; M(I.timp(53, r_(), .8), em, .10)
    scene("tank", s[8], ENDS(8), tank, .05, .2, "wide", .02)
    # ============ HER WHOLE LIFE: the same motif, morning, noon, evening, without a breath; a small party ============
    st, re_ = E["STOP"], E["RETIRED"]
    def life():
        n = int((st - s[9]) / 1.6)
        for k in range(n): b, m, _ = BEE[k % 7]; u = k / n; reed(m + (0, 0, 5)[min(2, int(3 * u))] - (12 if u > .8 else 0), .09, .13 + .02 * u, s[9] + 1.6 * k, .6 * np.sin(k)); M(I.woodblock(84 if k % 2 else 79, r_(), .05), s[9] + 1.6 * k, .035, -.4)
        for k in range(4): M(I.ubass((41, 48, 45, 48)[k], r_(), .15), s[9] + 4 * k, .13); M(I.kick(r_(), .12), s[9] + 4 * k, .05)
        M(pz(53, .3), st, .12); M(hum(60, r_(), .15), st, .06)
    scene("life", s[9], re_ - .1, life, .02, .2, "wood", .01)
    scene("party", re_, ENDS(9), lambda: (bloom(re_, 9, .8, True, FC), bee(re_ + 2, re_ + 2, s[10], .6, .75, 0, lambda m, d, g, f: M(I.musicbox(m, r_(), .4), f, g, .1)), M(hum(53, r_(), F(9)), re_ + 3, .05)), .02, .2, "wood", .01)
    # ============ THE SPOON: a very long way down for very little ============
    ti, l1 = E["TIP"], E["1LIFE"]
    def spoon():
        n = 9; [M(hr(m, .4), s[10] + 1 + (ti - s[10] - 2) * (k / n) ** .8, .07, .5 * (-1) ** k) for k, m in enumerate((89, 86, 84, 81, 79, 77, 74, 72, 69))]; [M(I.trem(m, r_(), F(ti - s[10]), 12), s[10], .03, (-1) ** i * .6) for i, m in enumerate((65, 69, 72))]
        bloom(ti, 12, 1.0, False, FC); bee(ti + 4, ti + 4, l1 + 14, .75, 1.0); legs(ti + 4, E["wobbles"], .7, ti + 4, FC); M(hum(65, r_(), F(s[11] - ti - 4)), ti + 4, .04, .4); legs(E["wobbles"], s[11], .6, ti + 4, FC); pads(E["wobbles"] - 2, s[11], .03); [M(pz((77, 76)[k % 2], .12), E["wobbles"] + 1.3 * k, .06 - .004 * k, .3) for k in range(8)]
    scene("spoon", s[10], ENDS(10), spoon, .1, .2, "hall", .01, gain=[(s[10], 1), (ti - 1, 1.2), (ti, 1)])
    # ============ BREAKFAST: the jar's theme, near and warm; the squares on the toast: the twelve join, one by one ============
    scene("toast", s[11], ENDS(11), lambda: (legs(s[11], s[12], .8), pads(s[11], s[12], .035), bloom(E["TOAST"], 8, .6, True), M(hum(65, r_(), F(s[12] - s[11])), s[11], .03, .4)), .1, .1, "wood", .01)
    px_ = [None] * 12
    for q in C["sweet"]["SMILESDROP"]: px_[q["bee"]] = .8 * q["pan"]
    tv = E["TWELVERISE"]; tl = C["tiles"]["TILES"]
    PART = [[(b, m) for b, m, _ in BEE], [(.5 * k, m) for k, m in enumerate((53, 60, 57, 60, 53, 60, 52, 48))], [(b, m + 12 if m < 82 else m) for b, m, _ in BEE], [(b, SIXTH[m]) for b, m, _ in BEE], [(.25 * k, (65, 69, 72, 69)[k % 4] if k < 12 else (64, 67, 70, 67)[k % 4]) for k in range(16)], [(.5 + k, m) for k, m in enumerate((72, 72, 74, 70))], [(.5 + k, m) for k, m in enumerate((65, 65, 65, 64))], [(0, 60), (1, 65), (2, 62), (3, 64)], [(1.5, 89), (1.75, 91), (3.25, 88), (3.5, 91)], [(0, 69), (2, 70), (3, 67)], [(1, 96), (2.5, 93), (3.5, 91)], [(b, m) for b, m, _ in BEE[4:]]]      # what each of them plays, four beats
    GP = (.15, .12, .07, .12, .07, .05, .07, .09, .045, .05, .04, .07)
    def band(o, a, z, who, g=1.0):                    # the twelve, each in her place on the stand
        for k in who:
            for bar in range(6):
                for i, (b, m) in enumerate(PART[k]):
                    f = o + (4 * bar + b) * P; nx = (PART[k][i + 1][0] if i + 1 < len(PART[k]) else 4) - b
                    if a(k) - .2 <= f < z - 1: M(voice(k, m, r_(), min(F(nx * P) * .9, F(z - f))), f, GP[k] * g, px_[k])
    def tiles():
        band(tv - 4 * P, lambda k: tl[k] + .5, tv, range(12), 1.0); roll_(tv - 15, tv, .01, .07); [M(I.ubass(m, r_(), .2), f, .13) for f, m in zip(np.arange(tv - 2 * P, tv - 1, 6), (41, 45, 46, 48))]; [M(hum(m, r_(), F(tv - tl[3 * i])), tl[3 * i], .025, p) for i, (m, p) in enumerate(((60, -.5), (65, .5), (69, -.3), (72, .3)))]
    scene("tiles", s[12], ENDS(12), tiles, .05, .1, "wood", .01, gain=[(s[12], .6), (tv, 1.1)])
    def twelve():                                     # everybody at once, and far too proud
        band(tv, lambda k: tv, s[14], range(12), 1.0); bloom(tv, 6, .8, False, FC); [M(hum(m, r_(), F(s[14] - tv)), tv, .03, p) for m, p in ((60, -.7), (65, .7), (69, -.4), (72, .4))]
        for f, h, k in grid(tv, s[14], 4, tv):
            M(I.march_snare(r_(), .10), f, (.050, .020, .045, .026)[h], -.3); M(I.ehat(r_()), f, .014, .5)
            if h == 0: M(I.tuba((41, 48)[k // 4 % 2] + 0, r_(), .2), f, .15); M(I.kick(r_(), .2), f, .13); M(I.timp(53 if k // 4 % 2 == 0 else 48, r_(), .3), f, .07)
            if h == 2: [M(I.stab(m + 12, r_(), .10, .8), f, .030, (-1) ** j * .7) for j, m in enumerate(FC[1])]; M(I.brush(r_(), .1), f, .06, .3)
    scene("twelve", tv, ENDS(13), twelve, .02, .1, "hall", .01)
    # ============ AND YOU SAID: the band has stopped in the middle; one nervous plucked note ============
    scene("said", s[14], ENDS(14), lambda: [M(pz((72, 71)[k % 2], .12), f, .05 + .02 * (k % 2), .2 * (-1) ** k) for k, f in enumerate(np.arange(E["CAUGHT"] + 2, s[15] - 2, 3))], .1, .3, "dry", .01)
    # ============ TOO SWEET: twelve hum one chord; each takes her voice out of it ============
    def humming():
        for q, m in zip(C["sweet"]["SMILESDROP"], (77, 72, 69, 65, 72, 60, 69, 65, 57, 60, 53, 53)): M(hum(m, r_(), F(q["f"] + .8 - s[15]), .05), s[15], .05, px_[q["bee"]])
    scene("humming", s[15], C["sweet"]["SMILESDROP"][-1]["f"] + 1.5, humming, .6, .5, "dry", .01)
    scene("pickup", TOTAL - 7, TOTAL - .02, lambda: [M(hr(m, .2), TOTAL - 6.5 + 1.25 * k, .05 + .008 * k, .5 * (-1) ** k) for k, m in enumerate((60, 64, 67, 70, 72))], .05, .05, "wood", .01)
    return BUS
