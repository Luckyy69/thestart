# The music of "Your water is older than the SUN": THE OLDEST CUSTOMER. F major, about 125 beats a minute, a dry little strut: plucked bass, off-beat strings, a hand drum, and one short dignified tune.
#   THE OLD GENTLEMAN: six notes (down a third, up a fifth, down a seventh, a little shrug). Wherever he goes he wears a new hat, and so does his tune: the SAME six notes at every stop, each time on another instrument and in another key:
#   the table: a low reed . the sun: a music box (a lullaby for a baby) . space: slow frozen glass . before the sun: only three single notes, in the dark, one for every flicker; BORN: the whole band as one chord
#   the rock bus: a twangy guitar at a trot . the fall: quicker and higher, until it hits . CLOUD: harp . OCEAN: squeeze box . SNOWMAN: music box and bells . THE LAKE: marimba, and three steps down
#   BEHIND THE HEDGE: a toy piano, far too innocent, DRY, nothing under it . the table again . THE QUEUE: every beat somebody joins, then a small brass band . the last laugh: on tiptoe, two low notes for the dinosaur, and straight back to frame 0.
# THE GRID: every cut is a downbeat; between two cuts there is a whole number of beats (as near to 14.5 frames as it gets). Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
MOT = (69, 65, 72, 62, 64, 60)                             # THE OLD GENTLEMAN: six notes
ANS = (70, 67, 74, 64, 65, 65)                             # ... and his answer, a step higher, home again
FIT = {4: (0, .67, 1, 2, 2.67, 3), 3: (0, .67, 1, 1.67, 2, 2.5), 2: (0, .33, .67, 1, 1.33, 1.67)}      # where the six notes lie in 4, 3 or 2 beats
CHS = {4: ((41, (57, 60, 65)), (41, (57, 60, 65)), (38, (57, 62, 65)), (36, (58, 60, 64))), 3: ((41, (57, 60, 65)), (38, (57, 62, 65)), (36, (58, 60, 64))), 2: ((41, (57, 60, 65)), (36, (58, 60, 64)))}      # bass, chord of every beat
KEY = dict(hook=0, win=0, space=-5, born=0, ride=2, close=2, fall=3, cloud=3, sea=5, snow=7, lake=-2, hedge=0, tab=0, line=0)      # the key of every stop
TUNES = {"gentleman": [(i, m) for i, m in enumerate(MOT + MOT)], "gentleman and answer": [(i, m) for i, m in enumerate(MOT + ANS)], "hedge": [(i, m) for i, m in enumerate((69, 65, 72, 62, 64, 60, 65))], "tiptoe": [(i, m) for i, m in enumerate((57, 53, 60, 50, 52, 48))]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, win=-17.5, space=-20, dark=-31, born=-15.0, ride=-15.0, close=-16.0, fall=-15.5, dizzy=-23, cloud=-17.5, sea=-16.0, snow=-16.5, lake=-17.5, hedge=-21, oops=-26, tab=-19.5, after=-24, line=-17.5, queue=-14.5, laugh=-23, pickup=-19.5)

def beats(a, z):                                       # a scene -> (how many beats, frames per beat)
    n = int(np.clip(round((z - a) / 14.5), 2, 4)); return n, (z - a) / n
def times(C):
    """when the six notes play, scene by scene: -> {name: [frames]} (also read by the checks of build.py)"""
    B, s, T = C["beats"], {q["id"]: q["a"] for q in C["shots"]}, {}
    def m(name, a, z): n, p = beats(a, z); T[name] = [a + p * q for q in FIT[n]]
    m("hook", 0, s[2]); m("win", s[2], s[3]); m("space", s[3], s[4]); T["dark"] = list(B["flick"]); T["born"] = [B["born"] + 1.6 * i for i in range(6)]; m("ride", s[5], s[6]); m("close", s[6], s[7])
    L = B["hit"] - s[7]; T["fall"] = [s[7] + L * (1 - (1 - i / 12) ** 1.5) for i in range(12)]; m("cloud", s[8], s[9]); m("sea", s[9], s[10]); m("snow", s[10], s[11]); m("lake", s[11], B["sip"][0])
    m("hedge", s[12], B["oops"] - 1); m("tab", s[13], B["used"]); m("line", s[14], B["next"]); T["queue"] = [B["next"] + 2.6 * i for i in range(6)]; return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"meadow": (make_ir(.55, 1019, hf=1.0), .10), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "space": (make_ir(2.0, 933, hf=.8, pre=.02), .22), "small": (make_ir(.35, 1037, hf=.9), .05), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="meadow", tail=1.2, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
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
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}
    V = {"reed": lambda m, d: add(nrm(I.clarinet(m, r_(), max(d, .12))), .6 * nrm(I.pizz(m, r_(), .3))), "box": lambda m, d: I.mbox(m, r_(), .6), "ice": lambda m, d: add(nrm(I.cglass(m, r_(), 1.2)), .4 * nrm(I.celesta(m, r_(), 1.0))), "twang": lambda m, d: I.twang(m, r_(), max(d, .3)), "brass": lambda m, d: I.toybrass(m, r_(), max(d, .12)),
         "harp": lambda m, d: I.color(m, r_(), .5), "squeeze": lambda m, d: I.accordion(m, r_(), max(d, .14)), "snow": lambda m, d: add(nrm(I.mbox(m, r_(), .5)), .5 * nrm(I.glock(m, r_(), .5))), "wood": lambda m, d: add(nrm(I.marimba(m, r_(), .35)), .4 * nrm(I.woodflute(m, r_(), max(d, .1)))), "toy": lambda m, d: I.toypiano(m, r_(), .25), "tip": lambda m, d: add(nrm(I.pizz(m, r_(), .16)), .5 * nrm(I.xylo(m, r_(), .14)))}
    def tune(name, voice, g, tr=0, p=0.0, notes=MOT, art=.8, spread=0.0, end=None):      # the six notes in this stop's hat
        ts = T_[name]; e = end or ts[-1] + 7
        for i, (f, m) in enumerate(zip(ts, notes)): nx = ts[i + 1] if i + 1 < len(ts) else e; M(V[voice](m + tr, F((nx - f) * art)), f, g * (1.12 if i in (0, 2) else 1), p + spread * ((-1) ** i))
    def strut(a, z, tr=0, g=1.0, bass=1.0, chord=1.0, drum=1.0, low="pluck", off="pizz", shake=1.0):      # bass on the beat, chord and hand drum off it
        n, p = beats(a, z); c = CHS[n]
        for k in range(n):
            f = a + k * p; lo, ch = c[k]
            M(I.warmbass(lo + tr + (12 if lo + tr < 38 else 0), r_(), F(p * .5)), f, .20 * bass * g); M(I.ubass(lo + tr + (12 if lo + tr < 38 else 0), r_(), .35) if low == "pluck" else I.tuba(lo + tr + (12 if lo + tr < 38 else 0), r_(), .22), f, .17 * bass * g); M(I.hand(r_(), 45), f, .14 * drum * g); M(I.kick(r_(), .2), f, .08 * drum * g)
            for q, u in ((.5, 1.0), (.83, .55)):
                h = f + q * p
                for i, m in enumerate(ch): x = {"pizz": lambda: I.pizz(m + tr, r_(), .2), "uke": lambda: I.uke(m + tr + 12, r_(), .25), "harp": lambda: I.harp(m + tr, r_(), .5), "pah": lambda: I.pah(m + tr, r_(), .09), "box": lambda: I.mbox(m + tr + 12, r_(), .3), "stab": lambda: I.nylon(m + tr, r_(), .25)}[off](); M(x, h + .1 * i, .060 * u * chord * g, (-.45, .1, .5)[i])
                M(I.hand(r_(), 57), h, .075 * u * drum * g, .25)
            for q in (0, .33, .67): M(I.shaker(r_(), .06), f + q * p, (.018 if q else .010) * shake * g, .45)
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, tr=0, ms=(57, 60, 65, 69, 72, 77), lo=41): [M(I.harp(m + tr, r_(), 1.2), f + .12 * i, .10 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m + tr, r_(), F(d), .7), f, .060 * g, (-1) ** i * .5) for i, m in enumerate(ms[:4])]; [M(I.vibes(m + tr, r_(), .9), f, .05 * g, (-1) ** i * -.5) for i, m in enumerate(ms[2:])]; M(I.warmbass(lo + tr, r_(), F(d)), f, .24 * g); M(I.timp(lo + tr, r_(), .7), f, .16 * g); M(I.taiko(r_(), 40, .5, .5), f, .10 * g)      # one warm chord of the whole band
    # ============ THE TABLE: groove and tune from the very first sample ============
    scene("hook", 0, s[2], lambda: (strut(0, s[2], off="uke", chord=2.0, shake=2.2), [M(I.woodblock(69 + 3 * (i % 2), r_()), s[2] / 3 * (i / 3 + 1 / 6), .080, .35) for i in range(9)], tune("hook", "reed", .14, 0, .15), [M(V["wood"](m - 12, .2), f, .05, -.4) for f, m in zip(T_["hook"], MOT)]), .02, .15, tail=.02)
    # ============ THE SUN: a lullaby for a baby ============
    scene("win", s[2], s[3] - .02, lambda: (strut(s[2], s[3], 0, .75, off="box", drum=.35, chord=.9), tune("win", "box", .15, 12, .25), tune("win", "box", .06, 0, -.35), pads((57, 65), s[2], s[3], .03)), .05, .3, tail=.04)
    # ============ SPACE: frozen, slow, wide, no drum ============
    def space(): pads((52, 55, 60, 64), s[3], s[4], .05, .5, .15); tune("space", "ice", .13, KEY["space"] + 12, 0, spread=.45); [M(I.warmbass(m, r_(), F(20)), f, .12) for f, m in ((s[3], 48), ((s[3] + s[4]) / 2, 43))]
    scene("space", s[3], s[4] - .02, space, .3, .5, "space", .10)
    # ============ BEFORE THE SUN: the dark, three single notes, and then everybody ============
    bo = B["born"]
    def dark(): pads((48, 55), s[4], bo, .05, .35, .3); [M(I.trem(m, r_(), F(bo - 1 - B["flick"][0]), 12, .6), B["flick"][0], .035, p) for m, p in ((60, -.4), (64, .4))]; [M(V["ice"](m, .4), f, .10 + .02 * k, (-.3, .3, 0)[k]) for k, (f, m) in enumerate(zip(B["flick"], MOT))]; [M(I.timp(48, r_(), .25), bo - 9 + 1.5 * k, .02 + .02 * k) for k in range(5)]
    scene("dark", s[4], bo - .8, dark, .3, .3, "space", .02, gain=[(s[4], .6), (B["flick"][0], .7), (bo, 1.3)])
    scene("born", bo, s[5] - .02, lambda: (bloom(bo, s[5] - bo, 1.3), pads((57, 60, 65, 69), bo, s[5], .05), tune("born", "harp", .11, 12, spread=.4), strut(bo, s[5], 0, .45, bass=.4)), .02, .5, "meadow", .10)
    # ============ THE ROCK BUS: a trot ============
    def trot(a, z, g=1.0): n, p = beats(a, z); [M(I.hoof((67, 74, 72)[i % 3], r_()), a + p * i / 3, (.085, .045, .065)[i % 3] * g, (-.25, .3, .1)[i % 3]) for i in range(3 * n)]
    scene("ride", s[5], s[6] - .02, lambda: (strut(s[5], s[6], KEY["ride"], 1.0, off="stab"), trot(s[5], s[6]), tune("ride", "twang", .17, KEY["ride"] - 12, .2)), .03, .15, tail=.03)
    scene("close", s[6], s[7] - .02, lambda: (strut(s[6], s[7], KEY["close"], 1.0, low="tuba", off="stab"), trot(s[6], s[7], .8), tune("close", "twang", .12, KEY["close"] - 12, -.3), tune("close", "brass", .06, KEY["close"], .3, art=.5)), .03, .15, tail=.03)
    # ============ THE FALL: quicker and quicker, higher and higher, and nothing after it ============
    hi_, po = B["hit"], B["pops"]
    scene("fall", s[7], hi_ - .4, lambda: ([(M(V["wood"]((MOT + tuple(m + 5 for m in MOT))[i] + KEY["fall"], .12), f, .10 + .006 * i, .5 * (-1) ** i), M(I.hand(r_(), 45 + i), f, .08 + .01 * i)) for i, f in enumerate(T_["fall"])], [M(I.trem(m, r_(), F(hi_ - s[7]), 14), s[7], .035, p) for m, p in ((63, -.4), (67, .4))], M(I.warmbass(44, r_(), F(12)), s[7], .15), M(I.warmbass(46, r_(), F(hi_ - s[7] - 12)), s[7] + 12, .15)), .05, .2, tail=.01, gain=[(s[7], .7), (hi_, 1.25)])
    scene("dizzy", po - 1, s[8] - .02, lambda: [M(I.toypiano(m, r_(), .3), po + 2.2 * k, .10, .6 * (-1) ** k) for k, m in enumerate((72, 68, 75, 65, 67)) if po + 2.2 * k < s[8] - 1], .3, .3, "small", .02)
    # ============ THE ALBUM: cloud, ocean, snowman: three hats, three keys, always higher ============
    scene("cloud", s[8], s[9] - .02, lambda: (strut(s[8], s[9], KEY["cloud"], .7, off="harp", drum=.4, chord=1.2), tune("cloud", "harp", .15, KEY["cloud"], 0, spread=.4), pads((60, 63, 68), s[8], s[9], .035)), .05, .3, tail=.05)
    scene("sea", s[9], s[10] - .02, lambda: (strut(s[9], s[10], KEY["sea"], 1.0, low="tuba", off="uke"), tune("sea", "squeeze", .12, KEY["sea"], .1), tune("sea", "squeeze", .05, KEY["sea"] - 12, -.3)), .03, .15, tail=.03)
    def bells(a, z): n, p = beats(a, z); [M(I.triangle(r_(), .10), a + p * i / 3, .020 if i % 3 else .032, .4 * (-1) ** i) for i in range(3 * n)]
    scene("snow", s[10], s[11] - .02, lambda: (strut(s[10], s[11], KEY["snow"] - 12, .85, off="box"), bells(s[10], s[11]), tune("snow", "snow", .14, KEY["snow"], .1), pads((60, 64, 67), s[10], s[11], .025)), .03, .2, tail=.05)
    # ============ THE LAKE: polite wood; three steps down; it ends DRY with the picture ============
    sp = B["sip"]
    def lake():
        strut(s[11], sp[0], KEY["lake"], .85, low="tuba", off="stab"); tune("lake", "wood", .15, KEY["lake"], .25); [(M(I.tuba(m, r_(), .16), f, .15, -.3), M(I.hand(r_(), 45), f, .10)) for f, m in zip(sp, (51, 48, 46))]; [M(I.pizz(m, r_(), .16), f + 2.4, .07, .3) for f, m in zip(sp, (63, 60, 58))]
    scene("lake", s[11], s[12] - .3, lake, .05, .8, "small", .01)
    # ============ BEHIND THE HEDGE: a toy piano, far too innocent. DRY: short plucked and struck notes only, nothing that flows, rings on or glides ============
    oo = B["oops"]; Th = T_["hedge"]
    scene("hedge", s[12] + .1, oo - 1, lambda: (tune("hedge", "toy", .16, KEY["hedge"] + 12, .15), [M(I.pizz(m, r_(), .16), f, .10, -.35) for f, m in zip(np.linspace(s[12], oo - 1, 7)[:-1], (53, 57, 50, 57, 48, 52))], [M(I.woodblock(72, r_()), f, .03, .4) for f in np.linspace(s[12], oo - 1, 7)[:-1] + (oo - 1 - s[12]) / 12]), .05, .1, "dry", .01)
    scene("oops", oo + 4, s[13] - .3, lambda: [M(I.mute(m, r_(), .16), oo + 5 + 2.6 * k, .12, -.3 + .3 * k) for k, m in enumerate((57, 53))], .1, .3, "dry", .01)
    # ============ THE TABLE AGAIN: thinner; USED stops it ============
    us, ln = B["used"], s[14]
    scene("tab", s[13], us - .4, lambda: (strut(s[13], us, 0, .8, off="stab", drum=.5, shake=.5), tune("tab", "reed", .15, 0, -.2)), .05, .2, tail=.02)
    scene("after", us + 5, ln - .02, lambda: [(M(I.pizz(m, r_(), .2), us + 7 + 3.4 * k, .10, (-.3, .3, 0)[k]), M(I.clarinet(m - 12, r_(), .08), us + 7 + 3.4 * k, .04)) for k, m in enumerate((60, 58, 52)) if us + 7 + 3.4 * k < ln - 1.5], .3, .3, "small", .03)
    # ============ THE QUEUE: every beat somebody joins ... and the band ============
    nx, la = B["next"], s[15]
    def line(): strut(ln, nx, 0, .9, low="tuba", off="pah", chord=.9); tune("line", "reed", .13, 0, .2); [M(I.march_snare(r_(), .08), nx - 8 + 1.0 * k, .015 + .008 * k, .1) for k in range(8)]
    scene("line", ln, nx - .5, line, .05, .2, tail=.02, gain=[(ln, .6), (nx - 8, .9), (nx, 1.2)])
    scene("queue", nx, la - .02, lambda: (bloom(nx, la - nx, 1.0), tune("queue", "brass", .10, 0, .1, art=.9), tune("queue", "brass", .06, -12, -.3, art=.9), [(M(I.tuba(m, r_(), .18), nx + (la - nx) * q, .18), M(I.hand(r_(), 45), nx + (la - nx) * q, .12)) for q, m in ((0, 41), (.33, 48), (.67, 48))]), .02, .3, tail=.04)
    # ============ THE LAST LAUGH: on tiptoe; two low notes for the dinosaur; straight into frame 0 ============
    ld, du, dd = B["land14"], B["dinoUp"][0], B["dinoDown"][0]
    scene("laugh", la, dd, lambda: ([M(V["tip"](m + 12, .1), la + (du - la) * k / 4, .13, .4 * (-1) ** k) for k, m in enumerate((57, 53, 60, 50))], [(M(I.tuba(m, r_(), .3), f, .22, .3), M(I.clarinet(m + 12, r_(), .22), f, .07, .3), M(I.pizz(m + 12, r_(), .25), f, .10, .3)) for f, m in ((du, 41), (du + 4.5, 47))], [M(V["tip"](m + 12, .1), du + 8.5 + (dd - du - 8.5) * k / 2, .12, -.3 + .6 * k) for k, m in enumerate((52, 48))]), .05, .3, "small", .05)
    scene("pickup", dd, TOTAL - .02, lambda: ([(M(I.ubass(m, r_(), .2), f, .16), M(I.warmbass(m, r_(), .16), f, .14), M(I.hand(r_(), 45 + 2 * k), f, .10 + .015 * k), [M(I.nylon(q, r_(), .2), f + (TOTAL - dd) / 8, .05, p) for q, p in ((58, -.4), (60, .1), (64, .5))]) for k, (f, m) in enumerate(zip(np.linspace(dd, TOTAL, 5)[:-1], (48, 50, 52, 48)))], [M(V["reed"](m, .1), f, .11, .15) for f, m in zip(np.linspace(dd, TOTAL, 5)[1:-1], (60, 64, 67))]), .1, .1, tail=.01, gain=[(dd, .6), (TOTAL - 4, 1)])
    return BUS
