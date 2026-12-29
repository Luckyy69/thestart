# The music of "That CLOUD weighs as much as 300 cars": A BREEZY HARBOUR GROOVE. F major, about 170 beats a minute: a bouncy squeeze box (a synth), a plucked bass, light brushes.
#   THE CLOUD = a sweet innocent motif of three notes on small bells (MOTIF); THE GROOVE starts with the same three notes and climbs a step with them.
#   hook: the groove from the very first sample . tower: every deck adds players; CARS! = the motif as a gigantic stack of toy horns (build.py), the band under it . CRUSH: one huge low note, everybody holds his breath . not ONE thing: tiptoe
#   TRILLIONS: the groove on thousands of glassy mallets . so small: a music box . AIR: the same tune as a slow waltz . bump, bump . FAT: the bass brass plays the tune . too heavy: creeping . down it goes: a noble descent
#   RAIN: a neat marimba pattern . 300 CARS: every drop is a tiny toy horn note, together the whole tune: the biggest and warmest place of the film . one DROP: the band stops . the traffic jam: tiptoe . the upbeat, straight into frame 0.
# THE GRID: 636 frames = 60 beats of 10.6 frames; every scene is anchored on its own moment of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 77), (.5, 86), (1, 81), (2, 79), (2.5, 88), (3, 82), (4, 84), (4.5, 82), (5, 79), (5.5, 76), (6, 77), (6.5, 81), (7, 72)]      # THE GROOVE, (beat, midi)
MOTIF = TH[:3]                                             # THE CLOUD
CH = [(41, (57, 60, 65)), (36, (58, 60, 64)), (43, (58, 60, 64)), (41, (57, 60, 65))]      # two beats each: bass, off-beat chord: F, C7, C7, F
WARD = (55, 50)                                            # THE WARDEN: two dry low notes
WZ = [(0, 77), (1, 86), (2, 81), (3, 79), (4, 88), (5, 82)]      # the glide: the same tune in three
BUMPS = (60, 57, 53)                                       # bump, bump, bump
TUNES = {"groove": TH + [(8 + q, m) for q, m in TH[:6]], "cloud": MOTIF + [(q + 1.5, m) for q, m in MOTIF], "glide": WZ, "down": [(i, m) for i, m in enumerate((77, 76, 72, 74, 70, 67, 69, 65))]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, tower=-14.5, crush=-28, one=-21, sea=-16, small=-24, air=-18, bump=-20, fat=-16, heavy=-21, fall=-19, rain=-19, lanes=-10.8, last=-30, jam=-25, pickup=-22)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"square": (make_ir(.45, 919, hf=1.0), .09), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "crystal": (make_ir(2.0, 933, hf=.8, pre=.02), .20), "ice": (make_ir(1.0, 937, hf=1.7, pre=.03, early=((.092, .55, -.8), (.183, .40, .8), (.275, .26, -.6), (.367, .16, .6))), .30), "land": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="square", tail=1.2, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    def band(a, z, g=1.0, anc=0.0, k0=0, p_=P, big=0.0, brush=1.0, acc=1.0, bass=None):      # a plucked bass on the beat, the squeeze box between the beats, brushes; anc = the frame of beat k0
        k = int(np.ceil((a - anc) / p_ - .55))
        while anc + k * p_ < z - .5:
            lo, ch = CH[((k + k0) // 2) % 4]; f = anc + k * p_; h = f + p_ / 2; b_ = lo if (k + k0) % 2 == 0 else (lo + 7 if lo < 43 else lo - 5)
            if f >= a - .01: M(I.ubass(b_, r_(), .34), f, .20 * g); M(I.pizz(b_ + 12, r_(), .22), f, .07 * g); M(I.brush(r_(), .09), f, .030 * g * brush, -.25); M(I.hand(r_(), 48), f, .040 * g * brush)
            if a - .01 <= h < z - .5: [M(I.accordion(m, r_(), F(p_ * .26), .9), h, .058 * g * acc, p) for m, p in zip(ch, (-.55, .1, .55))]; M(I.brush(r_(), .10), h, .060 * g * brush, .3); M(I.rim(r_()), h, .012 * g * brush, .45)
            if big and f >= a - .01: [M(I.majestic(m, r_(), F(p_ * .8)), f, .055 * big * g, p) for m, p in zip(ch, (-.6, .6, 0))]; M(I.timp(b_ - 12 if b_ > 47 else b_, r_(), .6), f, .15 * big * g)
            k += 1
    ac = lambda m, d: I.accordion(m, r_(), d, 1.1); pz = lambda m, d: I.pizz(m, r_(), .3); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); vb = lambda m, d: I.vibes(m, r_(), max(d, .5), .5, 3.2); uk = lambda m, d: I.uke(m, r_(), .35); mr = lambda m, d: I.marimba(m, r_(), .35); gl = lambda m, d: I.glock(m, r_(), .6); gm = lambda m, d: I.gmal(m, r_(), .4); tu = lambda m, d: add(nrm(I.tuba(m, r_(), d)), .5 * nrm(I.lowbrass(m, r_(), d, .7)))
    def riff(a, z, g=.10, p=.2, tr=0, anc=None, voice=None, line=TH, p_=P, art=.82, L=8, spread=0.0, dly=0.0, skip=()):      # the line, over and over; anc = the frame of its beat 0
        anc = a if anc is None else anc
        for r in range(-1, 6):
            for i, ((q, m), nx) in enumerate(zip(line, [q for q, _ in line[1:]] + [L])):
                f = anc + (q + r * L) * p_
                if f >= a - .01 and f < z - 1 and all(abs(f - q_) > 1.5 for q_ in skip): M((voice or ac)(m + tr, F(min((nx - q) * p_ * art, z - f))), f + dly, g, float(np.clip(p + spread * (-1) ** i * (.5 + .5 * ((i * 7) % 5) / 4), -.95, .95)))
    def duo(a, z, g=1.0, anc=None): riff(a, z, .120 * g, .15, 0, anc, ac); riff(a, z, .080 * g, -.3, 0, anc, uk); riff(a, z, .040 * g, -.1, -12, anc, lambda m, d: I.horn(m, r_(), d, .7))      # the squeeze box and a small guitar together
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    s = {q["id"]: q["a"] for q in C["shots"]}; s[len(s) + 1] = TOTAL
    # ============ THE HOOK, THE TOWER ============
    scene("hook", 0, s[2], lambda: (band(0, s[2]), duo(0, s[2], 1, 0)), .02, .3, "square", .06)
    hk, d1, d2, d3 = B["honk"], B["deck1"], B["deck2"], B["deck3"]; an = hk - 4 * P
    def tower():
        band(s[2], hk - 1, 1.0, an, 0); duo(s[2], hk - 1, 1, an); riff(d1, hk - 1, .05, -.6, 0, an, mr); riff(d2, hk - 1, .05, .6, -12, an, lambda m, d: I.toybrass(m, r_(), d)); riff(d3, hk - 1, .05, -.2, 12, an, gl); harp((65, 67, 69, 72, 74, 77, 79, 81, 84, 86), hk - 9, hk, .06)
        for q, c, bs in ((0, (57, 60, 65, 69), 41), (.5, (57, 60, 65, 72), 41), (1, (57, 60, 65, 69), 41)): [M(I.majestic(m, r_(), F(P * (.42 if q < 1 else .8))), hk + q * P, .075, p) for m, p in zip(c, (-.6, .6, -.2, .2))]; M(I.timp(bs, r_(), .7), hk + q * P, .22)
        band(hk + 1.4 * P, s[3], .8, hk, 4, big=.4)
    scene("tower", s[2], s[3] - .1, tower, .05, 1.5, "square", .10)
    # ============ CRUSH: one huge note, nobody breathes ... ============
    cr, sg = B["crush"], B["shrug"]
    def crush():
        n = max(4, int((cr - s[3]) / 2.4)); [M(I.timp((41, 36)[k % 2], r_(), .35), s[3] + k * (cr - s[3]) / n, .06 + .10 * k / n) for k in range(n)]; dn = (65, 64, 60, 58, 57, 53); [M(I.pizz(m, r_(), .3), s[3] + 1 + k * (cr - s[3] - 2) / len(dn), .10, .4 * (-1) ** k) for k, m in enumerate(dn)]
        M(I.wideb(41, r_(), F(s[4] - cr), .8, .05), cr, .07); M(I.wideb(48, r_(), F(s[4] - cr), .5, .05), cr, .03); M(I.trem(77, r_(), F(sg - cr - 1), 15), cr + 1, .009, .4)
        [M(I.pizz(m, r_(), .25), sg + q, .10, p) for q, m, p in ((6.5, 60, -.4), (9.5, 57, .4)) if sg + q < s[4] - 1]
    scene("crush", s[3], s[4] - .1, crush, .2, 1.5, "hall", .10)
    # ============ not ONE thing: tiptoe ============
    w1, fa = B["wobble"], B["falls"]
    def one():
        [M(I.pizz(m, r_(), .28), s[4] + k * P / 2, .11, .3 * (-1) ** k) for k, m in enumerate((53, 60, 57, 60, 55, 60, 58, 60)) if s[4] + k * P / 2 < fa - 2]; riff(s[4], fa - 2, .06, .3, -12, s[4], mr); pads((53, 57, 60), s[4], w1 + 2, .035, .4)
        M(I.trem(76, r_(), F(fa - w1), 14), w1, .04, .5); M(I.trem(70, r_(), F(fa - w1), 14), w1, .04, -.5); harp((84, 81, 79, 77, 74, 72, 69, 67), fa + 1, s[5] - 1, .07); pads((53, 60, 65), fa, s[5], .05, .5)
    scene("one", s[4], s[5] - .1, one, .1, 1.0, "square", .10)
    # ============ TRILLIONS: thousands of glassy mallets ============
    wv, hp_ = B["wave"], B["hop"]
    def sea():
        harp((60, 64, 65, 67, 70, 72, 76, 79), s[5], wv, .07); band(wv, s[6], .8, wv, 0, brush=.25, acc=.6); riff(wv, s[6], .10, .1, 0, wv, gm); riff(wv, s[6], .06, -.4, 12, wv, gm); riff(wv, s[6], .05, .4, -12, wv, vb)
        k = 0
        while wv + k * P / 4 < s[6] - 1:
            f = wv + k * P / 4; ch = CH[int((f - wv) / P / 2) % 4][1]; u = min(1, (f - wv) / 17)
            for j in range(2): M(I.gmal(ch[int(R[0].integers(3))] + 12 * int(R[0].integers(2, 4)), r_(), .22), f + j * P / 8, .045 + .02 * R[0].random(), float(np.clip(R[0].uniform(-1, 2 * u - 1 + .1), -.9, .9)))
            k += 1
        pads((53, 60, 65, 69), wv, s[6], .045, .8)
    scene("sea", s[5], s[6] - .1, sea, .1, .8, "crystal", .12)
    # ============ so small ... the AIR carries them ============
    a7 = s[7]
    scene("small", s[6], a7 - .1, lambda: (riff(s[6], a7, .12, .15, 0, s[6], mb, line=[(0, 77), (.5, 86), (1, 81), (2, 79)], L=4), pads((53, 60, 69), s[6], a7, .035, .4, .1), [M(I.pizz(m, r_(), .25), s[6] + q * P, .07, -.2) for q, m in ((0, 53), (1, 60), (2, 55))]), .3, .8, "crystal", .12)
    def air():      # ONE two three: slow, elegant
        a8 = s[8]; riff(a7, a8, .085, .15, 0, a7, lambda m, d: I.section(m, r_(), d, .03, .14, .8), line=WZ, L=6, art=1.02); riff(a7, a8, .060, -.3, 0, a7, lambda m, d: I.felt(m, r_(), max(d, .6)), line=WZ, L=6); riff(a7, a8, .06, .3, -12, a7, lambda m, d: I.horn(m, r_(), d, .7), line=WZ, L=6, art=1.0)
        for k in range(int((a8 - a7) / P) + 1):
            f = a7 + k * P; bar = (k // 3) % 2; lo, ch = ((41, (57, 60, 65)), (36, (58, 60, 64)))[bar]
            if f >= a8 - 1: break
            if k % 3 == 0: M(I.ubass(lo, r_(), .7), f, .20); M(I.felt(lo + 12, r_(), .7), f, .10)
            else: [M(I.harp(m, r_(), .4), f + .35 * j, .055, p) for j, (m, p) in enumerate(zip(ch, (-.5, 0, .5)))]; M(I.brush(r_(), .10), f, .012, .2)
        pads((53, 60, 65), a7, a8, .040, .5, .2)
    scene("air", a7, s[8] - .1, air, .3, 1.0, "hall", .14)
    # ============ bump, bump, FAT ============
    b1, b2, ft = B["bump"], B["bump2"], B["fat"]
    scene("bump", s[8], s[9] - .1, lambda: (band(s[8], s[9], .7, b1, 0, brush=.8, acc=.6), riff(s[8], b1 - 1, .09, .1, -12, b1 - 4 * P, pz, line=TH[:6], L=4), riff(b1 + 2, s[9], .07, .2, -12, b1, mr)), .1, .6, "square", .06)
    def fat():
        n = max(3, int((ft - s[9]) / 1.9)); [M(I.timp((41, 48)[k % 2], r_(), .3), s[9] + k * (ft - s[9]) / n, .05 + .10 * k / n) for k in range(n)]
        riff(ft, s[10], .20, 0, -24, ft, tu, art=.7); riff(ft, s[10], .05, -.4, -12, ft, lambda m, d: I.toybrass(m, r_(), d)); [(M(I.pizz(53, r_(), .3), ft + k * P / 2, .10), M(I.brush(r_(), .1), ft + k * P / 2, .06, .3), M(I.timp(41, r_(), .4), ft + k * P / 2, .14) if k % 2 == 0 else None) for k in range(5) if ft + k * P / 2 < s[10] - 1]
    scene("fat", s[9], s[10] - .1, fat, .1, .6, "square", .08)
    # ============ too heavy ... with dignity ============
    a11, a12, go = s[11], s[12], B["go"]
    scene("heavy", s[10], a11 - .1, lambda: ([M(tu(m, F(P * .5)), s[10] + k * P, .14) for k, m in enumerate((41, 40, 38)) if s[10] + k * P < a11 - 2], [M(I.pizz(m, r_(), .25), s[10] + (k + .5) * P, .09, .4 * (-1) ** k) for k, m in enumerate((57, 58)) if s[10] + (k + .5) * P < a11 - 2], M(I.trem(72, r_(), F(a11 - B["tip"]), 13), B["tip"], .05, .4), M(I.trem(66, r_(), F(a11 - B["tip"]), 13), B["tip"], .05, -.4)), .1, .5, "square", .06)
    dn = [m for _, m in TUNES["down"]]
    def fall():
        st_ = (a12 - a11) / len(dn)
        for k, m in enumerate(dn): f = a11 + k * st_; M(I.section(m, r_(), F(st_ * 1.05), .02, .1, .8), f, .07, -.4); M(I.horn(m - 12, r_(), F(st_ * .95), .8), f, .08, .3); M(I.pizz(m - 24, r_(), .3), f, .10)
        pads((41, 53, 60), a11, a12, .05, .5, .1); [M(I.timp(36, r_(), .25), a12 - 9 + k * 1.8, .04 + .02 * k) for k in range(5)]
    scene("fall", a11, a12 - .1, fall, .1, .4, "hall", .10)
    # ============ RAIN on the marimba, THREE HUNDRED CARS ============
    c1, a13, a14, la = B["cap"][0], s[13], s[14], B["honkAll"]
    scene("rain", a12, a13 - .1, lambda: ([M(mr(m, .3), c1 + (k - 2) * P / 4, .10 if k % 2 == 0 else .055, .5 * np.sin(k * 2.1)) for k, m in enumerate((65, 72, 69, 72, 65, 72, 69, 77, 67, 74, 70, 74, 64, 70, 67, 72)) if a12 <= c1 + (k - 2) * P / 4 < a13 - 1], band(a12, a13, .7, c1, 0, acc=.5), harp((65, 67, 70, 72, 74, 76, 79, 82), a13 - 7, a13, .06)), .1, .4, "land", .06)
    HK = lambda k: (lambda m, d: I.carhorn(m, r_(), min(max(d, .14), .34), k))
    def lanes():      # the tune starts so that the whole cloud honks on its fifth ... second bar; every note another car, left, right, near, far (three of its notes are the big stacks of build.py)
        t0 = la - 2 * P; sk = (la, la + P / 2, la + P); band(a13, a14, 1.0, t0, 0, big=.9, brush=1.1); riff(a13, a14, .150, 0, 0, t0, HK(1), spread=.9, skip=sk); riff(a13, a14, .115, 0, -12, t0, HK(0), spread=-.9, skip=sk); riff(a13, a14, .060, 0, 12, t0, HK(3), spread=.7, dly=.4, skip=sk); riff(a13, a14, .10, .1, 0, t0, ac); riff(a13, a14, .07, -.2, 0, t0, gm); riff(a13, a14, .06, .3, -12, t0, lambda m, d: I.majestic(m, r_(), d))
        for k in range(int((a14 - a13) / P * 4)):      # and between them all the others: a tiny horn on every sixteenth
            f = a13 + (t0 - a13) % (P / 4) + k * P / 4; ch = CH[int(np.floor((f - t0) / P / 2)) % 4][1]
            if f < a14 - 2: M(I.carhorn(ch[(k * 2) % 3] + 12, r_(), .10, 3), f, .034, (-.8, .5, -.3, .85)[k % 4])
        pads((41, 53, 60, 65), a13, a14, .07, .7)
    scene("lanes", a13, a14 - .1, lanes, .05, .5, "land", .06)
    # ============ one DROP: the band stops ============
    a15, a16, ln = s[15], s[16], B["lands"]
    scene("last", a14, a15 - .1, lambda: (pads((53, 60, 65), a14, a15, .06, .4, .2), M(I.felt(53, r_(), 1.0), a14, .12), M(I.felt(48, r_(), .8), B["polite"] + 3, .08)), .3, 1.0, "hall", .10)
    scene("jam", a15, a16 - .1, lambda: ([M(I.pizz(m, r_(), .2), a15 + k * P / 2, .12, .3 * (-1) ** k) for k, m in enumerate((53, 60, 57)) if a15 + k * P / 2 < a16 - 1], pads((53, 60), a15, a16, .03, .3, .1)), .3, .6, "square", .05)
    # ============ and the upbeat ============
    def pickup():
        band(a16, TOTAL, .8, TOTAL - 2 * P, 4); [M(ac(m, F(P * .4)), TOTAL - q * P, .10, .15) for q, m in ((.5, 74), (.25, 76))]; [M(uk(m, .2), TOTAL - q * P, .08, -.3) for q, m in ((.5, 74), (.25, 76))]; pads((58, 60, 64), a16, TOTAL, .04, .5, .1)
    scene("pickup", a16, TOTAL - .02, pickup, .3, .08, "square", .01, None, [(a16, .45), (TOTAL - 6, .7), (TOTAL - 1, 1)])
    return BUS
