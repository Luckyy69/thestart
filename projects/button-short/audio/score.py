# The music of "Button": AN ORIGINAL BOUNCY CITY GROOVE THAT THE BUTTON SWITCHES ON. One own tune ("Crosswalk", 4/4 in sixteenths), home = F; the film's 64 beats of 13.3 frames (135 BPM) are its tempo.
#   The first CLACK falls into nothing: no music at all . the second brings the bass and the brush . the third the plucked keys, the rim and the tune . the fourth (the leap) the whole band.
#   the cloud: the same band goes on behind a closing low-pass; a deep blue pad (G flat); the city far away.   the journey: a cosy hamster waltz in B flat, one bar = the time between his two pushes (the CLACK is its "one").
#   the toy map: a small pizzicato version that loses its players with the lamps . one lamp left: a glass note . OFF: a low soft chord . the seasons: four short chords, four colours.
#   the control hall: a cool minimal pulse, exactly one beat per tile . the hamsters: the waltz for all of them, in C . the dance: the clacks themselves are the drums (build.py), the band plays around them.
#   HATES waiting: the tune runs down: every note later, lower and duller . LOVES: it climbs on the dominant . CONTROL!: home: the whole band, bright and wide . (the slow clock is in build.py: it never changes)
#   grey street: one bass note and a little block . it changes YOU: a warm wave up into the softest full chord . the last laugh: the small groove walks in the duck's step; at RED it stops dead . the run-up: four quick notes into the clack of frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, shape, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add
import sfx_gen as G

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (sixteenth, midi, sixteenths): THE TUNE, two bars of 4/4, home = F
CROSS = [(0, 72, 1), (2, 69, 1), (3, 77, 2), (6, 76, 1), (7, 72, 1), (9, 67, 1), (11, 70, 1), (13, 79, 2), (16, 76, 1), (18, 70, 1), (19, 79, 2), (22, 77, 1), (24, 74, 2), (27, 81, 1), (29, 72, 1), (30, 65, 2)]
CROSSH = [(0, "F"), (8, "Bb"), (16, "C"), (24, "F")]
HAMSTER = [(0, 74, 1), (1, 82, 1), (2, 77, 1), (3, 75, 2), (5, 67, 1), (6, 72, 1), (7, 79, 1), (8, 70, 1)]      # the waltz: three bars of 3/4 (quarter, midi, quarters), home = B flat
CH = {"F": (41, (9, 2, 5, 0)), "Bb": (46, (2, 5, 7, 10)), "C": (36, (10, 2, 4, 9)), "Gm": (43, (10, 2, 5, 9)), "Dm": (38, (5, 9, 0, 4))}
WALTZ = ((46, (58, 62, 65)), (39, (58, 63, 67)), (41, (57, 60, 63)))
SEASONS = ((66, 70, 73, 77, 80), (62, 66, 69, 71, 76), (55, 58, 62, 65, 69), (59, 64, 66, 71, 78))      # blossom (G flat, major seven) . summer (D, six-nine) . leaves (G minor, nine) . snow (open fourths)
LAMPS = [m for m in range(101, 58, -1) if m % 12 in (5, 7, 9, 0, 2)]      # the rows of lamps: 18 falling notes
HALLP = (64, 71, 66, 71, 64, 73, 66, 71)            # the computers: eight sixteenths, for ever
TUNES = {"cross": CROSS, "cross twice": CROSS + CROSS, "hamster": HAMSTER, "hamster twice": HAMSTER + HAMSTER, "hall": [(k, m, 1) for k, m in enumerate(HALLP + HALLP)]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]
def grid(C): B = C["beats"]; b = (B["again3"] - B["again1"]) / 4; return B["again1"], b / 4      # the groove: sixteenth 0 = the second clack; the leap lands four beats later; the third clack sits on a sixteenth of it
def waltz(C): B = C["beats"]; c = C["journey"]["clack"]; return c[0], (c[1] - c[0]) / 3      # frame of a "one", frames per quarter
def hallgrid(C): t = [q["f"] for q in C["hall"]["tilesTurn"]]; return t[0], (t[-1] - t[0]) / (len(t) - 1)      # one beat = one tile
def dance(C): s = C["dance"]["steps"]; return s[0], (s[-1] - s[0]) / (len(s) - 1)
def outro(C): d = C["laugh"]["duckSteps"]; return d[-1], (d[-1] - d[-3]) / 2 / 2      # frame of his last step (he is out of the picture for a moment: the tempo is read from the last three), one sixteenth = half a step
def rundown(C):                                      # the waiting: the frames of the notes, later and later
    B = C["beats"]; a, b = B["brain"], C["shots"][12]["a"]; out, f, d = [], a + 2.0, 4.2
    while f < b - 3: out.append(f); f += d; d *= 1.24
    return out

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(runup=-19, one=-20, two=-17, three=-14, cloud=-17, waltz=-17, map=-17, mine=-24, off=-19, years=-15.5, hall=-17.5, stay=-16.5, dance=-15.5, wait=-19, rise=-16, control=-13, grey=-22, you=-15.5, laugh=-16.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, FR_ = C["beats"], C["words"], C["total"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"], *C["laugh"]["duckSteps"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"street": (make_ir(.45, 711, hf=1.4, pre=.012), .09), "blue": (make_ir(2.4, 723, hf=.7, pre=.03), .30), "box": (make_ir(.20, 713, hf=1.8, pre=.003, early=((.006, .8, -.4), (.011, .6, .5))), .22), "lab": (make_ir(.28, 717, hf=1.5), .08), "hall": (make_ir(2.4, 727, hf=.6, pre=.022), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="street", tail=1.2, extra=(), low=None, post=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = heard through a wall (Hz)
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if low: x = lp(x, low, 2)
            if post: x = post(x)
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); cl = lambda m, r, d: I.clav(m, r, min(max(d, .12), .25)); xy = lambda m, r, d: I.xylo(m, r); tp = lambda m, r, d: I.toypiano(m, r, max(d, .3)); br = lambda m, r, d: I.synbrass(m, r, max(d, .12), 1.0); ce = lambda m, r, d: I.celesta(m, r, max(d, .7)); ma = lambda m, r, d: I.marimba(m, r, .4); cn = lambda m, r, d: I.clarinet(m, r, max(d, .1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.10, sh=None):      # soft strings; sh = [(place 0..1, loudness)]
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; y = nrm(x) * q; i_ = ns(F(f0)) - orig[0]; b = buf[0]; e = min(b.shape[1], i_ + len(y)); s_ = max(i_, 0); b[:, s_:e] += g * pan(y[s_ - i_:e - i_], -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def tune(notes, a, e, voices, b0=-9, b1=99, key=0, per=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of sixteenth 0, e = frames per sixteenth; per = it comes again after so many
        for k in range(int(b1 // per) + 1 if per else 1):
            for q, m, d in notes:
                if b0 <= q + k * per < b1:
                    for fn, tr, g, p in voices: M(fn(m + tr + key, r_(), max(F(d * e) * .92, .08)), a + (q + k * per) * e, g, p)
    def groove(a, e, q0, q1, H, bass=1.0, kick=1.0, brush=1.0, rim=0.0, keys=0.0, key=0, per=32, stab=0.0):      # THE GROOVE: sixteenth q is at a + q * e
        for q in range(int(np.ceil(q0 - .01)), int(np.ceil(q1 - .01))):
            k, f = q % 16, a + q * e; ro, pcs = chord_at(H, q % per); ro += key
            if bass and k in (0, 3, 6, 8, 11, 14): d = (2.6, 1.6, 1.6, 2.6, 1.6, 1.6)[(0, 3, 6, 8, 11, 14).index(k)]; m = ro + (0, 12, 7, 0, 12, 10)[(0, 3, 6, 8, 11, 14).index(k)]; M(add(nrm(I.synbass(m if m > 34 else m + 12, r_(), F(d * e))), .45 * nrm(I.ubass(m if m > 34 else m + 12, r_(), max(F(d * e), .12)))), f, .22 * bass * (1 if k in (0, 8) else .72), 0)
            if kick and k in (0, 6, 8): M(I.kick(r_()), f, .20 * kick * (1 if k != 6 else .6))
            if brush: M(I.hat(r_()), f, .038 * brush * (1, .35, .6, .45)[k % 4], .35 if k % 2 else .2)
            if brush and k % 8 == 4: M(I.brush(r_()), f, .085 * brush, .25)
            if rim and k in (4, 12, 15): M(I.rim(r_()), f, .10 * rim * (1 if k != 15 else .45), -.2)
            if keys and k in (2, 5, 10, 13): [M(cl(m, r_(), F(1.4 * e)), f, .045 * keys, p) for m, p in zip(near([(p_ + key) % 12 for p_ in pcs], 58, 4), (-.6, .55, -.35, .3))]
            if stab and k in (3, 10): [M(I.synbrass(m, r_(), F(1.7 * e), 1.0), f, .040 * stab, p) for m, p in zip(near([(p_ + key) % 12 for p_ in pcs], 60, 5), (-.7, .6, -.3, .3, 0))]
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    BP = C["beatP"]; S16 = BP / 4; RED = B["red"]; c0 = B["clack0"]
    # ============ 0. THE RUN-UP: four quick notes into the clack of frame 0 ... and then there is NO music ============
    go = B["go"]
    def runup():
        z = TOTAL + c0; [M(x, z - S16 * k, g, p) for k, m, g in ((3, 60, .07), (2, 64, .09), (1, 67, .11)) for x, p in ((pz(m, r_(), .2), -.2), (xy(m + 12, r_(), .2), .3), (I.synbass(m - 24, r_(), F(S16) * .9), 0))]; [M(I.hat(r_()), z - S16 * k / 2, .05 - .004 * k, .3) for k in range(1, 7)]
        held((48, 60, 67), go, z - .1, .05, .1, .5, .05, [(0, .2), (.8, 1), (1, .9)])
    scene("runup", go, TOTAL + c0 - .1, runup, .3, .4, "dry", .005)
    # ============ 1. the second clack: bass and brush . the third: keys, rim, the tune . the leap: THE WHOLE BAND ============
    g0, e = grid(C); a1, a2, lu, a3, s5 = B["again1"], B["again2"], B["leapUp"], B["again3"], CUT(5); q2 = round((a2 - g0) / e)
    def one():
        n = int((a1 - CUT(2)) / e); [M(I.hat(r_()), g0 - e * k, .020 + .004 * (n - k), .3) for k in range(n, 0, -1) if k % 2 == 0]; [M(I.synbass(m, r_(), F(e) * 1.3), g0 - e * k, .13) for k, m in ((3, 36), (2, 38), (1, 40))]; groove(g0, e, 0, (a2 - g0) / e, CROSSH, 1, .7, 1)
    scene("one", CUT(2), a2 - .1, one, .2, .4, "street", .06)
    def two():
        groove(g0, e, q2, (lu - g0) / e, CROSSH, 1, .9, 1, 1, 1); tune(CROSS, a2 - 3 * e, e, [(tp, 0, .11, -.1), (xy, 12, .06, .4)], 3, 3 + (lu - a2) / e)
        n = 6; [M(I.rim(r_()), lu + (a3 - lu) * k / n, .05 + .02 * k, -.2 + .08 * k) for k in range(n)]; [M(pz(m, r_(), .15), lu + (a3 - lu) * k / n, .06 + .012 * k, .4 - .15 * k) for k, m in enumerate((60, 64, 67, 70, 72, 76))]
    scene("two", a2, a3 - .1, two, .05, .4, "street", .06)
    def three(a=None, b=None, g=1.0):
        a, b = a or a3, b or s5; groove(a, e, 0, (b - a) / e, CROSSH, 1.0 * g, 1, 1, 1, 1, 0, 32, 1.0); tune(CROSS, a, e, [(br, 0, .10, .1), (xy, 12, .07, .45), (br, -12, .05, -.3)], -.01, (b - a) / e - .1, 0, 32)
    def full():
        three(); [M(I.synbrass(m, r_(), F(4.5 * e), 1.1), a3, .055, p) for m, p in ((53, -.5), (57, .4), (60, -.2), (62, .6), (65, .1), (69, -.6), (74, .5))]; M(lp(I.cymbal(r_(), 1.0), 8500), a3, .06, .3); held((65, 69, 72, 74, 77), a3, s5, .035, .03, .7)
    scene("three", a3, s5 - .1, full, .02, .3, "street", .10)
    # ============ 2. THE CLOUD: the band goes on behind a closing low-pass ... the deep blue pad ... the city far away ============
    tr, bh = B["travel"], B["behind"]; w0, w4 = waltz(C); wz = w0 - 3 * w4; DK = np.array(FR_["dusk"])
    def cloud():
        def dark(x):                                  # the cloud closes the sound exactly as fast as it darkens the picture
            fc = lambda T: 9000 * (120 / 9000) ** (np.interp(s5 + T * SR / SPF, np.arange(TOTAL), DK) ** .55); return np.stack([shape(c, lambda T, q: 1 / (1 + (q[:, None] / fc(T)[None, :]) ** 3), 1024, 256) for c in x])
        three(s5 + ((a3 - s5) % (16 * e)) - 16 * e, bh, .45); y = dark(buf[0]); buf[0][:] = y * np.interp(np.arange(y.shape[1]) / SPF + s5, [s5, B["dark"], tr, bh], [1, .55, .28, 0])
        held((49, 54, 58, 61, 63), s5 + 2, wz + 14, .060, .8, .22, .05, [(0, 0), (.4, .8), (.6, 1), (.85, .8), (1, .1)]); [M(I.warmbass(m, r_(), F(z - a) * .98), a, .32) for m, a, z in ((42, B["cloudIn"] + 3, tr - 4), (39, tr - 4, wz + 12))]
        [M(I.vibes(m, r_(), 1.6, .7), f, .032, p) for m, f, p in ((70, B["duckKnows"], .4), (68, B["dark"] - 8, -.5), (75, B["dark"], .5), (73, tr + 6, -.4), (70, tr + 18, .2))]
    scene("cloud", s5, wz + 14, cloud, .1, 14, "blue", .30, (w4,))
    # ============ 3. INSIDE: the hamster waltz: his CLACK is the "one" ============
    s6 = CUT(6)
    def oompah(a, q0, q1, key=0, g=1.0, big=False):
        for q in range(q0, q1):
            b, k = (q // 3) % 3, q % 3; ro, ch = WALTZ[b]; f = a + q * w4
            if k == 0: M(I.ubass(ro + key, r_(), .32), f, .24 * g); M(I.synbass(ro + key, r_(), F(w4) * 1.2), f, .10 * g)
            else: [M(pz(m + key, r_(), .2), f, .075 * g, p) for m, p in zip(ch, (-.35, .1, .4))]; M(I.woodblock(76 + 3 * (k - 1), r_()), f, .03 * g, .4); M(I.brush(r_()), f, .03 * g, -.3)
            if big: M(I.hat(r_()), f + w4 / 2, .025, .3); [M(I.synbrass(m + key, r_(), F(w4) * .7, .55), f, .035, p) for m, p in zip(ch, (-.7, .6, -.2))] if k else M(I.kick(r_()), f, .16)
    def waltz1():
        oompah(wz, 0, int((s6 - wz) / w4 + .5)); tune(HAMSTER, wz, w4, [(cn, 0, .11, .15), (tp, 0, .06, -.2)], -.01, (s6 - wz) / w4 - .1, 0, 9); held((58, 62, 65), w0, s6, .018, .2, .3, .05)
    scene("waltz", wz, s6 - .1, waltz1, 9, .5, "box", .10, (w4,), 5200)
    # ============ 4. THE TOY MAP: the small version; its players leave with the lamps ... one lamp ... OFF ============
    mo, s7, off, s8 = B["most"], CUT(7), B["off"], CUT(8); e6 = (s7 - s6) / 20      # twenty sixteenths
    def toymap():
        L = 20
        for q in range(L):
            f = s6 + q * e6; u = np.clip((f - mo) / (s7 - mo), 0, 1); k = q % 16; ro, pcs = chord_at([(0, "Bb"), (8, "Gm"), (12, "C"), (16, "F")], q)
            if k in (0, 3, 6, 8, 11, 14): M(I.ubass(ro + (0 if k in (0, 8) else 7 if ro < 43 else -5), r_(), .25), f, .20 * (1 - .5 * u))
            if k in (2, 5, 10, 13) and u < .7: [M(pz(m, r_(), .2), f, .06 * (1 - .6 * u), p) for m, p in zip(near(pcs, 60, 3), (-.5, .5, 0))]
            if q % 2 == 0 and u < .45: M(I.woodblock(84 - 5 * (k % 4 == 2), r_()), f, .035, .4); M(I.hat(r_()), f, .02, -.4)
        tune(CROSS, s6, e6, [(ce, 5, .09, .25), (pz, 5, .05, -.25)], -.01, (mo - s6) / e6 + 1.5)
    scene("map", s6, s7 - .1, toymap, .05, .5, "street", .10)
    def mine():                                         # only his own lamp is left
        M(I.glass(77, r_(), F(off - s7), .10), s7, .06, .3); M(I.glass(72, r_(), F(off - s7), .10), s7, .04, -.3); [M(I.felt(41, r_(), .4), s7 + (off - s7) * k / 3, .10) for k in range(3)]
    scene("mine", s7, off - .1, mine, .3, .5, "street", .05)
    def offc(): [M(I.felt(m, r_(), .9), off + .2 * i, .13, p) for i, (m, p) in enumerate(((37, 0), (49, -.3), (56, .3), (60, -.1), (63, .2)))]; M(I.warmbass(37, r_(), F(s8 - off)), off, .12)
    scene("off", off, s8 - .1, offc, .05, 3, "blue", .08, (), 1600)
    # ============ 5. FOR YEARS: four seasons = four short chords, four colours ============
    ys = [B[k] for k in ("spring", "summer", "autumn", "winter")]; s9 = CUT(9)
    def years():
        for i, (f, z) in enumerate(zip(ys, [*ys[1:], s9])):
            ch = SEASONS[i]; d = F(z - f); r8 = (z - f) / 5; vo = ((I.harp, 1.0), (I.pizz, 1.0), (I.marimba, 1.1), (I.celesta, .9))[i]
            for j, m in enumerate(ch): p = -.6 + .3 * j; M(vo[0](m, r_(), max(d * .95, .3))[:ns(d * 1.0)] * np.interp(np.arange(ns(d * 1.0)), [0, ns(d * .8), ns(d)], [1, .8, 0])[:len(vo[0](m, rng(1), max(d * .95, .3))[:ns(d * 1.0)])], f + .15 * j, .085 * vo[1], p)
            if i == 0: [M(I.panflute(ch[j] + 12, r_(), F(r8)), f + r8 * j, .05, .3) for j in (1, 2, 4)]; M(I.ubass(42, r_(), d), f, .16)
            if i == 1: [M(I.synbrass(m, r_(), d * .85, .8), f, .045, .5 - .25 * j) for j, m in enumerate(ch)]; M(I.ubass(38, r_(), d), f, .20); M(I.triangle(r_(), d), f, .02, .5)
            if i == 2: held([m for m in ch], f, z, .04, .04, .35, .1); M(I.clarinet(74, r_(), d * .45), f + r8, .05, .3); M(I.clarinet(70, r_(), d * .4), f + 3 * r8, .05, .3); M(I.ubass(43, r_(), d), f, .16)
            if i == 3: [M(I.glass(m + 12, r_(), d * .7, .02), f, .045, .6 - .3 * j) for j, m in enumerate(ch)]; [M(I.glock(m, r_(), .5), f + r8 * j, .035, .3 * (-1) ** j) for j, m in enumerate((95, 90, 88))]; M(I.warmbass(40, r_(), d), f, .12)
    scene("years", ys[0], s9 - .1, years, .05, .5, "street", .10)
    # ============ 6. COMPUTERS: cool, precise, minimal: one beat = one tile ............ THE HAMSTERS: the waltz for all of them ============
    h0, hb = hallgrid(C); s10 = CUT(10); s11 = CUT(11)
    def hall():
        e4 = hb / 4; q0 = int(np.ceil((s9 - h0) / e4 - .02))
        for q in range(q0, int((s10 - .5 - h0) / e4) + 1):
            f = h0 + q * e4; g = q // 4; up = 0 if g % 2 else 2; m = HALLP[q % 8] + (5 if g % 2 else 0); M(I.marimba(m, rng(11), .22), f, .085 if q % 4 == 0 else .058, -.45 + .9 * (q % 2)); M(I.vibes(m + 12, rng(12), .25, .2), f, .03, .45 - .9 * (q % 2)); M(I.hat(rng(13), .04), f, .018, .1)
            if q % 4 == 0: M(I.kick(rng(14)), f, .12); M(I.synbass(40 if g % 2 == 0 else 45, rng(15), F(e4 * 1.8)), f, .15); M(I.triangle(rng(16), .12), f, .018, .5)
            if q % 4 == 2: M(I.rim(rng(17)), f, .035, -.1); M(I.synbass(52 if g % 2 == 0 else 57, rng(18), F(e4)), f, .06)
        held((64, 71, 78), s9, s10, .012, .3, .25, 0)
    scene("hall", s9, s10 - .1, hall, .05, .4, "lab", .06)
    hu = B["hamsUp"]; st0 = hu - 3 * w4 * int(np.ceil((hu - s10) / (3 * w4)))
    def stay():
        a = int((hu - st0) / w4 + .5); z = int((s11 - st0) / w4 + .5); oompah(st0, int(np.ceil((s10 - st0) / w4 - .02)), a, 2); oompah(st0, a, z, 2, 1.0, True); tune(HAMSTER, st0, w4, [(cn, 2, .11, .15), (tp, 2, .06, -.2)], (s10 - st0) / w4 - .02, z, 0, 9); tune(HAMSTER, st0, w4, [(xy, 14, .07, .4), (pz, 2, .06, -.4)], a - .01, z, 0, 9)
    scene("stay", s10, s11 - .1, stay, .05, .5, "box", .10, (w4,))
    # ============ 7. THE DANCE: the clacks are the drums ............ the band plays around them ============
    d0, db = dance(C); s12 = CUT(12)
    def dancing():
        e4 = db / 4; q0 = int(np.ceil((s11 - d0) / e4 - .02)); q1 = int((s12 - .5 - d0) / e4) + 1
        for q in range(q0, q1):                       # between the big clacks: small ones, six cabinets, six pitches: a drum kit made of buttons
            f = d0 + q * e4; k = q % 4; lead = f < d0
            if k: x = G.clack(rng(300 + q % 8), .5, (0, 53, 48, 57)[k], .06, 0); M(x[:ns(.16)] * np.linspace(1, 0, ns(.16)) ** .5, f, (0, .07, .14, .09)[k], (0, -.6, .15, .6)[k])
            if k == 2: M(I.rim(r_()), f, .10, .1); [M(I.synbrass(m, r_(), F(e4 * 1.3), .8), f, .035, p) for m, p in zip(near(chord_at(CROSSH, (q * 1 + 16) % 32)[1], 60, 4), (-.7, .6, -.2, .3))]
            M(I.hat(r_()), f, .030 if k % 2 else .045, .3); ro = chord_at([(0, "C"), (4, "Dm"), (8, "Bb"), (12, "C")], (q + 12) % 16)[0]
            if k in (0, 3) or (k == 2 and not lead): M(add(nrm(I.synbass(ro + (12 if k == 3 else 0), r_(), F(e4 * 1.5))), .4 * nrm(I.ubass(ro + (12 if k == 3 else 0), r_(), .2))), f, .20 if k == 0 else .14)
        tune(CROSS, d0, e4, [(br, 0, .07, .2), (xy, 12, .07, .4)], -8, (s12 - d0) / e4 - .1); [M(cl(m, r_(), .15), d0 - e4 * k, .07, .2) for k, m in ((2, 72), (1, 76))]
    scene("dance", s11, s12 - .1, dancing, .05, .4, "street", .06)
    # ============ 8. THE WAITING ROOM: the tune runs down ... LOVES: it climbs ... CONTROL!: HOME ============
    s13, ri, lo, ct, s14 = CUT(13), B["rise"], B["loves"], B["control"], CUT(14); RN = rundown(C)
    def wait():
        n = len(RN)
        for i, f in enumerate(RN): m = CROSS[i % len(CROSS)][1] + 4 - 1.7 * i; M(I.mbox(m, r_(), .9, .4 + .5 * i, .3), f, .12, .15); M(I.felt(m - 12, r_(), .8), f, .10, -.2)
        held((51, 58, 61), s12, s13, .018, .6, .25, .03, [(0, .3), (.4, 1), (1, .8)]); M(I.warmbass(39, r_(), F(s13 - s12)), s12, .10)
        buf[0][:] = np.stack([shape(c, lambda T, q: 1 / (1 + (q[:, None] / (5200 * (330 / 5200) ** np.clip(T * SR / SPF / (s13 - s12), 0, 1))[None, :]) ** 3), 1024, 256) for c in buf[0]])
    scene("wait", s12, s13 - .1, wait, .3, .8, "blue", .15)
    def rise():
        n = ct - lo; k = 0; f = float(s13); M(I.synbass(36, r_(), F(ct - s13) * .97), s13, .08); held((55, 58, 60, 64, 67, 70), s13, ct - .5, .045, .4, .6, .08, [(0, .08), (.35, .3), (1, 1)]); [M(I.synbrass(m, r_(), F(ct - lo) * .97, .55), lo, .040 * np.ones(1)[0], p) for m, p in ((48, -.4), (58, .4), (64, -.1))]
        ms = near((0, 2, 4, 7, 10), 60, 14); N_ = 2 * round((ct - ri) / S16 / 2) * 1
        for k in range(N_): u = k / N_; f = ri + (ct - ri) * k / N_; M(pz(ms[min(int(u * 11) + (0, 2, 1, 3)[k % 4], len(ms) - 1)], r_(), .2), f, .05 + .06 * u, .5 * (-1) ** k); M(I.hat(r_()), f, .02 + .03 * u, .3)
        w = 12; [M(I.rim(r_()), ct - (ct - lo) * .55 * (1 - i / w), .02 + .07 * (i / w) ** 1.4, -.2) for i in range(w)]; [M(I.kick(r_()), lo + (ct - lo) * i / 4, .10 + .03 * i) for i in range(4)]
    scene("rise", s13, ct - .1, rise, .5, .4, "street", .06)
    def control():
        L = F(s14 - ct); e4 = S16; groove(ct, e4, 0, (s14 - ct) / e4, [(0, "F"), (8, "Bb")], 1.0, 1.0, 1.0, 1.0, 1.0, 0, 16, 1.0)
        for i, m in enumerate((53, 57, 60, 62, 65, 69, 72, 74, 77, 81, 84)): M(I.synbrass(m, r_(), min(L, F(8 * e4)), 1.25), ct, .070, (-1) ** i * (.95 - .05 * i))
        for i, m in enumerate((48, 53, 57, 60, 65, 67, 69, 72, 77, 79, 81, 84, 89, 93)): M(I.section(m, r_(), L, .02, .08, .9), ct, .050, (-1) ** i * (.95 - .03 * i))
        [M(I.synbrass(m, r_(), L - F(8 * e4), 1.0), ct + 8 * e4, .05, (-1) ** i * .8) for i, m in enumerate((58, 62, 65, 67, 70, 74, 77, 82))]; M(lp(I.cymbal(r_(), 1.6), 8000), ct, .09, -.2); M(I.taiko(r_(), 41, .9, .3), ct, .12); [M(I.glock(m, r_(), .8), ct + 1 + .8 * i, .035, -.6 + .24 * i) for i, m in enumerate((84, 89, 93, 96, 98, 101))]
        tune(CROSS, ct, e4, [(br, 0, .13, .1), (br, 12, .06, -.4), (xy, 12, .08, .5)], 1.9, (s14 - ct) / e4 - .1); buf[0] *= np.interp(np.arange(buf[0].shape[1]) / SPF, [0, 4, 8], [.62, .62, 1])      # (the blow itself is in build.py)
    scene("control", ct, s14 - .1, control, .02, .5, "hall", .12)
    # ============ 9. GREY: nothing has changed ... IT CHANGES YOU: warm ============
    s15, wv, yo, s16, p4 = CUT(15), B["wave"], B["you"], CUT(16), B["press4"]
    def grey():
        [M(x, f, g) for f in (s14, p4 + 8, B["light"], ) for x, g in ((I.felt(38, r_(), .8), .16), (I.felt(50, r_(), .8), .08))]; held((57, 60, 62), s14, s15, .020, .5, .2, .02, [(0, .3), (.5, 1), (1, .6)]); f = s14 + 2 * S16
        while f < p4 - 2: M(I.woodblock(72, r_()), f, .03, .3); f += 2 * S16
        [M(I.felt(m, r_(), .6), B["light"] + 3 * S16 * i, .06, .2) for i, m in enumerate((65, 64, 60))]
    scene("grey", s14, s15 - .1, grey, .3, .8, "street", .10, (), 1500)
    def you():
        n = 9; ms = near((0, 2, 5, 7, 9), 57, 12); held((53, 60, 65, 69, 72), s15, yo, .045, .4, .5, .08, [(0, .05), (.3, .3), (1, 1)]); M(I.warmbass(36 + 12, r_(), F(yo - s15) * .98), s15, .12)
        [M(I.harp(ms[i], r_(), .9), wv + (yo - wv) * i / n, .05 + .005 * i, -.6 + 1.2 * i / n) for i in range(n)]
        L = F(s16 - yo); [M(I.horn(m, r_(), L, .6), yo, .085, p) for m, p in ((53, -.3), (57, .3), (60, 0), (65, .15))]; held((60, 64, 67, 69, 72, 76, 77), yo, s16, .055, .10, .5, .10, [(0, .7), (.3, 1), (1, .5)]); M(I.warmbass(41, r_(), L), yo, .22); [M(I.celesta(m, r_(), 1.0), yo + 3 + 2.2 * i, .045, .5 - .25 * i) for i, m in enumerate((77, 81, 84, 88))]
        tune([(0, 72, 3), (3, 77, 2)], yo + S16, S16 * .9, [(lambda m, r, d: I.horn(m, r, d, .7), 0, .07, -.1), (ce, 0, .05, .3)])
    scene("you", s15, s16 - .1, you, .3, 1.0, "hall", .12)
    # ============ 10. THE LAST LAUGH: the small groove in the duck's step ... RED: it stops dead ............ (the run-up: 0.) ============
    k0, e16 = outro(C)
    def laugh():
        a = k0 - 16 * e16 * int(np.ceil((k0 - s16) / (16 * e16))); q0, q1 = (s16 - a) / e16, (RED - a) / e16; gr = (B["green"] - a) / e16; groove(a, e16, q0, q1, CROSSH, .9, .7, .9, .5, .8); tune(CROSS, a, e16, [(tp, 0, .11, -.1), (pz, 0, .06, .3)], q0, gr, 0, 32); tune(CROSS, a, e16, [(xy, 12, .08, .3), (pz, 0, .07, -.3), (br, 0, .03, 0)], gr, q1 - .3, 0, 32)
    scene("laugh", s16, RED - .3, laugh, .3, .3, "street", .005)
    return BUS
