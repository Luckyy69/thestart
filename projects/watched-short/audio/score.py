# The music of "Watched": A GRAND LITTLE CIRCUS BAND OF ITS OWN: a round tuba-like synth, toy piano, xylophone, brushes, small muted brass. A bouncy polka-swing in F. (Not the well-known circus march: no chromatic runs anywhere in the tunes; checked in build.py.)
#   nobody watches: everything plays by itself; the hook sits on the picture's beat grid, its first beat = the last box on the tower. The theme is eight beats long and ends on the leading note.
#   someone WATCHES!: the band breaks off in the middle of a bar, one half beat before the last note comes home. No music at all while the pigeon stares.
#   and suddenly ... how to be HUMAN: as if it had forgotten how to play: single instruments, wrong accents, wrong notes, every start stops again (the creaking tower itself is in build.py).
#   the weird part: the harmony slides shut like the roof: from F down into B major, soft and low; not one tone of it belongs to F. (The lamps = a rising row of bells, build.py.)
#   the study: a bright march in C; it loses its step at FEET, limps to WORSE, and when they are DISTRACTED it runs like clockwork into BETTER!
#   AUTOPILOT: one smooth floating chord, no beat at all; at the WHEEL the floor tips and the chord bends with it (it follows the picture's own tilt, frame by frame).
#   not clumsy: the toy piano alone, slowly, nearly right . TOO MUCH: a scale that gets faster and faster . the crash . has this happened: the band again, sheepish, small.
#   THE LAST LAUGH: no music; the breath of relief is one soft chord; then nothing at all until the boxes fall in rhythm into frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
SW = .64                                             # swing: where the off-beat sits
# (beat, midi, beats)
PICKUP = [(-1, 72, .4), (-1 + SW, 74, .3), (-.33, 76, .3)]
THEME = [(0, 77, .6), (SW, 81, .3), (1, 84, .9), (2, 82, .6), (2 + SW, 79, .3), (3, 76, .9), (4, 74, .6), (4 + SW, 79, .3), (5, 83, .9), (6, 82, .6), (6 + SW, 79, .3), (7, 76, .5)]      # ... and 77 would come home at beat 8: it never does
THEMEH = [(0, "F6"), (2, "C7"), (4, "G9"), (6, "C7")]
MARCH = [(0, 79, .4), (.5, 79, .4), (1, 84, .8), (2, 81, .4), (2.5, 77, .4), (3, 74, .8), (4, 77, .4), (4.5, 77, .4), (5, 83, .8), (6, 79, .4), (6.5, 76, .4), (7, 72, .8)]
MARCHH = [(0, "C"), (2, "F6"), (3, "G9"), (4, "G9"), (6, "C")]
PILE = [53, 55, 57, 60, 62, 64, 65, 69, 70, 72, 76, 77, 79, 82, 84, 86, 89, 91, 94, 96]      # the thoughts: up and up
TOWER = [53, 57, 60, 62, 65, 67, 69, 72, 74, 77, 79, 81]      # THE TOWER IS A CHORD: twelve boxes, twelve wooden blocks, F six-nine from the cap to the top
LAMPS = [m for m in range(66, 110) if m % 12 in (11, 1, 3, 5, 6, 8, 10)][:24]      # the lamps of the ring: B lydian, up and up
CH = {"F6": (41, (9, 0, 2, 5)), "C7": (36, (4, 10, 0, 7)), "G9": (43, (11, 5, 9, 2)), "C": (36, (4, 7, 0, 9))}
TUNES = {"theme": PICKUP + THEME, "theme twice": THEME + THEME, "march": MARCH, "pile": [(k, m, 1) for k, m in enumerate(PILE)]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]
def faster(n, a, b, k=1.7): return [a + (b - a) * (i / n) ** (1 / k) for i in range(n)]      # n moments from a to b, each step shorter than the last
def grid(C): return C["beats"]["last"], C["beatP"]   # the hook: beat 0 = the last box lands

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-14.5, sudden=-19, walk=-18.5, human=-19, weird=-20.5, march=-16.5, trip=-19.5, clock=-15.5, better=-15, auto=-19.5, alarm=-20, wheel=-17, so=-20.5, pile=-16.5, crash=-11, has=-18.5, tell=-19, relief=-21)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True); TILT = np.array(C["frames"]["tilt"])
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"tent": (make_ir(.7, 611, hf=1.3, pre=.014), .10), "hall": (make_ir(2.4, 623, hf=.7, pre=.03), .30), "wood": (make_ir(.22, 613, hf=1.6), .07), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="tent", tail=1.2, extra=()):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 2.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    tp, xy, mb, hn = (lambda m, r, d: I.toypiano(m, r, max(d, .35))), (lambda m, r, d: I.xylo(m, r)), (lambda m, r, d: I.mutebrass(m, r, d, .8)), I.horn
    pc, gk, vb, om = I.panflute, (lambda m, r, d: I.glock(m, r)), (lambda m, r, d: I.vibes(m, r, max(d, .5))), (lambda m, r, d: I.oom(m, r, d))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.10):
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):
        for i, m in enumerate(ms if f1 - f0 > 1 else ()): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr, r_(), max(F(d * bp) * .92, .08)), a + q * bp, g, p)
    def polka(a, bp, q0, q1, H, e=1.0, off=SW, brassy=True, br=1.0, end=None):      # THE RHYTHM: oom on the beat, pah on the off-beat; brushes; e = energy
        for q in range(int(np.floor(q0)), int(np.ceil(q1))):
            ro, pcs = chord_at(H, q % 8); f = a + q * bp; w = ro if q % 2 == 0 else ro + (7 if ro < 42 else -5)
            if q0 - .01 <= q < q1: M(om(w, r_(), F(bp) * .50), f, .26 * e, -.05); M(I.swish(r_(), F(bp) * .8, .3), f, .026 * e * br, .25); M(I.brush(r_()), f, .030 * e * br, .3)
            if q0 - .01 <= q + off < q1:
                for j, m in enumerate(near(pcs, 60, 3)):
                    M(tp(m, r_(), .3), f + off * bp, .050 * e, -.55 + .25 * j)
                    if brassy: M(I.mutebrass(m, r_(), F(bp) * .22, .7), f + off * bp, .034 * e, .2 + .2 * j)
                M(I.brush(r_()), f + off * bp, .080 * e * br, .3)
    def tries(a, ev, g=1.0):                             # somebody who has forgotten how: [(frame, instrument, midi, seconds, gain, pan)]
        for f, fn, m, d, g_, p in ev: M(fn(m, r_(), d), a + f, g * g_, p)
    def wbr(m, r, d): return I.brush(r)
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    # ============ 1. NOBODY WATCHES: the band plays by itself ... and breaks off in the middle of a bar ============
    g0, bp = grid(C); hk = C["laugh"]["hookStarts"] - TOTAL; st = B["seat"]
    def hook():                                         # (the tune rests on beat 2: only the soft bass keeps time while the tossed boxes come home)
        THEME_ = [q for q in THEME if q[0] != 2]
        tune(PICKUP, g0, bp, [(xy, 0, .10, .3), (tp, 0, .10, -.3), (mb, -12, .05, .2)]); [M(I.brush(r_()), g0 + (k - 4) * bp / 4.6, .03 + .012 * k, .3) for k in range(1, 4)]
        for m, p in ((53, -.5), (57, -.2), (60, .1), (65, .4), (69, .6)): M(I.brass(m, r_(), .20, .8), g0, .075, p)
        M(I.timp(41, r_(), .5), g0, .14); M(lp(I.cymbal(r_(), 1.2), 8000), g0, .035, .3)
        polka(g0, bp, 0, 5, THEMEH, 1.0); polka(g0, bp, 5, 8, THEMEH, .85); tune(THEME_, g0, bp, [(xy, 0, .125, .3), (tp, 0, .12, -.3), (tp, 12, .035, -.3)], -.01, 5.5); tune(THEME, g0, bp, [(xy, 0, .105, .3), (tp, 0, .10, -.3)], 5.5); tune(THEME_, g0, bp, [(mb, -12, .085, .2)], -.01, 5.5); tune(THEME, g0, bp, [(I.clarinet, -12, .05, -.1)], 3.9)
    scene("hook", hk, st - .15, hook, .5, .10, "tent", .05)      # (its tail is cut as well: a hole you can hear)
    # (100 .. 137, the pigeon stares: no music at all)
    # ============ 2. IT HAS FORGOTTEN HOW TO PLAY ============
    s5, s6, s7, s8 = CUT(5), CUT(6), CUT(7), CUT(8); L_ = lambda a, b, n, ev: [(f * (b - a) / n, *q) for f, *q in ev]
    def sudden(): tries(s5, L_(s5, s6, 46, [(0, om, 41, .22, .22, 0), (1.5, wbr, 0, 0, .05, .3), (15, xy, 77, .3, .14, .3), (18.5, xy, 81, .3, .11, .3), (26, tp, 77, .5, .12, -.3), (29, tp, 80, .5, .10, -.3), (36.5, om, 42, .16, .17, 0), (38, om, 41, .16, .15, 0), (42.5, mb, 64, .10, .05, .4)]))
    scene("sudden", s5, s6 - .3, sudden, .05, .5, "wood", .10)
    def walk(): tries(s6, L_(s6, s7, 33, [(1.5, wbr, 0, 0, .06, .3), (2.5, tp, 60, .3, .07, -.4), (2.5, tp, 64, .3, .07, -.1), (8.2, om, 36, .15, .22, 0), (9.6, om, 41, .15, .20, 0), (13, xy, 84, .2, .12, .3), (14.2, wbr, 0, 0, .07, .3), (19.5, mb, 70, .10, .07, .4), (19.5, tp, 71, .3, .08, -.2), (23, om, 43, .15, .20, 0), (24, xy, 79, .2, .11, .3), (25.2, xy, 78, .2, .11, .3), (29.5, tp, 73, .4, .10, -.3), (30.8, wbr, 0, 0, .06, .3)]))
    scene("walk", s6, s7 - .3, walk, .05, .4, "wood", .08)
    def human():                                        # a clock that cannot count, and the theme with all its steps a little wrong
        swell((68, 69, 75), s7, s8, .012, .4, .5, 9)
        tries(s7, L_(s7, s8, 36, [(4, tp, 77, .4, .12, -.3), (9.5, tp, 80, .4, .11, -.3), (11, wbr, 0, 0, .05, .3), (14, om, 40, .16, .2, 0), (15.2, tp, 85, .5, .12, -.3), (21, om, 42, .13, .2, 0), (22.3, xy, 82, .3, .11, .3), (24, tp, 78, .5, .11, -.3), (29.5, om, 37, .13, .15, 0), (30.4, wbr, 0, 0, .06, .3), (33, tp, 75, .4, .12, -.3)]))
    scene("human", s7, s8 - .3, human, .1, .5, "wood", .10)
    # ============ 3. THE WEIRD PART: the harmony closes like the roof: F -> B major nine, soft and low ============
    ld, sh, s9 = B["lid"], B["lidShut"], CUT(9)
    def weird():
        n = ns(F(s9 - s8)); fr = s8 + np.arange(n) / SPF; u = np.clip((fr - ld) / (sh - ld), 0, 1) ** 1.6; e = np.interp(fr, [s8, ld + 1, sh, s9 - 5, s9], [0, .7, 1, .9, 0])
        for (m0, m1), g, p in zip(((53, 47), (60, 54), (65, 59), (69, 63), (72, 66), (77, 70)), (.07, .06, .055, .05, .045, .03), (-.6, .5, -.3, .3, -.1, .6)): M(I.bend(m0 + (m1 - m0) * u, r_()) * e, s8, g, p); M(I.bend(m0 + (m1 - m0) * u + .06, r_(), "clar") * e, s8, .45 * g, -p)
        [M(I.glass(m, r_(), F(s9 - sh) * .9, .15), sh, .035, p) for m, p in ((59, -.4), (66, .4))]; M(I.horn(47, r_(), F(s9 - sh) * .95, .4), sh, .12, 0); M(I.ubass(35, r_(), F(s9 - sh) * .9), sh, .20)
    scene("weird", s8, s9 - .1, weird, .8, .8, "hall", .15)
    # ============ 4. THE STUDY: a bright march ... FEET ... it stumbles ============
    a9, ft, s12, pa = CUT(9), WF["feet"], CUT(12), CUT(13); mb_ = (CUT(10) - a9) / 3; fl_ = B["better"]; sp = B["sign"] + 5
    def march_(a, b, q0, q1, e=1.0, sn=1.0, voices=None):
        polka(a, b, q0, q1, MARCHH, e, .5, True, .6)
        for q in range(int(np.floor(q0)), int(np.ceil(q1))):
            for h, g in ((0, .035), (.5, .055), (.75, .03)):
                if q0 - .01 <= q + h < q1: M(I.march_snare(r_()), a + (q + h) * b, g * e * sn, .15)
        for k in (0, 8): tune([(q + k, m, d) for q, m, d in MARCH], a, b, voices or [(pc, 12, .055, .35), (xy, 0, .12, .25), (tp, 0, .09, -.3), (mb, -12, .07, .1)], q0 - .01, q1 - .02)
    def march(): qs = (sp - a9) / mb_; march_(a9, mb_, 0, qs); march_(a9, mb_, qs, (ft - a9) / mb_, .7, .5, [(xy, 0, .09, .25), (tp, 0, .08, -.3)])      # (from the big sign on it is no longer quite sure)
    scene("march", a9, ft - .2, march, .05, .3, "wood", .05)
    def trip():                                         # the same march, but it watches its own feet
        n = pa - ft; w = B["worse"]; k = (w - ft) / 34
        tries(ft, [(f * k, fn, m, d, g, p) for f, fn, m, d, g, p in [(0, xy, 79, .2, .12, .25), (1.6, xy, 78, .2, .11, .25), (2, om, 37, .14, .2, 0), (7.5, om, 36, .14, .2, 0), (9, tp, 79, .3, .1, -.3), (9.9, mb, 60, .09, .06, .3), (15, xy, 84, .2, .11, .25), (17.2, xy, 83, .2, .10, .25), (18, om, 42, .12, .2, 0), (19.4, om, 43, .12, .18, 0), (24, tp, 81, .3, .1, -.3), (24.8, tp, 80, .3, .1, -.3), (27.5, xy, 77, .2, .11, .25), (30, om, 44, .12, .18, 0)]])
        tries(w, [(q * (pa - w) / 27, *z) for q, *z in [(12, om, 36, .16, .16, 0), (15.8, tp, 74, .3, .07, -.3), (20.5, tp, 73, .4, .07, -.3), (24, om, 35, .16, .14, 0)]])
    scene("trip", ft, pa - .3, trip, .03, .4, "wood", .06)
    # ============ 5. DISTRACTED: clockwork ... BETTER! ============
    cb = 11.4; c0 = fl_ - 4 * cb; e14 = CUT(15)           # the grid runs backwards from the stamp: BETTER! is a first beat
    def clock():
        for k in range(int(2 * (c0 - pa) / cb) + 40):
            f = c0 + (k - 40) * cb / 2
            if pa - .5 <= f < fl_ - .5: M(I.woodblock(88 if k % 2 == 0 else 84, r_()), f, .045 if f < c0 else .022, -.4 if k % 2 else .4)
        u = (c0 - B["notice"]) / cb; tune([(-1, 72, .3), (-.5, 76, .3)], c0, cb, [(xy, 0, .10, .25), (tp, 0, .08, -.3)]); march_(c0, cb, 0, 4, 1.0, 1.0); [M(gk(m, r_(), .3), c0 + q * cb, .03, .5) for q, m in ((0, 91), (1, 96), (2, 93), (3, 86), (3.5, 89))]
    scene("clock", pa, fl_ - .15, clock, .03, .2, "wood", .04)
    def better():
        for i, m in enumerate((60, 64, 67, 72, 76, 79)): M(I.brass(m, r_(), F(e14 - fl_) * .75, 1.0), fl_, .085, -.7 + .28 * i)
        [M(gk(m, r_(), .9), fl_ + .8 * i, .05, .5 - .25 * i) for i, m in enumerate((84, 88, 91, 96, 100))]; M(om(36, r_(), F(cb) * .8), fl_, .3); M(I.timp(36, r_(), .6), fl_, .18); x = lp(I.cymbal(r_(), 1.2), 9000); M(x, fl_, .06, -.3); polka(fl_, cb, .4, (e14 - fl_) / cb, [(0, "C")], .8, .5); tune([(0, 84, .5), (.5, 88, .4), (.92, 91, .3)], fl_, cb, [(xy, 0, .10, .25), (pc, 0, .06, .4), (tp, 0, .08, -.3)])
    scene("better", fl_, e14 - .1, better, .02, .5, "tent", .06)
    # ============ 6. AUTOPILOT: one floating chord ... the WHEEL: it bends with the floor ============
    au, al, wg, wh, s17 = B["auto"], CUT(16), B["wheelGo"], B["wheel"], CUT(17); AIR = (50, 57, 61, 64, 69, 73)      # D major nine
    def auto():
        held(AIR, e14, al, .045, .5, .35, .05); [M(I.glass(m, r_(), F(al - e14) * .85, .35), e14, .03, p) for m, p in ((76, -.5), (81, .5))]; M(I.horn(38, r_(), F(al - e14) * .95, .3), e14, .08)
        seq = [(k, m) for k, m in enumerate((62, 69, 73, 76, 78, 76, 81, 85))]; n = (al - e14) / 8.2; [M(I.vibes(m, r_(), 1.1, .6), e14 + 1 + k * n, .035, -.5 + .14 * k) for k, m in seq]; [M(I.harp(m, r_()), au + 1.3 * i, .032, -.5 + .16 * i) for i, m in enumerate((62, 66, 69, 73, 76, 81, 85))]
    scene("auto", e14, al - .1, auto, 1.5, .8, "hall", .10)
    def alarm():                                        # the same chord, and one tone in it that does not belong there, swelling and fading with the picture's soft alarm light
        held(AIR[:4], al, wh, .035, .1, .35, .05); n = ns(F(wh - al)); fr = al + np.arange(n) / SPF; M(I.bend(np.full(n, 75.0), r_(), "clar") * (.55 - .45 * np.cos(2 * np.pi * (fr - al) / 18)) * np.linspace(.5, 1, n), al, .05, .4); M(I.bend(np.full(n, 74.0), r_(), "clar") * (.55 + .45 * np.cos(2 * np.pi * (fr - al) / 18)) * np.linspace(.5, 1, n), al, .05, -.4); [M(I.pizz(m, r_(), .3), al + q, .06, 0) for q, m in ((0, 50), (9, 51), (18, 50))]; swell((69, 74, 75), wg, wh - .3, .03, .1, .8, 14)
    scene("alarm", al, wh - .15, alarm, .1, .2, "tent", .04)
    def wheel():
        n = ns(F(s17 - wh)); fr = wh + np.arange(n) / SPF; b = -13 * np.interp(fr, np.arange(TOTAL), TILT)      # the picture's tilt -> semitones
        for (m, g), p in zip(((50, .09), (57, .08), (61, .07), (64, .07), (69, .06), (73, .05)), (-.6, .5, -.2, .3, -.4, .6)): M(I.bend(m + b, r_()) * np.interp(np.arange(n), [0, 300, n * .8, n], [0, 1, .8, 0]), wh, g, p); M(I.bend(m + 12 + b, r_(), "clar") * np.interp(np.arange(n), [0, 300, n * .8, n], [0, 1, .8, 0]), wh, .4 * g, -p)
        M(I.timp(38, r_(), .8), wh, .2); M(om(38, r_(), .4), wh, .25); M(lp(I.cymbal(r_(), 1.0), 7000), wh, .035, 0)
    scene("wheel", wh, s17 - .1, wheel, .02, .5, "tent", .08, tuple(np.round(TILT[int(wh):int(s17)], 3)))
    # ============ 7. NOT CLUMSY: the toy piano, alone ... THINKING: faster and faster ............. MUCH ============
    s18, tip, bo, s20 = CUT(18), B["tip"], B["boom"], CUT(20)
    def so(): b = (s18 - s17) / 4; tune([t_ for t_ in THEME if t_[0] < 4], s17, b, [(tp, 0, .13, -.1), (tp, -12, .05, -.1)]); [M(om(m, r_(), .22), s17 + q * b, .12, 0) for q, m in ((0, 41), (2, 36))]; [M(tp(m, r_(), .4), s17 + (q + SW) * b, .035, p) for q in (0, 2) for m, p in ((57, -.4), (60, .2))]; M(I.pizz(61, r_(), .3), s17 + 3.6 * b, .06, .3)
    scene("so", s17, s18 - .2, so, .05, .5, "wood", .10)
    global PILE_F; PILE_F = faster(len(PILE), s18, tip - .6)
    def pile():
        for k, (f, m) in enumerate(zip(PILE_F, PILE)): u = k / (len(PILE) - 1); M(add(nrm(I.toypiano(m + 12 * (m < 60), r_(), .4)), .8 * nrm(I.xylo(m + 12 * (m < 60), r_())), .5 * nrm(I.pizz(m, r_(), .25))), f, .07 + .07 * u, -.6 + 1.2 * (k % 5) / 4)
        swell((57, 60, 65, 69), s18, tip - .3, .035, .05, .8, 14); [M(I.brush(r_()), f, .02 + .04 * k / 20, .3) for k, f in enumerate(PILE_F)]
    scene("pile", s18, tip - .1, pile, .05, .15, "tent", .03)
    # (694 .. 706: no music: he shuts his eyes)
    def crash():                                        # the whole band sits down on its instruments: round and low, and then a xylophone rolls down the stairs
        for i, m in enumerate((41, 48, 53, 57, 60, 62, 65, 69)): M(add(nrm(I.horn(m, r_(), .5, .6)), .8 * nrm(I.marimba(m, r_(), .6)), .5 * nrm(I.section(m, r_(), .45, .01, .05, .6))), bo + .12 * i, .12, -.7 + .2 * i)
        M(om(29 + 12, r_(), .5), bo, .30); M(I.taiko(r_(), 41, .9, .5), bo, .34); M(I.timp(41, r_(), .8), bo, .22); M(lp(I.cymbal(r_(), 1.4), 5000), bo, .05, .2)
        n = s20 - bo; [M(I.xylo(m, r_()), bo + 2 + (n - 3) * i / 7, .05 * (1 - .06 * i), .5 - .14 * i) for i, m in enumerate((89, 86, 81, 77, 74, 69, 65))]
    scene("crash", bo, s20 - .1, crash, .02, .6, "tent", .10)
    # ============ 8. HAS THIS HAPPENED TO YOU: small and sheepish ... gone when the pigeon goes ============
    tl, lv = CUT(21), B["seatOff"]
    hb = (tl - s20) / 3
    def has(): polka(s20, hb, 0, 3, THEMEH, .8, SW, False, .7); tune(THEME, s20, hb, [(tp, 0, .11, -.2), (I.clarinet, -12, .05, .3)], -.01, 2.98)
    scene("has", s20, tl - .1, has, .05, .3, "wood", .06)
    def tell(): polka(tl, hb, 0, (lv - tl) / hb, [(0, "C7")], .7, SW, False, .7); M(tp(76, r_(), .5), tl, .10, -.2); M(xy(79, r_(), .3), tl + SW * hb, .06, .3)
    scene("tell", tl, lv + .5, tell, .05, 2.5, "wood", .06)
    # ============ 9. THE LAST LAUGH: a breath of relief = one soft chord. Then nothing. ============
    br, fu = B["breathe"], B["full"]
    def relief(): d = F(fu - br); [M(I.glass(m, r_(), d * .62, d * .3), br, .05, p) for m, p in ((65, -.5), (72, .5), (77, 0))]; held((53, 57, 60, 62, 67), br, fu, .05, d * .4, .35, .04); M(I.horn(41, r_(), d, .3), br, .09); M(I.celesta(81, r_(), .8), br, .02, .3)
    scene("relief", br, fu - .1, relief, .6, 3.5, "hall", .02)
    # (784 .. 803: no music at all: a thousand small heads)
    return BUS
