# The music of "All of humanity fits in a SUGAR cube": A COUNTRY FAIR IN LOW SUN. F major, 171 beats a minute (64 beats of 10.5 frames), straight oom-pah: a round tuba, a small guitar and an accordion on the off-beats, hand drum, wood; the tune is an accordion with a harp behind it.
#   THE CUBE'S MOTIF: five notes (one for every row of windows). Whatever happens to humanity happens to the band:
#   the hook: motif and groove from the very first sample, then player after player joins in: a crowd to the horizon . SUCK: the whole band is drawn into one rising spiral . the lid shuts: the same tune, tiny, from INSIDE THE BOX
#   atoms: the fair again, on square wood . DOORS: eight players; every door that opens takes one of them away . EMPTY: nobody plays . STADIUM: four steps of brass in a gigantic place . DIVE: a harp falls all the way down . PEA: one tiny music box
#   the rest: an empty arena, two lost notes . THE SQUEEZE: the five notes again and again, every push shorter and higher, until SLAM . EVERYBODY: one big chord, and the whole band . the tiny cube on tiptoe . PYRAMIDS: eight steps up, one for every row
#   EMPTY inside: a felt piano in the blue evening, the pea's music box answers . relax: the sun and the fair come back . SCIENCE: five rows of windows light up = the five notes of the motif . the last laugh: on tiptoe, a very small fanfare, straight into frame 0.
# Every scene has its own random seed and loudness (LEVEL) and is cached under a key made of this source and its frames; every time is read live from the picture.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
MOT = (72, 77, 74, 81, 84)                                 # THE CUBE: five notes
PEAM = (84, 84, 89)                                        # THE PEA: three tiny proud ones
TH = [(0, 77), (.5, 81), (1, 79), (1.5, 72), (2, 74), (3, 82), (3.5, 81), (4, 77), (4.5, 76), (5, 81), (6, 79), (6.5, 74), (7, 76)]      # THE FAIR'S TUNE, (beat, midi)
CH = [(41, (57, 60, 65)), (46, (58, 62, 65)), (38, (57, 62, 65)), (36, (55, 60, 64))]      # two beats each: bass, chord
PUSHUP = (0, 3, 5, 8, 12)                                  # THE SQUEEZE: how much higher every push answers
TIERS = ((53, 57, 60, 65), (58, 62, 65, 70), (60, 64, 67, 72), (65, 69, 72, 77)); TIERB = (41, 46, 48, 41)      # THE STADIUM: four steps
STEPS = (65, 67, 69, 70, 72, 74, 76, 77)                   # THE PYRAMIDS: eight steps
LAYERS = ("shaker", "wood", "counter", "guitar", "hand", "tune", "squeeze", "oom")      # THE DOORS: the players, in the order in which they are gone
TUNES = {"fair": TH + [(8 + q, m) for q, m in TH[:4]], "motif": [(i, m) for i, m in enumerate(MOT + MOT)], "pea": [(i, m) for i, m in enumerate(PEAM)], "steps": [(i, m) for i, m in enumerate((65, 72, 69, 74))]}

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-15.0, suck=-14.8, inside=-25, atoms=-16.5, doors=-15.5, nobody=-36, stadium=-14.5, dive=-19, pea=-22, lonely=-23, nothing=-35, press=-14.8, popped=-25, everybody=-14.2, tiny=-19.5, creep=-26, pyramids=-14.6, win=-15.5, blue=-21.5, blue2=-21.5, relax=-14.6, proud=-16.5, science=-14.2, laugh=-27, fanfare=-19, pickup=-17.5)

def times(C):
    """when the motif plays, and how: -> {name: [frames]} (also read by the checks of build.py)"""
    B, s, T = C["beats"], {q["id"]: q["a"] for q in C["shots"]}, {}
    run = lambda a, step, n=5: [a + step * i for i in range(n)]
    T["hook"] = run(0, B["land0"] / 4)
    a, e = B["suck0"] - 1, B["suck1"]; n = 26; T["suck"] = [a + (e - a) * (1 - (1 - i / n) ** 1.7) for i in range(n + 1)]
    bl = C["squeeze"]["puffsUp"]; st_ = [s[12] + 1.5, *bl[:-1]]; T["press"] = [run(q, min(k, (z - q - .8) / 5)) for q, z, k in zip(st_, bl, (1.72, 1.58, 1.42, 1.24, 1.05))]
    T["windows"] = list(B["light21"]); T["steps"] = [f + 2 for f in B["rows"]]; T["tiers"] = [f + 5 for f in B["rise"]]; return T

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"fair": (make_ir(.5, 1063, hf=1.1), .09), "hall": (make_ir(1.7, 927, hf=.8, pre=.02), .16), "crystal": (make_ir(2.0, 933, hf=.8, pre=.02), .20), "arena": (make_ir(2.4, 1041, hf=.7, pre=.03), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        if not len(x): return
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="fair", tail=1.2, low=None, gain=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(frame, Hz)]: a filter that opens or shuts, gain = [(frame, factor)]
        low = low and [((q[0] - a) / (b - a), q[1]) for q in low]
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, gain, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if gain: x = x * np.interp(u + a, [q[0] for q in gain], [q[1] for q in gain])
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    T_ = times(C); s = {q["id"]: q["a"] for q in C["shots"]}
    hr = lambda m, d: I.harp(m, r_(), max(d, .35)); mr = lambda m, d: I.marimba(m, r_(), max(d, .3)); pz = lambda m, d: I.pizz(m, r_(), .25); ac = lambda m, d: I.accordion(m, r_(), max(d, .08), .9); mb = lambda m, d: I.mbox(m, r_(), max(d, .4)); gl = lambda m, d: I.glock(m, r_(), .4); cv = lambda m, d: I.color(m, r_(), max(d, .5)); tb = lambda m, d: I.toybrass(m, r_(), max(d, .09), .9)
    def ch(k): return CH[(k // 2) % 4]
    ALLP = lambda L, f: 1.0
    def groove(a, z, g=1.0, o=0.0, p_=P, tr=0, on=ALLP, k0=0):      # the oom-pah: on(player, frame) = how much of a player is there; o = where beat 0 lies
        n = int(np.ceil((a - o) / (p_ / 2) - .05))
        while o + n * p_ / 2 < z - .4:
            f = o + n * p_ / 2; k, i = (n // 2) + k0, n % 2; lo, c = ch(k); n += 1; q = lambda L: g * on(L, f)
            if i == 0:
                b_ = lo if k % 2 == 0 else lo + 7 if lo < 44 else lo - 5
                if q("oom") > 0: M(I.tuba(b_ + tr, r_(), F(p_ * .55)), f, .12 * q("oom")); M(I.ubass(b_ + tr, r_(), .3), f, .19 * q("oom")); M(I.kick(r_(), .2), f, .06 * q("oom"))
                if q("hand") > 0: M(I.hand(r_(), 45), f, .12 * q("hand"), .1)
            else:
                if q("guitar") > 0: [M(I.uke(m + tr, r_(), .3), f + .18 * j, .075 * q("guitar"), -.5 + .1 * j) for j, m in enumerate(c)]
                if q("squeeze") > 0: [M(ac(m + tr, F(p_ * .24)), f, .040 * q("squeeze"), .45) for m in c]
                if q("hand") > 0: M(I.hand(r_(), 60), f, .08 * q("hand"), -.2)
            if q("shaker") > 0: M(I.shaker(r_(), .06), f, (.014, .028)[i] * q("shaker"), .55)
            if q("wood") > 0 and (i or k % 4 == 3): M(I.woodblock((74, 79)[k % 2], r_()), f, .045 * q("wood"), -.6)
            if q("counter") > 0: M(mr(c[(k + i) % 3] + 12 + tr, .3), f, .055 * q("counter"), (-.35, .3)[i])
    def lead(a, z, g=.13, p=.12, tr=0, o=0.0, voice=None, p_=P, gk=lambda f: 1.0, art=.80, back=.45):      # the fair's tune on the same grid
        n = 0
        while o + n * 8 * p_ < z:
            for (q, m), nx in zip(TH, [q for q, _ in TH[1:]] + [8]):
                f = o + (n * 8 + q) * p_
                if a - .3 <= f < z - 1: M((voice or ac)(m + tr, F(min((nx - q) * p_ * art, z - f))), f, g * gk(f), p); (M(hr(m + tr, .4), f, back * g * gk(f), -p) if back else None)
            n += 1
    def mot(ts, voice=None, g=.12, p=0.0, tr=0, notes=MOT, grow=.06, spread=0.0): [M((voice or cv)(m + tr, .6 if i == len(notes) - 1 else .3), f, g * (1 + grow * i), p + spread * (i / 2 - 1)) for i, (f, m) in enumerate(zip(ts, notes))]
    pads = lambda ms, f0, f1, g, bri=.6, a=.08: [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def bloom(f, d, g=1.0, tr=0, ms=(57, 60, 65, 69, 72, 77, 81), lo=29): [M(I.harp(m + tr, r_(), 1.2), f + .12 * i, .10 * g, (-1) ** i * .6) for i, m in enumerate(ms)]; [M(I.horn(m + tr, r_(), F(d), .7), f, .055 * g, (-1) ** i * .5) for i, m in enumerate(ms[:5])]; [M(I.accordion(m + tr, r_(), F(d)), f, .030 * g, (-1) ** i * -.4) for i, m in enumerate(ms[1:5])]; M(I.warmbass(lo + 12 + tr, r_(), F(d)), f, .24 * g); M(I.timp(lo + 12 + tr, r_(), .7), f, .16 * g); M(I.taiko(r_(), 40, .5, .5), f, .12 * g)      # one warm chord of the whole band
    roll = lambda a, z, m=45, g=.05, n=None: [M(I.hand(r_(), m + k), a + (z - a) * k / n_, g * (1 + 1.2 * k / n_), .3 * (-1) ** k) for n_ in [n or max(2, int((z - a) / 1.3))] for k in range(n_)]
    # ============ THE HOOK: motif and groove from the first sample; at the swing to the crowd player after player joins in ============
    p0, p1 = B["pan0"], B["pan1"]
    def hook():
        groove(0, s[2]); mot(T_["hook"], g=.19); lead(P, s[2], .13, o=P); W = B["wave"]
        for k, (f0, v, p, tr, g) in enumerate(((p0, tb, -.6, -12, .055), (p1, gl, .6, 0, .07), (W[0], tb, .75, 0, .05), (W[1], mr, -.8, 0, .10), (W[2], mb, .3, 12, .06))): lead(f0, s[2], g, p, tr, P, v, back=0)      # ... one more, one more, one more
        [M(I.stab(m, r_(), F(5), .8), p1, .05, (-1) ** i * .6) for i, m in enumerate((57, 60, 65, 69))]; M(I.timp(41, r_(), .5), p1, .15)
    scene("hook", 0, s[2] - .02, hook, .02, .1, tail=.01, gain=[(0, .72), (p0, .62), (p1, 1.15), (s[2], 1.3)])
    # ============ SUCK: the whole band goes round and up and into one small box ============
    def suck():
        t = T_["suck"]; sc = (53, 57, 60, 62, 65, 69, 72, 74, 77, 81, 84, 86, 89, 93, 96, 98); INS = (tb, mr, ac, gl, pz, hr, mb); n = len(t) - 1
        for i, f in enumerate(t[:-1]):
            u = i / n; m = sc[min(15, int(u * 11) + (0, 2, 1, 3)[i % 4])]; M(INS[i % 7](m, .12), f, .12 * (1 - .25 * u), .4 + (.85 - .75 * u) * (-1) ** (i // 2)); M(pz(m - 12, .1), f, .07, -.3 + .7 * u)
        M(I.trem(65, r_(), F(t[-1] - t[0]), 15), t[0], .03, -.4); M(I.trem(69, r_(), F(t[-1] - t[0]), 15), t[0], .03, .6); M(I.warmbass(41, r_(), F(8)), t[0], .18); M(I.warmbass(43, r_(), F(8)), t[0] + 9, .18); M(I.warmbass(48, r_(), F(9)), t[0] + 18, .18); roll(t[0], t[-1], 45, .03)
    scene("suck", s[2], B["lid"] - .3, suck, .05, .3, tail=.02)
    scene("inside", B["lid"] + 1, s[4] - .02, lambda: (lead(B["lid"] + 1, s[4], .12, .3, 12, B["lid"] + 2, mb, back=0), [M(pz((77, 84)[k % 2], .1), B["lid"] + 2 + k * P / 2, .06, .3) for k in range(3)]), .2, .3, tail=.02)      # the same tune, from inside the box
    # ============ ATOMS: the fair on square wood ============
    b0, b1 = B["boxes0"], B["boxes1"]
    scene("atoms", s[4], s[5] - .02, lambda: (groove(s[4], s[5], .9, s[4], on=lambda L, f: {"squeeze": 0, "guitar": .6, "counter": 1.6}.get(L, 1)), lead(s[4], s[5], .15, .1, -12, s[4], mr, back=.2)), .05, .2, tail=.02)
    # ============ THE DOORS: eight players; every open door takes one of them away ============
    D = B["doors"]
    def doors():
        gone = {L: D[i] + 1.5 for i, L in enumerate(LAYERS)}; on = lambda L, f: (np.interp(f, [D[3], D[6]], [1, .6]) if L == "oom" else 1.0) if f < gone[L] else 0.0
        groove(s[5], D[-1] + 1.5, 1.0, s[5], on=on); lead(s[5], gone["tune"], .15, o=s[5]); mot([s[5] + k for k in range(5)], hr, .05)
    scene("doors", s[5], D[-1] + 5, doors, .05, 2.5, tail=.05)
    scene("nobody", s[6] + 1, s[7] - .02, lambda: pads((53, 60), s[6] + 1, s[7], .05, .3, .2), 1.5, 1.5, "dry", .02)
    # ============ THE STADIUM: four steps of brass in a gigantic place ============
    tr_ = T_["tiers"]; L_ = B["lights"]
    def stadium():
        pads((41, 53, 60), s[7], tr_[0], .06, .4); [roll(q, z, 41 + 3 * i, .05) for i, (q, z) in enumerate(zip((s[7], *tr_[:-1]), tr_))]
        for i, (f, z) in enumerate(zip(tr_, [*tr_[1:], s[8]])):
            z = max(z, f + 1.5)
            g = (.7, .85, 1.0, 1.35)[i]; [M(I.horn(m, r_(), F(z - f) * .92, .8), f, .07 * g, (-1) ** j * .55) for j, m in enumerate(TIERS[i])]; [M(I.majestic(m, r_(), F(z - f) * .9), f, .05 * g, (-1) ** j * -.4) for j, m in enumerate(TIERS[i][1:])]; M(I.warmbass(TIERB[i], r_(), F(z - f) * .9), f, .2 * g); M(I.timp(TIERB[i], r_(), .6), f, .17 * g)
        [M(I.harp(m, r_(), 1.0), L_ + k * 1.1, .07, (-1) ** k * .7) for k, m in enumerate((77, 81, 84, 89, 93, 96))]
    scene("stadium", s[7], s[8] - .02, stadium, .1, .5, "arena", .06)
    # ============ THE DIVE, THE PEA ============
    d0, d1 = B["dive0"], B["dive1"]; fall_ = (96, 93, 89, 86, 84, 81, 77, 74, 72, 69, 65, 62, 60, 57, 53, 50, 48, 45, 41)
    scene("dive", s[8], s[9] - .5, lambda: ([M(hr(m, .6), d0 + (d1 - d0) * (k / 19) ** .8, .11, .6 * (-1) ** k * (1 - k / 19)) for k, m in enumerate(fall_)], pads((53, 60, 65, 69), s[8], s[9] - 3, .035, .5, .1), [M(I.hand(r_(), 57 - k), d0 + 3 + k * 3, .05) for k in range(6)]), .1, 1.5, "arena", .05)
    pf = B["pea"]; scene("pea", pf - .3, s[10] - .02, lambda: ([M(add(nrm(I.mbox(m, r_(), .6)), .5 * nrm(pz(m, .2))), pf + q, .14) for q, m in zip((0, 4, 7), PEAM)], [M(pz(m, .2), pf + 7 + 5.25 * k, .08, -.2) for k, m in enumerate((65, 72))]), .02, .4, "fair", .05)
    # ============ THE REST: an empty arena; NOTHING ============
    lk = B["looks10"]; scene("lonely", s[10], s[11] - .02, lambda: (pads((41, 48, 56), s[10], s[11], .05, .3, .2), M(I.felt(41, r_(), .8), s[10], .14), M(I.clarinet(68, r_(), .16), lk[0], .06, -.5), M(I.clarinet(65, r_(), .2), lk[1], .06, .5)), .2, .8, "arena", .05)
    scene("nothing", s[11], s[12] - .02, lambda: pads((41, 48), s[11], s[12], .05, .25, .2), 1.5, .8, "dry", .02)
    # ============ THE SQUEEZE: the five notes, every push shorter and higher, until SLAM ============
    sl, po = B["slam"], B["pop"]; BL = C["squeeze"]["puffsUp"]
    def press():
        st_ = [s[12], *BL[:-1]]
        for k, (ts, q, z) in enumerate(zip(T_["press"], st_, BL)):
            u = PUSHUP[k]; mot(ts, lambda m, d: add(nrm(I.marimba(m, r_(), .25)), .6 * nrm(I.accordion(m, r_(), .09))), .16, tr=u - 12 if k < 1 else u, spread=.6 - .12 * k); n = (4, 4, 6, 6, 8)[k]
            for j in range(n): f = q + (z - q) * j / n; M(I.ubass((41, 44, 46, 49, 53)[k] + (7 if j % 2 else 0), r_(), .2), f, .19); M(I.hand(r_(), 45 + 2 * k + 7 * (j % 2)), f, .13, .2 * (-1) ** j); M(I.shaker(r_(), .05), f, .03, .5); [M(I.stab(m + u, r_(), .07, .8), f, .022, .5 * (-1) ** i) for i, m in enumerate((57, 60, 65)) if j % 2]
    scene("press", s[12], sl - .1, press, .05, .2, tail=.02)
    scene("popped", po, s[14] - .02, lambda: [M(add(nrm(I.mbox(m, r_(), .3)), .5 * nrm(pz(m, .1))), po + .5 + q, .12, 0) for q, m in ((0, 84), (1.7, 86), (3.4, 89), (5, 93), (6.2, 96), (7.2, 98))], .02, .3, tail=.02)
    # ============ THIS IS EVERYBODY ============
    la, ce = B["land14"], B["cheer14"]
    scene("everybody", s[14], s[15] - .02, lambda: (roll(s[14], la, 48, .06), bloom(la, 9, 1.2), groove(la + P / 2, s[15], .95, la), lead(la + P / 2, s[15], .13, o=la), lead(ce, s[15], .07, -.6, -12, la, tb, back=0), lead(ce, s[15], .07, .7, 0, la, gl, back=0)), .05, .2, tail=.02)
    # ============ THE TINY CUBE on tiptoe; the tray; EIGHTY PYRAMIDS ============
    th = B["thud"]; cr = B["creak"]
    scene("tiny", s[15], th - .5, lambda: ([M(pz((65, 72, 69, 72)[k % 4], .15), s[15] + k * P / 2, .11, -.3 + .2 * (k % 2)) for k in range(int((th - 1 - s[15]) / P * 2) + 1)], [M(mb(m, .3), th - 8 + 1.5 * k, .08, .3) for k, m in enumerate(MOT)]), .1, .3, tail=.02)
    scene("creep", th + 2, s[16] - .02, lambda: (M(I.felt(38, r_(), .8), th + 2, .12), pads((38, 45, 53), th + 2, s[16], .05, .3, .2), roll(cr, s[16], 41, .03)), .5, .4, tail=.02)
    sp, sm_, lp_ = T_["steps"], B["slam16"], B["ponyLands"]
    def pyramids():
        roll(s[16], sp[0], 41, .05, 4); M(I.warmbass(41, r_(), F(sp[0] - s[16])), s[16], .15)
        for k, f in enumerate(sp):
            m = STEPS[k]; z = max(f + 1.5, sp[k + 1] if k < 7 else sm_); g = .75 + .09 * k; [M(I.stab(q, r_(), F(z - f) * .8, .9), f, .042 * g, (-1) ** j * .55) for j, q in enumerate((m - 12, m - 5 if k % 2 == 0 else m - 8, m))]; M(tb(m, F(z - f) * .8), f, .09 * g, -.4); M(gl(m + 12, .3), f, .06 * g, .4); M(I.ubass(m - 24, r_(), .2), f, .20 * g); M(I.hand(r_(), 43 + k), f, .15 * g); M(I.hand(r_(), 57 + k), f + (z - f) / 2, .10 * g, .3); M(I.shaker(r_(), .05), f + (z - f) / 2, .035 * g, .5)
    scene("pyramids", s[16], sm_ - 1, pyramids, .05, .3, tail=.02)
    arc = (65, 69, 72, 77, 81, 84, 84, 81, 77, 72, 69, 65); scene("win", sm_, s[17] - .02, lambda: (bloom(sm_, 7, 1.1), [M(hr(m, .5), sm_ + 2 + (lp_ - sm_ - 3) * k / 12, .10, -.6 + 1.2 * k / 12) for k, m in enumerate(arc)], pads((53, 57, 60, 65), sm_, s[17], .035)), .02, .6, tail=.05)
    # ============ EMPTY INSIDE: a felt piano in the blue evening; the pea's music box answers ============
    fp = lambda m, f, g=.13, p=0: M(I.felt(m, r_(), 1.0), f, g, p); op = B["open18"]; wv = B["peaWave"]
    scene("blue", s[17], s[18] - .02, lambda: (pads((50, 57, 62, 65), s[17], s[18], .035, .35, .2), fp(38, s[17], .13), [fp(m, s[17] + P * q, .12, .2 * (-1) ** i) for i, (q, m) in enumerate(((0, 69), (.75, 65), (1.5, 64)))]), .1, .6, "hall", .05, [(s[17], 1300), (s[18], 1300)])
    scene("blue2", s[18], s[19] - .02, lambda: (pads((46, 53, 58, 62), s[18], op + 8, .035, .4, .2), pads((48, 55, 60, 64), op + 6, s[19], .035, .5, .3), fp(46, s[18], .13), fp(62, s[18] + 2, .10), fp(65, op - 1, .08), [M(mb(m, .5), f, .10, .4) for f, m in zip(wv, PEAM)]), .2, .6, "hall", .05, [(s[18], 1200), (op - 1, 1200), (op + 3, 5000), (s[19], 7000)])
    # ============ RELAX: the sun and the fair are back ============
    re_ = s[19]; scene("relax", re_, s[20] - .02, lambda: (bloom(re_, 8, 1.1), groove(re_ + P / 2, s[20], .85, re_), lead(re_ + P / 2, s[20], .16, o=re_ + P / 2), [M(gl(m, .5), re_ + 1.2 * k, .09, (-1) ** k * .6) for k, m in enumerate((77, 81, 84, 89, 93))]), .02, .2, tail=.02)
    scene("proud", s[20], s[21] - .02, lambda: (groove(s[20], s[21], .9, s[20], k0=6), [M(tb(m, .1), s[20] + k * P / 2, .08, -.3) for k, m in enumerate((67, 72, 76, 79))], roll(s[21] - 9, s[21], 45, .05)), .05, .2, tail=.02)
    # ============ SCIENCE: five rows of windows = the five notes ============
    W5 = T_["windows"]
    scene("science", s[21], s[22] - .02, lambda: (mot(W5, lambda m, d: add(nrm(I.color(m, r_(), .5)), .8 * nrm(I.toybrass(m, r_(), .10)), .5 * nrm(I.glock(m, r_(), .4))), .22, spread=.4), bloom(s[21], 6, .9), groove(s[21] + P / 2, s[22], .9, s[21]), lead(W5[-1] + 3, s[22], .13, o=s[21]), lead(W5[-1] + 3, s[22], .06, -.6, -12, s[21], tb, back=0), lead(W5[-1] + 3, s[22], .06, .6, 0, s[21], gl, back=0)), .02, .2, tail=.02)
    # ============ THE LAST LAUGH: on tiptoe ... a very small fanfare ... frame 0 ============
    tu, ro, dr, dd = B["turn"], B["rosette"], B["drop"], B["dropped"]
    scene("laugh", s[22], tu - .5, lambda: [M(add(nrm(I.pizz(m, r_(), .16)), .4 * nrm(I.clarinet(m - 12, r_(), .06))), f + o, .13, .55 - .1 * i) for i, f in enumerate((s[22], *B["creep"])) for o, m in ((0, (60, 62, 64, 65)[i]), (3, (65, 67, 69, 70)[i]))], .1, .3, tail=.02)
    scene("fanfare", ro, dr + 1, lambda: ([M(tb(m, .07 if k < 2 else .22), ro + q, .09, .5) for k, (q, m) in enumerate(((0, 72), (2, 72), (4, 77)))], [M(tb(m, .22), ro + 4, .06, .4) for m in (69, 72)], M(I.hand(r_(), 57), ro, .05)), .02, .5, tail=.03)
    scene("pickup", dr - .5, TOTAL - .02, lambda: (groove(dr - .5, TOTAL, 1.0, 0, k0=2), [M(cv(m, .3), dd + q, .08, .2) for q, m in ((0, 67), (2, 70))]), .3, .1, tail=.01, gain=[(dr, .5), (TOTAL - 4, 1)])
    return BUS
