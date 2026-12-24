# The music of "Shout": TWO MUSICS THAT DO NOT KNOW EACH OTHER. The silent garden (harp, pizzicato, wooden mallets, a pad like mist; very neat, D major with a raised fourth) and BEAN's headphones (a cheeky bouncing square-wave groove in D with far too much bass), which rudely takes over.
#   the hook: only the groove . the garden: a few neat notes ... a held breath . SHOUTING: the groove at the size of a landscape . he does not notice: the groove again, dry and close.
#   the WEIRD part: the same chord sinks into deep filtered blue . inside the head: a calm pulse; every push = a step up (the scale itself is in build.py, on the slider's own steps) . NOISE: the pulse holds on . UP: the scale shoots to the top.
#   LOMBARD: a noble little fanfare, blown askew . the bird: neat blips over a small bass, louder and prouder . the ORCA: one enormous warm chord with a sliding overtone.
#   basically a WHALE: groove and orca chord fit together for the first time . the headphones come off: the groove shrinks to a tinny tick and stops . the garden, calm . THE ORCA has the groove now, at full size ... and it runs into frame 0.
# THE GRID: 834 frames = 64 beats at 138 BPM; every scene stretches its own beats a hair so that its cuts fall on them.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (eighth, midi, eighths)
RIFF = [(0, 74, 1), (1, 81, .5), (1.5, 78, .5), (2, 72, 1), (3.5, 76, .5), (4, 69, 1), (5, 79, .5), (5.5, 71, 1), (7, 74, .7), (8, 78, 1), (9, 84, .5), (9.5, 81, .5), (10, 76, 1), (11.5, 79, .5), (12, 72, 1), (13, 81, .5), (13.5, 74, 1), (15, 76, .7)]      # the headphones: the cheeky line
BASS = [(0, 38, .9), (1, 50, .6), (2, 45, .8), (3, 48, .6), (4, 38, .9), (5, 50, .6), (6, 43, .6), (7, 45, .6)]                                          # ... and its bouncing bottom
GARDEN = [(0, 78, 2), (2, 73, 1), (3, 76, 2), (5, 80, 1), (6, 81, 2), (8, 71, 1), (9, 69, 2), (11, 76, 3)]                                                # the neat garden
FANFARE = [(0, 62, 1), (1, 69, 1), (2, 71, 1), (3, 74, 1), (4, 78, 1.5), (5.5, 76, .5), (6, 81, 3)]                                                       # LOMBARD: noble and small
BIRD = [(0, 86, 1), (1, 90, 1), (2, 88, 1), (3, 93, 1), (4, 97, 2)]                                                                                    # the neat little bird (its notes themselves are played in build.py)
PROUD = [(0, 98, 1), (1, 93, 1), (2, 97, 1), (3, 90, 1), (4, 95, 1), (5, 102, 2), (7, 98, 1), (8, 100, 1), (9, 93, 1), (10, 97, 1), (11, 102, 2)]            # ... louder and prouder
SCALE = (62, 64, 66, 68, 69, 71, 73, 74, 76, 78, 80, 81)                                                                                                  # the steps of the slider VOLUME
ORCA = (26, 38, 45, 50, 54, 57, 62, 64, 69)                                                                                                               # the one big chord: D major with a ninth
TUNES = {"riff": RIFF, "bass": BASS, "garden": GARDEN, "fanfare": FANFARE, "bird": BIRD, "proud": PROUD}
def fit(C, a, b, k=1): n = max(1, round((b - a) / (C["beatP"] / k))); return (b - a) / n, n      # the beat of a scene from a to b: the film's beat, stretched a hair -> (frames per step, steps)

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-14.5, garden=-34.5, land=-14, notice=-16, weird=-17, brain=-19, ears=-18.5, climb=-17.5, top=-15.5, self=-20, title=-16.5, askew=-17, bird=-20, louder=-17, facade=-16, sea=-18, boat=-17.5, call=-15, sorry=-21, shadow=-18, whale=-16, tiny=-24, calm=-27, rise=-21, blast=-14.5)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"dry": (None, 0), "phones": (make_ir(.18, 711, hf=1.6, pre=.004), .05), "garden": (make_ir(1.8, 723, hf=1.1, pre=.03, early=((.09, .5, -.6), (.17, .4, .6))), .22), "vast": (make_ir(2.4, 733, hf=.8, pre=.03), .24), "head": (make_ir(.7, 713, hf=1.2), .14), "city": (make_ir(.9, 727, hf=1.0, pre=.02), .14)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="phones", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], C["beatP"], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 2) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            x = shelf(x, 2200, 1.0, 'high'); x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    hrp = lambda m, r, d: I.harp(m, r, max(d, .7)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); mar = lambda m, r, d: I.marimba(m, r, max(d, .4)); gb = lambda m, r, d: I.gbell(m, r, max(d, .8)); br = lambda m, r, d: I.lowbrass(m, r, d, .8); sq = lambda m, r, d: I.square(m, r, d, .5, .8, 1.0); sq2 = lambda m, r, d: I.square(m, r, d, .25, 1.0, 1.0)
    def pads(ms, f0, f1, g, bri=.6, a=.05): [M(I.wideb(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def mist(ms, f0, f1, g, a=.25, sh=None):          # the pad of the garden: glass rims and very soft horns
        for i, m in enumerate(ms): x = add(nrm(I.glass(m, r_(), max(F(f1 - f0) - .3, .1), a)), .6 * nrm(I.wideb(m - 12, r_(), F(f1 - f0), .3, a))); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(nrm(x) * q, f0, g * np.max(np.abs(nrm(x) * q)), (-1) ** i * (.8 - .1 * i))
    def tune(notes, a, e, voices, q0=-9, q1=99, key=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of eighth 0, e = frames per eighth
        for q, m, d in notes:
            if q0 <= q < q1: [M(fn(m + tr + key, r_(), max(F(d * e) * .92, .07)), a + q * e, g, p) for fn, tr, g, p in voices]
    def again(notes, bars, n): return [(q + 8 * bars * k, m, d) for k in range(n) for q, m, d in notes]
    def groove(a, bp, n, g=1.0, lead=1.0, big=False, k0=0.0, q0=0, drums=1.0):      # THE GROOVE: a = frame of its first beat, bp = frames per beat, n = beats; q0 = the eighth of the pattern it starts on
        e = bp / 2; bs = [(q - q0, m, d) for q, m, d in again(BASS, 1, 4)]; ln = [(q - q0, m, d) for q, m, d in again(RIFF, 2, 2)]
        tune(bs, a, e, [(lambda m, r, d: I.sqbass(m, r, d), 0, .20 * g, 0)] + ([(lambda m, r, d: I.square(m, r, d, .5, .35, .5), 0, .05 * g, .5), (lambda m, r, d: I.square(m, r, d, .4, .35, .5), .07, .05 * g, -.5), (br, 0, .06 * g, .2)] if big else []), k0 * 2 - .01, 2 * n - .02)
        if lead: tune(ln, a, e, [(sq, 0, .060 * g * lead, .25), (sq2, -12, .030 * g * lead, -.35)] + ([(sq, .08, .035 * g * lead, -.7), (sq2, 12, .015 * g * lead, .7)] if big else []), k0 * 2 - .01, 2 * n - .02)
        for k in np.arange(np.ceil(k0 * 2) / 2, n - .01, .5):
            f = a + k * bp; hit = abs(k % 1) < .01
            if hit: M(I.kick(r_()), f, .20 * g * drums); (M(I.clap(r_()), f, .060 * g * drums, .1) if (round(k) + q0 // 2) % 2 else None)
            else: M(I.hat(r_()), f, .022 * g * drums, .35); M(I.square(62, r_(), .06, .3, .6), f, .030 * g, -.4); M(I.square(66, r_(), .06, .3, .6), f, .030 * g, .4)      # the off-beat: mm-TSS
    def orca(f0, f1, g, a=.05, sh=None):               # THE CHORD: the same nine notes every time
        for i, m in enumerate(ORCA): x = I.swell(m, r_(), F(f1 - f0), a, .7); x = nrm(x) * (np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1); M(x, f0, g * (1.1 if i < 3 else .75) * (np.max(np.abs(x))), 0 if i < 2 else (-1) ** i * (.8 - .06 * i))
    CUT = lambda k: C["shots"][k - 1]["a"]; s = {k: CUT(k) for k in range(1, 20)}; s[20] = TOTAL; P0 = C["beatP"]
    # ============ 1. THE HOOK: only what he hears ============
    def hook(): bp, n = fit(C, 0, s[2]); pads((38, 45), 0, s[2], .035, .5, .01); groove(0, bp, n, 1.0, 1.0, k0=.2); M(I.sqbass(38, r_(), F(bp * .45)), 0, .16); M(I.kick(r_()), 0, .20)
    scene("hook", 0, s[2] - .15, hook, .02, .4, "phones", .12)
    # ============ 2. THE SILENT GARDEN ... a held breath ... a landslide ============
    la, bt = B["land"], B["breath"]
    def garden():
        e, n = fit(C, s[2], la, 2); mist((74, 81, 85), s[2], la, .03, .15, [(0, 1), (.55, 1), (.85, .25), (1, 0)]); tune(GARDEN, s[2], e, [(hrp, 0, .07, -.25), (pz, -12, .03, .3)], -.01, (bt - s[2]) / e + .4); [M(I.marimba(m, r_(), .5), s[2] + q * e, .045, p) for q, m, p in ((0, 57, .5), (1.5, 64, .3), (3, 62, .5), (4.5, 69, .2)) if s[2] + q * e < bt + 2]
    scene("garden", s[2], la - .3, garden, .1, 1.5, "garden", .03)
    def land():
        bp, n = fit(C, la, s[3], 2); orca(la, s[3], .055, .02); groove(la, bp * 2, n / 2, 1.15, .9, True); M(I.taiko(r_(), 38, .8, .4), la, .18); [M(I.taiko(r_(), m, .5, .3), f, .10, p) for f, m, p in zip(C["shout"]["screensHitGround"], (50, 48, 45, 43), (-.6, .6, -.4, .4))]
    scene("land", la, s[3] - .15, land, .02, .4, "vast", .15, tuple(C["shout"]["screensHitGround"]))
    def notice(): bp, n = fit(C, s[3], s[4], 2); groove(s[3], bp * 2, n / 2, 1.0, 1.0)      # he hears nothing but this
    scene("notice", s[3], s[4] - .15, notice, .05, .4, "phones", .08)
    # ============ 3. NOW THE WEIRD PART: down into the blue ============
    co, la_ = B["cover"], B["lamps"]
    def weird():
        bp, n = fit(C, s[4], s[5], 2); pads((38, 45, 50, 54, 57, 64), s[4], co, .06, 1.2, .05); groove(s[4], bp * 2, 1.0, .6, .7); pads((26, 38, 44, 50, 53, 57, 60), co - 3, s[5], .08, 1.0, .1); [M(I.felt(38, r_(), .6), s[4] + k * bp, .12) for k in range(0, n, 2)]; mist((81, 84, 89), co, s[5], .02, .15); [M(gb(m, r_(), .9), la_ + k * bp, .035, (-1) ** k * .6) for k, m in enumerate((77, 81, 86)) if la_ + k * bp < s[5]]
    scene("weird", s[4], s[5] - .1, weird, .2, .8, "vast", .20, (), [(0, 9000), (.12, 8000), ((co - s[4]) / (s[5] - s[4]), 290), (1.6, 270)])
    # ============ 4. INSIDE THE HEAD: a calm pulse ============
    def pulse(a, b, root, g=1.0, up=()):               # a big calm machine that counts: felt, wood, a round bass
        e, n = fit(C, a, b, 2)
        for k in range(n):
            if k % 2 == 0: M(I.felt(root, r_(), .5), a + k * e, .16 * g); M(I.warmbass(root, r_(), F(e * 1.6)), a + k * e, .10 * g)
            M(I.marimba(root + 12 + (0, 7, 9, 7)[k % 4], r_(), .35), a + k * e, .055 * g, (-1) ** k * .4)
            if up: M(I.pizz(up[k % len(up)], r_(), .25), a + k * e, .03 * g, .4 * (-1) ** (k + 1))
    def brain(): pulse(s[5], s[6], 38); pads((50, 57, 62, 66), s[5], B["climb"], .03, .5, .2); pads((52, 59, 64, 68), B["climb"], s[6], .04, .7, .05)
    scene("brain", s[5], s[6] - .1, brain, .1, .5, "head", .10)
    sl = B["slam"]
    def ears(): pulse(s[6], s[7], 40, 1.0, (76, 71, 73, 68)); pads((52, 59, 64, 68), s[6], sl, .03, .5, .2); pads((40, 51, 58, 64, 66), sl, s[7], .06, 1.1, .01); M(I.taiko(r_(), 40, .7, .4), sl, .14); M(I.taiko(r_(), 38, .7, .4), B["slam2"], .14)
    scene("ears", s[6], s[7] - .1, ears, .1, .5, "head", .10)
    tp, sh_ = B["top"], B["shoot"]; U = [s[7], B["up1"], B["up2"], B["up3"], B["up4"], B["dip"] - 3]
    def climb():                                      # every push = the whole room one step higher
        for i, (a, b) in enumerate(zip(U, U[1:] + [sh_])): k = (0, 1, 3, 5, 7, 6)[i]; pads((42 + k, 49 + k, 54 + k, 58 + k), a, b, .05, .6 + .1 * i, .02); M(I.sqbass(42 + k, r_(), F(min(b - a, 8)) * .8), a, .11); [M(I.marimba(54 + k + 12 * (j % 2), r_(), .3), a + j * P0 / 4, .04, .4 * (-1) ** j) for j in range(int((b - a) / (P0 / 4)) + 1) if a + j * P0 / 4 < b - 1]
        [M(add(nrm(I.square(m, r_(), .09, .4, .9)), .8 * nrm(I.xylo(m + 12, r_()))), sh_ + (tp - sh_) * i / 9, .06 + .006 * i, -.6 + .13 * i) for i, m in enumerate((62, 66, 69, 73, 74, 78, 81, 85, 86))]
    scene("climb", s[7], tp - .1, climb, .1, .1, "head", .03, tuple(U))
    def top():                                        # UP!
        bp, n = fit(C, tp, s[9], 4); pads((38, 50, 54, 57, 62, 66), tp, s[9], .06, 1.2, .01); groove(tp, bp * 4, n / 4, .9, .6, True); [M(I.square(m, r_(), F(s[9] - tp) * .8, .5, .7), tp, .05, p) for m, p in ((74, -.5), (78, .5), (81, -.2), (86, .2))]; M(I.taiko(r_(), 38, .8, .5), tp, .16)
    scene("top", tp, s[9] - .1, top, .02, .8, "head", .15)
    def itself():                                     # it was not him: a very small, very innocent tune over nearly nothing
        e, n = fit(C, s[9], s[10], 2); [M(I.pizz((50, 57)[k % 2], r_(), .3), s[9] + k * e, .07, -.3) for k in range(n)]; [M(mar(m, r_(), .3), s[9] + q * e, .06, .3) for q, m in ((1, 78), (1.5, 76), (3, 80), (4, 73), (4.5, 76)) if q < n]
    scene("self", s[9], s[10] - .1, itself, .1, .5, "head", .10)
    # ============ 5. THE LOMBARD EFFECT ============
    ti, sh2 = B["titleUp"], B["shout2"]
    def title():                                      # a noble little fanfare
        e = (B["titleSet"] - ti) / 4; [M(I.march_snare(r_()), s[10] + (ti - s[10]) * k / 4, .03 + .008 * k, .3) for k in range(4)]; tune(FANFARE, ti, e, [(I.mutebrass, 0, .05, -.3), (br, -12, .035, .1), (I.brass, 0, .10, .3)], -.01, (sh2 - ti) / e - .2)
        se = B["titleSet"]; pads((38, 50, 54, 57), ti, se, .03, .7, .1); pads((38, 45, 50, 54, 57, 62), se, sh2, .055, .9, .02); M(I.timp(38, r_(), .7), se, .12); [M(I.timp(m, r_(), .4), se + (sh2 - se) * q, .07) for q, m in ((.35, 45), (.7, 38))]
    scene("title", s[10], sh2 - .1, title, .1, .2, "garden", .06)
    def askew():                                      # ... and what his voice leaves of it: every note of its last chord slides down a different way
        for i, (m, d) in enumerate(((50, -2.6), (57, -4.1), (62, -3.2), (66, -5.3), (69, -2.2), (74, -6.0))): L = ns(F(s[11] - sh2) * .95); u = np.linspace(0, 1, L); M(I.bend(m + d * np.minimum(1, u * 1.7) ** .8 + .25 * np.sin(2 * np.pi * 5 * u * L / SR) * u, r_()) * np.interp(u, [0, .02, .5, 1], [0, 1, .6, 0]), sh2, .055, (-1) ** i * .6)
        [M(I.pizz(m, r_(), .3), B["shout2"] + 9 + 2.6 * k, .06, .3 * (-1) ** k) for k, m in enumerate((61, 58, 52))]
    scene("askew", sh2, s[11] - .1, askew, .02, .6, "garden", .10)
    # ============ 6. THE CITY: a small square bird ============
    def bird():                                       # a small bass under a neat bird; its notes are in build.py
        e, n = fit(C, s[11], s[12], 2); [M(I.pizz((50, 57, 54, 57)[k % 4], r_(), .3), s[11] + k * e, .07, -.3) for k in range(n)]; [M(I.pizz(m, r_(), .2), s[11] + k * e, .025, p) for k in range(1, n, 2) for m, p in ((66, -.5), (69, .5))]; pads((38, 45), B["cityUp"], s[12], .05, .7, .4)
    scene("bird", s[11], s[12] - .1, bird, .1, .5, "city", .10)
    sg = B["sing"]; fa = s[13]; pe = P0 / 4
    def louder():
        a = s[12]; e, n = fit(C, a, sg, 2); [M(I.pizz((50, 50, 52, 54)[k % 4], r_(), .25), a + k * e, .08 + .01 * k, -.3) for k in range(n)]; pads((45, 52, 57, 61), a, sg, .045, .7, .3); m_ = 16; [M(I.timp(45, r_(), .2), B["puff"] + (sg - B["puff"]) * k / m_, .015 + .07 * (k / m_) ** 1.5) for k in range(m_)]
        pads((38, 50, 57, 62, 66), sg, fa, .07, 1.0, .01); M(I.timp(38, r_(), .7), sg, .13); tune(PROUD, sg, pe, [(I.blip, 0, .10, .1), (I.square, -12, .035, -.3), (I.glock, 0, .03, .4)], -.01, (fa - sg) / pe - .1)
    scene("louder", s[12], fa - .1, louder, .1, .3, "city", .05)
    def facade():                                     # window after window: the bird has a band now
        bp, n = fit(C, fa, s[14]); pads((38, 50, 54, 57, 62), fa, s[14], .035, .8, .02); q0 = (fa - sg) / pe; tune([(q - q0, m, d) for q, m, d in again(PROUD, 1.625, 3)], fa, bp / 4, [(I.blip, 0, .10, 0), (I.glock, 0, .03, .5), (I.square, -12, .03, -.5)], -.01, 4 * n - .1)
        for k in range(2 * n): M(I.ubass((38, 45, 43, 45)[k // 2 % 4] + 12 * (k % 2), r_(), F(bp * .45)), fa + k * bp / 2, .14, -.1); M(I.march_snare(r_()), fa + (k + .5) * bp / 2, .025, .3)
        [M(add(nrm(I.marimba(m, r_(), .35)), .5 * nrm(I.pizz(m - 12, r_(), .3))), f, .07, p) for f, m, p in zip(C["bird"]["windowsFlyOpen"], (62, 66, 69, 74, 78, 86), (-.6, .6, -.6, .6, 0, 0))]
    scene("facade", fa, s[14] - .1, facade, .03, .5, "city", .12, tuple(C["bird"]["windowsFlyOpen"]))
    # ============ 7. THE SEA ============
    ca, sv = B["call"], B["shove"]
    def sea(): pads((36, 43, 48, 55, 59, 62), s[14], s[15], .07, .6, .25); mist((79, 83, 86), s[14], s[15], .025, .2); e, n = fit(C, s[14], s[15], 2); [M(hrp(m, r_(), .9), s[14] + k * e, .05, -.6 + .24 * k) for k, m in enumerate((60, 67, 71, 74, 79, 83)[:n])]; [M(I.felt(36, r_(), .6), s[14] + k * e * 2, .12) for k in range((n + 1) // 2)]
    scene("sea", s[14], s[15] - .1, sea, .3, .5, "vast", .20)
    def boat(): pads((36, 43, 48, 51), s[15], B["glare"], .06, .7, .1); pads((37, 44, 49, 52, 58), B["glare"], ca - 4, .06, .9, .05); e, n = fit(C, s[15], ca, 2); [M(I.felt(36, r_(), .4), s[15] + k * e, .10 + .008 * k) for k in range(n)]; [M(I.pizz(m, r_(), .3), s[15] + k * e, .05, .3 * (-1) ** k) for k, m in enumerate((60, 63, 60, 65, 61)[:n])]
    scene("boat", s[15], ca - .2, boat, .1, 2.5, "vast", .03)
    def call(): orca(ca, s[16], .09, .02, [(0, 1), (.5, .9), (1, .6)]); M(I.glideover(69, 78, r_(), F(s[16] - ca) * .92), ca, .085, -.15); M(I.glideover(57, 66, r_(), F(s[16] - ca) * .92), ca, .06, .15); M(I.taiko(r_(), 38, .9, .3), ca, .16); M(I.taiko(r_(), 43, .7, .3), sv, .10, .3)      # enormous, warm, friendly
    scene("call", ca, s[16] - .1, call, .02, .8, "vast", .25)
    # ============ 8. SORRY ... BASICALLY A WHALE ============
    def sorry(): e, n = fit(C, s[16], s[17], 2); tune([(0, 74, 1), (1, 69, 1), (2, 73, 1), (3, 71, 2)], s[16], e, [(hrp, 0, .07, -.2), (mar, -12, .05, .3)], -.01, n - .1); mist((69, 74, 78), s[16], s[17], .025, .2); [M(I.pizz(m, r_(), .4), s[16] + k * e * 2, .06, .2) for k, m in enumerate((50, 47, 43)[:(n + 1) // 2])]
    scene("sorry", s[16], s[17] - .1, sorry, .1, .5, "garden", .15)
    wh = B["whale"]
    def shadow():                                     # something enormous grows on the screen: the bass of the headphones, then the first notes of the chord under it
        bp, n = fit(C, s[17], wh, 2); groove(s[17], bp * 2, n / 2, .7, 0, drums=.5); orca(B["grow"], wh, .05, .3, [(0, .1), (1, 1)])
    scene("shadow", s[17], wh - .1, shadow, .1, .3, "garden", .05)
    def whale(): bp, n = fit(C, wh, s[18], 4); orca(wh, s[18], .06, .02); groove(wh, bp * 4, n / 4, 1.0, 1.0, True); M(I.glideover(69, 78, r_(), F(s[18] - wh)), wh, .05, 0); M(I.taiko(r_(), 38, .8, .4), wh, .14)      # for the first time they are one piece
    scene("whale", wh, s[18] - .1, whale, .02, .4, "vast", .06)
    # ============ 9. THE HEADPHONES COME OFF ============
    ho, pl = B["phonesHop"], B["phonesPlop"]
    def tiny():                                       # what is left of the groove outside: a tinny tick that gets smaller ... tk . tk . (tk)
        e = P0 / 4
        for k in range(int((pl - 2 - s[18]) / e) + 1): u = k * e / (pl - s[18]); M(hp(add(nrm(I.square((86, 93, 90, 84, 88, 81)[k % 6], r_(), .05, .2, 1.0)), .7 * nrm(I.hat(r_(), .04))), 1500, 4), s[18] + k * e, .08 * (1 - .85 * u) ** 1.3 * (1 if k % 2 == 0 else .6), .5 * -.4)
    scene("tiny", s[18], pl - .5, tiny, .02, .5, "dry", .005)
    def calm():                                       # the garden puts itself back in order: true calm, soft water, not a hole
        a, b = ho + 2, B["rise"]; mist((74, 78, 81, 85), a, b, .03, .5, [(0, .2), (.25, 1), (.8, .8), (1, 0)]); e, n = fit(C, pl, s[19], 2); tune(GARDEN, pl, e, [(hrp, 0, .055, -.25)], -.01, n - .1); [M(I.marimba(m, r_(), .5), pl + q * e, .035, .4) for q, m in ((0, 57), (2, 62), (4, 64), (5.5, 69)) if q < n]; pads((50, 57), pl, b - 2, .02, .3, .4)
    scene("calm", ho + 2, B["rise"], calm, 2, 3, "garden", .05)
    # ============ 10. THE LAST LAUGH ============
    bl = B["blast"]; ri = C["laugh"]["waterSplash"]
    def rise(): orca(ri, bl, .06, .1, [(0, .15), (.5, .4), (.9, 1), (1, .8)]); k = 14; [M(I.taiko(r_(), 38, .3, .1), ri + (bl - ri) * i / k, .015 + .10 * (i / k) ** 1.6) for i in range(k)]
    scene("rise", ri, bl - .4, rise, .3, .6, "garden", .01)
    def blast():                                      # the very same groove, the very same chord, at full size ... straight into frame 0
        st, n = fit(C, bl, TOTAL, 4); orca(bl, TOTAL + 1, .075, .008); groove(bl, st * 4, n / 4 + .01, 1.1, 1.1, True); M(I.glideover(69, 78, r_(), F(TOTAL - bl)), bl, .06); M(I.taiko(r_(), 38, .9, .5), bl, .20); M(I.taiko(r_(), 45, .6, .4), bl + 2 * st, .12, .3); [M(I.lowbrass(m, r_(), F(TOTAL - bl) * .8, .8), bl, .05, p) for m, p in ((50, -.6), (57, .6), (62, -.3), (66, .3))]
    scene("blast", bl, TOTAL, blast, .02, .25, "vast", .25)
    return BUS
