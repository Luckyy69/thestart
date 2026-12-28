# The music of "You buy a yellow HAT and suddenly EVERYONE has one": A PROUD CITY STRUT. G, 165 steps a minute, swung: a walking plucked bass, soft brushes, an accordion from a synth, a small bamboo lead.
#   THE HAT = three proud notes (HAT). In the opening bars it is already hidden, very softly, in five small instruments (scene "hidden") = the five hats in the shade.
#   EVERYONE: the same three notes answer from left, right, near and far in ten small instruments (CROWD) . COPYING: the motif sneaks, and a second one sneaks behind it, one step late . ALWAYS: the opening itself runs backwards like a tape; then the five hidden ones, one by one (they sit on the picture's lights, see build.py)
#   THE BOUNCER = two heavy low dry notes (BOSS) and a tiny shaker . OVERFLOW: all ten pile up into one burst, then a breath of nothing . the shop . VIP: a small glamorous fanfare made of the motif . SCREAMS: drum steps that get quicker from hat to hat
#   THE WORLD DID NOT CHANGE: the opening, sample for sample . THE BOUNCER DID: BOSS and HAT at the same time, in one warm chord . last laugh: the motif with one new silly note (SILLY); the otter's two flat notes (OTTER, build.py) . straight into frame 0.
# THE GRID: 654 frames = 60 steps of 10.9 frames; every scene starts on its own beat of the picture, re-read on every build. Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
HAT = [(0, 74), (.67, 76), (1, 83)]                       # THE YELLOW HAT, (beat, midi): two quick steps up and a proud leap
TH = HAT + [(2, 81), (2.67, 83), (3, 79), (3.67, 78), (4, 72), (4.67, 74), (5, 81), (6, 76), (6.67, 81), (7, 78)]      # THE STRUT
CH = [(59, 62, 67), (59, 62, 67), (55, 59, 64), (55, 59, 62), (57, 60, 64), (57, 60, 67), (57, 60, 66), (57, 62, 66)]
WALK = (43, 47, 52, 50, 45, 48, 50, 42)                    # the walking bass, one note a step
BOSS = (47, 40); OTTER = (55, 53); SILLY = 87; STAB = (52, 55, 59, 62, 67)
FAN = [(0, 74), (.33, 76), (.67, 83), (1, 79), (1.33, 81), (1.67, 86)]
TUNES = {"strut": TH + [(8 + q, m) for q, m in TH[:6]], "fanfare": FAN, "bouncer": [(0, 47), (1, 40), (2, 47), (3, 40)], "otter": [(0, 55), (1, 53), (2, 55), (3, 53)], "last laugh": HAT + [(1.5, SILLY)], "copycat": [(0, 74), (1, 76), (2, 83), (3, 72), (4, 74), (5, 81)]}
SMALL = [("toy piano", lambda m, r, d: I.toypiano(m, r, d)), ("music box", lambda m, r, d: I.mbox(m, r, d)), ("pizzicato", lambda m, r, d: I.pizz(m, r, d)), ("celesta", lambda m, r, d: I.celesta(m, r, d)), ("marimba", lambda m, r, d: I.marimba(m, r, d)),
         ("muted brass", lambda m, r, d: I.mutebrass(m, r, d)), ("accordion", lambda m, r, d: I.accordion(m, r, d)), ("bamboo", lambda m, r, d: I.panflute(m, r, d)), ("xylophone", lambda m, r, d: I.xylo(m, r, d)), ("ukulele", lambda m, r, d: I.uke(m, r, d))]
CROWD = [(0, -.95, 0, 0), (9, -.8, -12, 1), (1, .95, 0, 0), (6, .8, -12, 1), (5, -.95, -12, 0), (8, -.8, 12, 1), (2, .95, 0, 0), (7, .8, 0, 1), (4, -.9, -12, 1), (3, 0, 12, 0)]      # (instrument, where, octave, near = 0 / far = 1)
def small(i, r, step=2.0, tr=0, d=.3):
    """the hat motif, tiny and quick, in small instrument i; step = frames between its notes"""
    x = np.zeros(ns(F(3 * step) + d))
    for k, (_, m) in enumerate(HAT): y = nrm(SMALL[i][1](m + tr, r, d if k == 2 else F(step) + .06)); a = ns(F(k * step)); x[a:a + len(y)] += (.75, .75, 1)[k] * y[:len(x) - a]
    return nrm(x)
def screamsteps(C):
    """-> frames of the drum steps from the first hat found to the last: quicker and quicker"""
    a, z = float(C["beats"]["spot1"]), float(C["beats"]["alarm"][-1]); f, o = a, []
    while f < z - 1.2: o.append(round(f, 3)); f += float(np.interp((f - a) / (z - a), [0, 1], [5.45, 1.6]))
    return o

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.5, hidden=-29, crowd=-14.5, sneak=-20, copycat=-22, tape=-18, always=-21, club=-17.5, chute=-17, chain=-17, swell=-17.5, burst=-11.5, store=-18.5, carpet=-18, vip=-13.5, walk=-16.5, alarm=-16, after=-21, turn=-18.5, did=-9.5, early=-26, laugh=-20, pickup=-18)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P, T_ = C["beats"], C["words"], C["total"], C["beatP"], C["frames"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"carpet": (make_ir(.35, 919, hf=1.1), .08), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "ice": (make_ir(2.4, 933, hf=1.3, pre=.03), .24), "box": (make_ir(.28, 913, hf=1.3), .10), "street": (make_ir(1.1, 939, hf=1.0, pre=.02, early=((.06, .4, -.6), (.10, .3, .6))), .12), "dry": (None, 0)}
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
    ub = lambda m, d=.3: I.ubass(m, r_(), d); ac = lambda m, d, br=.8: I.accordion(m, r_(), d, br); sw = P * .667; s = {q["id"]: q["a"] for q in C["shots"]}
    flu = lambda m, d: I.panflute(m, r_(), max(d, .12)); bell = lambda m, d=.5: add(nrm(I.celesta(m, r_(), d)), .5 * nrm(I.glock(m, r_(), d)))
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    harp = lambda ms, a, z, g=.05: [M(I.harp(m, r_(), .4), a + (z - a) * i / len(ms), g, .5 - i / len(ms)) for i, m in enumerate(ms)]
    def strut(a, z, g=1.0, k0=0, big=0.0, ch=1.0):      # THE STRUT: a bass note on every step, the brush drawn on 1 and 3 and tapped on 2 and 4, the accordion always a little late
        k = 0
        while a + k * P < z - .5:
            f = a + k * P; h = f + sw; j = (k + k0) % 8; lo = WALK[j]
            M(ub(lo, .32), f, .26 * g); M(I.dbass(lo, r_(), .25), f, .07 * g); M(ub(lo + (0 if k % 2 else 12), .13), h, .07 * g) if h < z - .5 and j % 2 else None
            M(I.swish(r_(), .16) if j % 2 == 0 else I.brush(r_(), .12), f, (.045 if j % 2 == 0 else .085) * g, .25 * (-1) ** k); M(I.kick(r_(), .2), f, .07 * g) if j % 2 == 0 else None
            if h < z - .5: M(I.brush(r_(), .08), h, .05 * g, .3); M(I.rim(r_()), h, .014 * g, .45); [M(ac(m, F(P * .27)), h, .055 * g * ch, p) for m, p in zip(CH[j], (-.55, .1, .55))]
            if j % 2: [M(ac(m, F(P * .20)), f, .034 * g * ch, p) for m, p in zip(CH[j], (.5, -.1, -.5))]
            if big: [M(I.majestic(m, r_(), F(P * .8)), f, .05 * big * g, p) for m, p in zip(CH[j], (-.6, .6, 0))]
            k += 1
    def line(a, z, g, p, v, tr=0, b0=0.0, tune=TH):
        for (q, m), nx in zip(tune, [q for q, _ in tune[1:]] + [8]):
            f = a + (q - b0) * P
            if b0 <= q and f < z - 1: M(v(m + tr, F(min((nx - q) * P * .92, z - f))), f, g, p)
    tiny = lambda m, d: add(nrm(I.pizz(m, r_(), min(d, .4))), .35 * nrm(I.celesta(m, r_(), min(d, .5))))
    def club(a, z, g=1.0, slow=2, shk=1.0):      # THE BOUNCER: two heavy low dry notes, a tiny shaker
        k = 0
        while a + k * P < z - .5:
            f = a + k * P; m = BOSS[(k // max(1, slow // 2)) % 2]
            M(I.oom(m, r_(), .30), f, .24 * g); M(I.timp(m, r_(), .4), f, .16 * g); M(I.pizz(m + 12, r_(), .22), f, .09 * g); M(I.lowbrass(m + 12, r_(), .22, .6), f, .05 * g)
            for q in (0, .33, .67): M(I.shaker(r_()), f + q * P, (.030, .016, .030)[int(q * 3)] * g * shk, .4) if f + q * P < z - .5 else None
            M(I.rim(r_()), f + sw, .03 * g, -.4) if f + sw < z - .5 else None; k += 1
    BR = s[10] - 5.5      # the breath after the burst
    # ============ the opening (the world scene plays it again, sample for sample) ============
    at_, ev, a3 = B["allTurn"], B["everyone"], s[3]
    scene("hook", 0, at_, lambda: (strut(0, at_), line(0, at_, .115, .15, flu), line(0, at_, .045, -.3, tiny), line(0, at_, .028, -.2, lambda m, d: ac(m, d), -12)), .02, .4, "carpet", .02)
    scene("hidden", 0, at_, lambda: [M(small(i, r_(), 1.8, 0, .25), 8 + 8 * i, .1, (-.7, .7, -.35, .45, 0)[i]) for i in range(5)], .02, .4, "hall", .02)
    # ============ EVERYONE: ten small ones answer from everywhere ============
    def crowd():
        for m, p in ((55, -.4), (59, .4), (62, -.6), (67, .6), (74, 0), (76, .2), (83, -.2)): M(I.toybrass(m, r_(), F(3)), ev, .04, p)
        L_ = a3 - ev - 6
        for k, (i, p, tr, far) in enumerate(CROWD):
            x = small(i, r_(), 1.8, tr, .26); x = lp(x, 2600) if far else x; M(x, ev + 1 + L_ * k / 10, .10 if not far else .075, p)
        for k in range(3): f = ev + k * P; (M(ub((43, 50, 43)[k], .3), f, .12), M(I.brush(r_()), f, .04, .2)) if f < a3 - 1 else None
    scene("crowd", ev, a3 - .1, crowd, .02, .5, "street", .04)
    # ============ COPYING: it sneaks, and something sneaks behind it, one step late ============
    nop = B["nope"]; SN = [(0, 62), (.5, 64), (1, 71), (2, 60), (2.5, 62), (3, 69)]
    scene("sneak", a3, nop - .3, lambda: ([M(tiny(m, .3), a3 + 1 + q * P, .13, -.45) for q, m in SN if a3 + 1 + q * P < nop - 2], [(M(I.pizz(m, r_(), .25), a3 + 1 + k * P, .15), M(I.brush(r_()), a3 + 1 + k * P + sw, .04, .3)) for k, m in enumerate((40, 43, 45, 42)) if a3 + 1 + k * P < nop - 4]), .02, .3, "box", .03)
    scene("copycat", a3 + P * .97, nop - .3, lambda: [M(I.clarinet(m, r_(), .18), a3 + 1 + (q + 1) * P, .09, .55) for q, m in SN if a3 + 1 + (q + 1) * P < nop - 2], .02, .3, "box", .03)
    # ============ ALWAYS THERE: the tape runs back ============
    rw, a4, a5, a6 = B["rewind"], s[4], s[5], s[6]; l0 = C["rewind"]["hatsLightUp"][0]["f"]; rz = l0 + 3
    def tape():
        src = lp((BUS["hook"] + BUS["hidden"])[:, :ns(F(at_ - 1))], 5200); n = ns(F(rz - rw)); u = np.linspace(0, 1, n); v = np.interp(u, [0, .25, .7, 1], [1.2, 3.4, 3.4, .5]); pos = src.shape[1] - 1 - np.cumsum(v / v.sum()) * (src.shape[1] - 2); y = np.stack([np.interp(pos, np.arange(src.shape[1]), c) for c in src])
        buf[0][:, :n] += y * np.interp(u, [0, .75, 1], [1, .9, 0])
    scene("tape", rw, rz, tape, .1, .6, "dry", .02)
    scene("early", l0, a5 - .1, lambda: pads((55, 62, 66), l0, a5, .03, .4, .25), 1, .6, "hall", .05)
    scene("always", a5, a6 - .1, lambda: (pads((52, 59, 62, 67), a5, a6, .035, .5, .12), [M(I.vibes(m, r_(), .7, .6), a5 + 1 + q * P, .12, .15) for q, m in HAT], [M(ub(m, .4), a5 + k * P, .13) for k, m in enumerate((40, 43, 45)) if a5 + k * P < a6 - 3]), .1, .6, "hall", .08)
    # ============ THE HEAD CLUB ============
    a7, a8, a9, st, or_, bu = s[7], s[8], s[9], B["stuffed"], s[9], B["burst"]
    scene("club", a6, a7 - .1, lambda: club(a6, a7), .05, .3, "box", .02)
    scene("chute", a7, a8 - .1, lambda: (club(a7, a8, 1, 2, 1.4), [M(tiny(m, .16), a7 + k * P / 2, .07, .4 * (-1) ** k) for k, m in enumerate((76, 74, 71, 69, 67)) if a7 + k * P / 2 < a8 - 1]), .02, .3, "box", .02)
    def chain():
        k = 0; f = float(a8)
        while f < st - .5: M(I.oom(BOSS[k % 2], r_(), .16), f, .2); M(I.pizz(BOSS[k % 2] + 12, r_(), .14), f, .09); M(I.shaker(r_()), f + 1.8, .03, .4); M(I.shaker(r_()), f + 3.6, .03, -.4); M(tiny((71, 74, 76, 78, 79, 81, 83)[k % 7], .14), f + 2.7, .06, .5 * (-1) ** k); f += B["chainStep"]; k += 1
        [M(ac(m, F(a9 - st), .6), st, .05, p) for m, p in ((52, -.4), (58, .4), (64, 0))]
    scene("chain", a8, a9 - .1, chain, .02, .3, "box", .02)
    def swell():      # one small instrument after the other joins, closer and closer, higher and higher
        n = 14
        for k in range(n): u = k / n; f = a9 + (bu - a9 - 2.5) * u ** .75; M(small(CROWD[k % 10][0], r_(), 1.2, (-12, -12, 0, 0, 0, 0, 12)[min(6, k // 2)], .14), f, .05 + .05 * u, CROWD[k % 10][1])
        [M(ac(m, F(bu - a9), .9) * np.linspace(.15, 1, ns(F(bu - a9))), a9, .05, p) for m, p in ((50, 0), (57, -.5), (60, .5), (66, .2))]; [M(I.timp(38, r_(), .25), a9 + k * 1.8, .03 + .10 * (k * 1.8 / (bu - a9)) ** 1.6) for k in range(int((bu - a9) / 1.8))]
    scene("swell", a9, bu - .1, swell, .05, .1, "carpet", .01)
    def burst():      # EVERYTHING AT ONCE
        [M(I.majestic(m, r_(), F(15)), bu, .07, p) for m, p in ((43, 0), (55, -.4), (59, .4), (62, -.6), (67, .6), (74, .2), (79, -.2))]; M(I.timp(43, r_(), .7), bu, .2); M(I.cymbal(r_(), .9), bu, .05)
        for k in range(20): f = bu + (BR - bu - 5) * (k / 20) ** 1.15; M(small(CROWD[k % 10][0], r_(), 1.3, CROWD[k % 10][2], .2), f, .09 * (1 - .6 * k / 20), CROWD[(k * 3) % 10][1])
        harp((91, 88, 86, 83, 79, 76, 74, 71, 67, 64, 62, 59), bu + 4, BR - 2, .05); [M(ub(43, .4), bu + k * P, .18) for k in range(2)]
    scene("burst", bu, BR, burst, .02, .5, "street", .01)
    # ============ something new ============
    a10, a11, a12, a13, ln = s[10], s[11], s[12], s[13], B["lands"]
    def store():
        [M(I.pizz(m, r_(), .2), a10 + k * P / 2, .11, .3 * (-1) ** k) for k, m in enumerate((55, 59, 57, 60, 59)) if a10 + k * P / 2 < ln - 2]; pads((55, 60, 64), a10, ln, .025, .4, .15); harp((67, 69, 72, 74, 76, 79, 81), B["leap"], ln, .05); strut(ln, a11, .8, 0); line(ln, a11, .10, .1, flu); line(ln, a11, .05, -.2, tiny)
    scene("store", a10, a11 - .1, store, .05, .3, "carpet", .02)
    scene("carpet", a11, a12 - .1, lambda: (strut(a11, a12, .9, 4), line(a11, a12, .09, .2, lambda m, d: I.mutebrass(m, r_(), d), 0, 4), line(a11, a12, .05, -.2, tiny, 0, 4)), .02, .3, "carpet", .02)
    vi = B["boardIn"]
    def vip():
        n = int((vi - a12) / 1.4); [M(I.march_snare(r_()), a12 + k * 1.4, .02 + .05 * k / n, .2) for k in range(n)]; pads((57, 60, 66), a12, vi, .03, .5, .05)
        for (q, m), nx in zip(FAN, [q for q, _ in FAN[1:]] + [2.6]):
            f = vi + q * P * .75; d = F(min((nx - q) * P * .75, a13 - f))
            if f < a13 - 1: M(I.toybrass(m - 12, r_(), d), f, .13, -.2); M(I.toybrass({74: 59, 76: 60, 83: 67, 79: 62, 81: 66}.get(m, 71), r_(), d), f, .08, .4); M(bell(m, .5), f, .05, .1)
        [M(I.majestic(m, r_(), F(a13 - vi)), vi, .045, p) for m, p in ((43, 0), (55, -.5), (62, .5))]; M(I.timp(43, r_(), .5), vi, .16); harp((67, 71, 74, 79, 83, 86, 91), vi + 1, vi + 8, .04); [M(ub(m, .3), vi + k * P, .16) for k, m in enumerate((43, 38, 43)) if vi + k * P < a13 - 2]
    scene("vip", a12, a13 - .1, vip, .05, .4, "hall", .05)
    # ============ SCREAMS: the drum steps get quicker from hat to hat ============
    a14, a15, s1, al = s[14], s[15], B["spot1"], B["alarm"][-1]; SS = screamsteps(C)
    def steps(a, z):
        for k, f in enumerate(SS):
            if a <= f < z - .4: u = (f - s1) / (al - s1); M(I.hand(r_(), 50 + 10 * u), f, .10 + .06 * u, .3 * (-1) ** k); M(I.pizz((52, 55, 59, 62, 64, 67, 71, 74)[int(u * 7.99)], r_(), .14), f, .10); M(I.brush(r_(), .06), f, .04, -.3)
    scene("walk", a13, a14 - .1, lambda: (strut(a13, s1, .9, 0), line(a13, s1, .11, .1, flu), steps(a13, a14), [M(ub(40, .3), s1 + k * P, .17) for k in range(2) if s1 + k * P < a14 - 1]), .02, .2, "carpet", .02)
    scene("alarm", a14, al - .1, lambda: (steps(a14, al), club(a14, al, .7), [M(ac(m, F(al - a14), .9) * np.linspace(.2, 1, ns(F(al - a14))), a14, .04, p) for m, p in ((59, -.5), (62, .5), (66, 0))]), .02, .15, "box", .01)
    scene("after", al, a15 - .05, lambda: harp((86, 83, 79, 76, 74, 71, 67, 62), al + 2, a15 - 1, .06), .1, .5, "box", .01)
    # ============ the world did not change = the opening again, to the sample ============
    a16, a17, a18, tu, dd = s[16], s[17], s[18], B["turn"], B["did"]; W_ = ns(F(min(at_, a16 - a15) - .6)); fz = np.interp(np.arange(W_), [0, W_ - ns(.04), W_ - 1], [1, 1, 0])
    BUS["world"] = np.zeros((2, N)); BUS["world"][:, ns(F(a15)):ns(F(a15)) + W_] = (BUS["hook"] + BUS["hidden"])[:, :W_] * fz
    # ============ YOUR BOUNCER DID ============
    def turn():
        club(a16, dd, .8, 2, .8); [M(ac(m, F(dd - tu), .8) * np.linspace(.2, 1, ns(F(dd - tu))), tu, .045, p) for m, p in ((57, -.5), (60, .5), (66, 0))]; harp((62, 64, 66, 69, 72, 74, 76, 78), tu + 8, dd, .04)
    scene("turn", a16, dd - .1, turn, .05, .15, "box", .01)
    def did():      # his two notes below, the hat above: one warm chord
        z = a17; [(M(I.majestic(m, r_(), F(P * .95)), dd + k * P, .10), M(I.oom(m, r_(), .4), dd + k * P, .22), M(I.timp(m, r_(), .6), dd + k * P, .18), M(ub(m, .5), dd + k * P, .14)) for k, m in enumerate(BOSS) if dd + k * P < z - 2]
        [M(I.majestic(m, r_(), F(min(z - dd, 2 * P))), dd, .05, p) for m, p in ((55, -.5), (59, .5), (62, -.3), (67, .3))]
        for (q, m), nx in zip(HAT, (.67, 1, 2)): f = dd + q * P; d = F(min((nx - q) * P, z - f)); M(I.majestic(m, r_(), d), f, .15, .1); M(I.section(m, r_(), d, .02, .1, .8), f, .07, -.4); M(bell(m, .6), f, .06, .3); M(flu(m, d), f, .05, -.2)
        harp((67, 71, 74, 79, 83, 86, 91, 95), dd, dd + 8, .04); M(I.cymbal(r_(), .8), dd, .035)
    scene("did", dd, a17 - .1, did, .02, .5, "street", .04)
    # ============ THE LAST LAUGH, and he struts again ============
    bw, ot = B["bow"], B["otterFaces"]
    def laugh():
        for (q, m), nx in zip(HAT + [(1.33, SILLY)], (2, 4, 6, 9)): f = a17 + q * 5.4; M(flu(m, F(3 if m != SILLY else 4)), f, .12, -.3); M(tiny(m, .2), f, .08, -.3)
        M(I.lead(SILLY - 12, r_(), F(3.2), .7), a17 + 1.33 * 5.4, .08, -.3); M(I.pizz(43, r_(), .25), a17, .15); M(I.pizz(50, r_(), .25), a17 + P / 2, .12); [M(I.pizz(m, r_(), .2), ot + q, .10) for q, m in ((0, 43), (4.5, 41))]
    scene("laugh", a17, a18 - .1, laugh, .02, .3, "box", .03)
    def pickup():
        k0 = int((TOTAL - a18) / P) + 1; strut(TOTAL - k0 * P, TOTAL, .8, 8 - k0); [M(ub(m, .16), TOTAL - q * P, .18) for q, m in ((.67, 38), (.33, 42))]; [M(tiny(m, .16), TOTAL - q * P, .09, .2) for q, m in ((.67, 71), (.33, 72))]; [M(ac(m, F(P * .28)), TOTAL - q * P, .035, -.3) for q, m in ((.67, 60), (.33, 66))]
    scene("pickup", a18, TOTAL - .05, pickup, .2, .15, "carpet", .01)
    return BUS
