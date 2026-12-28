# The music of "YOU shocked the DOOR": a COCKY STROLL. F with a blue seventh, 165 steps a minute, swung: soft brushed steps on carpet, a plucked bass, a warm synth organ, a small bell riff (THE RIFF below).
#   the hook: the stroll from the very first sample, cut off by the ZAP . dizzy bells . tiptoe while both glare . WRONG: everything UPSIDE DOWN: the same riff in the mirror (every step up goes down), the tune in the basement, the bass on top, the chords mirrored to minor
#   the carpet: the stroll again . THE CHARGES: every one that climbs aboard owns one tiny plucked note (ARP); all the notes that are aboard run round as an arpeggio, live from the picture: more notes, quicker, higher, until 10,000 VOLTS
#   winter air: thin, dry icy bells . the glass: the arpeggio is stuck . metal . one breath of nothing . JUMP: the whole arpeggio rushes up and collapses . sorry: the riff on felt . THE THUNDERCLOUD: the riff in full majestic synth brass with kettledrums . tiptoe . straight into frame 0.
# THE GRID: 654 frames = 60 steps of 10.9 frames; every scene starts on its own beat of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 77), (.67, 72), (1, 75), (1.67, 77), (2, 80), (2.67, 79), (3, 82), (4, 81), (4.67, 74), (5, 77), (5.67, 79), (6, 76), (6.67, 72), (7, 70)]      # THE RIFF, (beat, midi)
AX = 137; INV = [(q, AX - m) for q, m in TH]               # ... in the mirror: the door's point of view
CH = [(41, (57, 63, 67)), (46, (56, 62, 65)), (38, (57, 60, 65)), (48, (58, 64, 67))]
SORRY = [(0, 65), (1, 69), (2, 72), (3, 70), (3.67, 69)]
ARP = (72, 75, 77, 79, 81, 84, 87, 89, 91, 93, 96, 98, 99, 101, 103, 105, 99, 103)      # the notes of the charges, in the order in which they climb aboard
DOOR = (65, 59)                                            # THE DOOR'S MOTIF, offended: high, low
TUNES = {"riff": TH + [(8 + q, m) for q, m in TH[:6]], "riff upside down": INV, "sorry": SORRY, "the door": [(0, 65), (1, 59), (2, 65), (3, 59)]}

def aboard(C, f): return sum(1 for b in C["boards"] if b["f"] <= f)
def arpsteps(C, a, z, spin=1.0):
    """-> [(frame, which charge)]: the charges that are aboard run round, one after the other; the more there are, the quicker"""
    f, k, o = float(a), 0, []
    while f < z - .4:
        n = max(1, aboard(C, f)); o.append((round(f, 3), (k % n))); k += 1; f += float(np.interp(n, [1, 3, 8, 13, 18], [8, 5.45, 3.4, 2.4, 1.7])) / spin
    return o

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, dizzy=-20, glare=-21, upside=-17, walk=-16.5, tuft=-19.5, ride=-17, pile=-15.5, top=-16, dry=-22.5, win=-22.5, stuck=-22, meet=-20.5, metal=-19, rush=-17, collapse=-19.5, sorry=-21, build=-19, glory=-9.5, tip=-23.5, pickup=-20.3)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"carpet": (make_ir(.35, 919, hf=1.1), .08), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "ice": (make_ir(2.4, 933, hf=1.3, pre=.03), .24), "box": (make_ir(.28, 913, hf=1.3), .10), "land": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="carpet", tail=1.2, low=None, live=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens or shuts; live = tables of the picture it follows
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, live, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    ub = lambda m, d=.3: I.ubass(m, r_(), d); og = lambda m, d, br=.6: I.organ(m, r_(), d, br); sw = P * .667
    def bell(m, d=.6): return add(nrm(I.celesta(m, r_(), d)), .6 * nrm(I.glock(m, r_(), d)), .35 * nrm(I.gbell(m - 12, r_(), d)))
    def tiny(m, d=.22): return add(nrm(I.pizz(m, r_(), d)), .35 * nrm(I.celesta(m, r_(), d)))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def stroll(a, z, g=1.0, k0=0, gk=lambda f: 1.0, big=0.0, bass=True, feet=1.0):      # THE COCKY STROLL: a step on every beat, everything between the steps lies late (swing)
        k = 0
        while a + k * P < z - .5:
            lo, ch = CH[((k + k0) // 2) % 4]; f = a + k * P; q = g * gk(f); h = f + sw; dn = (k + k0) % 2 == 0
            M(I.carpet(r_()), f, .15 * q * feet, .22 * (-1) ** k); M(I.brush(r_(), .10), f, .040 * q * feet, -.25 * (-1) ** k)
            if h < z - .5: M(I.brush(r_(), .09), h, .062 * q * feet, .3); M(I.rim(r_()), h, .016 * q, .45)
            if bass: M(ub(lo if dn else lo + 7 if lo < 44 else lo - 5, .30), f, .25 * q); M(I.dbass(lo if dn else lo + 7 if lo < 44 else lo - 5, r_(), .25), f, .07 * q); (M(ub(lo + 10 if dn else lo + 2, .16), h, .10 * q) if h < z - .5 and not dn else None)
            if h < z - .5: [M(og(m, F(P * .26), .8), h, .062 * q, p) for m, p in zip(ch, (-.55, .1, .55))]
            if not dn: [M(og(m, F(P * .20), .7), f, .036 * q, p) for m, p in zip(ch, (.5, -.1, -.5))]
            if big: [M(I.majestic(m, r_(), F(P * .85)), f, .050 * big * q, p) for m, p in zip(ch, (-.6, .6, 0))]; M(I.timp(lo if lo < 44 else lo - 5, r_(), .6), f, .17 * big * q); (M(I.timp(lo if lo < 44 else lo - 5, r_(), .4), h, .08 * big * q) if h < z - .5 else None)
            k += 1
    def riff(a, z, g=.10, p=.2, tr=0, b0=0.0, voice=None, gk=lambda f: 1.0, line=TH):
        for (q, m), nx in zip(line, [q for q, _ in line[1:]] + [8]):
            f = a + (q - b0) * P
            if b0 <= q and f < z - 1: M((voice or (lambda m, d: bell(m, .5)))(m + tr, F(min((nx - q) * P, z - f))), f, g * gk(f), p)
    def arp(a, z, g=.08, tr=0, spin=1.0, gk=lambda f: 1.0, v=None): [M((v or tiny)(ARP[i] + tr), f, g * gk(f) * (1.15 if i == aboard(C, f) - 1 else .85), .55 * np.sin(1.9 * i)) for f, i in arpsteps(C, a, z, spin)]
    s = {q["id"]: q["a"] for q in C["shots"]}; harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    toy = lambda m, d: I.toybrass(m, r_(), d); hrn = lambda m, d: I.horn(m, r_(), d, .7); vb = lambda m, d: I.vibes(m, r_(), max(d, .5), .7, 3.2); mar = lambda m, d: I.marimba(m, r_(), .4)
    # ============ the hook: he strolls ... ZAP ============
    zp_, gl_, wr_ = B["zap"], B["glare"], B["wrong"]
    scene("hook", 0, zp_, lambda: (stroll(0, zp_), riff(0, zp_, .125), riff(0, zp_, .035, -.3, -12, 0, lambda m, d: og(m, d))), .02, .15, "carpet", .01)
    scene("dizzy", zp_ + 5, gl_ - .1, lambda: ([M(bell(m, .4), zp_ + 6 + 2.6 * k, .09 * .93 ** k, .6 * (-1) ** k) for k, m in enumerate((101, 96, 99, 93, 96, 89, 91, 84)) if zp_ + 6 + 2.6 * k < gl_ - 1], pads((53, 63, 69), zp_ + 5, gl_, .04, .5, .1)), .5, .8, "hall", .15)
    def glare():
        for k in range(4):
            f = gl_ + k * P
            if f < wr_ - 1: M(I.pizz((41, 47, 41, 42)[k], r_(), .25), f, .16); M(I.pizz((53, 59, 53, 54)[k], r_(), .2), f, .08); M(I.brush(r_()), f, .04, .3); (M(I.rim(r_()), f + sw, .03, -.4), M(og((63, 62, 63, 64)[k], F(2.4)), f + sw, .05, .4)) if f + sw < wr_ - 1 else None
        [M(I.mbox(m, r_(), .3), B["whistle"] + q, .085, .5) for q, m in ((0, 89), (2.7, 86), (4.6, 89), (7.3, 84))]      # the door, innocent: a little nothing on a music box
    scene("glare", gl_, wr_ - .3, glare, .05, .3, "box", .03)
    # ============ WRONG: upside down ============
    a5 = s[5]
    def upside():
        z = a5; riff(wr_, z, .13, -.1, 0, 0, toy, line=INV); riff(wr_, z, .10, .1, -12, 0, hrn, line=INV); riff(wr_, z, .045, .4, 0, 0, lambda m, d: og(m, d, .9), line=INV)
        for k in range(6):
            f = wr_ + k * P; lo, ch = CH[(k // 2) % 4]
            if f > z - 1: break
            M(I.pizz(AX - lo - (0 if k % 2 == 0 else 7), r_(), .2), f, .07, .4); [M(og(AX - m - 12, F(P * .3), .7), f + sw, .045, p) for m, p in zip(ch, (-.5, .1, .5)) if f + sw < z - 1]
            M(I.timp((46, 46, 41, 41, 41, 41)[k], r_(), .5), f, .13); M(I.brush(r_()), f + sw, .05, -.3) if f + sw < z - 1 else None; M(I.dbass((34, 34, 41, 41, 41, 36)[k] + 12, r_(), .3), f, .12)
    scene("upside", wr_, a5 - .1, upside, .02, .5, "hall", .06)
    # ============ the carpet ============
    a6, a7, a8 = s[6], s[7], s[8]; w0 = B["steps"][0] - P
    scene("walk", a5, a6 - .1, lambda: (stroll(w0, a6), riff(w0, a6, .115), riff(w0, a6, .04, -.3, -12, 0, lambda m, d: og(m, d))), .02, .3, "carpet", .02)
    st_, sl_ = B["stomp"], B["steal"]
    def tuft():      # deep in the wool: the basement of the same stroll; from STEAL on they sneak
        [M(ub(m, .3), a6 + q, .2) for q, m in ((0, 36), (4, 38))]; M(I.sbass(41, r_(), .3), st_, .2); pads((53, 57, 63), a6, a7, .03, .4, .2)
        for k, m in enumerate((65, 60, 63, 65, 68, 67)):
            f = st_ + 6 + k * P / 3
            if f < sl_ - 1: M(mar(m, .3), f, .08, .3 * (-1) ** k)
        for k, m in enumerate((77, 72, 75, 77, 80, 79)):
            f = sl_ + k * (a7 - sl_) / 6; M(I.pizz(m, r_(), .16), f, .09, .4 * (-1) ** k); M(I.pizz(m - 24, r_(), .16), f, .07); M(I.brush(r_(), .06), f, .02)
    scene("tuft", a6, a7 - .1, tuft, .05, .3, "box", .03)
    scene("ride", a7, a8 - .1, lambda: (stroll(a7, a8, 1, 4, feet=.7), riff(a7, a8, .12, .2, 0, 4, mar), riff(a7, a8, .06, -.3, 0, 4), arp(a7, a8, .05)), .02, .3, "carpet", .03)
    # ============ THEY PILE UP: the arpeggio of everybody who is aboard ============
    tk, dr = B["tenK"], B["dry"]; gup = lambda f: float(np.interp(f, [a8, tk], [.7, 1.6]))
    def pile():
        stroll(a8, tk, .85, 0); arp(a8, tk, .085, 0, 1, gup); arp(a8 + 1.2, tk, .03, -12, 1, gup, lambda m: I.pizz(m, r_(), .2)); riff(a8, s[9], .06, -.2, -12, 0, lambda m, d: og(m, d))
        [M(og(m, F(tk - s[9]), .8) * np.linspace(.3, 1, ns(F(tk - s[9]))), s[9], .035, p) for m, p in ((57, -.5), (63, .5), (67, .2), (70, -.2))]
    scene("pile", a8, tk - .1, pile, .02, .2, "carpet", .01, None, [[b["f"], b["i"]] for b in C["boards"]])
    scene("top", tk, dr - .2, lambda: (arp(tk, dr, .10, 0, 1.1, lambda f: float(np.interp(f, [tk, dr], [1, .55]))), [M(og(m, F(dr - tk), .9), tk, .045, p) for m, p in ((53, 0), (57, -.5), (63, .5), (67, .2), (72, -.2))], M(I.timp(41, r_(), .5), tk, .12)), .02, .5, "hall", .05, None, [[b["f"], b["i"]] for b in C["boards"]])
    # ============ WINTER AIR: thin, dry, still ============
    a11, a12, a13 = s[11], s[12], s[13]; ice = lambda m, d=.7: add(nrm(I.celesta(m, r_(), d)), .5 * nrm(I.glass(m, r_(), min(d, .5), .05)))
    def dry():
        [M(I.glass(m, r_(), F(a11 - dr), .25), dr, .030, p) for m, p in ((84, -.6), (91, .6))]; [M(ice(m), f, .10, p) for f, m, p in ((dr, 96, -.4), (dr + 6, 91, .5)) if f < B["holiday"] - 2]
        [M(I.uke(m, r_(), .35), B["holiday"] + q, .085, p) for q, m, p in ((3, 65, -.3), (3.4, 69, 0), (3.8, 72, .3), (3 + sw, 65, -.3), (3.4 + sw, 70, 0), (3.8 + sw, 74, .3), (4 + P, 65, -.3), (4.4 + P, 69, 0), (4.8 + P, 72, .3))]      # the drop fellow is on holiday
        M(ice(99), B["holiday"] + 19, .06, .3)
    scene("dry", dr, a11 - .1, dry, .1, .8, "ice", .2)
    def win():
        [M(I.glass(m, r_(), F(a12 - a11), .2), a11, .030, p) for m, p in ((86, .6), (89, -.6))]; [M(ice(m, .5), a11 + q, .09, p) for q, m, p in ((0, 98, .4), (4, 93, -.4), (17, 96, -.4), (20.5, 89, .4))]
        k = 0; f = float(B["sneak"])
        while f < a12 - 1: M(tiny(ARP[2 + k], .15), f, .075, -.5 + .2 * k); f += 2.6; k += 1
    scene("win", a11, a12 - .1, win, .1, .5, "ice", .08)
    def stuck():      # they run against the glass: the same two notes again and again
        k = 0; f = float(a12)
        while f < a13 - 1: q = float(np.interp(f, [a12, a13], [1, .55])); M(tiny((93, 96, 94)[k % 3], .14), f, .07 * q, .5 * (-1) ** k); f += 2.9 + (.09 * k); k += 1
        M(I.glass(86, r_(), F(a13 - a12), .2), a12, .03, -.4); M(ice(89, .6), a12 + 21, .07, .3)
    scene("stuck", a12, a13 - .1, stuck, .1, .6, "ice", .06)
    # ============ METAL ... they all JUMP at once ============
    mt, cr, jp, on, a16 = B["metal"], B["crouch"], B["jump"], B["once"], s[16]
    def meet():
        for k in range(3):
            f = a13 + k * P
            if f < mt - 1: M(I.pizz((41, 42, 44)[k], r_(), .25), f, .17); M(I.pizz((53, 54, 56)[k], r_(), .2), f, .08); M(I.carpet(r_()), f, .10); M(I.rim(r_()), f + sw, .03, .4)
        arp(a13, mt, .05, 0, 1.0, lambda f: float(np.interp(f, [a13, mt], [.4, 1.3])))
    scene("meet", a13, mt - .2, meet, .05, .3, "box", .03)
    scene("metal", mt, cr, lambda: (arp(mt, cr, .08, 0, 1.25), [M(og(m, F(cr - mt), .8) * np.linspace(.4, 1, ns(F(cr - mt))), mt, .05, p) for m, p in ((58, -.4), (64, .4), (66, 0))]), .05, .3, "box", .01)
    up = [ARP[i] for i in range(16)]
    scene("rush", jp, on - .1, lambda: [(M(tiny(m, .2), jp + (on - jp) * (i / len(up)) ** .85, .06 + .004 * i, -.7 + 1.4 * i / len(up)), M(I.harp(m - 12, r_(), .3), jp + (on - jp) * (i / len(up)) ** .85, .05, .7 - 1.4 * i / len(up))) for i, m in enumerate(up)], .05, .2, "box", .01)
    def collapse():      # the whole arpeggio falls down the stairs
        dn = [m for i, m in enumerate(reversed(sorted(set(ARP))))]; n = len(dn); [(M(tiny(m, .25), on + 1.5 + (a16 - on - 3) * (i / n) ** 1.1, .09 * .95 ** i, .7 * (-1) ** i), M(tiny(m - 12, .25), on + 2.2 + (a16 - on - 3) * (i / n) ** 1.1, .05 * .95 ** i, -.7 * (-1) ** i)) for i, m in enumerate(dn)]; [M(I.majestic(m, r_(), F(9)), on, .05, p) for m, p in ((53, 0), (57, -.5), (60, .5), (65, .2))]
    scene("collapse", on, a16 - .1, collapse, .02, .5, "hall", .12)
    # ============ sorry; THE THUNDERCLOUD ============
    a17, th, a18, a19 = s[17], B["thunder"], s[18], s[19]
    scene("sorry", a16, a17 - .1, lambda: (pads((53, 60, 65), a16, a17, .05, .4, .2), [M(vb(m, F(P)), a16 + 1 + q * P * .9, .11, .2) for q, m in SORRY if a16 + 1 + q * P * .9 < a17 - 2], [M(I.felt(m, r_(), .6), a16 + q * P, .10) for q, m in ((0, 41), (2, 46))]), .3, .8, "hall", .1)
    def build():
        L_ = th - a17; [M(I.timp((41, 36)[k % 2], r_(), .3), a17 + k * 1.9, .04 + .11 * (k * 1.9 / L_) ** 1.5) for k in range(int(L_ / 1.9))]
        [M(I.majestic(m, r_(), F(L_ / 4 * 1.05)), a17 + L_ / 4 * k, .06 + .02 * k, p) for k, c in enumerate(((53, 60), (55, 62), (57, 63), (58, 64))) for m, p in zip(c, (-.4, .4))]; [M(ub(m, .3), a17 + L_ / 4 * k, .16) for k, m in enumerate((41, 43, 45, 48))]; harp((65, 69, 72, 75, 77, 81, 84, 87, 89, 93), th - 8, th, .05)
    scene("build", a17, th - .1, build, .1, .15, "hall", .02)
    def glory():
        stroll(th, a18, .9, 0, big=1.0); mj = lambda m, d: I.majestic(m, r_(), d, 1.1); riff(th, a18, .16, .1, 0, 0, mj); riff(th, a18, .10, -.4, -12, 0, mj); riff(th, a18, .06, .5); riff(th, a18, .05, -.5, 0, 0, lambda m, d: I.section(m, r_(), d, .02, .1, .8))
        M(I.cymbal(r_(), .9), th, .05); M(I.timp(41, r_(), .7), th, .24); harp((69, 72, 77, 81, 84, 89, 93, 96), th, th + 8, .04)
    scene("glory", th, a18 - .1, glory, .02, .4, "land", .05)
    # ============ THE LAST LAUGH: tiptoe, and he strolls again ============
    scene("tip", a18, a19 - .1, lambda: [(M(I.pizz(m, r_(), .22), f, .15, p), M(I.pizz(m + 12, r_(), .18), f, .07, p), M(I.brush(r_()), f, .03, -p)) for f, m, p in ((a18, 41, -.2), (a18 + sw, 45, .2), (a18 + P, 48, -.2), (a18 + P + sw, 47, .2)) if f < a19 - 1], .05, .3, "box", .03)
    def pickup():
        k0 = int((TOTAL - a19) / P) + 1; stroll(TOTAL - k0 * P, TOTAL, .68, 8 - k0); [M(bell(m, .3), TOTAL - q * P, .10, .2) for q, m in ((1.33, 76), (1, 72), (.67, 74), (.33, 76))]; [M(og(m, F(P * .3)), TOTAL - q * P, .04, -.3) for q, m in ((1, 60), (.67, 62), (.33, 64))]
    scene("pickup", a19, TOTAL - .05, pickup, .2, .15, "carpet", .01)
    return BUS
