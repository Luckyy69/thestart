# The music of "Cliffhanger": A MELODY THAT NEVER GETS ITS LAST NOTE. One own tune ("Almost", D major): eleven notes that run up, turn, and lead home ... and the twelfth, the home note D, is missing.
#   the hook: racing synth-pop; the plates of the track are the sixteenths, every gate is a new chord AND the next long note of the tune; where home should come, the sun drops out of the sky.
#   three A.M.: the band runs down into tired stillness . he stops: two proud plucks; it does not . again, faster, straight into the dark cloud: everything sinks under a filter; home is missing again: instead of it, the brain hall.
#   the brain hall: a big warm chord of D with ONE voice missing: the arpeggio leaves a gap where the home note belongs (it is really cut out of the sound).
#   the laboratory: neat plucks under tiles that climb a scale (build.py) ... STOPPED on the leading note . innocent little plucks, the light goes . three pairs of eyes: one held leading note.
#   BACK: running mallets play the whole tune at top speed: its last three notes are clack, clack, CLACK: home! for the first time, with everything.
#   the race once more, faster; home is due exactly at the edge: CLIFFHANGER!: the chord falls, then one hanging chord . the map: END = red, a tritone; MIDDLE = green, a soft D major.
#   the last laugh: the tune once more, at exactly half speed, one lonely music box; its last note is due at frame 732 = frame 0: the CLONK of the falling tile. The loop itself resolves the tune.
# THE GRID: 732 frames = 60 beats at 147.5 BPM; a sixteenth = 3.05 frames; the tune hangs on the gates of the picture (statements() below; build.py checks it from the same table).
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HOME = 74
# (sixteenth, midi, sixteenths): THE TUNE. Home (D) is due on sixteenth 19
ALMOST = [(3, 66, 1), (4, 74, 2), (6, 76, 1), (7, 78, 2), (9, 76, 1), (10, 83, 2), (12, 81, 1), (13, 78, 2), (15, 79, 1), (16, 76, 2), (18, 73, 1)]
DUE = 19
CHORDS = [(0, 38, (62, 66, 69)), (4, 43, (62, 67, 71)), (7, 35, (62, 66, 71)), (10, 40, (64, 67, 71)), (13, 42, (62, 66, 69)), (16, 33, (61, 64, 67))]      # (from sixteenth, bass, chord): a new one at every gate
NEAT = [(0, 74, 1), (1, 78, 1), (2, 81, 1), (3, 76, 1), (4, 79, 1), (5, 83, 1), (6, 78, 1), (7, 81, 1), (8, 85, 1), (9, 83, 1), (10, 79, 1), (11, 76, 1)]      # the laboratory
SNEAK = [(0, 69, 1), (1, 73, 1), (2, 71, 1), (3, 76, 1), (5, 74, 1), (6, 71, 1), (7, 67, 1), (8, 73, 1)]      # nobody asked ...
TUNES = {"almost": ALMOST, "almost, finished": ALMOST + [(19, HOME, 1)], "almost twice": ALMOST + [(19, HOME, 1)] + ALMOST, "neat": NEAT, "sneak": SNEAK}
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)
def statements(C):
    """where every statement of the tune hangs: name -> a function sixteenth -> frame. The accents 4, 7, 10, 13, 16 and home (19) lie on the gates of the picture."""
    B, TOTAL = C["beats"], C["total"]; g = [q[0] for q in C["gates"]]; W = {}; s = {q["id"]: q["a"] for q in C["shots"]}
    def knots(k): x, y = zip(*sorted(k)); return lambda q: float(np.interp(q, x, y)) if x[0] <= q <= x[-1] else (y[0] + (q - x[0]) * (y[1] - y[0]) / (x[1] - x[0]) if q < x[0] else y[-1] + (q - x[-1]) * (y[-1] - y[-2]) / (x[-1] - x[-2]))
    h = [f for f in g if 6 < f <= B["sunDrop"] + 2][:6]; W["hook"] = knots([(0, 0)] + list(zip((4, 7, 10, 13, 16, 19), h if len(h) == 6 and max(np.diff(h)) - min(np.diff(h)) <= 4 else [C["beatP"] / 4 * k for k in (4, 7, 10, 13, 16, 19)])))
    a = [f for f in g if B["whip"] < f < B["dive"]][:2]; a = a if len(a) == 2 and 5 < a[1] - a[0] < 13 else [B["whip"] + 8, B["whip"] + 17]; W["again"] = knots([(4, B["whip"]), (7, a[0]), (10, a[1]), (13, a[1] + (s[6] - a[1]) / 3), (16, a[1] + (s[6] - a[1]) * 2 / 3), (19, s[6])])
    W["back"] = knots([(3, B["go"]), (16, B["in1"]), (18, B["in2"]), (19, B["in3"])])
    c = [f for f in g if B["back2"] <= f < B["edge"] - 4][-4:]; c = c if len(c) == 4 and max(np.diff(c)) < 13 else list(np.linspace(B["back2"] + 1, B["edge"] - 9, 4)); W["race"] = knots(list(zip((7, 10, 13, 16), c)) + [(19, B["edge"])])
    e = C["beatP"] / 2; W["calm"] = lambda q: TOTAL - (DUE - q) * e
    return W

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15, sunfall=-16, still=-24.5, creep=-18, proud=-19, again=-16.3, weird=-17.5, swell=-18, hall=-16.5, lab=-17, sneak=-18, eyes=-19, back=-15.5, home=-13.5, crook=-18, race=-14.5, brake=-15.5, hang=-17.5, map=-17.5, red=-18.5, rew=-18, green=-16.5, calm=-22.3)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"], *[q[0] for q in C["gates"]], *C["lab"]["tileClicks"], *C["hall"]["lightWaves"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]; W = statements(C)
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "sky": (make_ir(1.5, 723, hf=1.0, pre=.025, early=((.09, .5, -.6), (.17, .4, .6))), .16), "blue": (make_ir(2.4, 733, hf=.7, pre=.03), .30), "lab": (make_ir(.28, 713, hf=1.5), .08), "hall": (make_ir(2.2, 727, hf=.7, pre=.02), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="toy", tail=1.2, extra=(), low=None, notch=()):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes; notch = midi notes that are cut out of everything
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, notch, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 2) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            for m in notch: x = signal.sosfiltfilt(signal.butter(2, [I.m2f(m - .75), I.m2f(m + .75)], "bandstop", fs=SR, output="sos"), x, axis=-1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    ld = lambda m, r, d: I.lead(m, r, max(d, .11)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); xy = lambda m, r, d: I.xylo(m, r); mb = lambda m, r, d: I.mbox(m, r, max(d * 1.6, .9)); gl = lambda m, r, d: I.glock(m, r, .5); ma = lambda m, r, d: I.marimba(m, r, .35); gb = lambda m, r, d: I.gbell(m, r, max(d, .8)); tp = lambda m, r, d: I.toypiano(m, r, max(d, .35))
    def held(ms, f0, f1, g, a=.12, bri=.55, vib=.10, sh=None, tr=0):      # strings; sh = [(place 0..1, loudness)]; tr = tremolo strokes a second
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.trem(m, r_(), F(f1 - f0), tr, bri) if tr else I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, bri); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(nrm(x) * q, f0, g * (np.max(np.abs(nrm(x) * q))), -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tune(w, a, b, voices, notes=ALMOST):          # the notes of the tune that lie between frames a and b, on the time line w; voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            f = w(q)
            if a - .02 <= f < b: [M(fn(m + tr, r_(), max(F(w(q + d) - f) * .95, .08)), f, g, p) for fn, tr, g, p in voices]
    def groove(w, q0, q1, g=1.0, dense=(), hats=1.0, br=1.0, up=0):      # THE BAND: bass and plates in sixteenths, a new wide chord at every gate, four on the floor
        for q in range(int(np.ceil(q0)), q1):
            f, st = w(q), w(q + 1) - w(q); _, ro, ch = [c for c in CHORDS if c[0] <= q][-1]; d = F(st)
            M(I.sbass(ro + (12 if q % 2 else 0), r_(), min(d * .95, .2)), f, .20 * g, 0); top = [m + 12 for m in ch] + [ch[0] + 24]
            M(I.plate(top[q % 4] + up, r_()), f, .050 * g, (-.55, .55)[q % 2])
            if q in dense: M(I.plate(top[(q + 2) % 4] + up, r_()), f + st / 2, .036 * g, (.55, -.55)[q % 2])      # (faster and faster: thirty-seconds)
            if q % 4 == 0: M(I.kick(r_()), f, .24 * g)
            if q % 8 == 4: M(I.esnare(r_()), f, .10 * g, .1)
            M(I.ehat(r_()), f, .026 * g * hats * (1.3 if q % 4 == 2 else .8), .35)
            if q in [c[0] for c in CHORDS]: n = next((c[0] for c in CHORDS if c[0] > q), DUE); [M(I.stab(m + o, r_(), F(w(n) - f) * .92, br), f, .060 * g, p) for m, p in zip(ch, (-.7, .1, .7)) for o in (0, 12)]
    s = {q["id"]: q["a"] for q in C["shots"]}; P0 = C["beatP"]; e2 = P0 / 2
    BASIC = [(ld, 0, .16, 0), (gl, 12, .040, .3), (ld, -12, .06, -.2)]
    # ============ 1. JUST ONE MORE EPISODE: home (the clonk), and off again ============
    w = W["hook"]
    def hook():
        [M(I.stab(m, r_(), F(w(4)) * .95), 0, .05, p) for m, p in ((62, -.6), (66, .6), (69, -.2), (74, .2), (78, 0))]; M(I.sbass(38, r_(), .3), 0, .22); [M(fn(m, r_(), .7), 0, g, p) for fn, m, g, p in ((I.gbell, 74, .10, -.2), (I.glock, 86, .05, .2))]
        groove(w, 1, DUE, 1.0, dense=range(10, 19)); tune(w, 0, s[3], BASIC); tune(w, w(9), s[3], [(ld, 12, .045, .25)])
    scene("hook", 0, s[3] - .1, hook, .02, .4, "toy", .10)
    # ============ 2. ... AND SUDDENLY: the sun drops, the band runs down like a clockwork ============
    st = B["still"]; sg = B["sunGone"]
    def sunfall():
        a = s[3]; n = ns(F(sg - a) + .12); u = np.linspace(0, 1, n); [M(I.bend(m - 17 * u ** 1.7, r_()) * np.interp(u, [0, .8, 1], [1, .8, 0]), a + (B["sunDrop"] - a), .07, p) for m, p in ((61, -.6), (64, .6), (67, -.2), (73, .2), (76, 0))]
        g = [q[0] for q in C["gates"] if a <= q[0] < st]; [([M(I.stab(m, r_(), .45, .7 - .2 * i), f, .055, p) for m, p in (((57, -.6), (60, .6), (65, 0)), ((53, -.6), (57, .6), (62, 0)))[min(i, 1)]], M(I.sbass((41, 38)[min(i, 1)], r_(), .35), f, .2)) for i, f in enumerate(g)]
        f, k, d = a + 1.0, 0, 3.05                     # the plates go by slower ... and slower
        while f < st - 1: M(I.plate((81, 77, 74, 72, 69, 65, 62, 60, 57)[min(k, 8)], r_(), .3), f, .075 - .002 * k, (-.5, .5)[k % 2]); M(I.sbass((45, 45, 41, 41, 38, 38, 36, 34, 33)[min(k, 8)], r_(), .22), f, .14 - .006 * k); f += d; d *= 1.22; k += 1
        M(nrm(I.glock(98, r_(), .6)), B["moon"] + 1, .05, .4); pads((50, 57, 62, 65), sg, st, .035, .4, .3)
    scene("sunfall", s[3], st, sunfall, .02, 2.0, "sky", .20)
    def still(): pads((38, 45, 53, 57, 60), st, s[4], .06, .15, .15); [M(I.felt(m, r_(), 1.2), st + f, g, p) for f, m, g, p in ((0, 38, .2, 0), (0, 50, .1, -.2), (P0 * .75, 65, .05, .2))]
    scene("still", st, s[4] - .1, still, .3, 1.5, "sky", .20)
    # ============ 3. WHY CAN'T YOU STOP? ============
    g1, bs = B["go1"], C["stop"]["brakes"]
    def creep():
        f, d, k = s[4] + 0., 5.2, 0
        while f < bs[0]: M(I.sbass((38, 50, 38, 50, 41, 53, 43, 55, 45, 57, 45, 57)[k % 12], r_(), .18), f, .15 + .005 * k); M(I.plate((74, 81, 77, 84)[k % 4], r_()), f, .04 + .002 * k, (-.5, .5)[k % 2]); f += d; d = max(1.6, d * .84); k += 1
        n = ns(F(B["stop"] + 2 - bs[0])); u = np.linspace(0, 1, n); [M(I.bend(m - 14 * u ** .8, r_()), bs[0], .07, p) for m, p in ((62, -.5), (65, .5), (69, 0))]; held((69, 73), B["lean"], bs[0] + 1, .03, tr=12, sh=[(0, .2), (1, 1)])
    scene("creep", s[4], B["stop"] + 2, creep, .1, .5, "toy", .06)
    def proud(): f = B["stop"] + 3; [M(I.pizz(m, r_(), .3), f + k * e2 / 2 * 1.5, .12, p) for k, ms in enumerate(((57, 61), (62, 66))) for m, p in zip(ms, (-.3, .3))]; pads((45, 52), f, B["go2"], .03, .4, .1)
    scene("proud", B["stop"] + 2, B["go2"] - .1, proud, .1, .5, "toy", .06)
    w2 = W["again"]
    def again(): groove(w2, 3, 8, 1.1, range(3, 8)); tune(w2, B["go2"], s[5], BASIC); [M(I.xylo(m, r_()), B["go2"] + .75 * k, .06, -.4 + .2 * k) for k, m in enumerate((69, 74, 78, 81))]
    scene("again", B["go2"], s[5] - .1, again, .02, .4, "toy", .10)
    # ============ 4. NOW THE WEIRD PART: into the cloud: everything sinks ============
    u_ = lambda f: (f - s[5]) / (s[6] - s[5]); dk = B["dark"]
    def weird():
        groove(w2, 7, DUE, 1.0, br=1.2); tune(w2, s[5], s[6], [(ld, 0, .15, 0), (ld, 12, .06, .2)]); pads((26, 38, 45, 50, 54, 61, 64, 69), B["cloud"], s[6] + 6, .12, 1.2, .35); held((57, 61, 64, 69), dk, s[6] + 3, .05, sh=[(0, .2), (1, 1)])
    scene("weird", s[5], s[6] - .1, weird, .05, .8, "blue", .25, (), [(0, 9000), (u_(B["cloud"]), 7000), (u_(dk), 520), (u_(B["dive"]), 260), (1, 210), (1.4, 210)])
    # ============ 5. THE BRAIN HALL: the chord with a hole ============
    H = B["hates"]
    def swell(): pads((33, 45, 52, 57, 61, 64, 69), s[6], H - .4, .07, .7, .35); held((57, 64, 69, 73), s[6], H - .4, .05, tr=11, sh=[(0, .2), (1, 1)])
    scene("swell", s[6], H - .3, swell, .3, .5, "hall", .06)
    GAPS = tuple(HOME + 12 * k for k in (-1, 0, 1, 2))
    def hall():                                         # D major, huge ... and in every wave the arpeggio leaves out ONE note: the home note
        z = s[8]; pads((38, 45, 50, 54, 57, 66, 69, 78), H, z, .085, .7, .015); held((66, 69, 78, 81), H, z, .035, .03, .6, sh=[(0, 1), (.3, .6), (.62, .35), (.75, .8), (1, .5)]); M(I.taiko(r_(), 38, .9, .3), H, .12)
        wv = [f for f in C["hall"]["lightWaves"]] + [z]
        for i, f in enumerate(wv[:-1]):
            sp = min((wv[i + 1] - f) / 5.2, 1.75)
            for k, m in enumerate((66, 69, None, 78, 81)):      # fa la ( ) fa la
                if m: M(add(nrm(I.celesta(m, r_(), .7)), .8 * nrm(I.vibes(m, r_(), .8, .3)), .4 * nrm(I.marimba(m - 12, r_(), .4))), f + k * sp, .11 if i == 0 else .085, -.5 + .25 * k)
    scene("hall", H, s[8] - .1, hall, .02, .8, "hall", .20, tuple(C["hall"]["lightWaves"]), None, GAPS)
    # ============ 6. THE LABORATORY: neat little plucks ... STOPPED ============
    sp = B["stopped"]
    def lab():
        e, n = fit(C, s[8], sp, 2); ch = ((50, 62, 66), (52, 64, 67), (54, 66, 69), (55, 67, 71), (57, 69, 73), (57, 67, 73))
        for k in range(n):
            c = ch[min(5, 6 * k // n)]; M(I.pizz(c[0] if k % 4 == 0 else c[0] - 5 if k % 4 == 2 else c[0] + 12, r_(), .25), s[8] + k * e, .11 if k % 2 == 0 else .05, -.3); M(I.woodblock(91 if k % 2 == 0 else 86, r_()), s[8] + k * e, .022, .5)
            if k % 2: [M(I.pizz(m, r_(), .18), s[8] + k * e, .05, p) for m, p in zip(c[1:], (-.5, .5))]
        k0 = s[8]; [[M(fn(m + t, r_(), F(e)), k0 + q * e, g, p) for fn, t, g, p in ((pz, 0, .10, .2), (xy, 12, .04, .4))] for q, m, d in NEAT if k0 + q * e < C["lab"]["tileClicks"][0] + 40 and k0 + q * e < sp - 4]
        held((69, 73, 79), C["lab"]["lastTilesSlide"][0], sp, .03, tr=13, sh=[(0, .1), (1, 1)])
    scene("lab", s[8], sp + .4, lab, .05, .4, "lab", .05)
    # ============ 7. NOBODY ASKED THEM ............ three pairs of eyes ============
    def sneak():
        e, n = fit(C, s[10], s[11], 2); [M(I.pizz((45, 52, 49, 52)[k % 4], r_(), .25), s[10] + k * e, .11, -.3) for k in range(n)]; [[M(fn(m + t, r_(), F(e)), s[10] + q * e, g, p) for fn, t, g, p in ((tp, 0, .07, .2), (pz, 12, .06, -.1))] for q, m, d in SNEAK if q < n]
    scene("sneak", s[10], s[11] - .1, sneak, .05, .5, "lab", .08, (), [(0, 9000), ((B["dim"] - s[10]) / (s[11] - s[10]), 9000), ((B["dark2"] - s[10]) / (s[11] - s[10]), 900), (1, 700), (1.4, 700)])
    go = B["go"]
    def eyes(): held((61, 73), s[11], go, .035, tr=12, sh=[(0, .3), (.6, .5), (1, 1)]); pads((33, 45, 52), s[11], go, .05, .4, .2); e, n = fit(C, s[11], go, 2); [M(I.felt(45, r_(), .4), s[11] + k * e, .12 if k % 2 == 0 else .07) for k in range(n)]
    scene("eyes", s[11], go - .1, eyes, .3, .4, "blue", .08)
    # ============ 8. BACK!: running mallets; E, C sharp ... D!!! ============
    w3 = W["back"]; i3 = B["in3"]
    def back():
        tune(w3, go, i3, [(xy, 12, .10, .25), (ma, 0, .16, -.1), (pz, 0, .10, .1), (ld, 0, .06, 0)])
        for q in range(3, 16): f = w3(q); _, ro, ch = [c for c in CHORDS if c[0] <= q][-1]; M(I.marimba(ro + (24 if q % 2 else 12), r_(), .25), f, .11, -.4); M(I.woodblock((79, 84)[q % 2], r_()), f, .025, .4); (M(I.kick(r_()), f, .12) if q % 4 == 0 else None)
        [([M(I.stab(m, r_(), F(z - f) * .9, .9), f, .06, p) for m, p in zip(ch, (-.6, 0, .6))], M(I.sbass(b, r_(), .1), f, .18)) for f, z, ch, b in ((B["in1"], B["in2"], (61, 64, 67), 33), (B["in2"], i3, (61, 67, 69), 45))]
    scene("back", go, i3 - .1, back, .05, .3, "toy", .04, (C["rush"]["arrive"][0],))
    def home():                                         # THE LAST NOTE. At last.
        z = s[13]; pads((38, 50, 57, 62, 66, 69), i3, z + 1, .07, 1.0, .01); [M(I.stab(m, r_(), F(z - i3), 1.1), i3, .06, p) for m, p in ((62, -.7), (66, .7), (69, -.3), (74, .3), (78, -.1), (86, .1))]; M(I.sbass(38, r_(), .4), i3, .25); M(I.kick(r_()), i3, .25)
        [M(fn(HOME + t, r_(), F(z - i3)), i3, g, p) for fn, t, g, p in ((I.lead, 0, .16, 0), (gl, 12, .07, .2), (gb, 0, .09, -.2))]; held((74, 78, 81, 86), i3, z, .035, .02, .9); [M(add(nrm(I.celesta(m, r_(), .6)), .5 * nrm(I.glock(m, r_(), .5))), i3 + 1.5 + .9 * k, .045, -.6 + .17 * k) for k, m in enumerate((74, 78, 81, 86, 90, 93, 98))]
    scene("home", i3, s[13] - .1, home, .02, .6, "hall", .25)
    def crook(): pads((43, 50, 55, 59, 66), s[13], s[14], .05, .5, .05); [M(I.pizz(m, r_(), .25), f, .09, p) for f, m, p in ((s[13], 61, -.2), (s[13], 67, .2), (B["straight"], 62, -.2), (B["straight"], 66, .2))]
    scene("crook", s[13], s[14] - .1, crook, .05, .4, "lab", .08)
    # ============ 9. THE RACE AGAIN, FASTER ... CLIFFHANGER! ============
    w4 = W["race"]; ed, en = B["edge"], B["enter"]
    def race(): groove(w4, 7, 17, 1.0, range(7, 17), 1.1, 1.15, 12); tune(w4, s[14], en + .5, [*BASIC, (ld, 12, .08, .25)]); held((69, 73, 76), s[14] + 8, en, .03, tr=14, sh=[(0, .1), (1, 1)])
    scene("race", s[14], en, race, .05, .3, "toy", .05)
    def brake():                                        # the whole chord slides down with the brakes ... into the impact
        n = ns(F(ed - en)); u = np.linspace(0, 1, n); [M(I.bend(m - 19 * u ** 1.25, r_()), en, .07, p) for m, p in ((57, -.7), (61, .7), (64, -.4), (67, .4), (73, 0), (79, .1))]; k = 9; [M(I.timp(45 - i // 2, r_(), .2), en + (ed - en) * i / k, .04 + .008 * i) for i in range(k)]
    scene("brake", en, ed - .05, brake, .05, .15, "toy", .03)
    fc = B["face"]
    def hang():                                         # ... wind, and one chord that hangs over the edge: A, with everything in it that wants to go home
        z = s[16]; pads((33, 45, 52, 55, 61, 66, 71), ed, z, .075, .6, .008); held((67, 73, 78, 83), ed + 2, z, .035, tr=10, sh=[(0, .8), (.4, .5), (1, .45)]); M(I.taiko(r_(), 33, 1.0, .3), ed, .14); nx = B["next"]
        [M(gb(m, r_(), 1.0), nx + 1.5 * k, .055, .3 + .15 * k) for k, m in enumerate((85, 90, 95))]; [M(I.pizz(m, r_(), .3), f, .07, p) for f, m, p in ((fc, 57, -.3), (fc, 61, .3), (WF["trick"] + 6, 67, 0))]
    scene("hang", ed, s[16] - .1, hang, .02, .6, "sky", .15)
    # ============ 10. THE TRICK: not at the END ... in the MIDDLE ============
    a, z, rw, mi = s[16], B["end"], B["rew"], B["middle"]
    def map_():
        e, n = fit(C, a, z, 4); tl = [q for q in ALMOST if q[0] >= 12]; [M(I.pizz((50, 57)[k % 2] + (0, 0, 5, 7)[min(3, 4 * k // n)], r_(), .2), a + k * e, .09, -.3) for k in range(n)]
        w5 = lambda q: z - (18 - q) * e; tune(w5, a, z - .1, [(tp, 0, .09, .2), (xy, 12, .05, .3)], [q for q in ALMOST if w5(q[0]) >= a])
    scene("map", a, z - .1, map_, .05, .3, "toy", .05)
    def red(): pads((43, 49, 55, 58), z, rw, .06, .7, .01); held((61, 67, 70), z, rw, .035, tr=13, sh=[(0, 1), (1, .5)]); [M(fn(73, r_(), .5), z, .08, .1) for fn in (tp, gl)]; M(I.sbass(43, r_(), .35), z, .16)
    scene("red", z, rw - .1, red, .02, .5, "toy", .06)
    def rew(): ns_ = [m for _, m, _ in ALMOST][::-1]; k = len(ns_); e = (mi - rw - 1) / k; [M(add(nrm(I.xylo(m, r_())), .8 * nrm(I.pizz(m - 12, r_(), .2)), .4 * nrm(I.lead(m, r_(), .10, .6))), rw + i * e, .10, .5 - .1 * i) for i, m in enumerate(ns_)]; held((57, 61, 64, 67), rw, mi - .5, .035, sh=[(0, .2), (1, 1)])
    scene("rew", rw, mi - .2, rew, .05, .4, "toy", .04)
    def green(): zz = s[17] + 4; pads((38, 45, 50, 57, 62, 66, 69), mi, zz, .07, .55, .04); [M(I.harp(m, r_(), 1.0), mi + .9 * k, .075, -.5 + .2 * k) for k, m in enumerate((50, 57, 62, 66, 69, 74, 78))]; M(I.vibes(78, r_(), 1.0, .3), mi, .10); held((66, 69), mi, zz, .025, .1, .4)
    scene("green", mi, s[17] + 1, green, .02, 3.0, "hall", .25)
    # ============ 11. THE LAST LAUGH: the tune once more, at half speed; its last note is frame 0 ============
    w6 = W["calm"]; po = B["pop"]
    def calm():
        t0 = w6(3); tune(w6, t0, TOTAL, [(mb, 0, .22, -.15), (gb, 12, .045, .2), (I.felt, -12, .05, 0)]); q = [(w6(3), (38, 50, 57, 66)), (w6(7), (43, 50, 59, 62)), (w6(10), (40, 52, 59, 67)), (w6(13), (42, 54, 57, 62)), (w6(16), (33, 45, 52, 55, 61))]
        [pads(ch, f, (q[k + 1][0] if k < 4 else TOTAL) + 1.5, .050, .3, .2) for k, (f, ch) in enumerate(q)]; held((61, 67), w6(16), TOTAL, .022, tr=11, sh=[(0, .05), (.5, .3), (1, 1)])      # (at the very end: only what leads home)
    scene("calm", w6(3) - .5, TOTAL, calm, .4, .12, "sky", .02)
    return BUS
