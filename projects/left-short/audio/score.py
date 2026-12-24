# The music of "Left": THE THEME is a jungle temple adventure (pan flute, horns, brass, big low drums, logs), every time a bit too heroic for this hero.
#   the hook: the theme's first notes on the slammed wall, then a quiz clock that hops left, right, left . Too SLOW!: no music at all . THINK: small gears on three wheels, a creeping bass . the weird part: low, warm, far away in E flat .
#   UP: everything floats up; let go: notes that fall down the stairs . FRONT: a music box that sits on the turntable: one note for every eighth turn, it goes round us with him . FACE: the pling (build.py) .
#   the SAME on both sides: A PALINDROME: the notes read the same backwards, and what was left is right: turn time round AND swap the loudspeakers, and nothing has changed .
#   the office: a tired little waltz that starts again from the beginning, five times; every / single / TIME! = the same first bars, each time bigger . one in SEVEN: six equal notes and one wrong (the wrong one is in build.py) .
#   SYMMETRICAL!: the theme in full glory, two equal choirs, one from the left and one from the right . the outro: its second half, light . the last run-up: the theme's first notes again; its high note never comes: the pudding does . then no music at all until the wall turns.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats)
THEME = [(0, 62, .72), (.75, 69, .24), (1, 67, .48), (1.5, 71, .48), (2, 74, .95), (3, 76, .32), (3.33, 74, .32), (3.67, 72, .32), (4, 69, 1.4), (5.5, 65, .48), (6, 67, 1.9)]      # G mixolydian: a big step up to a proud long note, one more, down again, and the flat seventh of an old temple
THEMEH = [(0, "G"), (3, "C"), (4, "F"), (6, "G")]
WEIRD = [(0, 63, .9), (1, 68, .45), (1.5, 66, .9), (2.5, 61, 1.4)]
THINK = [(0, 50, .5), (1, 53, .4), (1.5, 52, .8), (2.5, 56, .4), (3, 55, .8), (4, 49, .5), (4.5, 50, .8)]
FLOAT = [(0, 79, .9), (1, 86, .9), (2, 84, .45), (2.5, 78, 1.3), (4, 83, 1)]
FALLS = [(0, 91, .4), (.5, 86, .4), (1, 84, .4), (1.5, 79, .4), (2, 76, .4), (2.5, 74, .4), (3, 67, .4), (3.5, 64, .4), (4, 60, .9)]
LOOP = [77, 81, 84, 79, 82, 86, 84, 76]      # the turntable, one note for every eighth turn; FACE = home again
MIRROR = [72, 79, 76, 81, 77, 84, 77, 81, 76, 79, 72]; MIRT = (-1, -.8, -.6, -.4, -.2, 0, .2, .4, .6, .8, 1); MIRP = (-.8, .8, .8, -.8, -.8, 0, .8, .8, -.8, -.8, .8)      # the note, when (-1 .. 1 around the middle of the picture), where: k and 10 - k are the same note on opposite sides
WALTZ = [(0, 74, 1.4), (1.5, 73, .45), (2, 74, .9), (3, 69, 1.8), (5, 65, .8)]
WALTZH = [(0, "Dm"), (3, "A7")]
STUDY = [(0, 69, .4), (.5, 73, .4), (1, 76, .4), (1.5, 71, .4), (2, 74, .4), (2.5, 68, .4), (3, 69, .7), (4, 78, .4), (4.5, 73, .4), (5, 74, .4), (5.5, 71, .4), (6, 69, .7)]
STUDYH = [(0, "A"), (1.5, "E"), (3, "A"), (4, "D"), (5.5, "E"), (6, "A")]
SIX = 76                                             # one in SEVEN: this note six times
CH = {"G": (43, (7, 11, 2)), "C": (36, (0, 4, 7)), "F": (41, (5, 9, 0)), "Dm": (38, (2, 5, 9)), "A7": (45, (9, 1, 4, 7)), "A": (45, (9, 1, 4)), "E": (40, (4, 8, 11)), "D": (38, (2, 6, 9)), "D7": (38, (2, 6, 9, 0))}
TUNES = {"theme": THEME, "weird": WEIRD, "think": THINK, "float": FLOAT, "falls": FALLS, "loop": [(k, m, 1) for k, m in enumerate(LOOP * 2)], "mirror": [(k, m, 1) for k, m in enumerate(MIRROR)], "waltz": WALTZ, "study": STUDY}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-14.0, think=-20, weird=-22, up=-20.5, fall=-17.5, front=-19, face=-15.5, but=-21, same=-17, w1=-19.5, w2=-19.5, w3=-17, w4=-15, w5=-12.5, study=-20, six=-18, odd=-23, sunset=-18, build=-12.5, master=-6.0, outro=-17.5, windup=-18.5, run=-16)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"temple": (make_ir(1.2, 611, hf=1.0, pre=.024), .15), "sky": (make_ir(3.0, 623, hf=.6, pre=.03), .40), "wood": (make_ir(.22, 613, hf=1.6), .07), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="temple", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40], C["eighth"] if name == "front" else C["rowX"] if name == "six" else 0))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if name == "master": e = np.sqrt(ndimage.uniform_filter1d(x ** 2, ns(.12), axis=1) + 1e-9); x = x * np.clip(e.mean(0) / e, .8, 1.25)      # (two choirs, equally strong at every moment)
            x = shelf(shelf(x, 2200, 3.0, 'high'), 160, -1.5, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- little helpers of the orchestra
    def tutti(f, d, ms, bass, g=1.0, bright=1.0, low=1.0, both=False):       # everybody on one chord; both = two equal choirs, one on each side
        for i, m in enumerate(ms):
            for p in ((-.8, .8) if both else (-.7 + 1.4 * i / max(len(ms) - 1, 1),)): M(add(nrm(I.section(m, r_(), d, .012, .10, 1.1 * bright)), .75 * nrm(I.brass(m, r_(), d, bright)) if 55 <= m < 82 else .6 * nrm(I.panflute(m, r_(), d)) if m >= 82 else .8 * nrm(I.horn(m, r_(), d))), f, .15 * g * (.75 if both else 1), p)
        M(I.dbass(bass, r_(), min(d, .6)), f, .25 * g * low); M(I.taiko(r_(), 41, .9), f, .30 * g * low)
    def crash(f, g, d=1.6): x = lp(I.cymbal(r_(), d), 9000); M(x, f, g, -.35); M(lp(I.cymbal(r_(), d), 9000), f, g, .35)
    def roll(f0, f1, m, g0, g1, step=1.35, fn=I.timp):
        n = max(2, int((f1 - f0) / step))
        for i in range(n): u = i / n; M(fn(m, r_(), .35), f0 + (f1 - f0) * u, g0 + (g1 - g0) * u ** 1.6, .15)
    def gliss(f0, f1, ms, g, p0=-.6, p1=.6, fn=I.harp):
        for i, m in enumerate(ms): u = i / max(len(ms) - 1, 1); M(fn(m, r_()), f0 + (f1 - f0) * u, g * (.6 + .4 * u), p0 + (p1 - p0) * u)
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):   # tremolo strings that grow
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.12):
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99, tr0=0):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr + tr0, r_(), max(F(d * bp) * .96, .08)), a + q * bp, g, p)
    vn, hn, br, fl = (lambda m, r, d: I.section(m, r, d, .018)), I.horn, (lambda m, r, d: I.brass(m, r, d, 1.1)), I.panflute
    mar, pz, lg, mb, gk, cl, cel = (lambda m, r, d: I.marimba(m, r)), (lambda m, r, d: I.pizz(m, r, .4)), (lambda m, r, d: I.logdrum(m, r)), (lambda m, r, d: I.musicbox(m, r)), (lambda m, r, d: I.glock(m, r)), I.clarinet, (lambda m, r, d: I.celesta(m, r))
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    # ============ 1. THE HOOK: the wall turns, the theme slams on it; then the quiz clock: left, right, left ============
    wall, bz, t0, tn = B["wall"] - TOTAL, B["buzz"], B["tick0"], B["tickN"]
    def hook():
        for i, f in enumerate(np.linspace(wall, -1.2, 7)): M(I.taiko(r_(), 38 + i, .5), f, .04 + .03 * i, .5 * (-1) ** i)
        held((38, 50, 57), wall, 0, .05, .2, .5); bp = float(B["gatesOpen"]); tutti(0, F(bp) * .7, (55, 59, 62, 67, 71, 74), 43, 1.0, 1.1, 1.3)
        tune(THEME, 0, bp, [(br, 0, .13, -.25), (hn, 0, .11, .35), (br, -12, .08, .2), (fl, 12, .09, 0)], .01, 2.01); [M(I.taiko(r_(), m), f, g, 0) for m, f, g in ((38, bp, .16), (43, 1.5 * bp, .10), (43, 2 * bp, .24))]; held((55, 62, 67), 2 * bp, t0 - 2 * tn, .03, .02, .6)
        n = int(round((bz - (t0 - 2 * tn)) / tn))
        for i in range(n):                               # tick (left), tock (right): block, log, marimba, all together on one side, then all on the other
            f, p = t0 + (i - 2) * tn, -.8 if i % 2 == 0 else .8; m = (55, 58, 55, 60, 55, 61, 62, 63)[min(i, 7)]
            M(I.woodblock(84 if i % 2 == 0 else 79, r_()), f, .13, p); M(I.marimba(m + 12, r_(), .3), f, .12 if i else .30, p); M(I.logdrum(m, r_(), .25), f, .12, p); M(I.pizz(43 if i % 2 == 0 else 38, r_(), .3), f, .10, 0); M(I.conga(r_(), "s"), f + tn / 2, .04 + .01 * i, p)
            if i == n - 1: [M(I.woodblock(84 if k % 2 == 0 else 79, r_()), f + k * tn / 4, .08 + .02 * k, .8 * (-1) ** k * (1 if p > 0 else -1)) for k in (1, 2, 3)]
        held((66, 72), t0 + tn, bz - .3, .03, .5, .5, .05)
    scene("hook", wall, bz, hook, 1, .4, "temple", .06)
    # (58 .. 92, Too SLOW!: no music at all: the spring has the stage)
    # ============ 2. THINK: three little wheels and a creeping bass ============
    th, wd = CUT(4), CUT(5)
    def think():
        for step, m, p, g in ((3, 91, -.75, .05), (4, 86, .75, .055), (6, 79, 0, .045)):
            for f in np.arange(th, wd - 1, step): M(G.gear(r_(), 2 ** ((m - 86) / 12)), f, g, p)
        b = (wd - th) / 5.4; tune(THINK, th, b, [(pz, 0, .12, 0), (cl, 0, .05, .25), (lg, 12, .035, -.25)]); [M(I.glass(m, r_(), F(9), .06), B["cross"] + 9 * i, .022, .6 * (-1) ** i) for i, m in enumerate((86, 85, 80))]
    scene("think", th, wd - .3, think, .05, .7, "wood", .08)
    # ============ 3. THE WEIRD PART: dark, low; the slabs open, the low sun: warm, far away in E flat ============
    up_, so = CUT(6), B["slabsOpen"]
    def weird():
        held((39, 46), wd, up_, .10, .4, .3, .04); M(I.taiko(r_(), 35, 1.0), wd, .13); held((51, 55, 58, 63), B["sunIn"], up_, .055, .4, .5, .08); M(I.taiko(r_(), 39, 1.1), so, .2); M(I.dbass(39, r_(), .8), so, .12); b = (up_ - so) / 4.05; tune(WEIRD, so, b, [(fl, 0, .10, -.2), (hn, -12, .08, .25)]); [M(I.marimba(m, r_(), .8), so + 6 * i + 3, .045, .6 * (-1) ** i) for i, m in enumerate((51, 58, 55, 63))]; swell((51, 55, 58), so, up_, .015, .2, .6, 9)
    scene("weird", wd, up_ - .3, weird, .3, .8, "sky", .12)
    # ============ 4. UP and FRONT ============
    lt, fr, u1 = B["letGo"], CUT(8), B["up"]
    def up():
        gliss(up_, u1, near((0, 4, 7, 9), 60, 11), .07, 0, 0, I.marimba); held((48, 60, 64, 66, 71), up_ + 2, lt, .035, .2, .55); b = (lt - u1) / 4.6; tune(FLOAT, u1, b, [(fl, 0, .08, 0), (cel, 0, .06, .4)]); [M(I.musicbox(m, r_()), u1 + b * (.5 + .5 * i), .035, .6 * (-1) ** i) for i, m in enumerate((79, 84, 88, 83, 86, 90, 83))]
    scene("up", up_, lt - .2, up, .1, .4, "sky", .06)
    def fall():
        b = (B["hat"] - lt) / 4.0; tune(FALLS, lt, b, [(mar, 0, .13, 0), (pz, -12, .08, 0), (mb, 0, .04, 0)]); h = B["hat"]; [M(I.pizz(m, r_(), .3), h + (fr - h) * q, .09, p) for m, q, p in ((48, 0, 0), (55, .33, -.4), (52, .55, .4), (48, .78, 0))]; [M(I.woodblock(m, r_()), h + (fr - h) * q, .04, p) for m, q, p in ((84, .33, .5), (79, .66, -.5))]
    scene("fall", lt, fr - .2, fall, .03, .5, "wood", .08)
    fc, bu = B["face"], CUT(10)
    def front():
        M(I.musicbox(LOOP[0], r_()), fr, .12, 0); held((53, 60, 69), fr, fc - .5, .025, .3, .4)
        for q in C["eighth"]:
            if q["f"] < fc - 1.2: a = q["n"] * np.pi / 4; m = LOOP[q["n"] % 8]; M(I.musicbox(m, r_()), q["f"], .12, .85 * float(np.sin(a))); M(I.pizz(m - 24 if q["n"] % 2 == 0 else m - 12, r_(), .25), q["f"], .05, -.85 * float(np.sin(a)))
        swell((65, 69, 72), fc - 14, fc - .5, .03, .05, .7, 13)
    scene("front", fr, fc - .2, front, .05, .3, "wood", .03)
    def face(): b = (bu - fc) / 4; tutti(fc, F(b) * .8, (57, 60, 65, 69, 72, 77), 41, .7, 1.0, .9); [(M(I.musicbox(m, r_()), fc + b * q, .11, p), M(I.marimba(m - 12, r_(), .3), fc + b * q, .07, -p)) for m, q, p in ((84, 1, -.6), (79, 1.5, .6), (81, 2, -.6), (77, 3, 0))]; M(I.pizz(41, r_(), .4), fc + 3 * b, .1)
    scene("face", fc, bu - .3, face, .03, .6, "temple", .08)
    # ============ 5. THE MIRROR: what the left does, the right does ... and the palindrome ============
    m0, of = CUT(11), CUT(12)
    def but():
        n = max(4, int(round((m0 - bu) / 6.65))); s_ = (m0 - bu) / n; [M(I.pizz(m, r_(), .3), bu + i * s_, .08, p) for i, (m, p) in enumerate(zip((48, 55, 48, 55, 48, 55, 48, 55), (-.7, .7) * 4)) if i < n]; held((60, 67, 72, 79), bu, m0, .02, .3, .4, .06)
    scene("but", bu, m0 - .2, but, .1, .4, "wood", .05)
    mid, half = (m0 + of) / 2, (of - m0) / 2 - 3.2
    def same():                                         # (every pair of notes is the same sound, on opposite sides, equally far from the middle)
        for k in range(6):
            sd = int(rng(900 + k).integers(1 << 30))
            for j in {k, 10 - k}:
                f, p, m = mid + half * MIRT[j], MIRP[j], MIRROR[j]
                for fn, tr, g in ((mar, 0, .15), (mb, 12, .07), (pz, -12, .08)): M(fn(m + tr, rng(sd), .4), f, g, p)
        for a, b in ((mid - half, mid), (mid, mid + half)): [M(I.pizz(m, rng(77), .4), f, .09, 0) for m, f in ((48, a), (43, (a + b) / 2), (48, b)) if not (a == mid and f == a)]
        x = np.zeros(ns(F(of - m0))); e = np.sin(np.pi * np.linspace(0, 1, len(x))) ** .7; t = np.arange(len(x)) / SR - F(of - m0) / 2; M(sum(np.cos(2 * np.pi * I.m2f(m) * t) for m in (60, 64, 67)) * e, m0, .05)      # (a soft organ that is itself the same backwards)
    scene("same", m0, of - .1, same, .5, .5, "dry", .01)
    # ============ 6. THE OFFICE: a tired little waltz, from the beginning, every single time ============
    db, ev, si, ti, st = C["office"]["drawersBack"][0], CUT(13), CUT(14), CUT(15), CUT(16); wb = (db - of) / 6
    def waltz(a, b, k):                                  # k = how big: more players on the same first bars
        for q, m, d in WALTZ:
            if a + q * wb < b - .5:
                d_ = F(d * wb); sag = m - .35 * np.clip(np.arange(ns(d_)) / ns(d_) - .3, 0, 1); M(I.bend(sag, r_(), "clar"), a + q * wb, .10, -.2); M(I.pizz(m - 12, r_(), .3), a + q * wb, .05, .2)
                if k > 0: M(I.section(m, r_(), d_, .015), a + q * wb, .06 + .02 * k, .5)
                if k > 1: M(I.brass(m - 12, r_(), d_, .9), a + q * wb, .09, -.5); M(I.xylo(m + 12, r_()), a + q * wb, .05, .4)
                if k > 2: M(I.brass(m, r_(), d_, 1.1), a + q * wb, .12, 0); M(I.glock(m + 12, r_()), a + q * wb, .04, 0); M(I.section(m + 12, r_(), d_, .015), a + q * wb, .08, -.6)
        for i in range(int(np.ceil((b - a - .5) / wb))):
            ro, pcs = chord_at(WALTZH, i % 6)
            if i % 3 == 0: M(I.tuba(ro, r_(), F(wb) * .7), a + i * wb, .12 + .03 * k, -.1); k > 1 and M(I.taiko(r_(), 40), a + i * wb, .06 * k)
            else: [M(I.pizz(m, r_(), .2) if k < 2 else I.horn(m, r_(), F(wb) * .5), a + i * wb, .05 + .01 * k, -.4 + .3 * j) for j, m in enumerate(near(pcs, 55)[:3])]; k > 1 and M(I.march_snare(r_()), a + i * wb, .03 * k, .3)
    for nm, a, b, k in (("w1", of, db, 0), ("w2", db, ev, 0), ("w3", ev, si, 1), ("w4", si, ti, 2), ("w5", ti, st, 3)): scene(nm, a, b - .15, lambda: waltz(a, b, k), .05, .6 if k < 3 else 8, "wood", .03)      # (the last one runs out of breath)
    # ============ 7. THE STUDY: tidy and sober ... six equal notes ============
    le, od, su = B["lean"], CUT(18), CUT(19)
    def study():
        b = (le - st) / 7.0; tune(STUDY, st, b, [(mar, 0, .10, -.2), (pz, 0, .05, .3)])
        for i in range(7): ro, pcs = chord_at(STUDYH, i); M(I.pizz(ro, r_(), .3), st + i * b, .09, .1); M(I.shaker(r_(), .05), st + (i + .5) * b, .02, .6 * (-1) ** i); M(I.pizz(near(pcs, 57)[i % 3], r_(), .2), st + (i + .5) * b, .04, .4)
        held((57, 64), st, le, .02, .3, .4)
    scene("study", st, le - .2, study, .05, .4, "wood", .06)
    def six():
        for i in range(6): f = le + i * (od - le) / 6; M(add(nrm(I.marimba(SIX, rng(5), .3)), .5 * nrm(I.musicbox(SIX, rng(6), .3))), f, .16, C["rowX"][i]); M(I.pizz(45, r_(), .25), f, .06, 0)
    scene("six", le, od - .1, six, .03, .3, "wood", .02)
    def odd(): b = (su - od) / 5; [M(I.pizz(m, r_(), .3), od + q * b, .09, p) for m, q, p in ((45, 1, -.2), (44, 2, .2), (43, 3, -.2), (42, 4, .2))]; held((57, 63), od + b, su, .02, .3, .4)
    scene("odd", od, su - .3, odd, .1, .7, "wood", .08)
    # ============ 8. SYMMETRICAL!: the sun is low, the theme gathers ... full glory from both sides ============
    ch, fo, en = B["cheer"], B["folded"], B["end"]; bt = (fo - ch) / 2.0      # beat 2 of the theme, its proud top note, is the moment when the picture folds together; the outro plays on in the same time
    def sunset(): b = (ch - su) / 4.05; tune(THEME, su - 4 * b, b, [(fl, 12, .10, 0), (hn, 0, .05, .3)], 3.99, 8); held((41, 53, 57, 60), su, su + 2 * b, .045, .2, .45); held((43, 55, 59, 62), su + 2 * b, su + 3 * b, .045, .1, .45); swell((50, 57, 60, 66, 69), su + 2.8 * b, ch, .04, .1, .7, 12); [M(I.harp(m, r_()), B["notStupid"] + 1.5 * i, .05, -.6 + .2 * i) for i, m in enumerate((55, 59, 62, 67, 71, 74, 79))]
    scene("sunset", su, ch - .2, sunset, .2, .4, "temple", .05)
    def build():
        V = [(br, 0, .11, -.7), (br, 0, .11, .7), (hn, -12, .08, 0), (fl, 12, .09, -.7), (fl, 12, .09, .7)]; tune(THEME, ch, bt, V, -.01, 1.99); held((38, 50, 57, 60, 66), ch, fo - .5, .05, .1, .6); n = 14
        for i in range(n): u = i / n; M(I.taiko(r_(), 43 if i % 2 else 41, .5), ch + (fo - ch) * u, .05 + .15 * u ** 1.5, -.7 if i % 2 else .7)
        gliss(fo - 8, fo - .3, near((2, 6, 9, 0), 55, 15), .06, -.8, 0); gliss(fo - 8, fo - .3, near((2, 6, 9, 0), 55, 15), .06, .8, 0)
    scene("build", ch, fo - .15, build, .1, .3, "temple", .02)
    def master():                                       # THE THEME, TWO EQUAL CHOIRS
        V = [(fn, tr, g, p) for fn, tr, g in ((br, 0, .13), (br, -12, .09), (vn, 12, .10), (fl, 12, .10), (hn, 0, .10), (gk, 24, .03)) for p in (-.8, .8)]; tune(THEME, ch, bt, V, 1.99, 4.45)
        for q, ms, ba, g, d in ((2, (55, 59, 62, 67, 71, 74, 79), 43, 1.2, .9), (3, (55, 60, 64, 67, 72), 36, .9, .8), (4, (53, 57, 60, 65, 69, 77), 41, 1.0, .5)): tutti(ch + q * bt, F(bt) * d, ms, ba, g, 1.15, 1.3, True)
        crash(fo, .05); [M(I.taiko(r_(), 41 if q % 1 == 0 else 46, .7), ch + q * bt, .16, p) for q in (2.5, 3, 3.33, 3.67, 4, 4.25) for p in (-.7, .7)]; [gliss(fo, fo + 8, near((7, 11, 2), 72, 11), .03, p, p, I.glock) for p in (-.8, .8)]
    scene("master", fo, en - .15, master, .02, .5, "temple", .10)
    # ============ 9. THE OUTRO: the theme goes home, light . the run-up . (then nothing) ============
    te, go, sp = B["tell"], B["go"], B["splash"]
    def outro():
        tune(THEME, ch, bt, [(fl, 12, .12, 0), (mar, 0, .08, .3)], 5.0, 8); M(I.pizz(41, r_(), .4), en, .1); n = int((te - en) / (bt / 2)); [(M(I.logdrum(m, r_(), .3), en + i * bt / 2, .08, p), i % 2 and M(I.shaker(r_(), .05), en + i * bt / 2, .025, -p)) for i in range(n + 1) for m, p in (((53, 60, 57, 60, 55, 62, 59, 62)[i % 8], .7 * (-1) ** i),)]; held((53, 57, 60), en, ch + 6 * bt, .035, .05, .45); held((43, 55, 59, 62), ch + 6 * bt, te + 2, .035, .1, .45)
    scene("outro", en, te - .1, outro, .1, .3, "temple", .08)
    def windup(): n = max(4, int(round((go - te) / (bt / 2)))); s_ = (go - te) / n; [(M(I.logdrum(m, r_(), .3), te + i * s_, .09, .7 * (-1) ** i), M(I.pizz(m - 12, r_(), .3), te + i * s_, .07, 0), i >= n // 2 and M(I.taiko(r_(), 41, .5), te + i * s_, .10)) for i, m in enumerate((55, 62, 57, 62, 59, 64, 60, 66, 62, 67)[:n])]; swell((50, 57, 60, 66), B["windup"], go - .3, .03, .1, .7, 13)
    scene("windup", te, go - .2, windup, .05, .3, "temple", .03)
    def run_():                                         # proud as a king: the theme's first notes ... and its top note never comes
        b = (sp - go) / 2.0; tune(THEME, go, b, [(br, 0, .14, .1), (hn, 0, .10, -.4), (br, -12, .10, .4), (fl, 12, .09, 0)], -.01, 1.99); held((38, 50, 54, 57), go, sp - .3, .05, .03, .7); n = 9; [M(I.taiko(r_(), 41 if i % 2 == 0 else 45, .5), go + (sp - go) * i / n, .10 + .10 * i / n, .4 * (-1) ** i) for i in range(n)]; gliss(B["leap"], sp - .4, near((2, 6, 9, 0), 57, 12), .06, 0, 0)
    scene("run", go, sp - .1, run_, .03, .15, "temple", .005)
    return BUS
