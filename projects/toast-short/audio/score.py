# The music of "Say TOAST too many times". F major, 150 BPM (1 beat = 12 frames, 660 frames = 55 beats): a sunny breakfast groove: plucked bass, a wooden bar melody (THE THEME), a soft shaker, warm chords, from the very first sample.
#   THE TOAST MOTIF (three notes: MOTIF) belongs to the word: build.py puts it on every TOAST; with every repetition it gets more wrong. In the music it lives in the warehouse as the MEANING: perfect, glowing.
#   WRONG!: the music is dead at the DEAD STOP. In the head: THE MACHINE (MACH), a big busy little groove. SAME order again and again: the machine's phrase comes back shorter and shorter and slower and slower, like a music box that runs down; TIRED: its last tooth sags.
#   the sound comes IN: bips pile up . the meaning stays HOME: the glowing motif behind a shutter (a filter that shuts with the picture's shutter) . REST: a warm lamp tone . toast is TOAST again: the motif in full, a toy orchestra . your own NAME: a chord that stays open . and off into frame 0.
# Every scene is pinned to the beats of the picture, re-read on every build; own random seed and loudness (LEVEL); cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
MOTIF = (72, 84, 81)                                       # THE TOAST MOTIF: it jumps up an octave like a slice out of a toaster and lands softly on the sunny third (F major)
TH = [(0, 81), (.5, 79), (.75, 81), (1.5, 72), (2, 74), (2.5, 81), (3, 79), (3.5, 74), (4, 77), (4.5, 74), (4.75, 76), (5.5, 82), (6, 81), (6.5, 79), (7, 72), (7.5, 76)]      # THE THEME, (beat, midi)
MACH = (62, 69, 65, 72, 60, 67, 65, 69)                    # THE MACHINE, in even steps
GLORY = [(0, 72), (3, 84), (6, 81), (12, 74), (15, 86), (18, 82), (24, 72), (27, 84), (30, 77)]      # toast is TOAST again: the motif, and it grows, (frame, midi)
CH = [(41, (57, 60, 65)), (50, (57, 60, 65)), (46, (58, 62, 65)), (48, (58, 62, 67))]
TUNES = {"theme": TH + [(8 + q, m) for q, m in TH[:6]], "motif": [(k, m) for k, m in enumerate(MOTIF * 3)], "machine": [(k, m) for k, m in enumerate(MACH * 2)], "machine, theme": [(k, m) for k, m in enumerate(MACH)] + TH[:6], "glory": GLORY}

def winding(C):
    """SAME order again and AGAIN: the machine's phrase, shorter and shorter, its steps longer and longer -> [(frame, step in the phrase, number of the phrase, how far it has run down 0..1)]"""
    B = C["beats"]; a, l1, z = B["same"], B["laps"][-1], B["flat"]; lens = [5, 5, 4, 3, 2, 2, 1]; f, o, p, k = float(a), [], 0, 0
    while f < z - 3:
        u = max(0.0, (f - l1) / (z - l1)); o.append((round(f, 3), k, p, round(u, 4))); f += 8 / 3 + .2 * max(0, (f - a) / (l1 - a)) + 8.5 * u ** 1.7; k += 1
        if k >= lens[min(p, len(lens) - 1)]: k = 0; p += 1
    return o

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-16.2, guilt=-21, dive=-22, reveal=-16.0, machine=-17.0, listen=-20, race=-15.5, glow=-15.0, wind=-16.0, pile=-18.0, home=-18.5, rest=-36, wake=-18, fall=-23, glory=-10.8, question=-19, chord=-17.5, laugh=-29, pickup=-20)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"ver": (make_ir(.35, 919, hf=1.2), .07), "hall": (make_ir(1.9, 927, hf=.8, pre=.02), .17), "blue": (make_ir(2.2, 933, hf=.7, pre=.03), .22), "box": (make_ir(.28, 913, hf=1.3), .10), "land": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="ver", tail=1.2, low=None, live=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens or shuts; live = tables of the picture it follows
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, live, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    ub = lambda m, d=.3: I.ubass(m, r_(), d); ac = lambda m, d, br=1.0: I.accordion(m, r_(), d, br); mb = lambda m, d=.5: I.mbox(m, r_(), d)
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bell(m, d=.6): return add(nrm(I.celesta(m, r_(), d)), .6 * nrm(I.glock(m, r_(), d)), .35 * nrm(I.gbell(m - 12, r_(), d)))
    mar = lambda m, d=.45: I.marimba(m, r_(), d); s = {q["id"]: q["a"] for q in C["shots"]}; harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    def groove(a, z, g=1.0, k0=0.0, mel=True, big=0.0, bend=lambda f: 0.0):      # THE BREAKFAST GROOVE; k0 = the beat it comes in on; bend(frame): how far the warm chords have gone off (semitones)
        k = int(np.ceil(k0 * 4 - 1e-9))                 # in sixteenths of 3 frames
        while a + (k / 4 - k0) * P < z - .5:
            f = a + (k / 4 - k0) * P; j = k % 8; lo, ch = CH[(k // 8) % 4]; b = bend(f); M(I.shaker(r_()), f, .055 * g * (1.0, .45, .8, .5)[k % 4], .35)
            if j in (0, 3, 6): M(ub(lo if j != 6 else lo + (7 if lo < 48 else -5), .30 if j == 0 else .2), f, (.25, .19, .19)[(0, 3, 6).index(j)] * g)
            if j == 0: M(I.dbass(lo, r_(), .25), f, .08 * g); pads([m + b * (-1) ** i for i, m in enumerate(ch)], f, min(z, f + 2 * P + 1), .034 * g, .55, .03)
            if j in (2, 5): [M(I.uke(m + b * (-1) ** i, r_(), .3), f + .25 * i, .065 * g, p) for i, (m, p) in enumerate(zip((*ch, ch[0] + 12), (-.5, -.2, .2, .5)))]
            if j == 4: M(I.rim(r_()), f, .045 * g, -.3); M(I.hand(r_(), 53), f, .05 * g, .3)
            if j == 7: M(I.hand(r_(), 58, .1), f, .03 * g, .3)
            if big: [M(I.toybrass(m, r_(), F(P * .9), .9), f, .05 * big * g, p) for m, p in zip(ch, (-.6, .6, 0)) if j in (0, 4)]; M(I.timp(lo, r_(), .4), f, .13 * big * g) if j in (0, 4) else None; M(I.march_snare(r_()), f, .05 * big * g, -.2) if j in (2, 6, 7) else None
            k += 1
        if mel:
            for (q, m), nx in zip(TH + [(8 + q, m) for q, m in TH], [q for q, _ in TH[1:]] + [8 + q for q, _ in TH] + [16]):
                f = a + (q - k0) * P
                if q >= k0 and f < z - 1: M(mar(m, .5), f, .135 * g, .15); M(I.nylon(m - 12, r_(), .35), f, .05 * g, -.3)
    # ============ the hook: breakfast, from the very first sample ... dead at the DEAD STOP ============
    st = B["stop"]; gone = lambda f: float(np.interp(f, [B["t4"], B["t5"], st], [0, .10, .32]))      # (the last two times the warm chords go off a little too)
    scene("hook", 0, st, lambda: (groove(0, st, bend=gone), M(ub(29 + 12, .4), 0, .10), M(mar(69), 0, .05, -.3)), .004, .15, "ver", .01)
    scene("guilt", B["breakIt"], B["no"] - .3, lambda: [(M(I.pizz(m, r_(), .3), f, .12, p), M(I.mute(m - 12, r_(), .16), f, .07, -p)) for f, m, p in zip(np.arange(B["breakIt"], B["no"] - 2, 4.0), (62, 60, 58, 57, 55), (.3, -.3, .3, -.3, .2))], .05, .3, "ver", .02)
    dv, h9 = B["dive"], s[9]
    scene("dive", B["capLights"], h9, lambda: (harp((53, 57, 60, 62, 65, 69, 72, 74, 77, 81, 84), B["capLights"], h9, .06), pads((58, 62, 65), B["capLights"], h9, .05, .7, .25)), .1, .4, "blue", .03)
    # ============ THE WAREHOUSE OF MEANINGS ============
    def machine(a, z, g=1.0, e=3.0, tr=0, k0=0, up=0, low=1.0, feet=True):      # soft conveyor clicks, small feet, wooden bars, a square speaker
        k = k0
        while a + (k - k0) * e < z - .5:
            f = a + (k - k0) * e; m = MACH[k % 8] + tr + up * ((k - k0) // 4); M(I.belt(r_(), (0, 5, 2, 7)[k % 4]), f, .085 * g * (1.3, .7, 1, .8)[k % 4], .5 * (-1) ** k); M(I.mute(m, r_(), .15), f, .12 * g, -.25); M(mar(m + 12, .3), f, .075 * g, .25)
            if k % 2 == 1 and feet: M(I.hoof(76 + 3 * (k // 2 % 2), r_()), f, .045 * g, .1)
            if k % 4 == 0: M(ub((38, 45, 36, 43)[k // 4 % 4] + tr + (12 if (k // 4 % 4) in (0, 2) else 0), .25), f, .23 * g * low)
            if k % 8 == 6: M(I.bip(77 + tr, r_(), .06), f, .05 * g, .5)
            if k % 8 == 0: pads(((57, 62, 65), (55, 60, 64))[k // 8 % 2], f, min(z, f + 8 * e), .026 * g, .6, .03)
            k += 1
    def reveal():
        [M(I.section(m, r_(), F(s[10] - h9), .02, .12, .9), h9, .07, p) for m, p in ((58, -.6), (62, .6), (65, -.3), (69, .3), (76, 0))]; [M(I.horn(m, r_(), F(s[10] - h9), .8), h9, .08, p) for m, p in ((46, -.3), (53, .3), (58, 0))]; M(I.timp(46, r_(), .6), h9, .2); M(I.cymbal(r_(), .8), h9, .035); harp((70, 74, 77, 81, 82, 86), h9, h9 + 8, .04)
        machine(h9 + 3, s[10], .75, low=.8)
    scene("reveal", h9, s[10], reveal, .05, .6, "hall", .3)
    scene("machine", s[10], s[11], lambda: machine(s[10], s[11], 1.0), .02, .5, "hall", .12)
    wd = B["word"]
    scene("listen", s[11], wd - 1, lambda: ([M(I.belt(r_(), 2), s[11] + 3 * k, .07 * (.93 ** k), .4 * (-1) ** k) for k in range(int((wd - 1 - s[11]) / 3))], [M(I.pizz(m, r_(), .25), f, .11, p) for f, m, p in ((s[11], 57, -.2), (B["hears"], 60, .2), (B["hears"] + 6, 64, 0))], pads((57, 60, 64), s[11], wd - 1, .03, .5, .1)), .05, 1.5, "hall", .02)
    scene("race", B["windUp"], s[13] - .1, lambda: (machine(B["windUp"], s[12], .7, 2.5, low=.5), machine(s[12], s[13], 1.1, 13 / 6, up=2), [M(I.toybrass(m, r_(), F(5), .8), s[13] - 6, .05, p) for m, p in ((60, -.4), (64, .4), (70, 0))]), .1, .3, "hall", .03)
    gv, z13 = B["given"], s[14]
    def glow(): pads((53, 57, 60, 65, 69, 72), gv, z13, .055, .95, .02); M(I.horn(41, r_(), F(z13 - gv), .7), gv, .08); [M(I.celesta(m + 12, r_(), .8), gv + 3 * k, .09, (-.3, .3, 0)[k]) for k, m in enumerate(MOTIF)]; harp((77, 81, 84, 89, 91, 96), gv, gv + 8, .035)
    scene("glow", gv, z13, glow, .02, .4, "blue", .08)
    # ============ SAME order again and AGAIN: the machine runs down ============
    W_ = winding(C); fl = B["flat"]
    def wind():
        for f, k, p, u in W_:
            g, dn = 1 - .45 * u, -3.4 * u ** 1.6; m = MACH[k % 8]; old = min(1, 2.2 * u); M(I.mbox(m + 12 + dn, r_(), .5, .8 * u, .15), f, (.08 + .08 * old) * g, .25); M(I.mute(m + dn, r_(), .16), f, .12 * g * (1 - .75 * old), -.25); M(mar(m + 12 + dn, .3), f, .07 * g * (1 - .8 * old), .2)
            M(I.belt(r_(), (0, 5, 2, 7)[k % 4] - 8 * u), f, .085 * g, .5 * (-1) ** k)
            if k == 0: M(ub((50, 45, 48, 43)[p % 4] + dn, .3), f, .22 * g); M(I.bip(77 + dn, r_(), .07), f, .06 * g, .5)      # (every new round begins with the same bip)
        M(I.sagpluck(62 - 3.4, r_(), F(9), 10), fl, .12); M(I.mbox(74 - 3.4, r_(), .35, 5, .12), fl, .08, .2)      # the last tooth sags
    scene("wind", s[14], fl + 10, wind, .02, 2, "hall", .15, None, W_)
    # ============ the sound comes IN, the meaning stays HOME ============
    a17, z17, sh_, sd, z18 = s[17], s[18], B["shutter"], B["shut"], s[19]; bo = B["boards"]
    def pile():
        f, k = float(a17), 0; e = 3.0
        while f < z17 - .5: u = (f - a17) / (z17 - a17); M(I.belt(r_(), 5 * (k % 2) + 4 * u), f, .06 + .04 * u, .4 * (-1) ** k); M(I.mute((62, 65, 62, 67)[k % 4] + int(4 * u), r_(), .13), f, .09 + .04 * u, -.3); M(ub((50, 45)[k // 4 % 2], .2), f, .17) if k % 4 == 0 else None; f += e; k += 1
    scene("pile", a17, z17, pile, .05, .4, "box", .03)
    mh = B["meaningHops"]
    def home():      # the meaning at home: the perfect motif, slow and warm; the shutter falls over it
        pads((53, 57, 60, 65), z17, z18, .06, .8, .15)
        for a_, st_ in ((z17, 4.0), (mh, 4.0), (sh_ + 1, 4.5), (sh_ + 15, 5.0)): [(M(I.vibes(m, r_(), .8, .3), a_ + st_ * k, .13, (-.2, .2, 0)[k]), M(I.celesta(m + 12, r_(), .6), a_ + st_ * k, .06, .1)) for k, m in enumerate(MOTIF) if a_ + st_ * k < z18 - 1]
        M(I.felt(41, r_(), .9), z17, .12); M(I.felt(41, r_(), .9), sd + 6, .12)
    L18 = z18 - z17; scene("home", z17, z18, home, .3, 1.5, "blue", .15, [(0, 6500), ((sh_ - z17) / L18, 6000), ((sd - z17 + .5) / L18, 520), (1, 460)])
    # ============ REST ============
    a19, z19 = s[19], B["wakes"]
    scene("rest", a19, z19, lambda: (pads((53, 60, 65, 69), a19, z19, .05, .35, .25), M(I.felt(41, r_(), .9), a19, .10), M(I.vibes(72, r_(), .8, .9, 3), a19 + 14, .035, .2)), .8, 1.2, "blue", .1, [(0, 1100), (1, 900)])
    # ============ toast is TOAST again ============
    ln, tz, z22 = B["launch"], B["TOAST"], s[23]
    def wake():
        n = 2 * int(round((ln - z19) / 4)); [(M(I.march_snare(r_(), .10), z19 + (ln - z19) * i / n, .03 + .06 * (i / n) ** 1.5, .3 * (-1) ** i), M(I.mute((60, 62, 64, 65, 67, 69, 70, 72)[min(7, i)], r_(), .14), z19 + (ln - z19) * i / n, .08 + .05 * i / n, -.3)) for i in range(n)]
        pads((55, 58, 60, 64), z19, ln, .045, .7, .3); harp((60, 64, 67, 70, 72, 76, 79, 82), z19 + 4, ln, .04)
    scene("wake", z19, ln, wake, .2, .3, "land", .04)
    scene("fall", ln, tz - .7, lambda: pads((60, 65, 67, 72), ln, tz, .05, .7, .05), .2, .5, "blue", .02)      # it flies; everybody holds still
    def glory():
        groove(tz, tz + 2 * P, 1.0, 0, False, 1.0); groove(tz + 2 * P, z22, .5, 2, False, .8); tp = lambda q: 1.0 if q < 12 else .85 if q < 21 else .46      # (the first bar is the summit)
        for (q, m), nx in zip(GLORY, [q for q, _ in GLORY[1:]] + [z22 - tz]):
            if q < z22 - tz - 1:
                d = F(max(1.5, min(nx, z22 - tz) - q) * .97); f = tz + q; M(I.toybrass(m, r_(), d), f, .14 * tp(q), 0); M(I.toybrass(m - 12, r_(), d), f, .09 * tp(q), -.4); M(I.section(m + 12, r_(), d, .015, .12, .9), f, .07 * tp(q), .5); M(I.section(m, r_(), d, .015, .1, .9), f, .06 * tp(q), -.5); M(I.horn(m - 12, r_(), d, .8), f, .07 * tp(q), .3); M(bell(m + 12, .6), f, .10 * tp(q), .2); M(mar(m, .5), f, .07 * tp(q), -.2)
        for f, lo in ((tz, 41), (B["again3"], 46)): M(I.cymbal(r_(), .9), f, .05); M(I.timp(lo, r_(), .6), f, .20); [M(I.section(m, r_(), F(12), .015, .12, .9), f, .045, p) for m, p in (((60, -.7), (65, .7), (69, -.4), (72, .4)) if lo == 41 else ((58, -.7), (62, .7), (65, -.4), (70, .4)))]
        harp((65, 69, 72, 77, 81, 84, 89, 93), tz, tz + 8, .04)
    scene("glory", tz, z22, glory, .02, .3, "land", .02)
    # ============ your own NAME: a chord that stays open ============
    nm, ff_, z23 = B["name"], B["faceFalls"], s[24]
    scene("question", z22, nm - .4, lambda: ([(M(I.pizz(m, r_(), .3), f, .12, p), M(I.vibes(m + 12, r_(), .5, .4), f, .06, -p)) for f, m, p in ((B["now2"], 57, -.3), (B["badgeOut"], 60, .3), (B["badgeLands"], 62, -.2), (B["badgeTurns"], 67, .2), (B["badgeTurns"] + 3, 69, 0))], pads((55, 60, 65), z22, nm, .035, .5, .2)), .05, .3, "hall", .04)
    def chord(): pads((43 + 12, 60, 65, 70, 74), nm, z23, .055, .75, .04); [M(I.vibes(m, r_(), 1.0, .3), nm + 1.0 * i, .08, -.4 + .2 * i) for i, m in enumerate((67, 72, 77, 82))]; M(ub(43, .5), nm, .20); [M(I.celesta(m, r_(), .6), f, .07, .3) for f, m in ((nm + 7, 82), (nm + 10, 86))]; M(I.felt(43, r_(), .6), ff_, .08)
    scene("chord", nm, z23, chord, .02, 1.5, "blue", .08)
    # ============ the last laugh, and off into frame 0 ============
    z24, TT = s[25], TOTAL
    scene("laugh", z23, z24, lambda: (pads((55, 60), z23, z24, .05, .4, .2), M(I.felt(48, r_(), .6), z23, .08)), .8, .6, "box", .03)
    def pickup():
        [M(I.shaker(r_()), z24 + k * (TT - z24) / 6, .05 + .012 * k, .35) for k in range(6)]; n = 4
        [(M(mar(m, .4), z24 + (TT - z24) * k / n, .11 + .01 * k, .15), M(ub(lo, .2), z24 + (TT - z24) * k / n, .18)) for k, (m, lo) in enumerate(((72, 48), (74, 50), (76, 52), (79, 48)))]; [M(I.uke(m, r_(), .25), z24 + (TT - z24) * .75 + .2 * i, .06, -.4 + .25 * i) for i, m in enumerate((58, 60, 64, 67))]; pads((58, 60, 64), z24, TT, .034, .55, .04)
    scene("pickup", z24, TT - .02, pickup, .05, .12, "ver", .01)
    return BUS
