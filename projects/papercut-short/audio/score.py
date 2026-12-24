# The music of "Papercut": A MOCK-EPIC WESTERN DUEL. One own tune ("Showdown", D minor) over galloping toy percussion; the joke is SCALE: the sheet of paper gets the whole orchestra, BEAN gets the toy box.
#   the hook: a giant lands; a dry clock, a held tremolo, single twanging notes; every entrance of the sheet = a low wall of brass-like pads under one tiny tick (the tick itself is in build.py).
#   it flutters past: only the clock ... then nothing (wind, build.py) . his defeat: the whole orchestra gallops down the stairs, one step per falling shutter . the painting: a far too heroic chord.
#   the doctor: a grave, tiny chamber march . the magnifying panel: three steps up, to look at nothing . the WEIRD part: the chord sinks into deep filtered blue, glass bells far above.
#   the alarm city asleep: a soft hum of many small boxes, more and more of them . SO SHALLOW: one thin high string over a very deep floor . the roof slides: everything rises.
#   OPEN!: the alarms = one bright chord cascade, wave after wave, always chord notes in time: music, never a siren.   the study: neat dry plucks; too thin: they go limp; too thick: they stumble; the perfect one?: a drum roll of toys; the page: the brightest chord.
#   the last duel: the tune, small; he has WON: a small fanfare . the light goes; many sheets; one enormous low breath of strings that runs into the giant landing at frame 0.
# THE GRID: 816 frames = 64 beats at 141 BPM; every scene stretches its own beats a hair so that its cuts fall on them.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (eighth, midi, eighths): THE TUNE, four bars of 4/4, home = D minor
SHOWDOWN = [(0, 62, 3), (3, 69, 1), (4, 67, 2), (6, 70, 2), (8, 65, 3), (11, 64, 1), (12, 69, 4), (16, 74, 3), (19, 72, 1), (20, 75, 2), (22, 69, 2), (24, 70, 1), (25, 67, 1), (26, 61, 2), (28, 62, 4)]
MARCH = [(0, 62, 1), (1, 65, 1), (2, 61, 2), (4, 64, 1), (5, 58, 1), (6, 57, 2), (8, 62, 1), (9, 67, 1), (10, 65, 2)]      # the doctor
NEAT = [(0, 69, 1), (1, 76, 1), (2, 73, 1), (4, 78, 1), (5, 71, 1), (6, 74, 2), (8, 80, 1), (9, 76, 1), (10, 81, 1), (12, 73, 1), (13, 78, 1), (14, 71, 2)]      # the study, in A
FANFARE = [(0, 69, 1), (1, 74, 1), (2, 78, 1), (3, 76, 1), (4, 81, 3)]      # he has won: D major, small
STAIRS = (74, 70, 67, 63, 58)                        # one step down for every shutter
WAVECH = ((74, 78, 81, 85, 88), (76, 79, 83, 86, 90), (78, 81, 85, 88, 93), (81, 86, 90, 93, 98))      # the four waves of the alarms: D, Em, F sharp minor, D, each one higher
TUNES = {"showdown": SHOWDOWN, "march": MARCH, "neat": NEAT, "fanfare": FANFARE, "stairs": [(k, m, 1) for k, m in enumerate(STAIRS)]}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(duel=-16, paper=-15.5, touch=-22, collapse=-14, painting=-14.5, doctor=-17.5, panel=-18, weird=-16, blue=-17.5, gate=-18, packed=-17.5, shallow=-19.5, roof=-16.5, open=-12.5, lab=-17, window=-17, thin=-18, thick=-18, drum=-17, journal=-18, page=-13.5, desk=-18.5, last=-16.5, won=-15.5, dark=-18, breath=-13.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"], *C["stagger"]["shuttersFall"], *C["hatch"]["lampWaves"], *C["lab"]["sheetsPop"], *C["drum"]["lampSwitches"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"toy": (make_ir(.5, 711, hf=1.4, pre=.010), .09), "canyon": (make_ir(1.9, 723, hf=1.0, pre=.03, early=((.09, .6, -.6), (.17, .45, .6))), .20), "blue": (make_ir(2.4, 733, hf=.7, pre=.03), .30), "lab": (make_ir(.28, 713, hf=1.5), .08), "hall": (make_ir(2.2, 727, hf=.7, pre=.02), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="toy", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 2) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    tw = lambda m, r, d: I.twang(m, r, min(max(d, .3) * 1.5, 1.1)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); tp = lambda m, r, d: I.toypiano(m, r, max(d, .35)); gb = lambda m, r, d: I.gbell(m, r, max(d, .8)); mb = lambda m, r, d: I.mbox(m, r, max(d, .5)); xy = lambda m, r, d: I.xylo(m, r); br = lambda m, r, d: I.lowbrass(m, r, d, .8); cl = lambda m, r, d: I.clarinet(m, r, d)
    def held(ms, f0, f1, g, a=.12, bri=.55, vib=.10, sh=None, tr=0):      # strings; sh = [(place 0..1, loudness)]; tr = tremolo strokes a second
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.trem(m, r_(), F(f1 - f0), tr, bri) if tr else I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, bri); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(add(nrm(x) * q), f0, g * (np.max(np.abs(nrm(x) * q))), -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def pads(ms, f0, f1, g, bri=.6, a=.05): [M(I.wideb(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def tune(notes, a, e, voices, q0=-9, q1=99, key=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of eighth 0, e = frames per eighth
        for q, m, d in notes:
            if q0 <= q < q1: [M(fn(m + tr + key, r_(), max(F(d * e) * .95, .08)), a + q * e, g, p) for fn, tr, g, p in voices]
    def gallop(a, bp, n, g=1.0, k0=0.0, up=0, drum=True):     # THE GALLOP: dum, da-da dum, da-da ... two halves of a wooden toy box, a brush, a toy drum
        for k in np.arange(k0, n - .01, .25):
            j = round((k % 1) * 4); f = a + k * bp
            if j == 1: continue
            M(I.hoof((74, 0, 81, 79)[j] + up, r_()), f, g * (.070, 0, .042, .050)[j], (-.45, 0, .45, .30)[j])
            if j == 2: M(I.brush(r_()), f, .035 * g, .3)
            if j == 0 and drum: M(I.march_snare(r_()) if int(round(k)) % 2 else I.timp(45, r_(), .3), f, (.040 if int(round(k)) % 2 else .085) * g, 0)
    def basses(a, bp, n, ro, g=1.0): [M(I.ubass(ro[int(k) % len(ro)] + (0 if (2 * k) % 2 == 0 else 7), r_(), max(F(bp * .5), .2)), a + k * bp, g * (.20 if (2 * k) % 2 == 0 else .12), -.05) for k in np.arange(0, n - .01, .5)]
    def clock(a, st, n, g=1.0, k0=0): [M(add(nrm(I.woodblock((91, 86)[k % 2], rng(5 + k % 2))), .35 * nrm(I.pizz((74, 69)[k % 2], rng(7), .12))), a + k * st, .055 * g, (-.5, .5)[k % 2]) for k in range(k0, n)]      # THE CLOCK of high noon: dry, equal
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    s = {k: CUT(k) for k in range(1, 25)}; P0 = C["beatP"]; b2 = P0 / 2
    # ============ 1. HIGH NOON ............ the breath of the last scene runs into it ============
    def duel():
        n = s[2] / P0; pads((26, 38, 45, 50, 53), 0, s[2], .075, .8, .008); M(I.timp(38, r_(), .9), 0, .16); held((62, 69, 74), 0, s[2], .030, tr=12, bri=.6, sh=[(0, 1), (.35, .45), (1, .8)]); clock(0, b2, 5, 1.2, 1)
        tune(SHOWDOWN, 0, b2 * .98, [(tw, 0, .15, .2)], -.01, 4.1); [M(I.twang(m, r_(), .9), 0, .07, p) for m, p in ((50, -.4), (57, .4))]; gallop(0, P0, 2.05, .55, 1, 5, False); M(gb(86, r_(), 1), B["still"], .035, -.5)
    scene("duel", 0, s[2] - .1, duel, .02, .5, "canyon", .12)
    def paper():                                        # the smallest hero of the west walks in: a wall of brass
        pads((27, 39, 46, 51, 55, 58), s[2], B["wind"] + 1, .085, 1.0, .01); M(I.timp(39, r_(), .8), s[2], .14); sn = B["snap"]; [M(I.brass(m, r_(), F(B["wind"] - sn), .7), sn, .05, p) for m, p in ((51, -.5), (58, .5), (63, -.2), (67, .2))]; M(I.timp(39, r_(), .8), sn, .14)
        held((70, 75), s[2], s[3], .035, tr=13, sh=[(0, .5), (.6, 1), (1, .2)]); [M(tw(m, r_(), .4), s[2] + k * b2, .10, .3) for k, m in ((0, 63), (1, 70), (2, 68))]; clock(s[2], b2, 3, 1.0)
    scene("paper", s[2], s[3] - .1, paper, .02, 1.0, "canyon", .12)
    TOU = B["touch"]
    def touch(): held((81,), s[3], TOU + 1, .02, tr=13, sh=[(0, .8), (1, .1)]); clock(s[3], (TOU - s[3]) / 2, 2, 1.1)      # it comes nearer: the clock, one high string ... and out
    scene("touch", s[3], TOU + 1.2, touch, .1, .8, "dry", .005)
    # ============ 2. HIS DEFEAT: the whole orchestra falls down the stairs ============
    sc, SHU = B["scream"], C["stagger"]["shuttersFall"]
    def collapse():
        for i, m in enumerate((38, 50, 57, 62, 65, 69, 74, 77, 81)): M(I.section(m, r_(), F(s[4] - sc), .01, .2, .9), sc, .07, (-1) ** i * .1 * i)
        M(I.timp(38, r_(), .8), sc, .2); [M(I.brass(m, r_(), F(s[4] - sc) * .8, 1.0), sc, .06, p) for m, p in ((50, -.6), (57, .6), (62, -.3), (68, .3))]; M(lp(I.cymbal(r_(), 1.0), 7000), sc, .06, .3)
        k = np.arange(1, int((s[4] - sc) / 1.6)); [M(I.xylo(93 - 2 * int(j), r_()), sc + 1.6 * j, .045, .5 - .1 * j) for j in k]      # tumbling down
        for i, f in enumerate(SHU):
            z = SHU[i + 1] if i + 1 < len(SHU) else s[5]; m = STAIRS[min(i, 4)]; ch = (m, m - 5, m - 9, m - 12, m - 24); [M(I.trem(q, r_(), F(z - f) + .06, 15, .9), f, .06, (-1) ** j * .2 * j) for j, q in enumerate(ch)]; [M(I.lowbrass(q, r_(), F(z - f) + .05, .9), f, .06, (-1) ** j * .3) for j, q in enumerate(ch[2:])]
            M(tw(m, r_(), .3), f, .10, -.2); M(I.timp(max(m - 24, 36), r_(), .4), f, .15); [M(I.hoof(79 + 2 * (j % 2), r_()), f + (z - f) * q, .06, .4) for j, q in enumerate((.5, .75))]; M(I.toypiano(m + 12, r_(), .3), f, .06, .4)
    scene("collapse", sc, s[5] - .1, collapse, .02, .5, "canyon", .15, tuple(SHU))
    wa, sl = B["wall"], B["slump"]
    def painting():                                     # how he sees it himself: a monument
        pads((34, 41, 46, 50, 53), s[5], wa, .07, 1.0, .02); u, n = fit(C, s[5], wa, 4); [M(br(m, r_(), F(u * 1.4)), s[5] + k * u, .08, -.2) for k, m in enumerate((58, 58, 62, 65, 67, 70)[:n])]; gallop(s[5], u * 4, n / 4, .8); held((62, 65, 70, 74), s[5], wa, .04, tr=14)
        pads((33, 45, 49, 52, 55), wa, s[6], .075, .8, .01); M(I.timp(33 + 12, r_(), .8), wa, .16); held((61, 64, 67, 70), wa, s[6], .04, .02, .7, sh=[(0, 1), (.5, .5), (1, .1)]); [M(I.toypiano(m, r_(), .5), sl + 1.6 * k, .07, -.2 + .1 * k) for k, m in enumerate((69, 67, 64, 61))]      # ... and what is left of it
    scene("painting", s[5], s[6] - .1, painting, .03, .6, "canyon", .15)
    # ============ 3. THE DOCTOR: a grave march for four tiny players ============
    def march(a, b, notes, key=0, g=1.0, toy=True):
        e, n = fit(C, a, b, 2)
        for k in range(n): M(I.pizz((38, 45, 41, 45)[k % 4] + key, r_(), .3), a + k * e, .12 * g, -.4); (M(I.timp(38, r_(), .3), a + k * e, .07 * g) if k % 2 == 0 else M(I.march_snare(r_()), a + k * e, .025 * g, .4)); M(I.woodblock(84, r_()), a + k * e, .02 * g, .5)
        tune(notes, a, e, [(cl, -12, .085 * g, .15), (pz, 0, .07 * g, -.2)] + ([(tp, 12, .035 * g, .4)] if toy else []), -.01, n - .1, key)
    scene("doctor", s[6], s[7] - .1, lambda: march(s[6], s[7], MARCH), .05, .5, "lab", .08)
    Z = [B[k] for k in ("zoom1", "zoom2", "zoom3")]; cr = B["crumb"]
    def panel():                                        # nearer ... nearer ... nearer ... : nothing
        for f, z, ch in zip([s[7]] + Z, Z + [cr - 1], ((50, 57, 62), (51, 58, 63, 67), (53, 60, 65, 69, 72), (56, 62, 68, 71, 74, 77))): held(ch, f, z + .5, .045, tr=14, bri=.7); pads((ch[0] - 12, ch[0]), f, z, .05, .7, .01); M(I.pizz(ch[-1], r_(), .3), f, .09, .3)
        e, n = fit(C, B["nod"], s[8], 2); [M(I.pizz(m, r_(), .4), cr + (s[8] - cr) * k, .11, p) for k, m, p in ((.45, 57, -.3), (.45, 61, .3), (.8, 50, 0), (.8, 62, .2))]
    scene("panel", s[7], s[8] - .1, panel, .05, .6, "lab", .10)
    # ============ 4. NOW THE WEIRD PART: down into the blue ============
    BL = (B["blue"] - s[8]) / (s[9] - s[8])
    def weird():
        pads((38, 45, 50, 57, 62, 65), s[8], B["sunGone"], .07, 1.2, .1); pads((26, 38, 44, 50, 56, 59), B["sunGone"] - 2, s[9], .08, 1.0, .1); held((62, 65, 69, 74, 77), s[8], s[9], .05, tr=11, sh=[(0, 1), (1, .5)])
        ms = near((2, 5, 9, 11), 62, 12)[::-1]; n = 12; [M(gb(m, r_(), .8), B["sink"] + (B["blue"] - B["sink"]) * k / n, .05, .7 - .12 * k) for k, m in enumerate(ms)]; e = P0; [M(I.felt(38, r_(), .6), s[8] + k * e, .16) for k in range(int((s[9] - s[8]) / e) + 1)]
    scene("weird", s[8], s[9] - .1, weird, .4, .8, "blue", .25, (), [(0, 7000), (.12, 6000), (BL, 420), (1.6, 380)])
    wh, dv = B["why"], B["dive"]
    def blue():                                         # under water, almost; glass bells; a slow deep heart of a drum
        pads((26, 38, 45, 52, 57), s[9], wh, .07, .45, .1); pads((34, 41, 46, 53, 57, 62), wh, dv, .075, .6, .08); pads((31, 43, 50, 55, 58, 65), dv, s[10], .075, .6, .1); held((57, 62, 64), s[9], wh, .02, .3, .3, .05); held((58, 62, 65, 69), wh, s[10], .035, .3, .4, .06, [(0, .4), (1, 1)])
        e, n = fit(C, s[9], s[10], 2); [M(I.felt(38, r_(), .5), s[9] + k * e, .13 if k % 2 == 0 else .07) for k in range(n) if k % 4 in (0, 1)]; [M(gb((81, 77, 86, 76, 82, 74, 89, 79)[k % 8], r_(), .9), s[9] + k * e, .040, (-1) ** k * .6) for k in range(n)]
        tune([(0, 62, 2), (2, 69, 1), (3, 67, 2), (5, 70, 3)], wh, e, [(gb, 12, .07, .2)], -.01, (s[10] - wh) / e - .2); ms = near((7, 10, 2, 5), 60, 14); [M(I.harp(m, r_(), .6), dv + (s[10] - dv) * (k / 14) ** .8, .025 + .003 * k, -.6 + .09 * k) for k, m in enumerate(ms)]
    scene("blue", s[9], s[10] - .1, blue, .3, .5, "blue", .20)
    # ============ 5. THE ALARM CITY ASLEEP: a hum of many small boxes ============
    PK = B["peek"]; e6, n6 = fit(C, s[11], s[12], 2)
    def box(m, d, r): return I.glass(m, r, d, .10)      # one box hums its own note, very softly: a sine with a beating twin
    def gate(): pads((36, 43, 48, 55), s[10], s[11], .07, .6, .06); [M(box(m, F(s[11] - s[10]), r_()), s[10] + .4 * i, .035, -.7 + .2 * i) for i, m in enumerate((60, 64, 67, 71, 74, 76, 79))]; e, n = fit(C, s[10], s[11], 2); [M(I.celesta(m, r_(), .8), s[10] + k * e, .06, .3 * (-1) ** k) for k, m in enumerate((79, 76, 83, 74, 79)[:n])]; [M(I.pizz(m, r_(), .3), s[10] + k * e, .07, -.3) for k, m in enumerate((48, 55, 48, 55)[:n])]
    scene("gate", s[10], s[11] - .1, gate, .2, .5, "hall", .15)
    def packed():                                       # three boxes ... thirty ... thousands
        a, b = s[11], s[12]; f0, f1 = C["city"]["pullBack"]; ms = near((0, 4, 7, 9, 2), 55, 12) + near((0, 4, 7, 9, 2), 84, 6); r = r_(); pads((36, 48), a, b, .05, .5, .1)
        for i in range(30): f = a if i < 3 else f0 + (f1 + 6 - f0) * ((i - 3) / 27) ** .8; M(box(ms[(i * 7) % len(ms)], F(b - f), r_()), f, .035 if i < 3 else .022, r.uniform(-.9, .9))
        for k in range(n6 * 2):                       # their little lamps breathe: quick small notes, more and more of them
            f = a + k * e6 / 2; u = k / (2 * n6)
            if k % 4 == 0 or (u > .15 and k % 2 == 0) or u > .4: M(I.celesta(ms[5 + (k * 5) % 10] + 12, r_(), .4), f, .030 + .02 * u, .7 * np.sin(k * 2.1)); M(I.hoof(86 if k % 2 else 81, r_()), f, .015 + .02 * u, -.4 * (-1) ** k)
        [M(I.felt(36, r_(), .5), a + k * e6 * 2, .13) for k in range((n6 + 1) // 2)]
    scene("packed", s[11], s[12] - .1, packed, .2, .5, "hall", .15, tuple(C["city"]["pullBack"]))
    si, ti = B["sheetIn"], B["tick"]
    def shallow():                                      # a hair's breadth ... high above everything: one thin string and, very far below it, the floor
        held((86,), s[12], ti, .035, .2, .5, .03, [(0, .3), (1, 1)]); held((85,), si, ti, .025, .3, .5, .03, [(0, 0), (1, 1)]); M(I.warmbass(36, r_(), F(ti - s[12])), s[12], .08); e, n = fit(C, s[12], ti, 2); [M(I.pizz((67, 64, 71, 66, 69)[k % 5], r_(), .2), s[12] + k * e, .05, .4 * (-1) ** k) for k in range(n)]
        pads((26, 38, 45, 50, 57, 62), ti, s[13], .10, .9, .01); M(I.timp(38, r_(), .8), ti, .13); held((74, 81), ti, s[13], .025, tr=12, sh=[(0, 1), (1, .5)])      # ... and once more an entrance for a giant
    scene("shallow", s[12], s[13] - .1, shallow, .2, .5, "canyon", .15)
    o0, op = B["open0"], B["inside"]
    def roof():
        n = op - s[13]; pads((33, 45, 52), s[13], op - .5, .07, .9, .1); held((57, 61, 64, 69, 73), s[13], op - .5, .06, tr=15, sh=[(0, .25), (.35, .35), (1, 1)]); k = 16; [M(I.timp(45, r_(), .25), o0 + (op - o0) * i / k, .03 + .10 * (i / k) ** 1.5) for i in range(k)]
        ms = near((9, 1, 4, 7), 57, 14); e = (op - o0) / 12; [M(add(nrm(I.harp(m, r_(), .4)), .6 * nrm(I.xylo(m + 12, r_()))), o0 + i * e, .035 + .005 * i, -.6 + .1 * i) for i, m in enumerate(ms[:12])]; gallop(s[13], P0, (op - s[13]) / P0, .8)
    scene("roof", s[13], op - .15, roof, .2, .3, "hall", .05)
    WV = [f for f in C["hatch"]["lampWaves"]]
    def opened():                                       # ALL LAMPS: wave after wave the same bright chord climbs: bells, plucks, brass: a cascade in time
        z = s[15]; pads((38, 50, 57, 62, 66), op, z, .08, 1.0, .01); held((62, 66, 69, 74, 78), op, z, .05, .02, .9); M(I.timp(38, r_(), .8), op, .15); M(lp(I.cymbal(r_(), 1.2), 7500), op, .05); [M(I.brass(m, r_(), F(z - op) * .8, .9), op, .045, p) for m, p in ((62, -.5), (66, .5), (69, -.2), (74, .2))]
        for w, f in enumerate(WV):
            n_ = (WV[w + 1] if w + 1 < len(WV) else z) - f; st = max(n_, 4) / 5
            for i, m in enumerate(WAVECH[w % 4]): M(add(nrm(I.glock(m, r_(), .6)), .9 * nrm(I.celesta(m - 12, r_(), .6)), .7 * nrm(I.toypiano(m - 12, r_(), .4)), .5 * nrm(I.pizz(m - 12, r_(), .25))), f + i * st, .10, (-1) ** w * (-.75 + .375 * i))
            M(I.marimba(50 + (0, 4, 7, 12)[w % 4], r_(), .4), f, .12); [M(I.brass(m - 12, r_(), .16, .8), f, .05, p) for m, p in zip(WAVECH[w % 4][:3], (-.5, 0, .5))]
    scene("open", op, s[15] - .1, opened, .02, .5, "toy", .30, tuple(WV))
    # ============ 6. THE LABORATORY: neat and dry ============
    def neat(a, b, key=0, g=1.0, q0=0, bass=(45, 52, 50, 52)):
        e, n = fit(C, a, b, 2); [M(I.pizz(m + key, r_(), .25), a + k * e, .10 * g, -.3) for k in range(n) for m in (bass[k % 4],)]; [M(I.pizz(m + key, r_(), .18), a + k * e, .045 * g, p) for k in range(1, n, 2) for m, p in ((61, -.5), (64, .5))]
        tune([(q - q0, m, d) for q, m, d in NEAT] + [(q - q0 + 16, m, d) for q, m, d in NEAT], a, e, [(pz, 0, .11 * g, .2), (xy, 12, .045 * g, .4)], -.01, n - .1, key); [M(I.woodblock(91 if k % 2 == 0 else 86, r_()), a + k * e, .025 * g, .5) for k in range(n)]
    scene("lab", s[15], s[16] - .1, lambda: neat(s[15], s[16]), .05, .4, "lab", .06)
    def window(): neat(s[16], s[17], -2, .9, 8); pads((43, 50, 55), s[16], B["jelly"], .04, .7, .05)
    scene("window", s[16], s[17] - .1, window, .05, .4, "lab", .06)
    fo, fl = B["thinFold"], B["thinFlop"]
    def thin():
        e, n = fit(C, s[17], fo, 2); neat(s[17], fo, 3, .9); u = fl - fo
        for i, m in enumerate((81, 76, 72, 69, 60)): M(I.sagpluck(m, r_(), F(u + 6), 14 - i), fo + .5 * i, .075, -.5 + .25 * i)      # the whole little band goes limp
        [M(I.pizz(m, r_(), .3), f, .09, p) for f, m, p in ((fl + (s[18] - fl) * .55, 55, -.3), (fl + (s[18] - fl) * .55, 58, .3))]
    scene("thin", s[17], s[18] - .1, thin, .05, .5, "lab", .08)
    b1, b2_ = B["bump1"], B["bump2"]
    def thick():                                        # heavy feet: up ... up ... bump
        for a, z, key in ((s[18], b1, 0), (b1 + 5, b2_, 2)): n = max(2, round((z - a) / (P0 / 2))); [M(add(nrm(I.pizz(45 + key + k, r_(), .3)), .5 * nrm(I.clarinet(45 + key + k, r_(), .2))), a + (z - a) * k / n, .10 + .012 * k, (-1) ** k * .3) for k in range(n)]; held((57 + key, 60 + key, 63 + key), a, z, .03, tr=13, sh=[(0, .2), (1, 1)])
        [M(I.pizz(m, r_(), .4), f, .10, p) for f, q in ((b1, 0), (b2_, -2)) for m, p in ((46 + q, 0), (52 + q, .3), (58 + q, -.3))]; a = b2_ + 7; e = (s[19] - a) / 4; [M(I.toypiano(m, r_(), .4), a + k * e, .07, .2) for k, m in enumerate((67, 66, 64)) if k]
    scene("thick", s[18], s[19] - .1, thick, .05, .5, "lab", .08)
    def drum():                                         # who can it be? toys roll their drums
        a, z = s[19], s[20]; n = int((z - a) / 1.0); [M(I.march_snare(r_()), a + k, .018 + .03 * (k / n) ** 1.3, .3) for k in range(n)]; held((58, 61, 64, 67), a, z, .05, tr=14, sh=[(0, .3), (1, 1)]); pads((34, 46), a, z, .05, .7, .2)
        [M(I.pizz(m, r_(), .25), f, .09, (-1) ** k * .5) for k, (f, m) in enumerate(zip(C["drum"]["lampSwitches"], (58, 61, 59, 62, 61, 64, 63, 67, 66, 70)))]
    scene("drum", s[20 - 1], s[20] - .1, drum, .1, .4, "lab", .06, tuple(C["drum"]["lampSwitches"]))
    jl, sli, sd = B["jLand"], B["slice"], B["sliced"]; PG = C["journal"]["pageSlidesThrough"][0]
    def journal():
        pads((33, 45, 49, 52), jl, PG, .05, .8, .02); held((57, 61, 64, 67, 71), jl, PG, .035, .2, .6, .08, [(0, .3), (1, 1)]); e, n = fit(C, jl, PG, 2); [M(I.pizz(m, r_(), .3), jl + k * e, .08, (-1) ** k * .3) for k, m in enumerate((57, 64, 61, 67, 64, 71, 67, 73)[:n])]
    scene("journal", s[20], PG - .1, journal, .5, .4, "lab", .05)
    def page():                                         # clean as anything: the brightest chord
        z = s[21]; [M(I.harp(m, r_(), .8), PG + (sli - PG) * k / 9, .05, -.7 + .15 * k) for k, m in enumerate(near((2, 4, 6, 9, 11), 66, 9))]
        pads((38, 45, 50, 57, 62), sli, z, .07, 1.0, .01); held((66, 69, 74, 78, 81, 86), sli, z, .045, .03, .9, .1); [M(I.brass(m, r_(), F(z - sli) * .9, .8), sli, .045, p) for m, p in ((62, -.5), (66, .5), (69, -.2), (74, .2))]; M(I.timp(38, r_(), .7), sli, .11); [M(gb(m, r_(), .9), sli + .9 * i, .055, -.6 + .2 * i) for i, m in enumerate((86, 90, 93, 98, 102, 105))]
    scene("page", PG, s[21] - .1, page, .3, .6, "hall", .20, (PG,))
    st = B["step"]
    def desk(): [M(I.pizz(m, r_(), .3), f, .11, p) for f, m, p in ((s[21], 57, -.3), (s[21], 58, .3), (st, 51, -.5), (st + 2, 50, .5))]; held((76, 77), s[21], s[22], .025, tr=14); [M(I.woodblock(86, r_()), s[21] + k * 3.2, .03, .4) for k in range(5)]
    scene("desk", s[21], s[22] - .1, desk, .05, .4, "lab", .06)
    # ============ 7. THE LAST DUEL ... HE HAS WON ... HAS HE? ============
    li, da = B["lies"], B["dark"]; be = (li - s[22]) / max(1, round((li - s[22]) / P0))      # the fanfare comes on a beat
    def last():
        n = (li - s[22]) / be; e = be / 2; gallop(s[22], be, n, 1.0); basses(s[22], be, n, (38, 38, 34, 33), .8); tune(SHOWDOWN, s[22], e, [(tw, 0, .15, .2), (mb, 12, .035, -.3)], -.01, 2 * n - .2); held((62, 65, 69), s[22], li, .025, tr=13, sh=[(0, .5), (.6, .5), (1, 1)])
    scene("last", s[22], li - .1, last, .05, .5, "canyon", .08)
    def won():
        e = min((da - li) / 7.2, be / 4); tune(FANFARE, li, e, [(I.mutebrass, 0, .09, -.2), (tp, 0, .07, .3), (br, -12, .05, 0)]); pads((38, 50, 54, 57), li, da, .06, .7, .01); M(I.timp(38, r_(), .5), li, .10); M(I.timp(45, r_(), .5), li + 4 * e, .08); [M(I.triangle(r_(), .5), li + 4 * e, .025, .4)]; [M(I.march_snare(r_()), li + k * e, .03, .3) for k in range(5)]
    scene("won", li, da - .1, won, .02, .8, "toy", .20)
    def dark(): pads((26, 38, 44, 50), da, B["shock"], .08, .7, .2); held((62, 63), da, B["shock"], .03, tr=12, sh=[(0, .3), (1, 1)]); clock(da, (s[24] - da) / 2, 2, .8); [M(I.brass(m, r_(), F(B["shock"] - s[24]) + .1, .8), s[24], .05, p) for m, p in ((44, -.5), (50, .5), (56, 0))]
    scene("dark", da, B["shock"] + 1, dark, .5, 1.0, "canyon", .15)
    def breath():                                       # ONE enormous low breath of strings ... into the giant's landing at frame 0
        a, z = B["shock"], TOTAL; sh = [(0, .04), (.25, .10), (.55, .30), (.8, .68), (1, 1)]; held((26, 38, 45, 50, 53, 57, 62, 65, 69), a, z + .2, .08, .3, .5, .08, sh); held((38, 50, 57, 62), a, z + .2, .05, tr=11, bri=.6, sh=sh); k = 24; [M(I.timp(38, r_(), .3), a + (z - a) * i / k, .002 + .10 * (i / k) ** 2.2) for i in range(k)]
        x = I.wideb(26 + 12, r_(), F(z - a), .8, .5); M(x * np.linspace(0, 1, len(x)) ** 2, a, .12)
    scene("breath", B["shock"], TOTAL, breath, .5, .12, "canyon", .03)
    return BUS
