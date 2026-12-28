# The music of "The sky isn't blue, it's full of VIOLET": ONE sunny summer riff in G (THE RIFF below), 168 beats a minute, straight eighths with a light tresillo.
#   BLUE   = the plain, polite version: a plucked nylon-like synth, brushes, a warm bass.
#   VIOLET = the same riff as a festival: fat synth brass, claps, sparkling bells, the whole band (fest).
#   hook: BLUE from the very first sample . the sheet flies aside: VIOLET bursts open for two beats and is CUT OFF as the sheet snaps back . all colors squeezed: their notes pile up . AT ONCE: one warm chord
#   air hall: light and high . the stroll . the blue pinball on the beat . the violet pinball: the riff in the quick time of its hits, higher and higher . MORE: the festival spills over . BLUE again, glimpses through the flaps
#   the eye office: dull stamps and a tiny desk bell . the chief thinks . the stamp: the riff, square and pompous . up through the blue: the festival comes nearer . THE PARTY . the same party behind a door . a flash through the flap . straight into frame 0.
# THE GRID: 642 frames = 60 beats of 10.7 frames; every scene starts on its own beat of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
TH = [(0, 79), (.5, 76), (1.5, 83), (2, 81), (3, 74), (3.5, 78), (4, 81), (5, 79), (5.5, 76), (6, 83), (7, 86), (7.5, 81)]      # THE RIFF, (beat, midi)
CH = [(43, (59, 62, 67)), (38, (57, 62, 66)), (36, (60, 64, 67)), (38, (57, 62, 66))]      # two beats each: G, D, C, D
FELLOWS = {"red": 55, "orange": 59, "yellow": 62, "green": 66, "blue": 69, "violet": 76}      # everybody's own note; all at once = one warm full chord
BEE = (74, 71)                                             # THE BEE: two small deadpan notes
SULK = (65, 56)                                            # NOT INVITED: two small offended notes, out of the party's key
TUNES = {"riff": TH + [(8 + q, m) for q, m in TH[:6]], "fellows": [(i, m) for i, m in enumerate(FELLOWS.values())], "the bee": [(0, 74), (1, 71), (2, 74), (3, 71)], "the sulk": [(0, 65), (1, 56), (2, 65), (3, 56)]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.5, burst=-10.8, after=-34, squeeze=-18, once=-14.5, air=-19.5, stroll=-17.5, pin=-16, max=-14.5, more=-11.5, why=-17, glimpse=-20, eye=-20, think=-20, square=-15, rise=-14, party=-8.4, door=-17.0, last=-19.6, leak=-22.8)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"terrace": (make_ir(.42, 1019, hf=1.1), .08), "hall": (make_ir(1.5, 1027, hf=.8, pre=.02), .16), "air": (make_ir(2.0, 1033, hf=1.2, pre=.03), .20), "box": (make_ir(.28, 1013, hf=1.3), .10), "land": (make_ir(1.1, 1039, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="terrace", tail=1.2, low=None, live=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens or shuts; live = tables of the picture it follows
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
    ny = lambda m, d=.45: I.nylon(m, r_(), d, .35); fb = lambda m, d: I.festbrass(m, r_(), d); og = lambda m, d, br=.6: I.organ(m, r_(), d, br); vb = lambda m, d: I.vibes(m, r_(), max(d, .5), .5, 3.2); mar = lambda m, d=.3: I.marimba(m, r_(), .4)
    wb = lambda m, d=.35: add(nrm(I.ubass(m, r_(), d)), .5 * nrm(I.warmbass(m, r_(), d)))
    bell = lambda m, d=.5: add(nrm(I.celesta(m, r_(), d)), .6 * nrm(I.glock(m, r_(), d)), .3 * nrm(I.gbell(m - 12, r_(), d)))
    def riff(o, a, z, g=.10, p=.2, tr=0, voice=None, gk=lambda f: 1.0, P=P, leg=.95, upto=99):      # THE RIFF, its first beat on frame o; whatever falls into a .. z sounds
        K = [(q + 8 * n, m) for n in range(int(max(0, (z - o) / P)) // 8 + 1) for q, m in TH]
        for (q, m), (nx, _) in zip(K, K[1:] + [(K[-1][0] + .5, 0)]):
            f = o + q * P
            if a - .01 <= f < z - 1 and q < upto: M((voice or ny)(m + tr, F(min((nx - q) * P * leg, z - f))), f, g * gk(f), p)
    def plain(o, a, z, g=1.0, bass=1.0, gk=lambda f: 1.0, br=1.0, P=P, chords=1.0):      # BLUE: the polite groove
        k = int(np.ceil((a - o) / P - .01))
        while o + k * P < z - .5:
            lo, ch = CH[(k // 2) % 4]; f = o + k * P; h = f + P / 2; q = g * gk(f); od = k % 2
            M(I.brush(r_(), .10), f, (.075 if od else .035) * q * br, -.25); (M(I.rim(r_()), f, .022 * q * br, .4) if od else M(I.kick(r_()), f, .10 * q * br))
            M(I.shaker(r_()), f, .020 * q * br, .5)
            if h < z - .5: M(I.shaker(r_()), h, .034 * q * br, .5); M(I.brush(r_(), .07), h, .022 * q * br, .2)
            if bass: M(wb(lo if not od else lo + 7 if lo < 41 else lo - 5, .32), f, .24 * q * bass); (M(wb(lo + 12, .16), h, .10 * q * bass) if not od and h < z - .5 else None)
            if chords: [M(ny(m, .3), h + .12 * i, .055 * q * chords, x) for i, (m, x) in enumerate(zip(ch, (-.6, -.35, -.5))) if h + 1 < z]; ([M(ny(m, .2), f + .12 * i, .030 * q * chords, -.5) for i, m in enumerate(ch)] if od else None)
            k += 1
    def fest(o, a, z, g=1.0, gk=lambda f: 1.0, P=P, spark=1.0, tune=1.0):      # VIOLET: the festival, the full band
        k = int(np.ceil((a - o) / P - .01))
        while o + k * P < z - .5:
            lo, ch = CH[(k // 2) % 4]; f = o + k * P; h = f + P / 2; q = g * gk(f); od = k % 2
            M(I.kick(r_()), f, .25 * q); (M(I.clap(r_()), f, .22 * q, -.15), M(I.clap(r_()), f + .25, .15 * q, .35), M(I.esnare(r_()), f, .07 * q, .1)) if od else None
            if h < z - .5: M(I.ehat(r_()), h, .040 * q, .4); M(I.shaker(r_()), h, .04 * q, -.5); M(I.hand(r_(), 57), h, .07 * q, -.4)
            for u, m in ((0, lo), (.5, lo + 12)):
                if f + u * P < z - .5: M(wb(m, .26), f + u * P, .19 * q); M(I.sbass(m, r_(), .2), f + u * P, .09 * q)
            for u, d in (((0, .6), (.75, .25)) if not od else ((.5, .45),)):      # brass stabs in the tresillo
                if f + u * P < z - 1: [M(I.festbrass(m, r_(), F(P * d)), f + u * P, .055 * q, x) for m, x in zip(ch, (-.65, .65, 0))]; [M(og(m + 12, F(P * d), .9), f + u * P, .022 * q, x) for m, x in zip(ch, (.6, -.6, .2))]
            if spark:
                for i in range(4):
                    e = f + i * P / 4
                    if e < z - 1: M(bell((ch * 2)[(k + 2 * i) % 5] + 24 + (12 if (i + k) % 3 == 0 else 0), .3), e, .058 * q * spark, .75 * (-1) ** i)
            k += 1
        if tune: riff(o, a, z, .17 * g * tune, .08, 0, fb, gk, P); riff(o, a, z, .11 * g * tune, -.35, -12, fb, gk, P); riff(o, a, z, .085 * g * tune, .5, 12, bell, gk, P); riff(o, a, z, .045 * g * tune, -.5, 0, lambda m, d: I.section(m, r_(), d, .02, .1, .8), gk, P)
    def roll(a, z, g0, g1, step=1.4): [M(I.esnare(r_(), .10), f, g0 + (g1 - g0) * ((f - a) / (z - a)) ** 1.5, .15 * (-1) ** k) for k, f in enumerate(np.arange(a, z - .8, step))]
    s = {q["id"]: q["a"] for q in C["shots"]}; s[15] = TOTAL; harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    # ============ the hook: BLUE from the first sample . VIOLET bursts open . CUT OFF ============
    sl, op, sn, sh = B["slam"], B["open"], B["snap"], next(q["f"] for q in C["events"] if q["id"] == "SNAPSHUT")
    scene("hook", 0, op - .1, lambda: (plain(0, 0, sl + 1), riff(0, 0, op, .17), riff(0, 0, op, .05, -.4, -12), M(I.kick(r_()), 0, .12), roll(sl, op, .03, .11)), .004, .3, "terrace", .02)
    def burst(): fest(op, op, sh + 2, 1); M(I.cymbal(r_(), .9), op, .07); M(I.timp(43, r_(), .6), op, .22); harp((67, 71, 74, 79, 83, 86, 91, 95), op, op + 5, .05); harp((62, 66, 69, 74, 78, 81), sl + 2, op, .05)
    scene("burst", sl + 2, sh, burst, .8, .35, "land", .01, [(0, 700), ((op - sl - 2.6) / (sh - sl - 2), 12000), ((sn - sl - 1) / (sh - sl - 2), 12000), (1, 1400)])
    scene("after", sh, s[3] - .1, lambda: M(ny(67, .3), sh + 1.5, .1), .1, .4, "terrace", .05)      # ... and it is only blue again: one polite pluck
    # ============ every color, squeezed together . AT ONCE ============
    pp = B["pop"]; NT = list(FELLOWS.values())
    def squeeze():
        L_ = pp - s[3]
        for k in range(int(L_ / (P / 2)) + 1):      # one more of them with every half beat; the notes are packed closer and closer
            f = s[3] + k * P / 2; n = min(6, 1 + k)
            if f < pp - 1: [M(add(nrm(ny(m, .22)), .4 * nrm(I.celesta(m, r_(), .25))), f + .10 * i, .07 + .006 * k, .12 * (i - 2.5)) for i, m in enumerate(NT[:n])]; M(I.shaker(r_()), f, .02 + .004 * k, .4); (M(wb(43, .3), f, .2), M(I.kick(r_()), f, .10)) if k % 2 == 0 else M(I.brush(r_()), f, .06, -.3)
        [M(og(m, F(pp - B["shake"]), .7) * np.linspace(.2, 1, ns(F(pp - B["shake"]))), B["shake"], .035, .12 * (i - 2.5)) for i, m in enumerate(NT)]; roll(B["shake"], pp, .01, .07, P / 4)
    scene("squeeze", s[3], pp - .1, squeeze, .05, .25, "box", .01)
    def once():
        [(M(I.festbrass(m, r_(), F(s[4] - pp) * .9), pp, .075, .28 * (i - 2.5)), M(vb(m + 12, .8), pp + .5 * i, .06, .28 * (i - 2.5))) for i, m in enumerate(NT)]; plain(pp, pp, s[4], .9, 1, chords=0); [M(bell(NT[(5 * k) % 6] + 24, .4), pp + 4 + k * P / 4, .05, .7 * (-1) ** k) for k in range(12) if pp + 4 + k * P / 4 < s[4] - 1]
    scene("once", pp, s[4] - .1, once, .02, .5, "hall", .08)
    # ============ THE AIR HALL ============
    def air(): [M(I.warmpad(m, r_(), F(s[5] - s[4]), .6, .12), s[4], .05, (-1) ** i * .6) for i, m in enumerate((55, 62, 66, 69))]; riff(s[4], s[4], s[5], .12, .2, 0, vb); plain(s[4], s[4], s[5], .6, .8)
    scene("air", s[4], s[5] - .1, air, .05, .5, "air", .12)
    scene("stroll", s[5], s[6] - .1, lambda: (plain(s[5], s[5], s[6], 1), riff(s[5], s[5], s[6], .12, .2, -12), riff(s[5], s[5], s[6], .05, -.4, 0, mar)), .02, .4, "terrace", .03)
    scene("pin", s[6], s[7] - .1, lambda: (plain(s[6], s[6], s[7], 1.1, 1.1), riff(s[6], s[6], s[7], .13, -.2), riff(s[6], s[6], s[7], .09, .3, 0, mar)), .02, .3, "terrace", .02)
    mo = B["more"]; vh = B["violetHits"]; Pq = 2 * float(np.median(np.diff(vh))); up_ = lambda f: float(np.interp(f, [s[7], mo], [.65, 1.25]))
    def mx_(): o = vh[0] - Pq; plain(o, s[7], mo, 1.0, 1.1, up_, 1.2, Pq); riff(o, s[7], mo, .12, -.2, 0, None, up_, Pq); riff(o, s[7], mo, .09, .3, 12, mar, up_, Pq); fest(o, vh[4], mo, .45, up_, Pq, .8, .5); roll(B["flood"], mo, .03, .09, 1.0)
    scene("max", s[7], mo - .1, mx_, .02, .2, "terrace", .02)
    scene("more", mo, s[8] - .1, lambda: (fest(mo, mo, s[8]), M(I.cymbal(r_(), .8), mo, .05), [M(bell(m, .3), mo + 2 + 1.1 * k, .05, .7 * (-1) ** k) for k, m in enumerate((98, 95, 91, 93, 90, 86, 88, 86, 83, 81, 79)) if mo + 3 + 1.1 * k < s[8]]), .02, .5, "land", .02)
    # ============ so why BLUE: polite again; behind every flap a glimpse of the festival ============
    scene("why", s[8], s[9] - .1, lambda: (plain(s[8], s[8], s[9], .9), riff(s[8], s[8], s[9], .15), riff(s[8], s[8], s[9], .045, -.4, -12)), .02, .4, "terrace", .03)
    scene("glimpse", B["flapA"], B["hide"] + 1, lambda: fest(B["flapA"], B["flapA"], B["hide"] + 1, 1), .3, .5, "terrace", .02, [(0, 500), (.3, 900), (.75, 2600), (1, 500)])
    # ============ THE EYE OFFICE: dull ============
    def eye():
        k = 0
        while s[9] + k * P < s[10] - .5:
            f = s[9] + k * P; M(lp(G.stamp(r_()), 900), f, .24, (-.4, 0, .4)[k % 3]); M(I.pizz((43, 38, 43, 42)[k % 4], r_(), .2), f, .13); M(I.woodbox(50, r_(), .2), f + P / 2, .045, (.4, -.4)[k % 2]) if f + P / 2 < s[10] - 1 else None
            [M(og(m, F(P * .3), .3), f + P / 2, .026, x) for m, x in ((55, -.4), (58, .4)) if f + P / 2 < s[10] - 1]
            M(G.deskbell(r_(), .5), f + P / 2, .035, .5) if k % 4 == 1 and f + P / 2 < s[10] - 1 else None; k += 1
    scene("eye", s[9], s[10] - .1, eye, .05, .4, "box", .04)
    # ============ THE CHIEF: he thinks ... BLUE ============
    st, a11 = B["stamp"], s[11]
    def think():
        for k in range(12):
            f = s[10] + k * P / 2
            if f < st - 2: M(I.pizz((43, 50, 44, 51, 45, 52, 46, 53)[k % 8], r_(), .2), f, .15 + .008 * k, .2 * (-1) ** k); M(I.rim(r_()), f, .03, .4)
        [M(I.timp(38, r_(), .25), f, .03 + .12 * (f - B["crouch"]) / (st - B["crouch"])) for f in np.arange(B["crouch"], st - 1, 1.3)]
    scene("think", s[10], st - .1, think, .05, .2, "box", .02)
    scene("square", st + 1, a11 - .1, lambda: (riff(st + 1, st + 1, a11, .14, 0, -12, lambda m, d: I.toybrass(m, r_(), min(d, F(4))), leg=.6), riff(st + 1, st + 1, a11, .10, 0, -24, lambda m, d: I.horn(m, r_(), min(d, F(4))), leg=.6), plain(st + 1, st + 1, a11, .9, 1.2, chords=.6)), .1, .4, "terrace", .03)      # the riff, square and pompous
    # ============ UP THROUGH THE BLUE ... THE PARTY ... the same party behind a door ============
    pa, a13, cl, cd_ = B["party"], s[13], B["close"], B["closed"]; L_ = pa - a11; th = B["through"]
    scene("rise", a11, pa - .1, lambda: (fest(pa - 8 * P, a11, pa, .8), roll(a11 + 4, pa, .02, .13), harp((62, 66, 69, 74, 78, 81, 86, 90), pa - 7, pa, .06), M(og(62, F(L_), .9) * np.linspace(.1, 1, ns(F(L_))), a11, .05)), .1, .15, "hall", .02, [(0, 350), ((th - a11 - 1) / L_, 900), ((th - a11 + 1) / L_, 5000), (1, 12000)])
    def party(): fest(pa, pa, a13, 1); M(I.cymbal(r_(), 1.0), pa, .06); M(I.timp(43, r_(), .7), pa, .26); harp((67, 71, 74, 79, 83, 86, 91, 95, 98), pa, pa + 7, .05); M(I.cymbal(r_(), .7), B["day"] + 10, .04); [M(fb(m, F(a13 - pa) * .95), pa, .030, x) for m, x in ((55, -.5), (62, .5), (71, 0))]
    scene("party", pa, a13 - .1, party, .02, .3, "land", .04)
    L13 = cd_ - a13
    scene("door", a13, cd_, lambda: fest(pa, a13, cd_, 1), .1, .5, "terrace", .03, [(0, 1300), (.12, 1100), ((cl - a13) / L13, 800), (1, 230)])
    # ============ THE LAST LAUGH: polite again, a flash through the flap, straight into frame 0 ============
    a14 = s[14]; fo, ins, o8 = B["flapOpen"], B["inside"], TOTAL - 8 * P
    scene("last", a14, TOTAL - .02, lambda: (plain(o8, a14, TOTAL, .9), riff(o8, a14, TOTAL, .17), riff(o8, a14, TOTAL, .05, -.4, -12)), .3, .06, "terrace", .01)
    zz = TOTAL + B["shut"] + 2.5; L14 = zz - fo      # the flap stays open over the seam until it falls shut in the hook: the festival leaks out of it, very softly
    scene("leak", fo, zz, lambda: (fest(o8, fo, TOTAL, 1), fest(TOTAL, TOTAL, zz, 1)), .4, .4, "terrace", .01, [(0, 600), (4 / L14, 5000), ((ins - fo - 4) / L14, 5000), ((ins - fo) / L14, 450), (1, 350)])
    x = BUS["leak"]; fr = (np.arange(N) / SPF - fo) % TOTAL + fo; x *= np.interp(fr, [ins - 3, ins, zz], [1, .30, .22])
    return BUS
