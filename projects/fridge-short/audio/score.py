# The music of "Fridge again": TWO WORLDS, D minor outside and F major inside (the same notes, two moods).
#   OUTSIDE: midnight on tiptoe: a soft plucked bass, celesta bells, a brush now and then; under it the friendly hum of the fridge in the key (build.py).
#   INSIDE: THE PARTY: synth bass, kick and clap, bright struck chords, a cheeky lead. It starts with the lamps and is CUT DEAD on the door. Every party is faster (UNITS: frames per half beat).
#   "WHO, ME?": two tiny notes (A, C) for the frozen Cheese, always the same (played in build.py, so that it is always heard); the last one lies on the loop: its second note is frame 0.
#   CAKE: four warm notes (A, F, C, D). First hinted at under the golden sheet, then whole at CAKE, at the golden door and, very softly, behind BEAN.
#   the dream: three little steps, a swelling rising chord, and it slides down again . the weird part: the bass alone . the archive: dry plucks . the game show: a bright brass-like vamp that climbs from door to door and always runs into the same dry bonk (build.py)
# THE GRID: 828 frames = 72 beats of 11.5 frames (156.5 BPM); every scene is pinned to the beats of the picture, re-read on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
WHO = (81, 84); WHO_GAP = 5                               # "who, me?": two notes, five frames apart, every time (the two blinks of the Cheese)
CAKE = [(0, 69, .5), (.5, 65, .5), (1, 72, 1), (2, 74, 1.4)]      # (beat, midi, beats)
TIP = [(.5, 74, .4), (1, 77, .4), (1.5, 76, .4), (2.5, 69, .5)]      # on tiptoe
TIP2 = [(.5, 74, .4), (1, 77, .4), (1.5, 79, .4), (2.5, 72, .5)]
RIFF = [(0, 77, 1), (1, 72, .5), (1.5, 74, .5), (2, 81, 1), (3, 79, .5), (3.5, 74, .5), (4, 82, 1), (5, 77, .5), (5.5, 79, .5), (6, 84, 1), (7, 76, 1)]      # the party (in half beats)
VAMP = [((65, 69, 72, 77), 77), ((67, 70, 74, 79), 79), ((64, 67, 70, 74), 74)]      # the show: three struck chords, (chord, top)
TUNES = {"who me": [(k, m, 1) for k, m in enumerate(WHO * 2)], "cake": CAKE, "cake, twice": CAKE + CAKE, "tiptoe": TIP + TIP2, "party": RIFF, "party, round": RIFF + RIFF, "show": [(k, q[1] + (0, 2, 5)[k // 3], 1) for k, q in enumerate(VAMP * 3)], "cake after the show": [(0, 79, 1)] + CAKE}
PCH = [(41, (65, 69, 72, 77)), (41, (65, 69, 72, 77)), (46, (65, 70, 74, 77)), (48, (64, 70, 72, 79))]      # the chords of the party: (bass, chord), two half beats each
def parties(C):
    """-> [(name, first frame, frame of the dead cut, frames per half beat, first full half beat)]: every party is faster than the last"""
    B, P = C["beats"], C["beatP"]; return [("party1", B["party"], B["lightGap"], P / 2, C["party"]["danceBeats"][0]), ("party2", B["flash"], C["laugh"]["shown"], P / 2 * .86, None), ("party3", B["gap"], B["gone"], P / 2 * .74, None)]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-17, close=-19, party1=-13.5, caught=-21, dream=-18.5, grow=-16, deflate=-21.5, weird=-19, weird2=-19, archive=-18.5, golden=-18, reach=-18, cake=-14, vamp=-15.5, trem=-16, cake2=-13.5, runs=-15.5, tempt=-20, phone=-20, phone2=-20, hungry=-18.5, rows=-17.5, stab=-13, party2=-13.5, smug=-20, party3=-24)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"night": (make_ir(1.1, 719, hf=.9, pre=.018, early=((.045, .5, -.6), (.083, .4, .6))), .15), "blue": (make_ir(2.2, 733, hf=.7, pre=.03), .20), "club": (make_ir(.35, 713, hf=1.3), .09), "hall": (make_ir(1.8, 727, hf=.8, pre=.02), .18), "office": (make_ir(.3, 711, hf=1.1), .08), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="night", tail=1.2, low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    cel = lambda m, d=.7: I.celesta(m, r_(), d); pz = lambda m, d=.3: I.pizz(m, r_(), d); ub = lambda m, d=.4: I.ubass(m, r_(), d); tb = lambda m, d, br=1.0: I.toybrass(m, r_(), max(d, .08), br)
    def clap(): t = tt(.12); r = r_(); n = nrm(bp(r.standard_normal(len(t)), 900, 3600, 1)); e = sum(np.where(t >= q, np.exp(-(t - q) / k), 0) for q, k in ((0, .004), (.010, .004), (.021, .026))); return fades(n * e, .001, .02)
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tip(a, z, notes=TIP, bass=(38, 45, 41, 40), g=1.0, bells=1.0, P=C["beatP"]):      # ON TIPTOE: the bass steps on every beat, two fingers answer between, the bells wonder
        n = max(1, round((z - a) / P)); e = (z - a) / n if abs((z - a) / n - P) < 2.5 else P; k = 0
        while a + k * e < z - 1:
            M(ub(bass[k % len(bass)], .35), a + k * e, .24 * g); M(I.brush(r_(), .07), a + (k + .5) * e, .022 * g, .4)
            [M(pz(m, .16), a + (k + .5) * e, .05 * g, p) for m, p in (((62, -.4), (65, .4)), ((61, -.4), (64, .4)))[k % 2]]; k += 1
        for q, m, d in notes:
            if a + q * e < z - 1.5: M(add(nrm(cel(m)), .35 * nrm(I.glock(m, r_(), .4))), a + q * e, .085 * g * bells, (-.3, .3)[int(2 * q) % 2])
    def groove(a, z, u, first=None, g=1.0, k0=0):     # THE PARTY: kick and clap in turn, the bass hops in octaves, chords on the gaps, a cheeky lead
        w = (lambda q: a + q * (first - a) if q < 1 else first + (q - 1) * u) if first else (lambda q: a + q * u); k = 0; d = F(u)
        while w(k) < z - .3:
            b, ch = PCH[((k + k0) // 2) % 4]; f, h = w(k), w(k + .5)
            M(I.kick(r_()) if k % 2 == 0 else clap(), f, (.34 if k % 2 == 0 else .20) * g, 0 if k % 2 == 0 else .1)
            if k % 2: M(I.esnare(r_(), .1), f, .07 * g)
            for m, x, q in ((b, f, .24), (b + 12, h, .15)): M(I.sbass(m, r_(), d * .46), x, q * g)
            M(I.ehat(r_()), h, .035 * g, -.35); [M(I.stab(m, r_(), d * .42, 1.1), x, q * g, p) for x, q in ((f, .050), (h, .075)) for m, p in zip(ch, (-.6, .6, -.25, .25))]
            for q, m, dd in RIFF:
                if q // 1 == (k + k0) % 8 and w(k + q % 1) < z - .3: M(I.lead(m, r_(), dd * d * .8, 1.0), w(k + q % 1), .15 * g, .05); M(I.xylo(m, r_(), .2), w(k + q % 1), .07 * g, -.2)
            k += 1
    def warm(ms, lo, a, z, g=1.0, bells=()):          # CAKE: one wide warm chord: brass-like, strings, a round bottom, golden bells
        d = F(z - a); [M(tb(m, d, .7), a, .07 * g, p) for m, p in zip(ms, (-.7, .7, -.4, .4, -.15, .15, 0, .1))]; [M(I.horn(m, r_(), d, .5), a, .06 * g, p) for m, p in zip(ms, (.5, -.5, .3, -.3, .1, -.1, 0, 0))]
        [M(I.lowbrass(m, r_(), d, .7), a, .09 * g) for m in lo]; M(I.timp(lo[-1], r_(), .6), a, .16 * g); [M(I.section(m, r_(), d, .02, .10, .6), a, .03 * g, p) for m, p in zip(ms[-4:], (-.8, .8, -.5, .5))]; [M(I.gbell(m, r_(), .9), a + .7 * i, .045 * g, .5 * (-1) ** i) for i, m in enumerate(bells)]
    def cakes(a, e, z, g=1.0, tr=0): [M(fn(m + tr, max(F(d * e) * .95, .12)), a + q * e, gg * g, p) for q, m, d in CAKE if a + q * e < z - 1 for fn, gg, p in ((lambda m, d: I.horn(m, r_(), d, .7), .12, -.1), (lambda m, d: I.vibes(m, r_(), max(d, .5), .2), .10, .2), (lambda m, d: I.gbell(m + 12, r_(), .7), .05, .3))]
    s = {q["id"]: q["a"] for q in C["shots"]}; P0 = C["beatP"]; S1 = {n: (a, z, u, f1) for n, a, z, u, f1 in parties(C)}
    # ============ OUTSIDE: BEAN on tiptoe; NOTHING = only the hum ============
    scene("hook", 0, s[2] - .1, lambda: tip(0, s[2]), .02, .4, "night", .05)
    scene("close", s[3], B["shut"], lambda: tip(s[3], B["shut"], TIP2, (45, 43)), .05, .3, "night", .04)
    # ============ INSIDE: the first party ... CUT DEAD on the door ============
    a, z, u, f1 = S1["party1"]; scene("party1", a, z, lambda: groove(a, z, u, f1), .02, .25, "club", .01)
    scene("caught", s[5], s[6] - .1, lambda: [M(pz(m, .25), s[5] + (s[6] - s[5]) * k / 6, .08 + .015 * k, .3 * (-1) ** k) for k, m in enumerate((62, 65, 69, 74, 77, 81))], .05, .3, "night", .04)      # he opens it AGAIN: full of hope
    # ============ the dream: three little steps; the mountain swells; and it all slides down again ============
    gr, sh, s8 = B["grow"], B["shrink"], s[8]
    def dream(): e = P0 / 1.5; n = int((gr - s[7]) / e); [M(ub((41, 48)[k // 3 % 2], .25) if k % 3 == 0 else pz((69, 72)[k % 3 - 1], .2), s[7] + k * e, .22 if k % 3 == 0 else .07, (0, -.3, .3)[k % 3]) for k in range(n)]; [M(cel(m), s[7] + q * e, .09, .2) for q, m in ((0, 81), (2, 77), (3, 79)) if s[7] + q * e < gr - 1]
    scene("dream", s[7], gr - .1, dream, .05, .5, "blue", .06)
    def grow():
        n = ns(F(sh - gr)); u_ = np.linspace(0, 1, n); up = np.clip(u_ * (sh - gr) / max(B["grown"] + 3 - gr, 1), 0, 1) ** 1.3
        for i, m in enumerate((29, 41, 48, 53, 57, 60, 65, 69)): M(I.bend(m + 12 * up, r_(), "str") * (.30 + .70 * up), gr, .10 - .004 * i, (-1) ** i * .1 * i)
        [M(tb(m, F(sh - B["grown"]), .8), B["grown"], .06, p) for m, p in ((65, -.6), (69, .6), (72, -.3), (77, .3), (81, 0))]; M(I.timp(41, r_(), .6), B["grown"], .16); [M(I.gbell(m, r_(), .8), B["crown"] + .8 * i, .05, .4 * (-1) ** i) for i, m in enumerate((84, 89, 93))]
    scene("grow", gr, sh, grow, .3, .4, "hall", .03)
    def deflate(): n = ns(F(s8 - sh)); u_ = np.linspace(0, 1, n); [M(I.bend(m - 24 * u_ ** .8, r_(), "clar") * np.interp(u_, [0, .8, 1], [1, .5, .1]), sh, .08, p) for m, p in ((65, -.4), (69, .4), (72, -.2), (77, .2))]
    scene("deflate", sh, s8 - .1, deflate, .15, .5, "hall", .04)
    # ============ NOW THE WEIRD PART: one last tiptoe, the light goes: a clock (build.py) and the bass alone ============
    scene("weird", s8, B["dim2"] - .5, lambda: tip(s8, B["dim2"] - .5, [(.5, 74, .4)], (38, 44), .9, .8), .05, .6, "night", .05)
    def weird2(): e = P0; [M(I.ubass(m, r_(), F(e) * 1.05), B["clock"] + k * e, .26) for k, m in enumerate((38, 33)) if B["clock"] + k * e < s[9] - 1]
    scene("weird2", B["clock"], s[9] - .1, weird2, .05, .8, "dry", .02)
    # ============ the archive: dry plucks, one after the other, like files ============
    def archive():
        z = B["empty"]; e = P0 / 2; k = 0
        while s[9] + k * e < z - 1: M(pz((50, 57, 53, 57, 48, 55, 52, 55)[k % 8], .16), s[9] + k * e, .13, .15 * (-1) ** k); M(I.rim(r_()), s[9] + k * e, .02, .3) if k % 2 else M(ub((38, 36)[k // 4 % 2], .2), s[9] + k * e, .18); k += 1
        [M(I.clarinet(m, r_(), F(9)), z + 8, .05, p) for m, p in ((50, -.3), (57, .3))]; M(ub(38, .4), z + 8, .15)
    scene("archive", s[9], s[10] - .1, archive, .05, .4, "office", .04)
    # ============ one golden sheet: a warm shimmering chord, the four notes of the CAKE from far away; then CAKE ============
    gi, ck, s12 = B["goldIn"], B["cake"], s[12]
    def shimmer(ms, a, z, g): [M(I.trem(m, r_(), F(z - a), 9 + i, .6) * np.linspace(.35, 1, ns(F(z - a) + .04)), a, g, (-1) ** i * (.7 - .1 * i)) for i, m in enumerate(ms)]
    def golden(): z = s[11]; shimmer((65, 69, 72, 77), gi, z, .05); pads((41, 53, 60, 69), gi, z, .045, .5, .3); [M(I.harp(m, r_(), .7), gi + 2.2 * i, .05, -.5 + .1 * i) for i, m in enumerate((89, 86, 84, 81, 77, 74, 72, 69, 65)) if gi + 2.2 * i < z - 1]; [M(I.gbell(m + 12, r_(), .8), z - 16 + q * 5, .05, .2) for q, m, d in CAKE[:3]]
    scene("golden", gi, s[11] - .1, golden, 2, .4, "blue", .05)
    def reach(): a, z = s[11], ck - .5; shimmer((64, 70, 72, 79), a, z, .05); pads((36, 48, 58, 67), a, z, .05, .6, .1); [M(I.harp(m, r_(), .5), a + (z - a) * (.3 + .7 * i / 9), .03 + .006 * i, -.5 + .1 * i) for i, m in enumerate((60, 64, 67, 70, 72, 76, 79, 82, 84, 88))]; [M(I.timp(36, r_(), .2), a + (z - a) * (.5 + .5 * i / 10), .012 + .008 * i) for i in range(10)]
    scene("reach", s[11], ck - .2, reach, .1, .3, "blue", .03)
    def cake(): warm((60, 65, 69, 72, 77, 81), (41, 53), ck, ck + 13, 1.0, (89, 93, 96)); cakes(ck + 5, 5.0, s12 + 6, .9); pads((53, 60, 65, 69), ck + 9, s12, .035, .6, .2)
    scene("cake", ck, s12 - .1, cake, .02, .8, "hall", .08)
    # ============ THE GAME SHOW: every door the vamp climbs a little higher ... and stops for the bonk ============
    ds = [B["d1"], B["d2"], B["d3"]]; sg = s[13]
    def hit3(f, ch, d, g=1.0): c, top = ch; [M(tb(m, d, 1.0), f, .075 * g, p) for m, p in zip(c, (-.5, .5, -.2, .2))]; M(I.lead(top, r_(), d, .9), f, .06 * g); M(I.xylo(top + 12, r_(), .2), f, .05 * g, .3); M(I.sbass(c[0] - 24, r_(), max(d, .1)), f, .20 * g); M(I.march_snare(r_()), f, .06 * g, -.2)
    def lift(ch, k): return (tuple(m + (0, 2, 5)[k] for m in ch[0]), ch[1] + (0, 2, 5)[k])
    def vamp():
        for k, d in enumerate(ds):
            a = s12 if k == 0 else ds[k - 1] + 5; e = (d - .6 - a) / 4
            for i, q in enumerate((0, 1.5, 3) if k else (0, 1.4)):      # (the first time only two: a tiny word needs the room)
                hit3(a + q * e, lift(VAMP[i], k), F(e) * .75, .85 + .1 * i)
            [M(I.ehat(r_()), a + q * e, .03, .4) for q in (.75, 2.25, 3.5)]
    scene("vamp", s12, ds[2] - .1, vamp, .02, .2, "club", .03)
    c2, st_ = B["cake4"], B["stop"]
    def trem(): a, z = sg, c2 - .3; [M(I.trem(m, r_(), F(z - a), 14, .8) * np.linspace(.3, 1, ns(F(z - a) + .04)), a, .06, (-1) ** i * .15 * i) for i, m in enumerate((48, 60, 64, 67, 70, 76))]; n = 16; [M(I.march_snare(r_()), a + (z - a) * i / n, .02 + .007 * i, -.2) for i in range(n)]
    scene("trem", sg, c2 - .1, trem, .1, .15, "club", .03)
    def cake2(): z = s[14]; warm((57, 60, 69, 72, 77, 81, 84), (29 + 12, 53), c2, z, 1.2, (89, 93, 96, 101)); M(I.cymbal(r_(), 1.0), c2, .05); cakes(c2 + 4, 4.2, z, 1.4, 0)
    scene("cake2", c2, s[14] - .1, cake2, .02, .5, "hall", .04)
    def runs():                                        # from door to door, always faster: a chord for every door, higher and higher
        fs = [s[14], *[q["f"] for q in C["runs"]["doorsPassed"]], st_]
        for k, (a, z) in enumerate(zip(fs, fs[1:])): c, top = PCH[k % 4][1], PCH[k % 4][1][-1] + k; [hit3(a + (z - a) * q, (tuple(m + k for m in c), top), F(z - a) * .35, 1 - .25 * i) for i, q in enumerate((0, .5))]; M(I.kick(r_()), a, .2); M(I.ehat(r_()), a + (z - a) * .5, .05)
    scene("runs", s[14], st_ - .1, runs, .02, .2, "club", .01)
    scene("tempt", B["proud"], B["d6"] - .5, lambda: [M(pz(m, .2), B["proud"] + (B["d6"] - 1 - B["proud"]) * q, .10 + .02 * i, .2) for i, (q, m) in enumerate(((0, 65), (.38, 67), (.72, 70), (.86, 72)))], .05, .3, "club", .04)
    # ============ the phone: the same tiptoe, small and blue ============
    scene("phone", s[16], s[17] - .1, lambda: tip(s[16], s[17], [(1, 74, .4), (2, 77, .4), (2.5, 76, .4)], (38, 41, 43, 45), .8, .9), .05, .4, "blue", .05)
    def phone2():                                      # for every door in the screen: two tiny steps up, then the tiny bonk
        for a, z in zip((s[17], B["close1"] + 1), (B["phone1"], B["phone2"])): [M(cel(m, .4), a + (z - 1 - a) * q, .08, .2) for q, m in ((0, 72), (.5, 76))]; M(ub(43, .2), a, .16)
        a = B["phone2"] + 4; [M(I.felt(m, r_(), .5), a, .07, p) for m, p in ((50, -.3), (57, .3))]
    scene("phone2", s[17], s[18] - .1, phone2, .05, .5, "blue", .06)
    # ============ not HUNGRY: they stand there and look innocent; the rows slide in; GAME SHOW! ============
    scene("hungry", s[18], s[19] - .1, lambda: tip(s[18], s[19], TIP2, (38, 45, 43)), .05, .4, "night", .04)
    fl = B["flash"]; sn = min(B["sign"], fl - 4)
    def rows(): a, z = s[19], fl - .5; [M(tb(m, F(1.4), .9), a + (z - a) * q, .07 + .01 * i, p) for i, (q, c) in enumerate(((0, (60, 65, 69)), (.25, (60, 65, 70)), (.5, (62, 67, 70)), (.75, (64, 67, 72)))) for m, p in zip(c, (-.4, .4, 0))]; n = 18; [M(I.march_snare(r_()), a + (z - a) * i / n, .02 + .005 * i, -.2) for i in range(n)]; M(I.timp(36, r_(), .3), a, .12)
    scene("rows", s[19], fl - .2, rows, .05, .2, "club", .02)
    def stab(): warm((60, 65, 69, 72, 77, 81), (41, 53), fl, fl + 5.5, 1.0); M(I.cymbal(r_(), .6), fl, .05)
    scene("stab", fl, fl + 5.5, stab, .02, 1.5, "hall", .10)
    a2, z2, u2, _ = S1["party2"]; scene("party2", a2, z2, lambda: groove(a2, z2, u2, None, 1.0, 0), .02, .25, "club", .01)
    # ============ THE LAST LAUGH: satisfied; behind him the party, very softly, louder with the gap; DEAD STOP ============
    a3, z3, u3, _ = S1["party3"]; scene("smug", s[20], a3 - .1, lambda: tip(s[20], a3, [(1, 77, .4), (1.5, 74, .4)], (38, 41), .8, .9), .05, .5, "night", .08)
    def last(): groove(a3, z3, u3); a = B["cakeOut"]; cakes(a, u3 * 1.5, z3 - 1, 1.6)
    scene("party3", a3, z3, last, .5, .25, "club", .01, ((0, 500), (.3, 1000), (.7, 2600), (1, 4000)))
    return BUS
