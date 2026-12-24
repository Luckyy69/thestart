# The music of "Cradle": A MUSIC BOX THAT GROWS INTO A SMALL ORCHESTRA. One own lullaby-like tune ("Sway") in 6/8; the bar is HALF A SWING of the picture's cradle (51 frames, 1.7 s): the harmony changes where the world turns back.
#   It never gets sleepy: the same tune runs at double speed in the hook (a hop of BEAN = one pulse), and inside the slow bars small quick notes go on.
#   the hook: wide awake: music box, quick plucks, toy percussion; it starts with the car's motor before the seam . the car falls: a rising run; it lands: the first full chord.
#   the fight: every thump of a road seam = one note of the tune; the notes sink and get slower like a spring that runs down; he jumps awake: it is wound up again; it sinks again.
#   GONE!: one low soft chord through a pillow (from G down into E flat).   the tunnel: the tune far away, dull, a short echo . the night: glass bells, a deep warm bass; the chord grows to ROCKED! (its beat = the turning point of the picture).
#   the study: neat plucked strings in A . one bed stands still: a dry equal tick (left); one bed rocks: a chord that sways with it (right) . DEEP: the chord sinks floor by floor . FASTER! shines.
#   the morning: neat and bright in D (the four cards = four rising right notes, build.py) . she still looks: the same tune, but its notes do not find each other.
#   inside the head: nine paper waves = nine small pulses, each with its own tempo and its own wrong note; one after the other they fall in step and in tune, until all beat as ONE.
#   to YOU it's a car: the tune in F, small and warm . but to your brain: everything rises on the dominant of the first key . giant CRADLE!: home: the largest chord of the film.
#   has this happened: the music box again, small, quick . the car brakes: the spring runs down in four frames . then NOTHING: room tone (build.py) until the motor starts.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (eighth, midi, eighths): THE TUNE, four bars of 6/8, home = G
SWAY = [(0, 71, 2), (2, 76, 1), (3, 74, 2), (5, 81, 1), (6, 79, 2), (8, 76, 1), (9, 78, 3), (12, 74, 2), (14, 83, 1), (15, 81, 2), (17, 76, 1), (18, 79, 2), (20, 78, 1), (21, 74, 3)]
SWAYH = [(0, "G"), (6, "Em"), (12, "Am"), (18, "D")]
ANSWER = [(0, 78, 1), (1, 74, 1), (2, 81, 1), (3, 79, 2), (5, 71, 1), (6, 76, 2), (8, 83, 1), (9, 81, 1), (10, 78, 1), (11, 79, 1)]      # a small quick answer
CH = {"G": (43, (11, 2, 4, 7)), "Em": (40, (7, 11, 2, 6)), "Am": (45, (0, 4, 7, 11)), "D": (38, (6, 0, 4, 9))}
CARDS = (74, 78, 81, 86)                             # the four right pictures: D major, up
SEA = (84, 79, 76, 74, 72, 67, 64, 60, 55)           # the nine waves, back to front: C six-nine, from high to low
SEAW = (1, -1, 1, 1, -1, 1, -1, 1, -1)               # how far each is out of tune before it falls in step (semitones)
SINK = (45, 43, 41, 40, 38, 36, 33)                  # the bass of the sinking bed, floor by floor
TUNES = {"sway": SWAY, "sway twice": SWAY + SWAY, "answer": ANSWER, "cards": [(k, m, 1) for k, m in enumerate(CARDS)], "bells": [(k, m, 1) for k, m in enumerate((75, 79, 82, 86, 91))]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]
def grid(C): L = C["hook"]["beanLands"]; return L[0] - C["total"], (L[2] - L[1]) / 3      # the hook: eighth 0 = the first hop of the run-up; one hop = three quick eighths
def bars(C, a, b): P = C["rock"]["period"]; k = C["rock"]["peak"]; return [k + P / 2 * i for i in range(-2, 40) if a - .5 <= k + P / 2 * i < b]      # the slow bars: every turning point of the world
def e8(C): return C["rock"]["period"] / 12           # one slow eighth

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15, fall=-18, land=-15, fight=-17, gone=-18, tunnel=-19.5, night=-17.5, rocked=-14.5, lab=-16.5, beds=-18, deep=-18.5, faster=-14.3, morning=-16.5, search=-18, chaos=-17.5, one=-15.5, cosy=-17.5, rise=-15.5, cradle=-13.5, has=-16.5, brake=-23)

def pulses(C):
    """the nine pulses of the sea -> [[(frame, in step?)]]: each runs at its own tempo until its wave locks, then on the common grid that ends on RHYTHM!"""
    s, lk, rh = C["beats"]["sea"], C["sea"]["wavesLock"], C["beats"]["rhythm"]; e = C["sea"]["wavePeriod"] / 4; r = rng(4711); out = []
    for i, L in enumerate(lk):
        p = (6.3, 9.7, 7.4, 11.9, 8.9, 5.6, 13.1, 10.6, 14.3)[i % 9]; q, f = [], s + r.uniform(0, p)
        while f < L - 1.5: q.append((f, False)); f += p * r.uniform(.86, 1.14)
        k = int(np.ceil((rh - L) / e - 1e-6)); q += [(rh - e * j, True) for j in range(k, 0, -1) if rh - e * j >= L - .01]; out.append(q)
    return out, e

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, FR_ = C["beats"], C["words"], C["total"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "night": (make_ir(2.2, 723, hf=.7, pre=.03), .28), "lab": (make_ir(.28, 713, hf=1.5), .08), "tunnel": (make_ir(.55, 717, hf=2.2, pre=.05, early=((.055, .9, -.5), (.110, .8, .5), (.165, .6, -.3), (.220, .45, .3))), .40), "hall": (make_ir(2.8, 727, hf=.6, pre=.025), .30), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="toy", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = heard through a wall (Hz)
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], C["rock"]["period"], C["rock"]["peak"], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if low: x = lp(x, low, 2)
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    mb = lambda m, r, d: I.mbox(m, r, max(d, .55)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); tp = lambda m, r, d: I.toypiano(m, r, max(d, .35)); gl = lambda m, r, d: I.glass(m, r, d, .03); ce = lambda m, r, d: I.celesta(m, r, max(d, .8)); xy = lambda m, r, d: I.xylo(m, r)
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.10, sh=None):      # soft strings; sh = [(place 0..1, loudness)]
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br); M_g = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; y = nrm(x) * M_g; i_ = ns(F(f0)) - orig[0]; b = buf[0]; e = min(b.shape[1], i_ + len(y)); s_ = max(i_, 0); b[:, s_:e] += g * pan(y[s_ - i_:e - i_], -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, e, voices, b0=-9, b1=99, key=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of eighth 0, e = frames per eighth
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr + key, r_(), max(F(d * e) * .95, .08)), a + q * e, g, p)
    def toys(a, e, q0, q1, g=1.0):                      # THE TOY PERCUSSION: a wood block on the quick eighths, a brush on the off-beat, a tiny triangle
        for q in range(int(np.ceil(q0 - .01)), int(np.ceil(q1 - .01))):
            k = q % 6; f = a + q * e; M(I.woodblock((84, 79, 81, 88, 79, 81)[k], r_()), f, g * (.052, .018, .030, .046, .018, .034)[k], -.4 if k % 2 else .4)
            if k in (2, 5): M(I.brush(r_()), f, .040 * g, .3)
            if k == 3: M(I.triangle(r_(), .4), f, .012 * g, .5); M(I.brush(r_()), f, .055 * g, .3)
    def plucks(a, e, q0, q1, H, g=1.0, key=0, bass=True, lo=59, per=24):      # the accompaniment: bass on the pulse, two plucks after it
        for q in range(int(np.ceil(q0 - .01)), int(np.ceil(q1 - .01))):
            ro, pcs = chord_at(H, q % per); f = a + q * e; k = q % 3
            if k == 0 and bass: M(I.ubass(ro + key + (0 if q % 6 == 0 else 7 if ro < 43 else -5), r_(), max(F(e * 2.4), .22)), f, .20 * g, -.05)
            if k: ms = near([(p + key) % 12 for p in pcs], lo + key % 12 - (12 if key % 12 > 6 else 0), 4); [M(pz(m, r_(), .25), f, .052 * g, p) for m, p in zip(ms[k - 1::2], (-.5, .45))]
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    E = e8(C); STOP = B["stop"]
    # ============ 1. WIDE AWAKE: the quick version: one hop = one pulse ............. it runs through the seam ============
    g0, e = grid(C); s2 = CUT(2); land = B["land"]; s3 = CUT(3)
    def hook():
        tune(SWAY, g0, e, [(mb, 0, .085, .2), (pz, 0, .03, -.3)], -.01, 2.9); tune(SWAY, g0, e, [(mb, 0, .125, .2), (mb, 12, .035, .4), (pz, 0, .08, -.3), (tp, 0, .05, -.1)], 2.9, (s2 - g0) / e - .3); tune([(3.5, 88, .5), (6, 83, .5), (7, 86, .5), (9.5, 90, .5), (10.5, 93, .5)], g0, e, [(xy, 0, .05, .5)], (0 - g0) / e, 11.9)
        plucks(g0, e, 0, 3, SWAYH, .32); plucks(g0, e, 3, (s2 - g0) / e, SWAYH, 1.0); toys(g0, e, 1, (s2 - g0) / e)
    scene("hook", g0, s2 - .1, hook, .5, .5, "toy", .10)
    def fall():                                         # it hangs in the air: a run up, quicker and quicker, no bass
        n = 9; ms = (67, 71, 74, 76, 79, 83, 86, 88, 91)
        for i, m in enumerate(ms): f = s2 + (land - s2) * i / n; M(pz(m, r_(), .25), f, .05 + .008 * i, -.5 + .12 * i); M(mb(m, r_(), .4), f, .04 + .007 * i, .3)
        [M(I.brush(r_()), s2 + (land - s2) * (1 - .62 ** k), .025 + .008 * k, .3) for k in range(6)]
    scene("fall", s2, land - .1, fall, .05, .6, "toy", .05)
    def landed():
        [M(I.pizz(m, r_(), .5), land, .10, p) for m, p in ((55, -.5), (62, -.2), (67, .2), (71, .4), (74, .6))]; M(I.ubass(43, r_(), .5), land, .30); M(I.timp(43, r_(), .5), land, .14); [M(mb(m, r_(), .9), land + .5 * i, .06, .4 - .2 * i) for i, m in enumerate((79, 83, 86, 91))]
        tune([(q - 12, m, d) for q, m, d in SWAY], land, e, [(mb, 0, .11, .2), (pz, 0, .06, -.3)], .5, (s3 - land) / e - .2); plucks(land, e, 1, (s3 - land) / e, [(0, "G")], .8); toys(land, e, 1, (s3 - land) / e, .9)
    scene("land", land, s3 - .1, landed, .02, .5, "toy", .10)
    # ============ 2. THE FIGHT: every thump = a note that sinks ... wound up again at the jump ... it sinks again ============
    go, th, ju = B["gone"], C["fight"]["thumps"], B["jump"]
    def fight():
        M(mb(71, r_(), .5), s3, .09, .1); M(pz(59, r_(), .3), s3, .06, -.3); T1 = [t for t in th if t < ju]; T2 = [t for t in th if t > ju]
        for i, (t, m) in enumerate(zip(T1, (76, 74, 71, 69))): M(I.mbox(m, r_(), .6, 1.0 + 1.1 * i, .10), t, .13, .1); M(I.felt(m - 24, r_(), .5), t, .10, -.2); M(I.ubass((43, 42, 40, 38)[i], r_(), .3), t, .13)
        for i, t in enumerate(T1[:-1]): M(I.mbox((79, 78, 76)[i], r_(), .4, .8 + i, .1), t + (T1[i + 1] - t) * (.45 + .08 * i), .06, .4)      # the small note between two thumps comes later every time
        n = (T2[0] - ju) if T2 else 3; [M(mb(m, r_(), .35), ju + n * i / 6, .07 + .008 * i, -.3 + .12 * i) for i, m in enumerate((74, 79, 83, 86, 90, 93))]; [M(I.pizz(m, r_(), .2), ju + n * i / 3, .07, -.3) for i, m in enumerate((62, 67, 74))]
        for i, (t, m) in enumerate(zip(T2, (79, 74, 69))): M(I.mbox(m, r_(), .7, 1.6 + 2.4 * i, .11), t, .13, .1); M(I.felt(m - 24, r_(), .5), t, .10, -.2); M(I.ubass((43, 37, 36)[i], r_(), .3), t, .13); M(I.mbox(m - 3, r_(), .5, 1.5 + 2 * i, .1), t + (go - th[-1] if t == th[-1] else 6) * .6, .07, .4)
    scene("fight", s3, go - .2, fight, .05, .5, "toy", .10)
    # ============ 3. GONE!: a pillow ============
    ck, s5 = B["cheek"], CUT(5); EB = (39, 46, 51, 55, 58, 62, 65)
    def gone():
        for i, m in enumerate(EB): M(I.felt(m, r_(), F(s5 - go) + .3), go + .15 * i, .12 if i else .20, -.6 + .2 * i)
        M(I.warmbass(39, r_(), F(s5 - go) + .1), go, .16); held((51, 58, 62, 67), go, s5, .030, .2, .25, .04, [(0, .5), (.3, 1), (1, .6)])
    scene("gone", go, s5 - .1, gone, .8, 1.5, "night", .25, (), 1500)
    # ============ 4. THE TUNNEL: the tune far away, dull, a short echo ... THE NIGHT: glass bells, a deep warm bass ============
    ti, to, s6, s7, s8 = B["tunIn"], B["tunOut"], CUT(6), CUT(7), CUT(8); rp = B["rockPeak"]; NIGHTH = {0: (39, (55, 58, 62, 65)), 1: (36, (55, 58, 63, 67)), 2: (32, (55, 60, 63, 67)), 3: (34, (56, 60, 62, 67))}
    def night_bars(a, b): return [(f, i % 4) for i, f in enumerate(bars(C, a - E * 6, b))]
    b0 = bars(C, ti - 1, ti + 60)[0]                       # the first turning point after the tunnel's edge = bar one of the night
    def tunnel():
        [M(I.felt(m, r_(), .8), s5, .08, 0) for m in (46, 53, 58)]; ec = (to - b0) / 5; tune(SWAY, b0, max(ec, 2.2), [(mb, -12, .13, -.1), (tp, -12, .08, .2)], -.01, 5, -4)
        for t in (ti, ti + (to - ti) / 3, ti + 2 * (to - ti) / 3): M(I.felt(39, r_(), .5), t, .13); M(I.woodblock(60, r_()), t + 2, .06, .4)
        M(I.warmbass(34, r_(), F(to - ti)), ti, .10)
    scene("tunnel", s5, to - .1, tunnel, .3, 1.0, "tunnel", .30, (), 850)
    def lull(a, b, g=1.0, quick=1.0):                     # the slow bars: bells sing, the bass breathes, small quick bells inside it: calm, not sleepy
        for k in range(4):
            f = b0 + 6 * E * k; ro, ch = NIGHTH[k]
            if f + 6 * E < a or f >= b: continue
            f_ = max(f, a); d = min(f + 6 * E, b) - f_; M(I.warmbass(ro + (12 if ro < 34 else 0), r_(), F(d) * .98), f_, .20 * g); held([m for m in ch], f_, f_ + d + 2, .034 * g, .25, .32, .05, [(0, .55), (.5, 1), (1, .7)])
            for q in range(12):
                t = f + q * E / 2
                if a <= t < b and q not in (0, 4, 6, 10): M(I.celesta(near([(m % 12) for m in ch], 75, 5)[(q * 2) % 5] + (12 if q % 3 == 2 else 0), r_(), .5), t, .022 * quick, -.6 + 1.2 * ((q * 5) % 7) / 6)
                if a <= t < b and q in (0, 6): M(I.felt(ro + 12, r_(), .5), t, .10 * g); M(I.felt(ro + 12, r_(), .4), t + 2.6, .06 * g)      # thump-thump: the seams of the road = the heartbeat of the night
        for q, m, d in SWAY:
            t = b0 + q * E
            if a - .5 <= t < b: M(ce(m + 8, r_(), 1.2), t, .075 * g, .25); M(gl(m - 4, r_(), F(d * E)), t, .045 * g, -.25)
    def night(): lull(to, s7); [M(I.celesta(m, r_(), .9), to + .9 * i, .05, -.6 + .2 * i) for i, m in enumerate((70, 75, 79, 82, 87, 91, 94))]
    scene("night", to, s7 - .1, night, .3, .5, "night", .25)
    def rocked():                                       # the chord grows up to the turning point ... and leans over
        lull(s7, s8, 1.0, 1.3); held((56, 60, 63, 67, 70, 75), s7, s8, .060, .3, .55, .1, [(0, .15), ((rp - s7) / (s8 - s7), 1), (1, .55)]); [M(I.horn(m, r_(), F(s8 - B["rock"]), .5), B["rock"], .085, p) for m, p in ((44, -.3), (51, .3), (56, 0), (63, .1))]; M(I.timp(44, r_(), .8), B["rock"], .13); M(I.warmbass(32 + 12, r_(), F(s8 - B["rock"])), B["rock"], .16)
        ms = near((0, 3, 7, 8), 63, 14); [M(I.harp(m, r_(), .8), B["rock"] + (rp - B["rock"]) * i / 13, .035 + .002 * i, -.7 + 1.4 * i / 13) for i, m in enumerate(ms)]
    scene("rocked", s7, s8 - .1, rocked, .3, .6, "night", .20)
    # ============ 5. THE STUDY: bright and neat, in A ............ the tick and the swaying chord ============
    s9, s10, s11, s12, s13 = CUT(9), CUT(10), CUT(11), CUT(12), CUT(13); u8 = (s9 - s8) / 9
    def lab():
        tune(SWAY, s8, u8, [(pz, 14, .10, -.2), (xy, 14, .07, .3), (tp, 2, .04, 0)], -.01, 8.9); plucks(s8, u8, 0, 8.9, SWAYH, 1.0, 2); [M(I.woodblock(91 if q % 3 == 0 else 86, r_()), s8 + q * u8, .035 if q % 3 == 0 else .018, .5) for q in range(9)]
    scene("lab", s8, s9 - .1, lab, .05, .4, "lab", .06)
    bg = B["bedGo"]; bt = [q["f"] for q in C["lab"]["bedTurns"]]; hp_ = (bt[1] - bt[0]) if len(bt) > 1 else 25.5; BR = FR_["bedRock"]
    def beds():
        k = 0; f = float(s9)
        while f < s10 - 2: M(add(nrm(I.woodblock(91, rng(5))), .4 * nrm(I.triangle(rng(6), .1))), f, .055, -.65); f += hp_ / 3; k += 1      # THE STILL BED: always the same dry tick
        j = 0; t = float(bg)
        while t < s10 - 4:                                # THE ROCKING BED: a chord to the right, a chord back to the left
            ch = ((57, 61, 64, 69, 73), (57, 62, 66, 69, 74))[j % 2]; z = min(t + hp_, s10); held(ch, t, z + 2, .055, .3, .35, .06, [(0, .2), (.5, 1), (1, .2)]); M(I.warmbass(45 if j % 2 == 0 else 50, r_(), F(z - t)), t, .15, .2); [M(I.harp(m + 12, r_(), .7), t + (z - t) * (.12 + .15 * i), .035, .1 + .1 * i) for i, m in enumerate(ch if j % 2 == 0 else ch[::-1])]; t += hp_; j += 1
    scene("beds", s9, s10 - .1, beds, .05, .5, "lab", .12)
    fl = [f for f in C["deep"]["floorsPass"] if f]; bo = B["bottom"]; ST = [s10, *[f for f in fl if s10 + 2 < f < bo - .5]]
    def deep():                                         # floor by floor: the whole chord goes one step down, darker every time
        for i, f in enumerate(ST):
            z = ST[i + 1] if i + 1 < len(ST) else bo; ro = SINK[min(i, 5)]; w = 1 - .10 * i
            M(I.warmbass(ro, r_(), F(z - f) + .06), f, .19); M(I.marimba(ro + 12, r_(), .5), f, .12); M(I.felt(ro + 24, r_(), .5), f, .10, .3); [M(I.vibes(ro + v, r_(), F(z - f) + .15, .5), f, .05 * w, p) for v, p in ((19, -.5), (24, .4), (28, -.2), (31, .6))]
            held([ro + v for v in (12, 19, 24)], f, z + 1, .030, .05, .3 * w, .04)
    scene("deep", s10, bo - .1, deep, .05, .5, "night", .10, tuple(ST))
    q4 = E / 2; H0 = [(0, "D")]
    def faster():                                       # it shines, and runs
        for i, m in enumerate((57, 64, 69, 73, 76, 81)): M(I.brass(m, r_(), F(s11 - bo) * .7, .8), bo, .065, -.7 + .28 * i); M(I.pizz(m, r_(), .5), bo, .05, .6 - .24 * i)
        M(I.ubass(33 + 12, r_(), .6), bo, .24); M(I.timp(45, r_(), .7), bo, .18); M(lp(I.cymbal(r_(), 1.0), 9000), bo, .05, .3); [M(I.glock(m, r_(), .8), bo + .7 * i, .045, .5 - .2 * i) for i, m in enumerate((81, 85, 88, 93, 97, 100))]
        n = int((s11 - bo) / q4); [M(add(nrm(I.xylo(m, r_())), .7 * nrm(I.pizz(m - 12, r_(), .2))), bo + q4 * k, .07, .3 * (-1) ** k) for k, m in zip(range(1, n + 1), (81, 85, 88, 85, 88, 93, 88, 93, 97))]; plucks(bo, q4, 1, (s11 - bo) / q4, [(0, "G")], .7, 2); toys(bo, q4, 1, (s11 - bo) / q4, .8); buf[0] *= np.interp(np.arange(buf[0].shape[1]) / SPF, [0, 3, 7], [.55, .55, 1])      # (the stamp itself is in build.py: the run after it must be heard)
    scene("faster", bo, s11 - .1, faster, .02, .5, "toy", .10)
    # ============ 6. THE MORNING: bright, in D: he knows them all ............ she still looks ============
    m8 = (s12 - s11) / 7.5
    def morning():
        plucks(s11, m8, 0, 7.4, [(0, "G"), (3, "Em"), (6, "D")], 1.0, 7); toys(s11, m8, 0, 7.4, .7); tune(SWAY, s11, m8, [(I.panflute, 7, .05, .3), (ce, -5, .06, -.3)], -.01, 1.9); held((62, 66, 69, 73), s11, s12, .03, .3, .5, .08, [(0, .3), (.8, 1), (1, .8)])
    scene("morning", s11, s12 - .1, morning, .05, .4, "toy", .08)
    sr = (s13 - s12) / 9; wr = C["morning"]["blankCardTurns"]
    def search():                                       # the same tune one key further; at every blank card it slips and has to look for its note
        plucks(s12, sr, 0, 9, SWAYH, .7, 2); [M(I.woodblock(86, r_()), s12 + q * sr, .02, .4) for q in range(9)]
        for q, m, d in SWAY:
            f = s12 + q * sr
            if q < 8.9: off = -1 if any(0 <= f - w < 6 for w in wr) else 0; M(I.toypiano(m + 2 + off, r_(), .4), f, .10, -.3); M(I.mbox(m + 2 + off, r_(), .5, .5 if off else 0), f, .06, .2)
    scene("search", s12, s13 - .1, search, .05, .4, "lab", .06)
    # ============ 7. INSIDE THE HEAD: nine pulses that do not know each other ... one after the other falls in step ... ONE ============
    s15, rh, lk = CUT(15), B["rhythm"], C["sea"]["wavesLock"]; PU, pe = pulses(C)
    def hit(i, r, ok): m = SEA[i % 9] + (0 if ok else SEAW[i % 9]); return add(nrm(I.marimba(m, r, .5)), .5 * nrm(I.pizz(m, r, .3)), (.35 if ok else .1) * nrm(I.vibes(m, r, .6)), .25 * nrm(I.woodblock(60 + 3 * i, r)))
    def chaos():
        nl = len(PU)
        for i, q in enumerate(PU):
            for f, ok in q: M(hit(i, r_(), ok), f, (.085 if ok else .060) * (1.25 if i > 5 else 1), -.8 + 1.6 * ((i * 5) % 9) / 8 if not ok else -.4 + .8 * i / 8)
        for q, (m, n) in enumerate(((48, 49), (55, 54))): held((m, n), s13, lk[0], .022, .4, .3, .02)      # two low strings that rub, until the first wave falls in step
        held((48, 55, 60, 64, 67), lk[0], rh, .05, .5, .5, .06, [(0, .05), (1, 1)]); k = int((rh - lk[len(lk) // 2]) / pe); [M(I.felt(36, r_(), .5), rh - pe * j, .10 + .12 * (1 - j / (k + 1))) for j in range(k, 0, -1)]
    scene("chaos", s13, rh - .1, chaos, .1, .4, "toy", .08, tuple(lk) + (C["sea"]["wavePeriod"],))
    def one():                                          # all of them, in one stroke, and again, and again
        k = 0
        while rh + k * pe < s15 - 1:
            f = rh + k * pe; s_ = .95 if k % 2 else .68; [M(hit(i, r_(), True), f, .085 * s_, -.7 + 1.4 * i / 8) for i in range(9)]; M(I.ubass(36 if k % 2 == 0 else 43, r_(), .45), f, .26 * s_); M(I.taiko(r_(), 43, .5, .3), f, .16 * s_); M(I.brush(r_()), f, .05, .3); [M(ce(m, r_(), .7), f, .04, p) for m, p in ((84, -.4), (88, .4), (91, 0))] if k % 2 == 0 else M(I.triangle(r_(), .4), f, .02, .4); k += 1
        [M(I.brass(m, r_(), .45, .7), rh, .04, p) for m, p in ((60, -.5), (64, .4), (67, -.1), (72, .2))]; held((48, 55, 60, 64, 67, 72, 76), rh, s15, .045, .03, .6, .08); [M(I.glock(m, r_(), .7), rh + .6 * i, .035, -.4 + .2 * i) for i, m in enumerate((84, 88, 91, 96))]
    scene("one", rh, s15 - .1, one, .02, .5, "toy", .15, (pe,))
    # ============ 8. TO YOU IT'S A CAR: small and warm ... BUT TO YOUR BRAIN: up, up ... giant CRADLE! ============
    s16, cr, s17 = CUT(16), B["cradle"], CUT(17); bc = [f for f in bars(C, s15, s16)][:1] or [s15 + 5]; bc = bc[0]
    def cosy():
        for k, (f, ro, ch) in enumerate(((s15, 41, (57, 60, 64, 67)), (bc, 41, (57, 60, 64, 67)), (bc + 3 * E, 38, (57, 60, 65, 69)))):
            z = (bc, bc + 3 * E, s16)[k]; M(I.warmbass(ro, r_(), F(z - f)), f, .15); held(ch, f, z + 1, .034, .15, .35, .06); [M(pz(m, r_(), .3), f + (j + 1) * E / 2, .045, -.4 + .2 * j) for j, m in enumerate(ch + ch[::-1]) if f + (j + 1) * E / 2 < z - 1]
        tune([(-.5, 67, .5)], bc, E, [(mb, 0, .07, .2)]); tune(SWAY, bc, E, [(mb, 0, .12, .2), (gl, -12, .03, -.2)], -.01, (s16 - bc) / E - .1, -2); [M(I.woodblock(84, r_()), s15 + 3 + q * E / 2, .018, .4 * (-1) ** q) for q in range(int((s16 - s15 - 3) / (E / 2)))]
    scene("cosy", s15, s16 - .1, cosy, .1, .5, "toy", .15)
    n16 = max(2, round((cr - s16) / (E * 1.0))); r8 = (cr - s16) / n16      # the slow eighths, a hair tighter, so that the chord comes exactly on the landing
    def rise():
        n = cr - s16; held((50, 57, 62, 64, 67), s16, cr - .5, .055, .4, .6, .1, [(0, .08), (.6, .4), (1, 1)]); held((74, 76, 79, 81), s16 + n * .4, cr - .5, .05, .5, .7, .12, [(0, .05), (1, 1)]); M(I.warmbass(38, r_(), F(n) * .98), s16, .15)
        for q in range(n16 * 2):
            u = q / (2 * n16); m = near((2, 4, 7, 9, 0), 62, 13)[min(int(u * 10) + (0, 2, 1, 3)[q % 4], 12)]; M(I.harp(m, r_(), .7), s16 + q * r8 / 2, .030 + .035 * u, .6 * np.sin(q * 1.3)); M(ce(m + 12, r_(), .5), s16 + q * r8 / 2, .012 + .022 * u, -.4)
            if q % 2 == 0 and u > .45: M(I.felt(38, r_(), .5), s16 + q * r8 / 2, .20 * u)
        [M(I.horn(m, r_(), F(cr - B["giant"]) * .95, .6), B["giant"], .06, p) for m, p in ((57, -.3), (62, .3), (66, 0))]
        k = 14; [M(I.timp(38, r_(), .3), B["giant"] + (cr - B["giant"]) * i / k, .02 + .09 * (i / k) ** 1.5) for i in range(k)]
    scene("rise", s16, cr - .2, rise, 1.0, .5, "night", .06)
    def cradle():                                       # HOME: the largest chord of the film: wide, warm; the first notes of the tune sung by the whole orchestra
        L = F(s17 - cr) + .5; ALL = (38, 43, 47, 50, 52, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81, 83, 86, 88, 91, 95, 98)
        for i, m in enumerate(ALL): p = (-1) ** i * (.90 - .03 * i); x = add(nrm(I.section(m, r_(), L, .02, .08, .7)), .55 * nrm(I.harp(m, r_(), L))); M(x, cr, .085 if m > 60 else .07, p)
        for m, p in ((43, 0), (55, -.4), (62, .4), (67, -.2), (71, .2)): M(I.horn(m, r_(), L, .8), cr, .10, p)
        M(I.warmbass(31 + 12, r_(), L), cr, .06); M(I.ubass(43, r_(), .8), cr, .08); M(I.taiko(r_(), 43, .9, .3), cr, .07); M(I.timp(43, r_(), 1.0), cr, .05); M(lp(I.cymbal(r_(), 1.6), 7000), cr, .06, -.2); [M(I.celesta(m, r_(), 1.0), cr + 1 + .8 * i, .05, -.7 + .2 * i) for i, m in enumerate((79, 83, 86, 88, 91, 95, 98))]
        for q, m, d in SWAY[:3]: [M(x, cr + q * E, g, p) for x, g, p in ((I.horn(m, r_(), F(d * E) * 1.2, .9), .085, .1), (I.section(m + 12, r_(), F(d * E) * 1.2, .03, .15, .8), .05, -.2), (ce(m + 12, r_(), .8), .05, .3)) if cr + q * E < s17 - 2]
        M(I.felt(43, r_(), .6), cr + 2 * E, .10); we = C["wordEnds"]["cradle"] - cr; buf[0] *= np.interp(np.arange(buf[0].shape[1]) / SPF, [0, 4, 8, we - 8, we - 3, we + 6], [.5, .5, 1, .95, .42, .42])      # the blow, then it steps back under the word and goes on ringing under the creak
    scene("cradle", cr, s17 + 6, cradle, .02, 7, "hall", .5)
    # ============ 9. HAS THIS HAPPENED TO YOU: the music box, small and quick ... the brake ... NOTHING ============
    s18 = CUT(18); h8 = E / 2
    def has(): a = s17 + 1.5; n = (s18 - a) / h8; tune(SWAY, a, h8, [(mb, 0, .12, .2), (pz, -12, .06, -.3)], -.01, n - .3); plucks(a, h8, 0, n, SWAYH, .9); toys(a, h8, 0, n, .8)
    scene("has", s17, s18 - .05, has, .3, .3, "toy", .04)
    def brake():                                        # the spring runs down
        n = STOP - .8 - s18; [M(I.mbox(m, r_(), .4, 9, .10), s18 + n * k, .12 * (1 - .4 * k), p) for m, k, p in ((79, 0, .2), (71, 0, -.2), (78, .45, .2), (74, .8, .2))]; M(I.mbox(55, r_(), .4, 7, .1), s18, .12)
    scene("brake", s18, STOP - .8, brake, .05, .4, "dry", .005)
    return BUS
