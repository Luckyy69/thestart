# The music of "Snow EATS sound": A VILLAGE BAND ON A WINTER EVENING. C major, a cheerful polka of about 164 beats a minute: tuba on the beat, short brass off it, THE RIFF on toy brass and plucked strings.
#   THE SOUND IS THE JOKE. The hook: the band from the very first sample; every block that lands in the snow takes the treble and half of the band with it . SILENT: only a tiny muffled thread is left, a music box under a metre of snow . the creature: three low polite notes on tiptoe . the giant block . swallowed: the thread again
#   the riff comes back plucked, dives through the cover with the camera . INSIDE: the riff through a pillow, soft crystal glass . the loudest guest: the band again . the shaft sinks . LOST: single notes behind far walls . the dormitory: the riff as a lullaby
#   melting: it warms up and runs . THE FREEZE: glass that climbs . the shutters: the beat of the riff on wood . THE WALL: everything bright, hard, with an echo . the calls, the pile, BACK! . fresh snow: calm
#   MOUTH FULL: the whole band plays the riff as grandly as it can, under a blanket . last laugh . the upbeat, straight into frame 0.
# THE GRID: 660 frames = 60 beats of 11 frames; every scene starts on its own moment of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 79), (.5, 79), (1, 76), (1.5, 81), (2, 79), (3, 74), (3.5, 77), (4, 76), (4.5, 76), (5, 72), (5.5, 77), (6, 74), (6.5, 71), (7, 72)]      # THE RIFF, (beat, midi)
CH = [(48, (60, 64, 67)), (43, (59, 62, 65)), (48, (60, 64, 67)), (43, (59, 62, 65))]      # two beats each: bass, off-beat chord
SNOWM = (50, 53, 48)                                       # THE SNOW CREATURE: three low polite notes
HEY, HONK, DING, BOOM = 72, 71, 74, 48                     # the notes of the noise blocks
LULL = [(0, 79), (1, 76), (1.5, 81), (2, 79), (3, 72), (3.5, 77), (4, 76), (5, 72)]
TUNES = {"riff": TH + [(8 + q, m) for q, m in TH[:6]], "lullaby": LULL, "creature": [(0, 50), (1, 53), (2, 48), (3, 50), (4, 53), (5, 48)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, world=-16.5, hush=-32, peek=-22, awake=-21, roll=-20, after=-29, fresh=-20, inn=-21, holes=-20.5, guest=-16.5, shaft=-21, lost=-24, dorm=-24, melt=-20, frost=-20, slam=-20, shut=-25, wall=-18, bounce=-20, back=-21, calm=-22.5, full=-11.8, laugh=-26, pickup=-22)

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
    def band(a, z, g=1.0, k0=0, p_=P, gk=lambda f: 1.0, big=0.0, brush=1.0):      # OOM - pah: the tuba on the beat, short brass between the beats, a brush of snow
        k = 0
        while a + k * p_ < z - .5:
            lo, ch = CH[((k + k0) // 2) % 4]; f = a + k * p_; q = g * gk(f); h = f + p_ / 2; b_ = lo if (k + k0) % 2 == 0 else (43 if lo == 48 else 50)
            M(I.tuba(b_, r_(), F(p_ * .42)), f, .23 * q); M(I.ubass(b_, r_(), .25), f, .10 * q); M(I.brush(r_(), .09), f, .035 * q * brush, -.25); M(I.hand(r_(), 48), f, .055 * q * brush)
            if h < z - .5: [M(I.pah(m, r_(), F(p_ * .24)), h, .060 * q, p) for m, p in zip(ch, (-.55, .1, .55))]; M(I.brush(r_(), .09), h, .055 * q * brush, .3); M(I.rim(r_()), h, .014 * q * brush, .45)
            if big: [M(I.majestic(m, r_(), F(p_ * .8)), f, .055 * big * q, p) for m, p in zip(ch, (-.6, .6, 0))]; M(I.timp(b_ - 12 if b_ > 47 else b_, r_(), .6), f, .17 * big * q); (M(I.timp(b_ - 12 if b_ > 47 else b_, r_(), .4), h, .08 * big * q) if h < z - .5 else None)
            k += 1
    tb = lambda m, d: I.toybrass(m, r_(), d); pz = lambda m, d: I.pizz(m, r_(), .3); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); vb = lambda m, d: I.vibes(m, r_(), max(d, .5), .7, 3.2); uk = lambda m, d: I.uke(m, r_(), .35); hn = lambda m, d: I.horn(m, r_(), d, .7); xy = lambda m, d: add(nrm(I.xylo(m, r_())), .6 * nrm(I.glock(m, r_(), .4)))
    def riff(a, z, g=.10, p=.2, tr=0, b0=0.0, voice=None, gk=lambda f: 1.0, line=TH, p_=P, art=.82):
        for (q, m), nx in zip(line, [q for q, _ in line[1:]] + [8]):
            f = a + (q - b0) * p_
            if b0 <= q and f < z - 1: M((voice or tb)(m + tr, F(min((nx - q) * p_ * art, z - f))), f, g * gk(f), p)
    def duo(a, z, g=1.0, b0=0.0, **k): riff(a, z, .125 * g, .15, 0, b0, tb, **k); riff(a, z, .085 * g, -.3, 0, b0, uk, **k); riff(a, z, .045 * g, -.1, -12, b0, hn, **k)      # toy brass and plucked strings together
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    s = {q["id"]: q["a"] for q in C["shots"]}
    # ============ THE HOOK: the band, and what the snow leaves of it ============
    p1, hi, di = B["plop1"], B["honkIn"], B["dingIn"]
    scene("hook", 0, s[2], lambda: (band(0, s[2]), duo(0, s[2])), .02, .1, "square", .01, [(0, 11000), (p1 - .5, 11000), (p1 + 1.5, 420), (p1 + 4, 700), (s[2], 4500)], [(0, 1), (p1, 1), (p1 + 1.5, .45), (s[2], .8)])
    scene("world", s[2], s[3] - .1, lambda: (band(s[2], s[3], 1, 2), duo(s[2], s[3], 1, 3)), .05, 1.5, "square", .05, [(s[2], 6500), (hi - .5, 6500), (hi + 1.5, 380), (hi + 4, 950), (di - .5, 950), (di + 1.5, 200), (s[3], 240)], [(s[2], 1), (hi, 1), (hi + 1.5, .42), (di, .5), (di + 1.5, .12), (s[3], .10)])
    # ============ SILENT: one thread of the riff, very far down ============
    def thread(a, z, b0=0.0, g=1.0): riff(a, z, .10 * g, .1, -12, b0, mb, p_=P); pads((48, 55), a, z, .035 * g, .3, .1)
    scene("hush", s[3], s[4] - .1, lambda: thread(s[3], s[4]), .8, 1.0, "hall", .05, [(s[3], 420), (s[4], 380)])
    # ============ THE CREATURE ============
    ey, rf, gu, a5, a6 = B["eyes"], B["roof"], B["gulp"], s[5], s[6]
    scene("peek", s[4], ey - .3, lambda: ([M(I.pizz(m, r_(), .25), s[4] + q, .15, p) for q, m, p in ((0, 48, -.3), (P / 2, 55, .3)) if s[4] + q < ey - 1], pads((48, 54), s[4], ey, .04, .4, .05)), .3, .2, "square", .02)
    scene("awake", ey, a5 - .1, lambda: (pads((48, 55, 64), ey, a5, .05, .5, .05), [M(I.pizz(m, r_(), .22), ey + q * P / 2, .11, .4 * (-1) ** q) for q, m in ((1, 64), (2, 67))]), .05, .6, "hall", .06)
    def roll():
        L_ = gu - a5; n = max(3, int(L_ / 1.8)); [M(I.timp((43, 48)[k % 2], r_(), .3), a5 + k * L_ / n, .06 + .12 * (k / n) ** 1.3) for k in range(n)]; [M(I.majestic(m, r_(), F(L_ / 3 * 1.02)), a5 + L_ / 3 * k, .06 + .02 * k, p) for k, c in enumerate(((55, 59), (55, 62), (59, 65))) for m, p in zip(c, (-.4, .4))]
    scene("roll", a5, gu, roll, .1, .1, "square", .01)
    scene("after", gu + 5, a6 - .1, lambda: thread(gu + 5, a6, 0), .8, .8, "hall", .05, [(gu, 260), (a6, 480)])
    # ============ through the cover ... INSIDE THE SNOW ============
    dv, a7, a8, a9 = B["dive"], s[7], s[8], s[9]; ol = lambda f: (f / P) % 8
    scene("fresh", a6, a7 - .1, lambda: (band(a6, a7, .5, 0, brush=.6), riff(a6, a7, .12, .1, 0, 0, uk), riff(a6, a7, .07, -.3, -12, 0, pz)), .1, .3, "square", .1, [(a6, 7000), (dv, 7000), (dv + 5, 900), (a7, 480)])
    glass = lambda ms, a, step, g=.06: [M(I.cglass(m, r_(), .8), a + k * step, g, (.7, -.7, .4, -.4, 0)[k % 5]) for k, m in enumerate(ms)]
    scene("inn", a7, a8 - .1, lambda: (band(a7, a8, .8, 3), duo(a7, a8, 1.1, 3)), .2, .3, "hall", .15, [(a7, 460), (a8, 520)])
    scene("holes", a8, a9 - .1, lambda: (band(a8, a9, .8, 5), duo(a8, a9, 1.1, 5), glass((84, 88, 91, 86, 93, 88), a8 + P / 2, P / 2, .012)), .1, .3, "crystal", .12, [(a8, 520), (a9, 560)])
    # ============ THE LOUDEST GUEST, dives, sinks, is lost, falls asleep ============
    j9, a10, cu, a11, a12, a13 = B["jump9"], s[10], B["cushion"], s[11], s[12], s[13]
    scene("guest", a9, a10 - .1, lambda: (band(a9, a10, 1.0, 0), duo(a9, a10)), .02, .3, "square", .02, [(a9, 9000), (j9, 9000), (a10, 5000)])
    dn = (79, 76, 74, 72, 67, 64, 62, 60)
    scene("shaft", a10, a11 - .1, lambda: ([(M(I.harp(m, r_(), .5), a10 + (cu - a10) * k / len(dn), .11, .5 * (-1) ** k), M(I.vibes(m - 12, r_(), .5, .6), a10 + (cu - a10) * k / len(dn), .06, -.4 * (-1) ** k)) for k, m in enumerate(dn)], pads((48, 55, 60), a10, a11, .04, .4, .1), M(I.felt(48, r_(), .6), cu, .12)), .1, .5, "crystal", .12, [(a10, 3800), (cu, 520), (a11, 480)])
    def lost():      # single notes of the riff behind far walls, now left, now right
        [M(I.pizz(m, r_(), .3), a11 + q * P * .72, .12, p) for q, m, p in ((0, 67, .5), (.5, 67, .7), (1, 64, .3), (2, 69, -.6), (2.5, 67, -.4), (3.5, 62, -.7)) if a11 + q * P * .72 < a12 - 1]; pads((48, 54, 60), a11, a12, .035, .4, .2); glass((87, 86), a11 + 6, 13, .010)
    scene("lost", a11, a12 - .1, lost, .3, .5, "crystal", .12, [(a11, 760), (a12, 600)])
    scene("dorm", a12, a13 - .1, lambda: (riff(a12, a13, .12, .1, -12, 0, mb, line=LULL, p_=(a13 - a12) / 5), pads((48, 55, 64), a12, a13, .05, .35, .3), [M(I.felt(m, r_(), .8), a12 + q * (a13 - a12) / 5, .10) for q, m in ((0, 48), (2, 43), (4, 48))]), .4, .8, "crystal", .12, [(a12, 700), (a13, 460)])
    # ============ it melts ... it FREEZES ============
    a14, fz, a15, sl, se, sh_, a17 = s[14], B["freeze"], s[15], B["slam"], B["slamEnd"], B["shut"], s[17]
    scene("melt", a13, fz - .1, lambda: (riff(a13, a14, .11, .1, 0, 0, uk), riff(a13, a14, .05, -.3, -12, 0, vb), band(a13, a14, .45, 0, brush=.5), harp((67, 71, 74, 77, 79, 83, 86, 89), a14 - 6, a14, .05), pads((50, 56, 65), a14, fz, .06, .5, .1), [M(I.pizz(m, r_(), .3), a14 + k * P / 2, .11, .4 * (-1) ** k) for k, m in enumerate((77, 74, 71, 68)) if a14 + k * P / 2 < fz - 1]), .3, .4, "square", .05, [(a13, 1200), (a13 + 12, 5000), (fz, 2600)])
    scene("frost", fz, a15 - .1, lambda: ([M(I.glass(m, r_(), F(a15 - fz - q), .25), fz + q, .035, p) for q, m, p in ((0, 79, -.6), (3, 84, .6), (6, 90, 0))], pads((43, 50, 54), fz, a15, .05, .7, .2), [M(I.trem(m, r_(), F(a15 - fz), 15), fz, .035, p) for m, p in ((67, .5), (74, -.5))]), .5, .6, "crystal", .2)
    def slam():      # the beat of the riff on wood and skin, counted back from the last shutter; it climbs
        k = 0
        while se - k * P / 2 >= a15: f = se - k * P / 2; M(I.woodbox((55, 55, 52, 57, 55, 50, 53)[k % 7], r_(), .2), f, .10 + .05 * (f - a15) / (se - a15), .3 * (-1) ** k); (M(I.timp(43, r_(), .3), f, .12) if k % 2 == 0 else None); M(I.stab((67, 67, 64, 69, 67, 62, 65)[k % 7], r_(), .10, .8), f, .05, -.3); k += 1
        pads((43, 50, 56), a15, s[16], .045, .6, .2)
    scene("slam", a15, s[16] - .1, slam, .1, .3, "square", .02)
    scene("shut", sh_ + 2, a17 - .1, lambda: (pads((36, 43), sh_ + 2, a17, .07, .4, .1), [M(I.pizz(m, r_(), .3), sh_ + 2 + q, .08, p) for q, m, p in ((3.5, 55, -.4), (9, 54, .4))]), .5, .6, "crystal", .1)
    # ============ THE ICY WALL: bright, hard, and everything comes back ============
    a18, a19, a20 = s[18], s[19], s[20]; stac = lambda m, d: add(nrm(I.toybrass(m, r_(), .10, 1.3)), .5 * nrm(I.xylo(m, r_())))
    def hard(a, z, k0, g=1.0): riff(a, z, .10 * g, .2, 0, k0, xy); riff(a, z, .08 * g, -.1, 0, k0, stac); [M(I.woodblock((72, 79)[k % 2], r_()), a + k * P / 2, .05 * g, .5 * (-1) ** k) for k in range(int((z - a) / P * 2))]; [M(I.pizz((48, 55)[k % 2], r_(), .2), a + k * P, .10 * g) for k in range(int((z - a) / P + .99))]
    scene("wall", a17, a18 - .1, lambda: hard(a17, a18, 0), .02, .3, "ice", .12)
    scene("bounce", a18, a19 - .1, lambda: (riff(a18, a19, .10, 0, 0, 4, stac), [M(I.pizz((48, 55)[k % 2], r_(), .2), a18 + k * P, .10) for k in range(2)]), .02, .3, "ice", .05)
    ba = B["hits"][3]
    scene("back", a19, a20 - .1, lambda: (band(a19, a20, .8, 4), riff(a19, a20, .10, -.7, 0, 4, stac), riff(a19 + 2.75, a20, .08, .8, 0, 4, stac), riff(a19 + 5.5, a20, .05, -.8, 12, 4, xy), [M(I.majestic(m, r_(), F(a20 - ba) * .9), ba, .05, p) for m, p in ((60, -.6), (64, .6), (67, -.3), (72, .3))]), .02, 1.0, "ice", .10, [(a19, 12000), (a20 - 4, 12000), (a20, 1800)], [(a19, 1), (ba + 1, 1), (ba + 2.5, .35), (a20, .5)])
    # ============ fresh snow: calm ============
    a21, sw, fu, a22, sp = s[21], B["swell"], B["full"], s[22], B["slip"]
    scene("calm", a20, a21 - .1, lambda: (riff(a20, a21, .12, .1, -12, 0, vb), riff(a20, a21, .05, -.3, 0, 0, pz), pads((48, 55, 64), a20, a21, .05, .45, .3), [M(I.felt(m, r_(), .7), a20 + q * P, .10) for q, m in ((0, 48), (2, 43))]), .4, .5, "hall", .1, [(a20, 3200), (B["tuck"], 3200), (B["tucked"], 720), (a21, 640)])
    # ============ ITS MOUTH IS FULL: the whole band, as grand as it can, under a blanket; FULL falls on its third beat ============
    PF = (fu - sw) / 2; mj = lambda m, d: I.majestic(m, r_(), d, 1.1)
    def full():
        band(sw, a22, 1.0, 0, PF, big=1.0, brush=.4); riff(sw, a22, .17, .1, 0, 0, mj, p_=PF); riff(sw, a22, .12, -.4, -12, 0, mj, p_=PF); riff(sw, a22, .05, -.5, 0, 0, lambda m, d: I.section(m, r_(), d, .02, .1, .8), p_=PF)
        [M(I.timp(43, r_(), .2), fu - 8 + k * 1.6, .04 + .025 * k) for k in range(5)]
    scene("full", sw - .5, a22 + 1, full, 1.0, 2.0, "land", .05, [(sw, 300), (fu - 2, 480), (fu, 950), (a22 - 4, 880), (a22, 300)], [(sw, .45), (fu - 1, .62), (fu, 1), (a22, .95)])
    scene("laugh", a22 + 1, B["home"], lambda: (pads((48, 55), a22 + 1, B["home"], .05, .3, .1), [M(I.pizz(m, r_(), .2), B["joy"] + q, .11, .3) for q, m in ((0, 79), (P / 4, 79), (P / 2, 76)) if B["joy"] + q < B["eaten"]]), .5, 1.0, "square", .05)
    # ============ and the upbeat ============
    def pickup():
        k0 = int((TOTAL - B["home"]) / P) + 1; band(TOTAL - k0 * P, TOTAL, .9, 8 - k0); [M(tb(m, F(P * .4)), TOTAL - q * P, .10, .15) for q, m in ((1, 71), (.5, 74), (.25, 77))]; [M(uk(m, .2), TOTAL - q * P, .08, -.3) for q, m in ((1, 71), (.5, 74), (.25, 77))]
    scene("pickup", B["home"], TOTAL - .02, pickup, 1.0, .08, "square", .01, [(B["home"], 600), (TOTAL - 2, 9000), (TOTAL, 11000)], [(B["home"], .15), (TOTAL - 6, .35), (TOTAL - 3, 1)])
    return BUS
