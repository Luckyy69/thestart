# The music of "Your train isn't moving": music that BELIEVES it is travelling. G major, 150 BPM: rail clicks and a brush, a plucked bass, warm synth accordion chords, a small bell melody (THE THEME below).
#   the hook: full speed from the very first sample . the last carriage is gone: the whole band slides down and is dead; station air . the OTHER train has a rhythm of its own that leaves to the right
#   why did you FEEL it: a queasy chord that leans exactly as far as BEAN does (live from the picture) . in the head: THE TOY: the same theme on a music box, driven by the painted rollers (its speed is their speed)
#   the inner ear: the theme asleep, four times slower . the eyes WIN: a short fanfare . arrived!: three proud notes and nothing . WITHOUT YOU: the band in full glory, then it runs off into the distance
#   the beach: the theme on a small guitar for a breath . the train starts again: everything is pulled up to speed, straight into frame 0.
# THE GRID: 552 frames = 46 beats of 12 frames; every scene is pinned to the beats of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 79), (.5, 83), (1, 81), (1.5, 76), (2, 78), (3, 74), (3.5, 76), (4, 79), (4.5, 84), (5, 83), (6, 86), (7, 81), (7.5, 78)]      # THE THEME, (beat, midi)
T8 = (79, 83, 81, 76, 78, 81, 74, 76, 79, 86, 83, 79, 84, 76, 81, 78)      # the same in even steps, for the toy
FAN = [(0, 71), (3, 74), (6, 76), (9, 72), (12, 79)]       # the eyes WIN, (frame, midi)
CH = [(43, (59, 62, 67)), (50, (57, 62, 66)), (52, (59, 64, 67)), (48, (60, 64, 67))]
OTHER = (62, 65, 69, 65, 63, 67, 70, 67)                   # the other train: another key, another gait
TUNES = {"theme": TH + [(8 + q, m) for q, m in TH[:6]], "toy": [(k, m) for k, m in enumerate(T8 * 2)], "fanfare": FAN, "eyes win, theme": FAN + TH[:6], "the other train": [(k, m) for k, m in enumerate(OTHER * 2)]}

def toysteps(C):
    """the toy is driven by the painted rollers: one step of the tune takes 6 frames when the drum stands nearly still, 3 at its full speed -> frames, over the whole run"""
    v, B = C["frames"]["rollV"], C["beats"]; f, o = float(B["rollStart"]), []
    while f < C["shots"][7]["a"] - .5: o.append(round(f, 3)); f += float(np.interp(v[int(f)], [0, .05, .11], [6, 5, 3]))
    return o

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, brake=-17, other=-18, sway=-21.5, dive=-27, cab=-20, cab2=-19.5, toy=-16.5, sleep=-27, hush=-30, tiptoe=-24, drop=-17, fanfare=-16.5, arrived=-17.5, rattle=-19, launch=-15, glory=-9.5, far=-17, beach=-20.5, pickup=-19)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"train": (make_ir(.35, 919, hf=1.2), .08), "hall": (make_ir(1.9, 927, hf=.8, pre=.02), .17), "blue": (make_ir(2.2, 933, hf=.7, pre=.03), .22), "box": (make_ir(.28, 913, hf=1.3), .10), "land": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="train", tail=1.2, low=None, live=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens or shuts; live = tables of the picture it follows
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, live, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    ub = lambda m, d=.3: I.ubass(m, r_(), d); ac = lambda m, d, br=1.0: I.accordion(m, r_(), d, br); mb = lambda m, d=.5: I.mbox(m, r_(), d)
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bell(m, d=.6): return add(nrm(I.celesta(m, r_(), d)), .6 * nrm(I.glock(m, r_(), d)), .35 * nrm(I.gbell(m - 12, r_(), d)))
    def wheels(a, z, g=1.0, e=3.0, k0=0):             # the train under the floor: ta-tam, ta-tam: a brush in even strokes, two soft clicks on every joint of the rails
        k = 0
        while a + k * e < z - .5:
            f = a + k * e; j = (k + k0) % 4; M(I.brush(r_()), f, .105 * g * (1.5, .75, 1.2, .85)[j], .25 * (-1) ** k)
            if j in (0, 1): M(I.rail(r_(), (-3, 2)[j]), f - (0 if j == 0 else .8), .12 * g * (1, .75)[j], (-.35, .35)[j])
            if j == 2: M(I.rim(r_()), f, .030 * g, .4)
            k += 1
    def band(a, z, g=1.0, k0=0, gk=lambda f: 1.0, px=0.0, big=0.0):      # THE TRAVELLING BAND
        k = 0
        while a + k * P < z - .5:
            lo, ch = CH[((k + k0) // 2) % 4]; f = a + k * P; q = g * gk(f); M(ub(lo, .28), f, .24 * q, px * .4); M(I.dbass(lo, r_(), .25), f, .08 * q, px * .4)
            if f + P / 2 < z - .5: M(ub(lo - 5 if lo > 45 else lo + 7, .22), f + P / 2, .17 * q, px * .4); [M(ac(m, F(P * .30)), f + P / 2, .062 * q, np.clip(p + px, -.9, .9)) for m, p in zip(ch, (-.5, .1, .5))]
            [M(ac(m, F(P * .42), .8), f, .034 * q, np.clip(p + px, -.9, .9)) for m, p in zip(ch, (.5, -.1, -.5))]
            if f + .75 * P < z - .5: M(ac(ch[2], F(P * .2)), f + .75 * P, .045 * q, .3)
            if big: [M(I.toybrass(m, r_(), F(P * .8), .9), f, .045 * big * q, p) for m, p in zip(ch, (-.6, .6, 0))]; M(I.timp(lo, r_(), .4), f, .13 * big * q); M(I.march_snare(r_()), f + P / 2, .06 * big * q, -.2) if f + P / 2 < z - .5 else None
            k += 1
        k = 0
        while a + k * P < z - .5: wheels(a + k * P, min(z, a + (k + 1) * P), g * gk(a + k * P)); k += 1
    def theme(a, z, g=.10, p=.2, tr=0, b0=0.0, voice=None, gk=lambda f: 1.0):
        for (q, m), nx in zip(TH, [q for q, _ in TH[1:]] + [8]):
            f = a + (q - b0) * P
            if b0 <= q and f < z - 1: M((voice or (lambda m, d: bell(m, .55)))(m + tr, F(min((nx - q) * P, z - f))), f, g * gk(f), p)
    s = {q["id"]: q["a"] for q in C["shots"]}; harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    def bent(ms, f0, f1, dm, g, kinds=("str", "clar", "str")):      # a chord whose pitch follows dm(frames)
        n = ns(F(f1 - f0)); fr = f0 + np.arange(n) / SPF; [M(I.bend(m + dm(fr), r_(), kinds[i % 3]), f0, g, (-.5, .5, 0, .3)[i % 4]) for i, m in enumerate(ms)]
    # ============ the hook: it rushes along ... and stops dead ============
    st = B["stop"]
    scene("hook", 0, st, lambda: (band(0, st), theme(0, st, .125), theme(0, st, .035, -.3, -12, 0, lambda m, d: ac(m, d))), .02, .15, "train", .01)
    scene("brake", st, B["isnt"], lambda: bent((67, 71, 64, 52), st, B["isnt"], lambda fr: -17 * np.clip((fr - st) / (B["isnt"] - st), 0, 1) ** .8, .08), .05, 1.2, "dry", .01)
    # ============ the other train; the queasy chord ============
    a3, z3 = s[3], s[4]
    def other():
        T3 = B["tail3"]; f, k = float(a3), 0
        while f < z3 - 1:
            u = (f - a3) / (z3 - a3); g = np.interp(f, [a3, a3 + 6, T3, T3 + 7, z3 - 2], [.7, 1, .8, .2, .01]); p = float(np.interp(f, [a3, T3, T3 + 5], [-.8, .55, .85])); M(I.rail(r_(), (5, 9, 5)[k % 3]), f, .10 * g, p); M(I.mute(OTHER[k % 8], r_(), .14), f, .11 * g, p); M(I.mute(OTHER[k % 8] - 12, r_(), .14), f, .05 * g, p)
            if k % 4 == 0: M(ub((50, 51)[k // 4 % 2], .25), f, .17 * g, p * .6)
            f += 4; k += 1
    scene("other", a3, z3, other, .3, 1, "hall", .3, [(0, 6000), (.45, 5000), (1, 700)])
    a4, z4 = s[4], B["dive"]; sway = T_["beanSway"][a4:z4 + 1]
    scene("sway", a4, z4, lambda: (bent((55, 62, 66, 71), a4, z4, lambda fr: 13 * np.interp(fr - a4, np.arange(len(sway)), sway), .07, ("clar", "str", "clar")), [M(I.pizz(m, r_(), .3), f, .09, p) for f, m, p in zip(B["sway"], (47, 53, 48), (.4, -.4, .4))]), .5, .4, "train", .05, None, sway)
    scene("dive", z4, s[5], lambda: (harp((55, 59, 62, 66, 67, 71, 74, 78, 79, 83, 86, 90), z4, s[5], .06), bent((55, 62), z4, s[5], lambda fr: 12 * ((fr - z4) / (s[5] - z4)) ** 1.5, .05)), .1, .5, "blue", .04)
    # ============ in the head: THE TOY ============
    def toy(fs, z, g=1.0, j0=0, low=1.0):
        for j, (f, nx) in enumerate(zip(fs, [*fs[1:], z])):
            if f >= z - .5: break
            k = j + j0; M(mb(T8[k % 16], .45), f, .13 * g, .3 * (-1) ** k); M(I.woodblock(79 if k % 2 else 74, r_()), f, .030 * g, -.3); M(I.rail(r_(), 14), f, .035 * g, .3)
            if k % 2 == 0: lo, ch = CH[k // 4 % 4]; M(I.pizz(lo if k % 4 == 0 else ch[0], r_(), .25), f, .13 * g * low); M(I.musicbox(ch[1] + 12, r_(), .3), f, .035 * g, .5)
            else: M(I.brush(r_(), .08), f, .030 * g)
    cp = B["capDrops"]
    scene("cab", s[5], cp + 5, lambda: (toy([s[5] + 5 * k for k in range(9) if s[5] + 5 * k < cp - .5], cp), M(I.sagpluck(71, r_(), F(5), 9), cp, .10)), .05, .4, "box", .02)      # the cap drops: the little tune sags
    scene("cab2", B["capUp"], s[6] - .1, lambda: ([M(mb(m, .3), f, .10, p) for f, m, p in zip(np.linspace(B["capUp"], B["rule"], 6)[:-1], (62, 64, 66, 69, 72), (-.3, .3, -.3, .3, 0))], toy([B["rule"] + 6 + 4 * k for k in range(12)], s[6], .9, 8)), .05, .3, "box", .03)
    fs = toysteps(C); sp = lambda f: float(np.interp(T_["rollV"][int(f)], [0, .05, .11], [.7, .8, 1.15]))
    def toyrun():
        for j, f in enumerate(fs):
            if abs(f - B["you"]) > 2.5: toy([f], f + 9, sp(f) * (.62 if f > B["you"] else 1), j)
        up = s[7]; pads((55, 62), B["fast"], up, .03, .6, .3)
    scene("toy", B["rollStart"], s[8] - .1, toyrun, .02, .6, "box", .04, None, fs)
    # ============ the inner ear: asleep ============
    a8, z8 = s[8], s[9]
    scene("sleep", a8, z8 - .1, lambda: (pads((43, 55, 59, 66), a8, z8, .055, .4, .35), [M(I.vibes(m, r_(), 1.2, .8, 3.2), a8 + 1 + 9.5 * k, .13, .25 * (-1) ** k) for k, m in enumerate((67, 71, 69, 64))], [M(I.felt(m, r_(), .9), a8 + q, .10) for q, m in ((0, 43), (19, 50))]), .5, 1.5, "blue", .12, [(0, 1500), (1, 1000)])
    bm, tm = B["bubbleMoves"], B["thump"]
    scene("hush", z8, tm - .6, lambda: (pads((55, 62, 66, 69), z8, tm, .05, .5, .25), [M(I.glass(m, r_(), F(5)), f, .035, p) for f, m, p in ((B["feather"], 86, .4), (B["feather"] + 7, 81, .2))]), .8, .4, "blue", .02)      # barely ... a feather sails down
    scene("tiptoe", B["eyeOpens"], s[10] - .1, lambda: [M(I.pizz(m, r_(), .25), f, .12, p) for f, m, p in ((B["eyeOpens"], 59, -.2), (B["shrug"], 62, .2), (B["shrug"] + 5, 57, 0))], .02, .4, "box", .06)
    # ============ the eyes WIN; arrived! ============
    a10, wn, z10 = s[10], B["win"], s[11]
    def drop():
        n = 12
        for i in range(n): f = a10 + (wn - a10) * i / n; M(I.march_snare(r_(), .10), f, .035 + .006 * i, .3 * (-1) ** i); M(I.mute((62, 66, 69, 72)[i % 4] + 12 * (i // 8), r_(), .13), f, .06 + .004 * i, -.3 * (-1) ** i)
        [M(ub(m, .3), a10 + (wn - a10) * q, .18) for q, m in ((0, 38), (.33, 42), (.66, 45))]
    scene("drop", a10, wn - .4, drop, .05, .3, "box", .02)
    def fanfare():
        for (q, m), nx in zip(FAN, [q for q, _ in FAN[1:]] + [z10 - wn]):
            d = F(min(nx - q, z10 - wn - q) * .95); [M(I.toybrass(m + t, r_(), d), wn + q, g, p) for t, g, p in ((0, .12, 0), (-5 if m != 72 else -8, .06, -.5), (-12, .06, .5))]; M(bell(m + 12, .5), wn + q, .05, .3); M(I.march_snare(r_()), wn + q, .05)
        M(I.timp(43, r_(), .5), wn, .16); M(ub(43, .5), wn + 12, .2); M(I.timp(43, r_(), .4), wn + 12, .12); [M(ac(m, F(z10 - wn - 12.5)), wn + 12, .05, p) for m, p in ((59, -.5), (62, .5), (67, 0))]
    scene("fanfare", wn, z10 - .1, fanfare, .02, .4, "hall", .04)
    a11, z11 = s[11], s[12]
    scene("arrived", a11, z11, lambda: [([M(ac(m, F(4.5)), f, .08, p) for m, p in zip(ch, (-.4, .4, 0))], M(ub(lo, .25), f, .2), M(bell(t, .4), f, .09, .2), M(I.march_snare(r_()), f, .05), M(I.brush(r_()), f + 2.5, .05)) for f, t, lo, ch in zip((a11, (a11 + B["proud"]) / 2, B["proud"]), (79, 83, 81), (43, 47, 50), ((59, 62, 67), (59, 62, 67), (57, 62, 66)))], .02, .15, "hall", .01)      # ... and then the platform: dead
    # ============ WITHOUT YOU: the band, in full; and it is gone ============
    a13, ld, la, a14, a15, a16 = s[13], B["lid"], B["launch"], s[14], s[15], s[16]
    scene("rattle", a13, ld - .2, lambda: [(M(I.mute((55, 57, 59, 60, 62, 64, 66, 67)[min(7, k)], r_(), .12), a13 + k * (ld - a13) / 6, .10, .3 * (-1) ** k), M(I.rail(r_(), k), a13 + k * (ld - a13) / 6, .07)) for k in range(6)], .1, .3, "box", .02)
    scene("launch", la, a14 - .1, lambda: (harp((59, 62, 66, 67, 71, 74, 78, 79, 83, 86, 90, 91), la, a14, .06), wheels(la, a14, 1.4, 2.25), [M(I.toybrass(m, r_(), F(a14 - la), .7) * np.linspace(.35, 1, ns(F(a14 - la))), la, .05, p) for m, p in ((57, -.4), (62, .4), (66, 0), (72, .2))], M(I.march_snare(r_()), a14 - 3, .07)), .1, .2, "hall", .02)
    def glory():
        band(a14, a15, 1.0, 0, big=1.0); theme(a14, a15, .14, .1); [theme(a14, a15, g, p, tr, 0, v) for g, p, tr, v in ((.085, -.3, -12, lambda m, d: I.toybrass(m, r_(), d)), (.045, .5, 0, lambda m, d: I.section(m, r_(), d, .02, .1, .8)), (.05, -.5, -12, lambda m, d: ac(m, d)))]; M(I.cymbal(r_(), .9), a14, .05); M(I.timp(43, r_(), .6), a14, .2); harp((67, 71, 74, 79, 83, 86, 91, 95), a14, a14 + 9, .04)
    scene("glory", a14, a15, glory, .02, .3, "land", .01)
    fd = lambda f: float(np.interp(f, [a15, a15 + 5, a16], [1, .6, .03]))
    k15 = (a15 - a14) / P
    def far(): band(a14, a16, 1.0, 0, fd, .35); theme(a14, a16, .13, .5, 0, 0, None, fd); theme(a14, a16, .05, .5, -12, 0, lambda m, d: I.toybrass(m, r_(), d), fd)
    scene("far", a15, a16 - .1, far, .3, 1, "blue", .05, [(0, 4200), (.35, 1800), (1, 550)])      # the same bars, further and further away
    # ============ THE LAST LAUGH: the beach for a breath, and off again ============
    a17, sa = s[17], B["startsAgain"]
    def beach():
        for k, (q, m) in enumerate([(0, 79), (.5, 83), (1, 81), (1.5, 76)]): M(I.marimba(m, r_(), .4), a16 + q * P, .12, .2); M(I.uke(m, r_(), .4), a16 + q * P, .06, -.2)
        for k in range(4):
            f = a16 + k * P / 2; ch = (59, 62, 67, 71) if k < 2 else (60, 64, 67, 69); [M(I.uke(m, r_(), .3), f + 3 + .3 * i, .075, -.35 + .2 * i) for i, m in enumerate(ch)]; M(I.shaker(r_()), f, .03, .4); M(I.shaker(r_()), f + 3, .05, .4); M(ub((43, 50, 48, 52)[k], .3), f, .17)
    scene("beach", a16, a17 - .1, beach, .02, .3, "land", .05)
    def pickup():
        f, k = float(sa), 0; e = 5.0
        bent((55, 62, 67, 71), sa, TOTAL, lambda fr: -14 * (1 - np.clip((fr - sa) / (TOTAL - 1 - sa), 0, 1)) ** 1.7, .06)
        while f < TOTAL - .5: u = (f - sa) / (TOTAL - sa); M(I.brush(r_()), f, .05 + .05 * u, .25 * (-1) ** k); M(I.rail(r_(), -3 + 5 * (k % 2)), f, .06 + .05 * u, -.3 * (-1) ** k); M(ub(38 + 2 * min(k, 5), .2), f, .10 + .07 * u) if k % 2 == 0 else None; f += e; e = max(2.2, e * .80); k += 1
        [M(bell(m, .3), TOTAL - q, .06, .2) for q, m in ((6, 74), (3, 76))]
    scene("pickup", sa, TOTAL - .05, pickup, .3, .25, "train", .01)
    return BUS
