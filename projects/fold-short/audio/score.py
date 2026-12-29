# The music of "42 FOLDS to the MOON": A SCHOOL LAB THAT CANNOT SIT STILL. F lydian (its raised fourth is the wink), 150 beats a minute: a plucked bass, a clarinet, a toy piano, and a drum kit made of paper (snaps, pinches, rustles).
#   the hook: the groove from the very first sample . THE RIDE: with every two folds the riff climbs one step of the scale and another player jumps on . MOON!: one wide, warm, astonished chord . 1, 2, 4, 8, 16: hardly any band, so that the notes can be counted
#   twice as thick: everybody . ten: small and neat . the hand: the clarinet strolls . twenty: the ride again . the skyscraper: the riff rushes past . thirty: faster, thinner, higher . SPACE: suddenly no beat, long shimmering tones, a slow bass, much air
#   the moon waits: music that leans forward . hello: a toy piano and the moon's two notes . fold SEVEN: needle-dry, back on the table, only the toy piano . the paper fights back: a low stubborn reed . the somersault . evening: calm . 35 to go: a tiptoe
#   SHORT: the big riff played by ONE tiny toy piano, one note is missing . last laugh: nearly nothing, then the upbeat, straight into frame 0.
# Every scene starts on its own moment of the picture, re-read on every build; it has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600; P = 12      # frames per beat: 624 = 52 beats
def F(f): return f * SPF / SR
LYD = (0, 2, 4, 6, 7, 9, 11)                               # F lydian
def deg(k, root=65): return root + 12 * (k // 7) + LYD[k % 7]      # step k of the scale
def up(m, s):                                              # a note of the scale, s steps higher
    k = min(range(-40, 60), key=lambda q: abs(deg(q) - m)); return deg(k + s)
TH = [(0, 72), (.75, 71), (1, 72), (1.5, 77), (2.5, 74), (3, 69), (3.5, 71), (4, 67), (4.75, 69), (5.25, 76), (6, 74), (6.5, 72), (7, 64)]      # THE RIFF, (beat, midi)
SHORTL = TH[:8]; MISSING = 5                                              # the note that is missing when the way is too short
CH = [(41, (57, 60, 64)), (43, (59, 62, 67)), (41, (57, 60, 69)), (40, (55, 60, 64))]      # two beats each: F, G/F, F, C/E
MOONM, PIGM, REEDM = (48, 55), (59, 53), (41, 41, 45, 41)      # THE MOON: two soft low notes upwards; THE GUINEA PIG: two deadpan ones; THE PAPER: stubborn
TUNES = {"riff": TH + [(8 + q, m) for q, m in TH[:6]], "riff, one note missing": [q for i, q in enumerate(SHORTL) if i != MISSING], "moon": [(i, m) for i, m in enumerate(MOONM * 3)], "guinea pig": [(i, m) for i, m in enumerate(PIGM * 3)], "paper": [(i, m) for i, m in enumerate(REEDM * 2)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.5, ride=-15.0, moon=-18.5, count=-24, twice=-17.5, ten=-22, hand=-19, twenty=-17, tower=-16.5, thirty=-17, space=-20, dock=-20, hello=-21.5, seven=-24, fight=-20, back=-18.5, far=-21.5, togo=-20, tiny=-19, laugh=-27, pickup=-17.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True); folds = sorted(q["f"] for q in C["folds"])
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"hall": (make_ir(.55, 1919, hf=1.0), .10), "open": (make_ir(.9, 1921, hf=.9, pre=.02), .12), "space": (make_ir(3.2, 1927, hf=.7, pre=.03), .42), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="hall", tail=1.2, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, folds, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); Q = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in Q) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    tp = lambda m, d: I.toypiano(m, r_(), max(d, .3)); cl = lambda m, d: I.clarinet(m, r_(), max(d, .07)); pz = lambda m, d: I.pizz(m, r_(), .3); xy = lambda m, d: add(nrm(I.xylo(m, r_())), .5 * nrm(I.glock(m, r_(), .35))); mj = lambda m, d: I.majestic(m, r_(), d, 1.0); vb = lambda m, d: I.vibes(m, r_(), max(d, .6), .6, 3.4); mu = lambda m, d: I.mutebrass(m, r_(), max(d, .08), .8)
    def kit(a, z, g=1.0, b0=0.0, gk=lambda f: 1.0, full=1.0):      # THE PAPER KIT: a snap on two and four, a pinch of paper on every half beat, a dull stack on one and three, a card tick that limps
        for k in range(int(np.ceil(b0 * 4 - 1e-6)), int(b0 * 4 + (z - a) / P * 4) + 1):
            f = a + (k / 4 - b0) * P; q = g * gk(f); s = k % 8
            if f >= z - .7 or f < a: continue
            if s == 4: M(G.snap(r_(), .9), f, .115 * q, .12)
            if s == 0 or (s == 6 and k % 16 == 14 and full): M(I.kick(r_()), f, .16 * q); M(G.pthud(r_(), .8), f, .06 * q)
            if s % 2 == 0: M(G.rust(r_(), .05), f, (.040 if s % 4 else .024) * q, -.35)
            if s in (3, 7) and full: M(G.papertick(r_()), f, .022 * q * full, .45)
            if s == 5 and full: M(G.tok(r_(), 5), f, .028 * q * full, -.5)
    def bass(a, z, g=1.0, b0=0.0, gk=lambda f: 1.0, hi=0):      # the plucked bass: it skips
        for bar in range(int(b0 // 4), int((b0 + (z - a) / P) // 4) + 1):
            for q, w in ((0, 0), (.75, 2), (1.5, 1), (2, 0), (3, 1), (3.5, 2)):
                t_ = bar * 4 + q; f = a + (t_ - b0) * P
                if f < a or f >= z - .7: continue
                r0 = CH[int(t_ // 2) % 4][0]; m = (r0, r0 + 7, r0 + 12)[w] + hi; M(add(nrm(I.dbass(m, r_(), .32)), .5 * nrm(I.ubass(m, r_(), .3))), f, (.20, .13, .11)[w] * g * gk(f))
    def comp(a, z, g=1.0, b0=0.0, voice=None, gk=lambda f: 1.0, hi=0):      # short chords off the beat
        for k in range(int(np.ceil(b0)), int(b0 + (z - a) / P) + 1):
            f = a + (k + .5 - b0) * P
            if a <= f < z - .7: [M((voice or pz)(m + hi, F(P * .25)), f, .045 * g * gk(f), p) for m, p in zip(CH[(k // 2) % 4][1], (-.55, .1, .55))]
    def riff(a, z, voice, g=.10, p=0.0, b0=0.0, tr=0, step=lambda f: 0, gk=lambda f: 1.0, p_=P, art=.85, line=TH, L=8, skip=()):
        for rep in range(int(b0 // L), int((b0 + (z - a) / p_) // L) + 1):
            for i, (q, m) in enumerate(line):
                f = a + (rep * L + q - b0) * p_; nx = line[i + 1][0] if i + 1 < len(line) else L
                if a - 1e-6 <= f < z - .8 and i not in skip: M(voice(up(m, step(f)) + tr, F(min((nx - q) * p_ * art, z - f))), f, g * gk(f), p)
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.8 - .06 * i)) for i, m in enumerate(ms)]
    s = {q["id"]: q["a"] for q in C["shots"]}; s[22] = TOTAL
    # ============ THE HOOK: the lab groove from the first sample; THE RIDE ============
    mo, a5 = B["moon"], s[5]; b2 = s[2] / P
    scene("hook", 0, s[2], lambda: (kit(0, s[2]), bass(0, s[2]), comp(0, s[2]), riff(0, s[2], cl, .15, .15), riff(0, s[2], tp, .085, -.3, tr=12), M(I.kick(r_()), 0, .12), M(G.snap(r_(), 1.1), 0, .09, .1)), .02, .1, "hall", .01)
    rf = [f for f in folds if s[2] - 1 <= f < mo]; n_ = lambda f: sum(q <= f + .01 for q in rf); z = s[4]; gk = lambda f: .72 + .5 * (f - s[2]) / (z - s[2]); st_ = lambda f: n_(f) // 2
    late = lambda k: rf[min(k, len(rf) - 1)] if rf else s[2]      # the frame of jolt k: here another player jumps on
    def ride():
        kit(s[2], z, 1.0, b2, gk); bass(s[2], z, 1.0, b2, gk); comp(s[2], z, 1.0, b2, None, gk); riff(s[2], z, cl, .13, .15, b2, 0, st_, gk); riff(s[2], z, tp, .08, -.3, b2, 12, st_, gk)
        on = lambda k: (lambda f: gk(f) if f >= late(k) - .5 else 0.0)
        riff(s[2], z, xy, .055, .55, b2, 12, st_, on(3)); riff(s[2], z, mu, .06, -.6, b2, 0, st_, on(6)); comp(s[2], z, .9, b2, lambda m, d: I.stab(m, r_(), .09, .8), on(8), 12)
        [M(I.trem(up(m, k), r_(), F(z - f), 15), f, .030 + .012 * k, p) for k, f in enumerate((late(7), late(10))) for m, p in ((72, -.7), (76, .7))]
        n = 0; f = late(4)
        while f < z - .5: M(G.rust(r_(), .04), f, .02 + .05 * (f - late(4)) / (z - late(4)), .3 * (-1) ** n); f += P / 4; n += 1      # a paper drum roll that swells
    scene("ride", s[2], z, ride, .05, .1, "hall", .02)
    def moon(): pads((41, 53, 60, 64, 71, 76), mo - 2.5, a5, .075, .75, .10); [M(mj(m, F(a5 - mo) * .95), mo, .05, p) for m, p in ((57, -.7), (64, .7), (67, -.4), (71, .4))]; [M(I.celesta(m, r_(), 1.0), mo + 2 + k * 1.3, .035, (-1) ** k * .7) for k, m in enumerate((76, 79, 83, 88, 91))]
    scene("moon", z, a5 - .05, moon, .6, .8, "open", .25)
    # ============ 1, 2, 4, 8, 16: the ear counts; hardly any band ============
    a6, th, a7 = s[6], B["thick"], s[7]
    scene("count", a5, a6 - .05, lambda: ([M(add(nrm(I.dbass(41, r_(), .3)), .5 * nrm(I.ubass(41, r_(), .3))), a5 + k * P, .16) for k in range(3)], [M(G.rust(r_(), .05), a5 + (k + .5) * P / 2, .035, (-1) ** k * .4) for k in range(6)], pads((53, 60), a5, a6, .03, .4, .1)), .1, .4, "hall", .05)
    scene("twice", a6, a7 - .05, lambda: (kit(a6, a7, 1, 0), bass(a6, a7, 1, 0), comp(a6, a7, 1, 0, mu), riff(th, a7, cl, .14, .15), riff(th, a7, xy, .06, -.4, tr=12), riff(th, a7, tp, .07, .4, tr=12), pads((57, 64, 71), a6, th, .04, .5)), .1, .3, "hall", .05, None, [(a6, .7), (th - 1, .7), (th, 1), (a7, 1)])
    # ============ ten: small and neat; as wide as your hand ============
    a8, a9 = s[8], s[9]
    scene("ten", a7, a8 - .05, lambda: (riff(a7, a8, tp, .12, .1, 0, 12), bass(a7, a8, .55, 0, hi=12), [M(G.papertick(r_()), a7 + k * P / 2, .035, (-1) ** k * .4) for k in range(6)], [M(I.woodblock(84, r_()), a7 + (k + .5) * P, .04, -.4) for k in range(3)]), .1, .3, "hall", .05)
    bh = (a8 - a7) / P
    scene("hand", a8, a9 - .05, lambda: (kit(a8, a9, .7, bh), bass(a8, a9, .9, bh), comp(a8, a9, 1, bh), riff(a8, a9, cl, .15, .1, bh), riff(a8, a9, vb, .05, -.4, bh, 12)), .1, .3, "hall", .05)
    # ============ twenty: the ride again; the skyscraper goes by; thirty ============
    a10, a11, a12, a13, a14 = s[10], s[11], s[12], s[13], s[14]; past = B["past"]
    def climb(a, z_, base, thin=1.0):
        q_ = [f for f in folds if a - .5 <= f < z_]; st2 = lambda f: base + sum(q <= f + .01 for q in q_); g2 = lambda f: .8 + .4 * (f - a) / (z_ - a)
        kit(a, z_, thin, 0, g2); bass(a, z_, thin, 0, g2); comp(a, z_, 1, 0, None, g2); riff(a, z_, cl, .12, .2, 0, 0, st2, g2); riff(a, z_, tp, .08, -.3, 0, 12, st2, g2); riff(a, z_, mu, .055, -.6, 0, 0, st2, lambda f: g2(f) if len(q_) > 1 and f >= q_[1] - .5 else 0.0); riff(a, z_, xy, .05, .6, 0, 12, st2, lambda f: g2(f) if len(q_) > 2 and f >= q_[2] - .5 else 0.0)
        [M(I.trem(m, r_(), F(z_ - f), 15), f, .035, p) for f in q_[-2:] for m, p in ((up(72, base), -.7), (up(76, base), .7))]
    scene("twenty", a9, a10, lambda: climb(a9, a10, 1), .05, .1, "hall", .03)
    def tower(): kit(a10, a11, .9, 2); bass(a10, a11, 1, 2); riff(a10, a11, mu, .10, -.5, 0, 0, lambda f: 2); riff(a10, a11, cl, .10, .5, 0, 0, lambda f: 2); riff(a10 + P / 4, a11, xy, .05, .8, 0, 12, lambda f: 2); comp(a10, a11, 1, 2)
    scene("tower", a10, a11 - .05, tower, .05, .4, "open", .05, [(a10, 12000), (B["glare"], 7000), (past, 5000), (past + 5, 1500), (a11, 900)], [(a10, 1), (past, .9), (past + 6, .5), (a11, .35)])
    scene("thirty", a11, a12, lambda: climb(a11, a12, 5, .7), .05, .1, "open", .03, [(a11, 3500), (B["thirty"] + 12, 9000), (a12, 12000)])
    # ============ SPACE: the band floats ============
    shim = lambda ms, a, step, g=.03: [M(I.glass(m, r_(), .7, .12), a + k * step, g, (.8, -.8, .5, -.5)[k % 4]) for k, m in enumerate(ms)]
    def space(): pads((53, 60, 67, 71), a12, a13, .055, .6, .12); shim((76, 83, 79, 88), a12 + 1, 4); [M(I.section(m, r_(), F(a13 - a12), .25, .1, .7), a12, .028, p) for m, p in ((84, -.8), (91, .8))]; M(I.ubass(29 + 12, r_(), .9), a12, .22); M(I.felt(41, r_(), .9), a12, .12)
    scene("space", a12, a13, space, .4, 1.0, "space", 1.0)
    dk = B["dock"]
    def dock():      # it leans forward: a slow bass, one more floating voice at every jolt
        pads((55, 62, 69), a13, dk, .05, .5, .2); [M(I.ubass(m, r_(), .8), f, .20) for m, f in ((43, a13), (45, (a13 + dk) / 2))]; [M(vb(up(72, k * 2), .9), f + P / 3, .07, (-1) ** k * .5) for k, f in enumerate([q for q in folds if a13 <= q < dk])]
        [M(I.trem(m, r_(), F(dk - a13), 12), a13, .022, p) for m, p in ((79, .7), (83, -.7))]; pads((41, 60, 64, 71), dk, a14, .06, .7, .05)
    scene("dock", a13, a14 - .05, dock, .6, .6, "space", .3, None, [(a13, .7), (dk - 1, 1.0), (dk, 1.0), (a14, .9)])
    # ============ hello: a toy piano asks, the moon's two notes answer (the notes themselves are effects: they belong to the picture) ============
    a15, a16, a17, a18 = s[15], s[16], s[17], s[18]
    scene("hello", a14, a15, lambda: (pads((53, 60, 64), a14, a15, .045, .45, .15), [M(tp(m, .6), a14 + 5 + q * P, .11, .35) for q, m in ((0, 84), (.25, 83), (.5, 84), (1.25, 89), (1.65, 86)) if a14 + 5 + q * P < a15 - 2], M(I.ubass(41, r_(), .8), a14, .15)), .4, .15, "space", .01)
    # ============ fold SEVEN: needle-dry; the paper; the somersault ============
    sv, bk, fe = B["seven"], B["back"], B["flipEnd"]
    scene("seven", a15, a16 - .05, lambda: ([M(tp(m, .22), a15 + q * P / 2, .13, .2) for q, m in ((0, 72), (.75, 71))], [M(tp(m, .20), sv + 7 + q * P / 3, .06, .2) for q, m in ((0, 60), (1, 59))], [M(G.papertick(r_()), sv + k * P / 2, .03, (-1) ** k * .3) for k in (1, 2)]), .02, .1, "dry", .01)
    def fight():      # stubborn, faster and faster
        f, k = a16, 0
        while f < bk - .8: u = (f - a16) / (bk - a16); M(G.reed(REEDM[k % 4], r_(), F(max(1.6, 3.2 - 1.4 * u))), f, .13 + .07 * u, -.1); M(I.kick(r_()), f, .08 + .06 * u); f += 3.6 - 1.5 * u; k += 1
        M(I.trem(65, r_(), F(bk - B["gather"]), 15), B["gather"], .03, .6); M(I.trem(71, r_(), F(bk - B["gather"]), 15), B["gather"], .03, -.6)
    scene("fight", a16, bk - .1, fight, .05, .1, "dry", .01, None, [(a16, .75), (bk, 1.1)])
    scene("back", bk, a18 - .05, lambda: (pads((41, 57, 64, 71), bk, a18, .05, .7, .02), bass(bk, a18, 1, 0), kit(bk + P / 2, fe, .8, .5)), .05, .3, "hall", .05)
    # ============ evening: calm; a tiptoe; SHORT ============
    a19, a20, a21, sho = s[19], s[20], s[21], B["short"]
    scene("far", a18, a19 - .05, lambda: (pads((53, 60, 64), a18, a19, .05, .5, .3), riff(a18, a19, vb, .11, .1, 0, 0, art=1.4, p_=P * 1.25), bass(a18, a19, .6, 0), [M(G.rust(r_(), .05), a18 + (k + .5) * P, .03, -.3) for k in range(4)]), .3, .4, "open", .1, [(a18, 5000), (a19, 3500)])
    scene("togo", a19, sho - .1, lambda: (kit(a19, sho, .6, 0), bass(a19, sho, .8, 0), comp(a19, sho, .9), riff(a19, sho, pz, .12, .1), riff(a19, sho, cl, .06, -.3, tr=-12)), .1, .2, "hall", .02)
    scene("tiny", sho + 1, a21 - .05, lambda: riff(sho + 1, a21, tp, .13, .15, 0, 12, p_=(a21 - sho - 1) / 5, art=.6, line=SHORTL, skip=(MISSING,)), .05, .2, "dry", .01)
    # ============ last laugh, and the upbeat ============
    fm, ld = B["foldM"], B["land"]
    scene("laugh", a21, fm - .1, lambda: ([M(I.pizz(m, r_(), .2), a21 + 1 + k * 3, .11, .2 * (-1) ** k) for k, m in enumerate((65, 65, 67))], pads((53, 59), a21, fm, .03, .3, .1)), .2, .3, "hall", .02)
    def pickup():
        k0 = int((TOTAL - fm - 2) / P * 4) / 4; a = TOTAL - k0 * P; bass(a, TOTAL, .9, 8 - k0); kit(a, TOTAL, .9, 8 - k0)
        [M(cl(m, F(q * P * .4)), TOTAL - q * P, .13, .15) for q, m in ((1, 64), (.5, 67), (.25, 71))]; [M(tp(m + 12, .3), TOTAL - q * P, .08, -.3) for q, m in ((1, 64), (.5, 67), (.25, 71))]
    scene("pickup", fm + 2, TOTAL - .02, pickup, 1.5, .08, "hall", .01, None, [(fm + 2, .25), (ld - 1, .35), (ld + 1, .8), (TOTAL, 1)])
    return BUS
