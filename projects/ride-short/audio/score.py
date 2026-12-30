# The music of "You are NOT sitting still!": THE LAZIEST SPEEDWAY IN THE UNIVERSE. A major, 60 beats of 10.5 frames (171 a minute; the lounge feels half as fast).
#   ONE TUNE, TWO LIVES: on the sofa it is a lazy lounge tune (vibraphone, nylon guitar, soft bass, brushes, swung); when the wall drops the same notes become a speedway theme (driving bass, square drums, bright synth lead, brass).
#   THE SPEED MOTIF is its first three notes: every landscape plays them, each with its own instrument and higher than the last . THE COW'S MOTIF: two equal low notes and a wrong one; build.py plays it, always the same.
#   the story: lounge (the whole band leans with the room) . the wall drops: everything falls . SPEEDWAY . the speed camera: the band ducks low . zoom out: enormous and slow . the race: brightest . sliding off: runs up, FENCE: dead stop
#   four landscapes . a dark wind; his hair flies: the tune goes mad . SNAP: dead calm . AIR: a flute glides . OCEAN: a harp joins . SOFA: the lounge band joins . WITH: all together . proud lounge . the counter climbs . the finish: the greatest
#   the laurel: a short fanfare . tiptoe . the flash: nothing . the wall goes up . the lounge again = frame 0.
# THE BEAT NEVER STOPS AT A CUT: between two big moments the eighths are stretched by a few per cent so that every big moment falls on one (sec()). Every scene has its own seed and loudness (LEVEL) and is cached; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 76), (1, 81), (1.5, 83), (2.5, 80), (3, 76), (3.5, 73), (4, 78), (4.5, 81), (5.5, 86), (6, 83), (7, 80), (7.5, 78)]      # THE TUNE, (beat, midi)
MOT = (76, 81, 83)                                         # THE SPEED MOTIF
COWM = (57, 57, 63)                                        # THE COW
CH = [(45, (57, 61, 64)), (49, (56, 61, 64)), (50, (57, 62, 66)), (40, (56, 59, 64))]                      # two beats each: the speedway's chords
CL = [(45, (61, 64, 68)), (49, (59, 64, 68)), (50, (61, 66, 69)), (40, (62, 66, 68))]                      # ... and the lounge's
LANDUP = (0, 3, 7, 10)                                     # the four landscapes, higher and higher
COUNT = (64, 69, 66, 73, 69, 76, 71, 78, 76, 81, 80, 88)   # the miles count up
TUNES = {"tune": TH + [(8 + q, m) for q, m in TH[:4]], "landscapes": [(3 * k + i, m + u) for k, u in enumerate(LANDUP) for i, m in enumerate(MOT)], "count": [(i, m) for i, m in enumerate(COUNT)], "cow": [(i, m) for i, m in enumerate(COWM * 2)], "fanfare": [(i, m) for i, m in enumerate((76, 76, 81, 88, 85, 83))]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum; a scene shorter than .42 s gets no extra push for being short)
LEVEL = dict(hook=-16.4, fall=-17.4, speedway=-15, caught=-16.4, space=-17, race=-15, slide=-15.2, planks=-33, lands=-14.8, wind=-21.5, mad=-14.4, calm=-37, air=-19.5, ocean=-18, sofa=-16.8, row=-14.2, proud=-16.2, fast=-18.5, count=-15.4, there=-18.5, finish=-14.4, laurel=-14.6, tiptoe=-21, hush=-33, wallup=-20, pickup=-15.6)

def grid(a, z, n=None): n = n or max(1, round((z - a) / 5.25)); h = (z - a) / n; return n, h      # how many eighths fit, how long one is (frames)
def marks_(C):
    s = {q["id"]: q["a"] for q in C["shots"]}; s[17] = C["total"]; return s
def tune_at(a, z, pos, h, sw=.5):
    """the tune's notes between a and z, when beat `pos` of it lies on a: [(frame, midi, length in frames)]"""
    out = []; n = (z - a) / h / 2
    for k in range(int(pos // 8), int((pos + n) // 8) + 1):
        for (q, m), nx in zip(TH, [q for q, _ in TH[1:]] + [8]):
            sq = lambda u: u if u % 1 == 0 else int(u) + sw
            b, e = 8 * k + sq(q) - pos, 8 * k + sq(nx) - pos; f = a + 2 * h * b
            if a - .3 <= f < z - 1: out.append((f, m, min(2 * h * (e - b), z - f)))
    return out
SW = .61      # the lounge swings
def times(C):
    """where the tune plays: -> {name: [(frame, midi)]} (also read by the checks of build.py)"""
    B, s, T = C["beats"], marks_(C), {}; pos = 0.0; W = B["wallLands"]
    def put(name, a, z, p, sw=.5, n=None): n, h = grid(a, z, n); T[name] = [(f, m) for f, m, _ in tune_at(a, z, p, h, sw)]; return p + n / 2
    put("hook", 0, s[2], 0, SW); p = put("speedway", W, s[3], 0); p = put("caught", s[3], s[4], p); T["pos"] = p
    put("race", s[5], s[6], 0); L = [*B["lands"], s[8]]; T["lands"] = [(a + i * (z - a) / 3, m + u) for a, z, u in zip(L, L[1:], LANDUP) for i, m in enumerate(MOT)]
    put("row", s[12], s[13], 0); put("finish", s[15], B["line"], 0, .5, 3); put("proud", s[13], B["flipped"], 0, SW); return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True); BEND = C["frames"]["bend"]
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"home": (make_ir(.45, 1163, hf=1.0), .09), "track": (make_ir(.9, 1127, hf=.9, pre=.01), .11), "space": (make_ir(2.4, 1141, hf=.7, pre=.03), .24), "sky": (make_ir(1.9, 1133, hf=.8, pre=.02), .20), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="track", tail=1.2, low=None, gain=None, lean=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)], lean = per frame: the band leans with the room (it slides to one side and drags like a record under a thumb)
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, lean, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0]
            if lean:
                c = signal.savgol_filter(np.interp(np.arange(x.shape[1]) / SPF * 16, np.arange(len(lean)) * 16, lean)[::50], 81, 2); c = np.interp(np.arange(x.shape[1]), np.arange(len(c)) * 50, c); i = np.arange(x.shape[1]); x = np.stack([np.interp(i - .0065 * SR * np.abs(c), i, q) for q in x]); w_ = np.clip(.42 * c, -.6, .6); x = np.stack([x[0] * np.sqrt(1 - w_) + .25 * x[1] * np.maximum(-w_, 0), x[1] * np.sqrt(1 + w_) + .25 * x[0] * np.maximum(w_, 0)])
            x = x * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, .5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] + 10 * np.log10(min(1, L / ns(.42))) - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    T_ = times(C); s = marks_(C)
    vb = lambda m, d: I.vibes(m, r_(), max(d, .5)); hr = lambda m, d: I.harp(m, r_(), max(d, .35)); pz = lambda m, d: I.pizz(m, r_(), .25); ld = lambda m, d: I.lead(m, r_(), max(d, .08), 1.0); tb = lambda m, d: I.toybrass(m, r_(), max(d, .09), .9); gl = lambda m, d: I.glock(m, r_(), .4); wf = lambda m, d: I.woodflute(m, r_(), max(d, .12)); cl = lambda m, d: I.clarinet(m, r_(), max(d, .1)); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); og = lambda m, d: I.organ(m, r_(), max(d, .08)); mr = lambda m, d: I.marimba(m, r_(), .3)
    def tune(a, z, pos, voice, g, p=.1, tr=0, n=None, sw=.5, art=.85, back=None, bg=.5):
        n, h = grid(a, z, n)
        for f, m, d in tune_at(a, z, pos, h, sw): M(voice(m + tr, F(d * art)), f, g, p); (M(back(m + tr, F(d * art)), f, bg * g, -p) if back else None)
    def drive(a, z, pos, g=1.0, n=None, drums=1.0, bass=1.0, chords=1.0, hats=1.0, mutes=1.0, tr=0, sixteen=False):      # THE SPEEDWAY BAND: a bass in eighths, square drums, struck chords, muted strings in sixteenths
        n, h = grid(a, z, n)
        for i in range(n):
            f, q = a + i * h, pos + i / 2; lo, c = CH[int(q // 2) % 4]; on = q % 1 == 0
            if bass: M(I.sbass(lo + tr + (0, 0, 12, 0)[int(2 * q) % 4], r_(), F(h * .82)), f, .21 * g * bass); M(I.ubass(lo + tr - (12 if lo > 47 else 0), r_(), .25), f, .10 * g * bass) if on else None
            if sixteen and bass: M(I.sbass(lo + tr + 12, r_(), F(h * .4)), f + h / 2, .10 * g * bass)
            if drums: (M(I.kick(r_(), .2), f, .17 * g * drums) if on else None); (M(I.esnare(r_()), f, .10 * g * drums, .05) if q % 2 == 1 else None)
            if hats: M(I.ehat(r_()), f, (.018 if on else .034) * g * hats, .4); M(I.shaker(r_(), .05), f + h / 2, .018 * g * hats, -.5)
            if chords and (not on or i == 0): [M(I.stab(m + tr, r_(), F(h * .8), .85), f, .034 * g * chords, (-1) ** j * .6) for j, m in enumerate(c)]
            if mutes: [M(I.mute(c[(2 * i + k) % 3] + 12 + tr, r_(), .14), f + k * h / 2, .050 * g * mutes, -.55 + .2 * k) for k in (0, 1)]
    def lounge(a, z, pos, g=1.0, n=None, tr=0, brushes=1.0, pads_=1.0):      # THE SOFA BAND: soft bass, brushes, a nylon guitar behind the beat, a warm organ
        n, h = grid(a, z, n)
        for i in range(n):
            q = pos + i / 2; on = q % 1 == 0; f = a + 2 * h * (int(q) + (0 if on else SW) - pos); lo, c = CL[int(q // 2) % 4]
            if on: M(I.ubass(lo + tr + (0 if q % 2 == 0 else 7 if lo < 47 else -5), r_(), F(h * 1.9)), f, .22 * g); M(I.brush(r_()), f, (.035 if q % 2 == 0 else .07) * g * brushes, .3)
            else: [M(I.nylon(m + tr, r_(), .4), f + .25 * j, .062 * g, -.45 + .1 * j) for j, m in enumerate(c)]; M(I.brush(r_(), .08), f, .035 * g * brushes, .3)
            if q % 2 == 1: M(I.rim(r_()), f, .05 * g * brushes, -.3)
            if i == 0 or q % 2 == 0: [M(I.organ(m + tr, r_(), F(min(h * 3.9, z - f)), .4, .03), f, .022 * g * pads_, (-1) ** j * .6) for j, m in enumerate(c)]
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, ms=(57, 61, 64, 69, 73, 76, 81), lo=45): [M(I.stab(m, r_(), F(d), .9), f, .050 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(tb(m, F(d)), f, .045 * g, (-1) ** i * -.4) for i, m in enumerate(ms[3:6])]; M(I.warmbass(lo, r_(), F(d)), f, .24 * g); M(I.timp(lo, r_(), .7), f, .16 * g); M(I.kick(r_(), .25), f, .16 * g); M(I.cymbal(r_(), 1.0), f, .03 * g, .3)      # one wide chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + k), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.3))] for k in range(n_)]
    # ============ THE HOOK: the lounge, from the first sample; the band leans with the room ============
    sh, W = B["wallShake"], B["wallLands"]
    scene("hook", 0, s[2] - .02, lambda: (lounge(0, s[2], 0), tune(0, s[2], 0, vb, .16, .15, sw=SW, back=lambda m, d: I.nylon(m - 12, r_(), .5)), roll(sh, s[2], 45, .035)), .02, .15, "home", .02, lean=[round(q, 3) for q in BEND[:s[2] + 1]])
    # ============ THE WALL DROPS: the whole band falls with it ... THE SPEEDWAY ============
    fall_ = (88, 85, 81, 78, 76, 73, 69, 66, 64, 61, 57, 52, 49)
    scene("fall", s[2], W - .3, lambda: ([M(hr(m, .5), B["wallDrop"] - .5 + (W - B["wallDrop"] - .5) * (k / 13) ** .75, .10, .6 * (-1) ** k * (1 - k / 13)) for k, m in enumerate(fall_)], roll(s[2], W, 42, .07), [M(I.trem(m, r_(), F(W - s[2]), 15), s[2], .04, (-1) ** i * .5) for i, m in enumerate((52, 59, 64))]), .05, .3, "space", .05)
    p3 = grid(W, s[3])[0] / 2
    scene("speedway", W, s[3] - .02, lambda: (bloom(W, 5, .35), drive(W, s[3], 0, hats=1.5, mutes=1.5, bass=.85), tune(W, s[3], 0, ld, .22, .1, back=tb, bg=.45)), .02, .1, tail=.02)
    # ============ THE SPEED CAMERA: the band ducks (low, dry, square), the tune an octave down ============
    bi, st = B["boardIn"], B["eyes3"]
    scene("caught", s[3], s[4] - .02, lambda: (drive(s[3], s[4], p3, .9, chords=.3, hats=.6, mutes=1.3), tune(s[3], s[4], p3, tb, .13, -.15, -12, back=og), [M(I.stab(m, r_(), F(4), .9), bi, .05, (-1) ** i * .6) for i, m in enumerate((57, 60, 66))], [M(gl(m, .3), st + q, .05, .4) for q, m in ((0, 93), (3, 93))]), .02, .2, tail=.02, low=[(s[3], 1800), (B["tick"], 2600), (st, 3500), (s[4], 9000)])
    # ============ ZOOM OUT: enormous and slow; Earth, number 3 ============
    z0, z1 = B["zoom0"], B["zoom1"]
    def space():
        pads((45, 52, 57, 64, 69), s[4], s[5], .05, .7, .15); M(I.warmbass(45, r_(), F(z1 - s[4])), s[4], .16); roll(z0, z1, 40, .05); [M(I.horn(m, r_(), F(d), .8), f, .09, -.2) for f, m, d in ((z0 + 1, 64, 6), (z0 + 7, 69, 9))]
        [M(I.majestic(m, r_(), F(s[5] - z1) * .95), z1, .06, (-1) ** i * .5) for i, m in enumerate((57, 64, 69, 73, 76))]; M(I.warmbass(45, r_(), F(s[5] - z1)), z1, .22); M(I.timp(45, r_(), .7), z1, .16); [M(hr(m, 1.0), z1 + .7 * k, .06, (-1) ** k * .7) for k, m in enumerate((81, 85, 88, 93))]
    scene("space", s[4], s[5] - .02, space, .1, .5, "space", .06)
    # ============ THE RACE: the brightest and the busiest ============
    scene("race", s[5], s[6] - .02, lambda: (drive(s[5], s[6], 0, 1.0, hats=1.6, mutes=1.7, bass=.8, sixteen=True), tune(s[5], s[6], 0, ld, .23, .1, back=tb, bg=.6), tune(s[5], s[6], 0, gl, .05, -.4, 12), [M(I.stab(m, r_(), F(4), .9), f, .035, sd * .7) for f, sd in ((B["pass1"], -1), (B["pass2"], 1)) for m in (69, 73, 76)]), .02, .15, tail=.02)
    # ============ HANGING ON: runs up and up, quicker and quicker, FENCE: dead stop ============
    c0, cr = s[6], B["crash"]
    def slide():
        n = 28; sc = (57, 59, 61, 64, 66, 69, 71, 73, 76, 78, 81, 83, 85, 88, 90, 93)
        for k in range(n): u = k / n; f = c0 + (cr - c0) * (1 - (1 - u) ** 1.35); M(mr(sc[min(15, k // 4 + (0, 2, 4, 5)[k % 4] + 2)], .2), f, .10, .5 - u + .2 * (-1) ** k); (M(pz(sc[min(15, k // 4 + 1)], .1), f, .07, .3 - u) if k % 2 == 0 else None)
        nn, h = grid(c0, cr); [(M(I.sbass(40 + (12 if i % 2 else 0), r_(), F(h * .8)), c0 + i * h, .19), M(I.ehat(r_()), c0 + i * h, .03, .4), M(I.kick(r_(), .2), c0 + i * h, .14) if i % 2 == 0 else None) for i in range(nn)]; [M(I.trem(m, r_(), F(cr - c0), 15), c0, .030, (-1) ** j * .6) for j, m in enumerate((64, 68, 71))]; roll(cr - 10, cr, 45, .06)
    scene("slide", c0, cr - .1, slide, .02, .15, tail=.01)
    scene("planks", cr + 3, s[7] - .02, lambda: pads((45, 52), cr + 3, s[7], .05, .3, .2), 1.5, .8, "dry", .02)
    # ============ FOUR LANDSCAPES in two seconds: the speed motif, four bands ============
    L_ = [*B["lands"], s[8]]
    def lands():
        vo = (lambda m: add(nrm(tb(m, .13)), .5 * nrm(I.lead(m, r_(), .13))), lambda m: add(nrm(I.twang(m - 12, r_(), .3)), .6 * nrm(cl(m, .14))), lambda m: add(nrm(mb(m, .5)), .6 * nrm(I.celesta(m, r_(), .5))), lambda m: add(nrm(I.accordion(m, r_(), .16)), .5 * nrm(hr(m, .5))))
        for k, (a, z, u) in enumerate(zip(L_, L_[1:], LANDUP)):
            h = (z - a) / 3; lo = 45 + (0, 3, -5, -2)[k]; c = [m + u for m in (57, 61, 64)]
            for i, m in enumerate(MOT): M(vo[k](m + u), a + i * h, .19, .1); M(I.sbass(lo + (0, 12, 0)[i], r_(), F(h * .8)), a + i * h, .20); M(I.kick(r_(), .2), a + i * h, .15 if i != 1 else .05); M(I.ehat(r_()), a + (i + .5) * h, .03, .4); [M(I.stab(q, r_(), F(h * .7), .85), a + i * h, .030, (-1) ** j * .6) for j, q in enumerate(c)] if i else [M(I.stab(q, r_(), F(h * .9), .9), a, .042, (-1) ** j * .6) for j, q in enumerate(c)]
            M(I.esnare(r_()), z - h, .08); [M((I.rim, I.shaker, lambda r: I.triangle(r, .3), lambda r: I.brush(r))[k](r_()), a + j * h / 2, .035, -.5) for j in range(1, 6, 2)]
    scene("lands", s[7], s[8] - .02, lands, .02, .15, tail=.02)
    # ============ A DARK WIND ... HIS HAIR FLIES: the tune goes mad ... SNAP: dead calm ============
    li, ri, br, cw, sn = B["lift"], B["rip"], B["brows"], B["cowRip"], B["snap"]
    def wind():
        pads((45, 52, 60), s[8], ri, .05, .4, .2); n, h = grid(s[8], ri); [M(I.sbass(45 if i % 4 < 2 else 44, r_(), F(h * .9)), s[8] + i * h, .16) for i in range(0, n, 2)]; [M(cl(m, F(h * 1.7)), s[8] + h * i, .11, -.2) for i, m in ((1, 64), (3, 69), (4, 71))]; roll(li, ri, 45, .05); [M(I.trem(m, r_(), F(ri - li), 16), li, .05, (-1) ** j * .5) for j, m in enumerate((60, 66, 69))]
    scene("wind", s[8], ri - .1, wind, .3, .2, tail=.03, gain=[(s[8], .8), (li, .8), (ri, 1.4)])
    def mad():
        bloom(ri, 4, .9); drive(ri, sn, 4, 1.0, tr=3, sixteen=True); n, h = grid(ri, sn); q = [m + 3 for m in (76, 81, 83, 80, 76, 73, 78, 81, 86, 83)]; [(M(ld(m + (12 if ri + i * h * .4 > cw else 0), .1), ri + i * h * n / 10, .13, .3 * (-1) ** i), M(gl(m + 12, .2), ri + i * h * n / 10, .05, -.5)) for i, m in enumerate(q)]
    scene("mad", ri, sn - .1, mad, .02, .1, tail=.01)
    scene("calm", B["calm"], s[9] - .02, lambda: (M(I.felt(57, r_(), .4), B["calm"], .1),), .3, .8, "dry", .02)
    # ============ AIR: a flute glides . OCEAN: a harp joins . SOFA: the lounge band joins . WITH YOU: all of them ============
    a9, a10, a11, a12 = s[9], s[10], s[11], s[12]
    scene("air", a9, a10 - .02, lambda: (pads((50, 57, 61, 66), a9, a10, .05, .6, .15), [M(wf(m, F(d)), f, .15, .3) for f, m, d in ((B["air"] - 5, 73, 4), (B["air"], 78, 9), (B["air"] + 10, 76, 6))]), .3, .3, "sky", .05)
    wave = (57, 61, 64, 69, 73, 76, 81, 85, 81, 76, 73, 69, 64)
    scene("ocean", a10, a11 - .02, lambda: (pads((45, 52, 57, 61), a10, a11, .05, .6, .1), [M(hr(m, .7), a10 + 1 + (a11 - a10 - 2) * k / 13, .12, -.7 + 1.4 * k / 13) for k, m in enumerate(wave)], [M(wf(m, F(d)), f, .11, .3) for f, m, d in ((B["ocean"], 81, 8), (B["ocean"] + 9, 80, 8))], M(I.warmbass(45, r_(), F(12)), B["ocean"], .18)), .1, .3, "sky", .05)
    scene("sofa", a11, a12 - .02, lambda: (lounge(a11, a12, 4, 1.0), [M(vb(m, F(d)), f, .15, -.1) for f, m, d in ((B["sofaWakes"], 78, 5), (B["sofaWakes"] + 5, 81, 9), (B["sofaLooks"] + 3, 83, 7))], roll(a12 - 8, a12, 45, .03)), .1, .2, "home", .03)
    ro = B["row"]
    scene("row", a12, s[13] - .02, lambda: (pads((45, 57, 64, 69, 73), a12, s[13], .035, .8, .1), drive(a12, s[13], 0, .8, chords=.7, mutes=.6), tune(a12, s[13], 0, wf, .15, .3, 0, back=vb, bg=.8), tune(a12, s[13], 0, tb, .06, -.4, -12), [M(hr(m, .7), ro + .7 * k, .08, -.7 + 1.4 * k / 7) for k, m in enumerate((69, 73, 76, 81, 85, 88, 93))], M(I.timp(45, r_(), .5), ro, .10)), .05, .2, "track", .03)
    # ============ PROUD: back on the sofa, a brass swagger in the lounge; the board says FAST: the same tune, quick ============
    fl = B["flipped"]
    scene("proud", s[13], fl - .1, lambda: (lounge(s[13], fl, 0), tune(s[13], fl, 0, tb, .13, -.1, -12, sw=SW, back=vb, bg=.8)), .02, .2, "home", .02)
    scene("fast", fl, s[14] - .02, lambda: (drive(fl, s[14], 0, .9, chords=1.0, drums=.8), tune(fl, s[14], 0, ld, .13, .1, back=vb, bg=.9)), .02, .2, tail=.02)
    # ============ THE MILES COUNT UP ... 388 ============
    n0, n1 = B["count0"], B["count1"]
    def count():
        n, h = grid(s[14], n1); [(M(I.sbass(40 + (12 if i % 2 else 0), r_(), F(h * .8)), s[14] + i * h, .19), M(I.kick(r_(), .2), s[14] + i * h, .14) if i % 2 == 0 else None, M(I.ehat(r_()), s[14] + (i + .5) * h, .03, .4)) for i in range(n)]
        for k, m in enumerate(COUNT): f = s[14] + (n1 - s[14]) * k / 12; [M(I.stab(m + q, r_(), F(2.3), .9), f, .040 + .002 * k, (-1) ** j * .5) for j, q in enumerate((0, -5 if k % 2 else -4, -12))]; M(mr(m + 12, .2), f, .07, .3)
        roll(n1 - 14, n1, 44, .06); [M(I.trem(m, r_(), F(n1 - n0), 16), n0, .03, (-1) ** j * .6) for j, m in enumerate((64, 71, 74))]
    scene("count", s[14], n1 - .1, count, .02, .1, tail=.01, gain=[(s[14], .65), (n1, 1.3)])
    scene("there", n1, s[15] - .02, lambda: bloom(n1, 5, 1.0, (56, 59, 64, 68, 71, 76, 80), 40), .02, .3, tail=.03)
    # ============ THE FINISH: the greatest ============
    ln = B["line"]
    scene("finish", s[15], s[16] - .02, lambda: (drive(s[15], ln, 0, .9, 3, sixteen=True), tune(s[15], ln, 0, ld, .16, .1, n=3, back=tb, bg=.7), roll(s[15], ln, 42, .05), bloom(ln, 11, .5), drive(ln, s[16], 0, 1.0, 3, sixteen=True), [M(add(nrm(tb(m, F(d))), .6 * nrm(ld(m, F(d)))), ln + q, .15, 0) for q, m, d in ((0, 81, 4), (4.5, 83, 4), (9, 85, 5))], [M(gl(m, .4), ln + 1.2 * k, .05, (-1) ** k * .6) for k, m in enumerate((81, 85, 88, 93, 97, 93, 88, 93))]), .02, .2, tail=.02, gain=[(s[15], .75), (ln - .3, .75), (ln, .55), (ln + 3, .6), (ln + 5, 1.4)])
    # ============ THE LAUREL: a short fanfare . tiptoe . the flash . the wall goes up . the lounge = frame 0 ============
    la, ci, fs, w0, w1 = B["laurel"], B["camIn"], B["flash"], B["wall0"], B["wall1"]
    scene("laurel", s[16], ci - .02, lambda: ([M(tb(m, .07), s[16] + q, .10) for q, m in ((.2, 76), (la - s[16] - 2.2, 76))], pads((52, 59, 64, 68), s[16], la, .05, .7, .03), roll(s[16], la, 45, .06, 4), bloom(la, 7, .7), M(tb(81, .2), la, .10), M(tb(88, .26), la + 5.2, .10), lounge(la + 5.2, ci, 1, .9), [M(vb(m, .4), f, .10, .2) for f, m in ((la + 10.5, 85), (la + 14, 83))]), .02, .4, "home", .04)
    scene("tiptoe", ci, fs - .3, lambda: [M(add(nrm(pz(m, .2)), .4 * nrm(cl(m - 12, .06))), ci + (fs - ci) * k / 4, .13, .5 - .15 * k) for k, m in enumerate((64, 69, 66, 71))], .1, .3, "home", .02)
    scene("hush", fs + 2, w0 - .02, lambda: pads((57, 64), fs + 2, w0, .05, .3, .2), 1, 1, "dry", .02)
    scene("wallup", w0, w1 - .1, lambda: ([M(hr(m, .4), w0 + (w1 - w0 - .8) * k / 9, .11, .6 * (-1) ** k * (1 - k / 9)) for k, m in enumerate((57, 61, 64, 69, 71, 76, 78, 83, 86))], roll(w0, w1, 41, .05)), .1, .2, "home", .03)
    scene("pickup", w1, TOTAL - .02, lambda: (M(I.ubass(40, r_(), .3), w1, .2), [M(I.nylon(m, r_(), .3), w1 + 3 + .2 * j, .07, -.45 + .1 * j) for j, m in enumerate((62, 66, 68))], M(vb(71, .4), w1 + .1, .13, .15), M(vb(74, .3), w1 + 3, .13, .15), M(I.brush(r_()), w1, .06, .3), M(I.brush(r_()), w1 + 3, .05, .3)), .02, .1, "home", .01)
    return BUS
