# Sound for "Catch This Yawn" (YawnShort), Bean Stories: 36.0 s (1080 frames @ 30 fps), 48 kHz stereo.
# Adapted from dizzy-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning);
# kit copied from dizzy-short/audio (dsp, instruments, sfx_gen). All melodies are original. Cues keyed off
# /home/user/lookmatch/YAWN_BRIEF.md frames, the YAWNS table in src/videos/yawn/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, celesta, musicbox,
                         fm_bell, sub_bass, synth_lead)
import sfx_gen as G
from sfx_gen import thump, bloop, ding, nrm, harp, ubass, mute_tpt, rev_cymbal, vox, vowel_track

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1080
DUR = TOTAL / FPS; N = 1728000
assert N == ns(DUR) and SR == 48000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261130 + 47)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, amb, yb = (bus() for _ in range(5))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def Y(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, yb)
def ev(t, n): EV.append((t, n))
def cut_after(b, t, ramp=0.004):
    i = ns(t); b[:, i - ns(ramp):i] *= np.linspace(1, 0, ns(ramp))[None, :]; b[:, i:] = 0.0
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def mono(x): return x if np.ndim(x) == 1 else x[0]
def sweep_pan(x, p0, p1):
    x = mono(x); n = len(x); p = np.linspace(p0, p1, n); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def warp(x, depth, rate, ph0=0.0):
    n = x.shape[-1]; t = np.arange(n) / SR
    t2 = t + depth * np.sin(TAU * rate * t + ph0)
    return np.stack([np.interp(t2, t, x[c]) for c in range(x.shape[0])])
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)

# ---------------- the cartoon YAWN VOICE (formant synthesis, not a recording or clone of anyone)
def cyawn(r, d, base, scale, amp=1.0, breath=0.55, wob=0.0, crack=0.0, muffle=0.0, glide=0.62):
    """formant-swept 'haaaww-mm': breathy inhale -> HAAA peak at ~0.4 of the span -> /o/ -> closed /m/, pitch glides down"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f0 = base * np.interp(u, [0, 0.22, 0.4, 0.62, 0.82, 1.0], [0.85, 1.05, 1.32, 1.18, 0.86, glide])
    f0 = f0 * (1 + wob * np.sin(TAU * 5.2 * t) * np.clip((u - 0.3) / 0.15, 0, 1)) * (1 + 0.01 * smooth_noise(n, r, 7))
    if crack:
        c = np.exp(-0.5 * ((u - 0.43) / 0.025) ** 2); f0 = f0 * (1 + crack * c)
    forms = vowel_track(n, [(0, "A"), (0.32 * d, "a"), (0.55 * d, "a"), (0.74 * d, "o"), (0.88 * d, "u"), (d, "u")])
    va = np.interp(u, [0, 0.18, 0.36, 0.42, 0.72, 0.88, 1.0], [0, 0.12, 0.85, 1.0, 0.8, 0.45, 0])
    y = vox(f0, forms, va, r, scale, tilt=1.2, breath=breath, fmax=7000)
    inh = bp(r.standard_normal(n), 500 * scale, 3200 * scale, 1)
    inh = peq(peq(inh, 700 * scale, 8, 1.2), 1150 * scale, 6, 1.4)
    y += inh / (np.std(inh) + 1e-9) * np.interp(u, [0, 0.08, 0.3, 0.4, 1], [0, 0.45, 0.7, 0.15, 0.05]) * 0.6
    m = np.clip((u - 0.8) / 0.12, 0, 1) ** 1.5             # lips close: 'mm'
    y = y * (1 - m) + lp(y, 420 * scale, 2) * m * 1.7
    if muffle: y = lp(y, muffle, 2)
    return fades(nrm(y) * amp, 0.01, 0.04)

def dog_yawn(r, d, amp=1.0):
    """squeaky whine-yawn ending in a 'yip'"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    y = cyawn(r, d * 0.86, 560, 2.0, 1.0, breath=0.35, wob=0.03, glide=0.8)
    wf = np.interp(u, [0, 0.3, 0.45, 0.7, 1], [900, 1300, 1500, 1100, 900]) * (1 + 0.02 * np.sin(TAU * 7 * t))
    wh = np.sin(phase(wf)) * np.interp(u, [0, 0.25, 0.5, 0.8, 0.86, 1], [0, 0.35, 0.5, 0.25, 0, 0])
    yy = np.zeros(n); yy[:len(y)] += y; yy += wh * 0.5
    yip = G.yelp(r, 1000, 0.13); k = ns(d * 0.87); yy[k:k + len(yip)] += nrm(yip)[: n - k] * 0.9
    return fades(nrm(yy) * amp, 0.005, 0.03)

VOICES = {"bean": (210, 1.2, 0.55), "mom": (185, 1.12, 0.7), "friend": (320, 1.42, 0.5), "commA": (150, 1.02, 0.55),
          "commB": (172, 1.06, 0.6), "commC": (118, 0.95, 0.6), "commD": (255, 1.3, 0.55), "stranger": (96, 0.88, 0.65)}
# copied verbatim from remotion-demo/src/videos/yawn/story.ts YAWNS: [f0, f1, amp]
YAWNS = {
    "bean": [[140, 172, 1], [281, 303, 0.8], [700, 724, 1], [729, 745, 0.6], [772, 784, 0.15], [834, 854, 0.9], [918, 938, 0.9], [1042, 1076, 1]],
    "mom": [[279, 301, 0.8], [686, 710, 1]],
    "friend": [[280, 302, 0.8], [712, 734, 0.9]],
    "commB": [[184, 206, 1], [279, 301, 0.8]],
    "commA": [[199, 221, 1], [280, 302, 0.8]],
    "commC": [[220, 242, 1], [281, 303, 0.8]],
    "commD": [[262, 284, 1], [282, 304, 0.6]],
    "extras": [[279, 303, 0.8]],
    "stranger": [[748, 772, 1], [946, 970, 1]],
    "dog": [[853, 879, 1], [936, 958, 1], [1050, 1076, 0.9]],
}
PANS = {"bean": 0.0, "mom": -0.35, "friend": 0.35, "commA": -0.55, "commB": 0.5, "commC": 0.25, "commD": -0.3, "stranger": 0.55, "dog": -0.25}
for who, L in YAWNS.items():
    for k, (a, b, amp) in enumerate(L):
        d = (b - a) / FPS
        if who == "extras":
            for j in range(6):   # the chorus fill behind the named passengers (staggered 1-3 frames, spread wide)
                bs = float(R.uniform(110, 300)); sc = 0.9 + (bs - 110) / 380
                Y(cyawn(r_(), d - 0.03 * j, bs, sc, 1.0, wob=0.02), F(a + 0.5 * j * (1 + j % 2)), 0.32, -0.85 + 0.34 * j)
            ev(F(a), "YAWN extras: 6-voice chorus fill (279-303)")
            continue
        if who == "dog":
            Y(dog_yawn(r_(), d), F(a), 0.55 * amp, PANS[who], f"YAWN dog #{k + 1}: squeaky whine-yawn + 'yip' ({a}-{b})")
            continue
        base, sc, br = VOICES[who]
        chorus = 279 <= a <= 284
        if who == "bean" and amp <= 0.2:   # the pathetic mini-yawn "...hm."
            x = add(cyawn(r_(), d, base * 1.1, sc, 0.5, breath=0.8), 0.6 * np.pad(G.hm(r_(), 165, 0.3), (ns(d * 0.6), 0)))
            Y(x, F(a), 0.32, 0, f"YAWN bean mini '...hm.' ({a}-{b})"); continue
        x = cyawn(r_(), d, base * (1.0 + 0.08 * (1 - amp)), sc, 1.0, breath=br, wob=0.03 if who in ("bean", "mom") else 0.015,
                  muffle=900 if who == "stranger" else 0.0)
        g = (0.42 if not chorus else 0.3) * (0.55 + 0.45 * amp) * (0.8 if who == "stranger" else 1.0)
        p = PANS[who] * (1.6 if chorus else 1.0)
        Y(x, F(a) + (0.012 * (len(who) % 3) if chorus else 0), g, float(np.clip(p, -0.9, 0.9)), f"YAWN {who} #{k + 1} ({a}-{b}, amp {amp})")
ev(F(279), "'yours': whole-bus yawn chorus = 8 named + 6 extras (279-304)")

# ---------------- music generator: lullaby swing / lo-fi
def tune(t0, t1, bpm, prog, mel, lead="tpt", vol=1.0, mshift=0, swing=0.14, comp="celesta", kit="brush", lead_v=1.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            if comp == "rhodes": M(sub_bass(m2f(bm + off), bt * 1.6, 0.6), tb + b_ * bt, 0.32 * vol, 0, g)
            elif comp == "pizz": M(pluck(m2f(bm + off), 0.8, r_(), 0.6, 0.35), tb + b_ * bt, 0.35 * vol, 0, g)
            else: M(ubass(m2f(bm + off), 0.75, r_(), 0.6), tb + b_ * bt, 0.36 * vol, 0, g)
        for b_ in (1, 3):
            for i, m in enumerate(ch):
                tc = tb + b_ * bt + 0.006 * i
                if comp == "rhodes": M(fm_bell(m2f(m), bt * 1.8, 0.5, 1.0, 1.4, 0.18, 0.9), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
                elif comp == "pizz": M(pluck(m2f(m), 0.6, r_(), 0.35, 0.6), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
                else: M(celesta(m2f(m + 12), 0.5, r_(), 0.9), tc, 0.05 * vol, -0.3 + 0.3 * i, g)
        for e in range(8):
            b_ = sw(e * 0.5)
            if kit == "brush": M(brush(0.5 if e % 2 == 0 else 0.3, r_(), 0.4 if e in (2, 6) else 0.2, e in (2, 6)), tb + b_ * bt, 0.08 * vol, 0.3, g)
            elif kit == "shaker": M(hp(brush(0.4, r_(), 0.12), 4500), tb + b_ * bt, (0.07 if e % 2 else 0.045) * vol, 0.35, g)
            elif kit == "tick" and e % 2 == 0: M(G.clock_tick(r_(), e % 4 == 2), tb + b_ * bt, 0.06 * vol, -0.4, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.15, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "tpt":
                M(mute_tpt(f, dd, 0.6, r_()), tm, 0.16 * vol * lead_v, 0.15, g); M(celesta(f * 2, 0.4, r_(), 0.8), tm, 0.035 * vol, -0.3, g)
            elif lead == "synth":
                M(synth_lead(f, dd, 0.6, r_(), 1600, 0.04, 0.2, 22, 38), tm, 0.12 * vol * lead_v, 0.2, g)
            elif lead == "pizz":
                M(pluck(f, 0.7, r_(), max(0.3, dd), 0.7), tm, 0.16 * vol * lead_v, 0.25, g); M(glock(f * 2, 0.3, r_(), 0.5), tm, 0.025 * vol, -0.3, g)
            elif lead == "rhodes":
                M(fm_bell(f * 2, max(0.8, dd * 1.5), 0.6, 1.0, 2.0, 0.12, 0.7), tm, 0.09 * vol * lead_v, 0.2, g)
        rep += 1
    return g

# original lullaby-swing tune (F major): "sleepy, cheeky"
PROG = [(41, [65, 69, 72]), (38, [62, 65, 69]), (43, [62, 67, 70]), (36, [64, 67, 70])]
MEL = [(0, 72, 1.5), (1.5, 69, 0.5), (2, 70, 0.5), (2.5, 72, 0.5), (3, 69, 1),
       (4, 65, 1), (5, 69, 0.5), (5.5, 67, 0.5), (6, 65, 1.5), (7.5, 62, 0.5),
       (8, 70, 1), (9, 74, 0.5), (9.5, 72, 0.5), (10, 70, 1), (11, 67, 1),
       (12, 64, 0.5), (12.5, 67, 0.5), (13, 70, 1), (14, 72, 0.5), (14.5, 70, 0.5), (15, 67, 1)]

# ============================ MUSIC ============================
gA = tune(F(4), F(312), 92, PROG, MEL, "tpt")
mus += gA * envf([(0, 0), (4, 0), (10, 0.9), (96, 0.9), (102, 0.0), (122, 0.0), (132, 0.9), (186, 0.95), (250, 1.1), (300, 1.15), (312, 0.0), (1080, 0)])[None, :]
ev(F(4), "MUSIC A: sleepy lullaby-swing (muted trumpet + celesta + brushes), F major (4-186); ducks OUT 99-122")
ev(F(186), "MUSIC B: same tune building under the contagion (186-312)")
for i, tq in enumerate([184, 199, 220, 262, 279]):
    M(brass(m2f(50 - (i % 2) * 2), 0.55, 0.75, r_(), "tuba", scoop=-60, rel=0.2, fall=-5), F(tq), 0.14, 0.1, None, "yawning trombone glide on each catch (184,199,220,262,279)" if i == 0 else None)
# C) HOT HQ 318-398: sweaty, sluggish, detuned, wobbly synth lead, ticking-clock pulse
gC = warp(tune(F(316), F(400), 64, PROG, MEL, "synth", 0.9, mshift=-1, swing=0.2, comp="celesta", kit="tick"), 0.012, 0.6)
mus += gC * envf([(0, 0), (316, 0), (324, 0.85), (392, 0.85), (400, 0.0), (1080, 0)])[None, :]
ev(F(318), "MUSIC C: hot HQ: detuned sluggish swing, wobbly synth lead, ticking pulse (318-398)")
# D) JAW + BLAST: brass swell on "wide" (417), then icy pad + sleigh bells (436-476)
for i, m in enumerate([41, 48, 53, 57, 60]):
    sw_ = brass(m2f(m), F(425) - F(402), 0.9, r_(), "horn" if m > 50 else "tuba", scoop=-30, rel=0.5)
    sw_ = sw_ * np.interp(np.arange(len(sw_)), [0, ns(F(15)), ns(F(17)), len(sw_)], [0.15, 1, 0.8, 0.6])
    M(sw_, F(402), 0.11, -0.4 + 0.2 * i, None, "big brass SWELL peaking on 'wide' (402-417-430)" if i == 0 else None)
M(cymbal(0.6, r_(), 2.0, 0.9), F(417), 0.12, 0.2)
icy = pad([m2f(m) for m in [77, 81, 84, 88]], F(478) - F(434), 0.5, r_(), 0.6, 0.5, 3500, 12)
M(icy, F(434), 0.16, 0, None, "crystalline icy pad (434-476)")
for i, m in enumerate([84, 88, 91, 96, 91, 88, 93, 96]): M(celesta(m2f(m), 0.5, r_(), 1.2), F(438) + 0.42 * i, 0.06, -0.5 + 0.13 * i)
sb = np.zeros(ns(F(476) - F(436)))
for tq in np.arange(0, len(sb) / SR - 0.15, 0.09):
    c = G.clink(r_(), float(R.uniform(3800, 7000)), 0.12, 1.2); k = ns(tq + R.uniform(0, 0.02)); sb[k:k + len(c)] += c[: len(sb) - k] * (0.6 + 0.4 * (int(tq / 0.09) % 4 == 0))
M(widen(sb * np.sin(np.pi * np.linspace(0, 1, len(sb))), r_(), 9, 0.8), F(436), 0.05, 0, None, "sleigh-bell shimmer (436-476)")
# E) FLOOD: harp gliss + strings gush, warm major chord on the bliss
for j in range(16): M(harp(m2f(53 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26][j]), 0.55, r_(), 1.6), F(476) + 0.09 * j, 0.11, -0.6 + 0.08 * j, None, "rising harp gliss (476-500)" if j == 0 else None)
for i, m in enumerate([53, 60, 65, 69, 72]):
    M(cello(m2f(m), F(512) - F(480), 0.6, r_(), att=0.5, rel=0.3), F(480), 0.05, -0.4 + 0.2 * i, None, "strings gush (480-512)" if i == 0 else None)
for i, m in enumerate([53, 60, 65, 69, 72, 77]):
    M(pad([m2f(m)], F(528) - F(509), 0.6, r_(), 0.25, 0.1, 1800), F(509), 0.07, -0.4 + 0.16 * i, None, "warm F-major bliss chord (509-528)" if i == 0 else None)
M(celesta(m2f(84), 0.6, r_(), 1.0), F(510), 0.08, 0.3)

# ============================ SFX 0-528 ============================
S(G.klaxon(r_(), 0.42), 0.0, 0.16, -0.1, "'Warning:' comic klaxon AWOO-ga, note 1 (0)")
S(G.klaxon(r_(), 0.55) * 0.9, 0.44, 0.13, 0.1, "klaxon note 2 (13)")
bea = G.whirr(F(96), r_(), 150, 170); bea = bea * (0.6 + 0.4 * np.sin(TAU * 2.2 * np.arange(len(bea)) / SR) ** 2)
S(bea, F(2), 0.05, 0.3, "beacon whirr loop under the sign (2-96)")
S(G.flap(r_(), 0.12, 1.0, 400, 4000), F(6), 0.22, -0.2, "sign snaps up: cardboard 'fwap' (6)")
S(ding(r_(), m2f(96), 1.0, 0.8), F(62), 0.1, 0.25, "the point: tiny 'ding' (62)")
S(add(thump(r_(), 90, 40, 1.0, 0.6, 0.15), G.whoosh(0.5, r_(), 0.18, 200, 1200, 0.8, 0.12, 0.1)[:ns(0.5)]), F(97), 0.3, 0, "'Seriously.' zoom WHOOMP (97)")
M(cello(m2f(41), F(124) - F(99), 0.6, r_(), att=0.08, rel=0.3), F(99), 0.07, 0, None, "held low string note (99-124)")
S(G.whoosh(F(186) - F(172), r_(), 0.2, 300, 2500, 0.8, 0.12, 0.15), F(172), 0.16, 0, "aisle travel whoosh (172-186)")
S(G.rattle(0.35, r_(), 30, None, False), F(178), 0.08, 0.5, "passing seat-rattle (178)")
S(G.shing(r_()), F(190), 0.07, -0.4, "'spotted it' glint ting (190)")
S(lp(cyawn(r_(), 0.45, 200, 1.1, 1.0, breath=0.9), 1600), F(212), 0.1, 0.4, "echoey 'haawn' arcing into C's ear (212)")
S(lp(cyawn(r_(), 0.45, 200, 1.1, 1.0, breath=0.9), 1200), F(212) + 0.12, 0.05, 0.2)
S(G.boing(r_(), 520, 0.4), F(214), 0.08, 0.3, "ear-perk 'boing' (214)")
for i in range(4): S(G.page(r_(), 0.8), F(244) + 0.07 * i, 0.1, -0.3, "newspaper rustle (244)" if i == 0 else None)
for i, (m, d) in enumerate([(67, 0.12), (67, 0.12), (74, 0.35)]):
    M(mute_tpt(m2f(m), d, 0.7, r_()), F(258) + 0.14 * i, 0.11, -0.2, None, "'da-da-DAAA' headline sting landing before 'word' (258-265)" if i == 0 else None)
S(add(G.zap(r_(), 0.3) * 0.5, G.xray_vwoom(r_(), 0.6)), F(286), 0.12, 0, "forehead x-ray opens: bzzt-hum + hot sizzle (286)")
S(G.sparks(0.4, r_(), 70), F(290), 0.05, 0.2)
S(G.whoosh(F(328) - F(296), r_(), 0.6, 250, 3500, 0.9, 0.3, 0.3), F(296), 0.22, 0, "whoosh INTO the x-ray (296-328)")
tube = add(G.whoosh(0.4, r_(), 0.25, 150, 900, 0.7, 0.06, 0.1), np.pad(G.big_pop(r_()) * 0.6, (ns(0.28), 0)))
S(tube, F(322), 0.18, 0.3, "memo: pneumatic tube THWOOMP-pop (322)")
for i in range(5): S(G.page(r_(), 0.7), F(334) + 0.06 * i, 0.07, 0.3, "paper flutter (334)" if i == 0 else None)
for i, tq in enumerate(np.arange(330, 366, 6)): S(G.flap(r_(), 0.1, 0.6, 300, 2500), F(tq), 0.05, -0.3, "operator fanning flaps (330-366)" if i == 0 else None)
for i, tq in enumerate([300, 309, 340, 349]):     # the HQ overheat alarm: soft 'wee-oo' two-tone (sits in the gaps)
    nn = ns(0.28); tf = np.arange(nn) / SR
    wo = np.sin(phase(np.interp(tf, [0, 0.12, 0.28], [880, 1180, 700]))); wo = bp(wo + 0.3 * np.sign(wo), 500, 4000, 1) * np.sin(np.pi * tf / 0.28)
    S(wo, F(tq), 0.07, 0.6, "HQ OVERHEAT alarm 'wee-oo' pulses (300-352)" if i == 0 else None)
H(add(G.clank(r_(), 180, 1.0), thump(r_(), 120, 45, 1.0, 0.4, 0.08), G.switch_click(r_())[:ns(0.12)]), F(368), 0.4, 0.2, "YAWN lever: heavy CLUNK (368)")
for i in range(2):
    S(G.airline_chime(r_(), m2f(76), m2f(72)), F(371) + 0.62 * i, 0.08, 0.3, "'YAWN INITIATED' two-tone chime (371)" if i == 0 else None)
S(G.whoosh(F(398) - F(376), r_(), 0.25, 3000, 300, 0.9, 0.35, 0.2), F(376), 0.2, 0, "ride down: falling whoosh (376-398)")
S(G.bubbles(0.7, r_(), 18, 150, 700), F(382), 0.12, -0.4, "pipe gurgles (382)")
gear = add(G.rattle(F(417) - F(398), r_(), 45, None, True), 0.6 * G.creak(F(417) - F(398), r_(), 30, 60, scale=0.6))
S(gear, F(398), 0.17, -0.3, "JAW: big gears grinding (398-417)")
for tq in (400, 408): S(nz_burst(r_(), 0.4, 1500, 7000, 0.02, 0.15), F(tq), 0.06, 0.5, "hydraulic piston hiss (400, 408)" if tq == 400 else None)
S(G.rattle(0.55, r_(), 22, None, False), F(403), 0.1, 0.4, "winch ratchet (403)")
S(G.rattle(F(417) - F(406), r_(), 60, np.linspace(0.3, 1, ns(F(417) - F(406))), True), F(406), 0.1, -0.2, "garage-door jaw rolling up (406-417)")
cl = modal(1.6, [(210, 1.0, 0.6), (470, 0.7, 0.4), (810, 0.5, 0.25), (1330, 0.35, 0.15), (2110, 0.2, 0.08)], r_())
cl = add(cl, thump(r_(), 110, 40, 1.0, 1.6, 0.12))
H(np.tanh(1.3 * nrm(cl)), F(416.5), 0.6, 0, "'wide': garage-door CLANG + bounce (417)")
S(G.boing(r_(), 110, 0.6), F(419), 0.08, 0)
wind = sweep_pan(add(mono(G.whoosh(F(476) - F(434), r_(), 0.7, 400, 5000, 1.1, 0.35, 0.5)), 0.5 * hp(mono(G.breeze(F(476) - F(434), r_(), 1.0, 0.6, 3000)), 900)), 0.7, -0.6)
S(wind, F(434), 0.24, 0, "'cool air rushes in': ICY AIR WHOOSH / wind (434-476)")
S(G.crackle(r_(), 1.2, 80, (3000, 9000), [(0, 0.3), (0.5, 1), (1, 0.4)], 1.0), F(438), 0.06, 0.4, "frost crackles (438)")
S(G.flag_flutter(0.7, r_()), F(437), 0.05, -0.4, "uvula flag-flap (437)")
S(add(G.clank(r_(), 900, 1.0), 0.5 * G.boing(r_(), 300, 0.4)[: ns(0.5)]), F(440), 0.12, 0.5, "hard-hat bonk + tumble (440)")
S(G.rattle(0.4, r_(), 18, None, False), F(442), 0.05, 0.6)
S(lp(G.whoa(r_(), 260, 0.4), 2000), F(446), 0.05, 0.3, "tiny worker 'BRRR' (446)")
for i, tq in enumerate(np.arange(444, 474, 2.3)): S(G.clink(r_(), float(R.uniform(4500, 8000)), 0.1, 1.4), F(tq), 0.035, float(R.uniform(-0.6, 0.6)), "radiator frosting glassy crinkle-ticks (444-474)" if i == 0 else None)
ng = ns(F(500) - F(476))
gush = add(mono(G.water_roar(F(500) - F(476), r_()))[:ng] * np.linspace(0.4, 1, ng), G.bubbles(F(500) - F(476), r_(), 60, 300, 2000))
S(sweep_pan(gush, -0.5, 0.5), F(476), 0.16, 0, "ride up: gushing liquid whoosh + bubbles (476-500)")
ngu = ns(F(514) - F(498))
gur = add(lp(G.bubbles(F(514) - F(498), r_(), 45, 120, 650, (0.015, 0.05), rise=(2, 6)), 1400), 0.5 * lp(colored(ngu, r_(), 1.2), 500) * (0.6 + 0.4 * np.sin(TAU * 6 * np.arange(ngu) / SR)))
S(gur, F(498), 0.26, -0.2, "'floods': COOLANT GURGLE into the radiator (498-514)")
S(G.rattle(0.35, r_(), 60, np.linspace(1, 0.3, ns(0.35)), False), F(502), 0.07, 0.4, "gauge needle zip (502)")
S(G.shing(r_()), F(505), 0.05, 0.5, "frost shing (505)")
S(G.whirr(0.9, r_(), 120, 420), F(506), 0.07, -0.4, "fan whirring up happily (506)")
S(G.sigh(r_(), 230, 0.7), F(511), 0.06, 0.3, "operator's contented 'ahhh' (511)")
for i, m in enumerate([96, 100, 103]): S(glock(m2f(m), 0.5, r_(), 0.6), F(514) + 0.18 * i, 0.04, -0.3 + 0.3 * i, "heart 'plinks' (514)" if i == 0 else None)

# ============================ AMBIENCE 0-528 ============================
def bus_bed(dur, r, idle=0.0):
    n = ns(dur); out = np.zeros((2, n))
    f = (41 - 11 * idle) * (1 + 0.012 * smooth_noise(n, r, 0.5))
    ph = phase(f)
    eng = sum(np.sin(k * ph + 0.7 * k) / k ** 1.15 for k in range(1, 14)) * (0.8 + 0.2 * np.sin(phase(f / 2)))
    eng = lp(eng, 700) * 0.25
    for ch in range(2):
        rum = lp(colored(n, r, 2.0), 160, 2) * (0.9 - 0.5 * idle)
        road = bp(colored(n, r, 0.8), 250, 3500, 1) * 0.18 * (1 - idle) * (0.85 + 0.15 * smooth_noise(n, r, 0.4))
        out[ch] = rum + road + eng
    for tq in np.arange(0.4, dur - 0.8, 1.3):
        c = G.rattle(0.18, r, 25, None, False) * 0.12 * (1 - 0.7 * idle); k = ns(tq + r.uniform(0, 0.6)); c = c[: n - k]
        out[int(r.integers(2)), k:k + len(c)] += c
    return fades(out, 0.05, 0.05)
b1 = bus(); place(b1, bus_bed(F(330), r_()), 0, 1.0)
amb += b1 * envf([(0, 1), (296, 1), (326, 0), (1080, 0)])[None, :]
ev(0, "AMB: bus engine rumble + road hum (0-312, fades out 296-326)")
hqn = ns(F(530) - F(300)); th = np.arange(hqn) / SR
ac = np.zeros((2, hqn))
for ch in range(2):
    fa = 52 * (1 + 0.02 * np.sin(TAU * 0.4 * th + ch))
    labor = sum(np.sin(k * phase(fa) + k) / k ** 1.3 for k in range(1, 10)) * 0.12 * (0.7 + 0.3 * np.abs(np.sin(TAU * 0.7 * th)))
    wheeze = bp(colored(hqn, r_(), 0.6), 600, 3000, 1) * 0.12 * (0.5 + 0.5 * np.sin(TAU * 1.3 * th) ** 2)
    ac[ch] = lp(labor, 900) + wheeze + lp(colored(hqn, r_(), 1.5), 300) * 0.3
for tq in np.arange(0.2, hqn / SR - 0.4, 0.37):
    c = G.clink(r_(), float(R.uniform(1500, 3500)), 0.1, 0.8) * 0.06; k = ns(tq + R.uniform(0, 0.2)); ac[int(R.integers(2)), k:k + len(c)] += c[: hqn - k]
hq = bus(); place(hq, fades(ac, 0.3, 0.05), F(300))
amb += hq * envf([(0, 0), (300, 0), (322, 1), (480, 1), (512, 0.45), (528, 0.45), (1080, 0.45)])[None, :]
ev(F(300), "AMB: overheated HQ: labouring AC, ticking metal, wheezing fan (300-528; eases 480-512)")

# ============================ THE HARD CUT 528 ============================
for b_ in (mus, sfx, hit, amb, yb): cut_after(b_, F(528))
ev(F(528), "HARD CUT 528: everything silenced")

# PEAK 529-556: the huge 'AHHH' stretch sting + BEAN's enormous yawn
dP = F(548) - F(529)
nP = ns(dP + 0.25); tP = np.arange(nP) / SR; uP = np.clip(tP / dP, 0, 1)
stretch = 2 ** ((np.interp(uP, [0, 0.15, 0.7, 1], [-0.6, 0, 1.2, 1.5])) / 12)      # pitch stretches up as the jaw opens
ahh = np.zeros(nP)
for m, sc in [(46, 0.95), (53, 1.0), (58, 1.05), (62, 1.12), (65, 1.2)]:
    f0 = m2f(m) * stretch * (1 + 0.012 * np.sin(TAU * (5 + 2 * uP) * tP))
    va = np.interp(tP, [0, 0.06, dP * 0.9, dP, dP + 0.02], [0, 1, 1, 0.6, 0])
    ahh += nrm(vox(f0, vowel_track(nP, [(0, "A"), (0.1, "a"), (dP, "a")]), va, r_(), sc, tilt=1.1, breath=0.1, fmax=6000))
for m in (34, 41, 46, 50, 53):
    b = brass(m2f(m), dP, 0.95, r_(), "tuba" if m < 45 else "horn", scoop=-80, rel=0.02)[:nP]
    ahh[:len(b)] += nrm(b) * 0.8 * np.interp(np.arange(len(b)), [0, len(b)], [0.4, 1.0])
ahh = np.tanh(1.2 * nrm(ahh)) * np.interp(tP, [0, 0.03, dP - 0.02, dP + 0.01, tP[-1]], [0, 1, 1, 0, 0])
H(widen(ahh, r_(), 13, 0.9), F(529), 0.5, 0, "PEAK: huge comedic 'AHHH' STRETCH sting (vowel-chord + low brass, pitch stretching up) (529-548)")
Y(cyawn(r_(), F(549) - F(529), 128, 0.92, 1.0, breath=0.7, wob=0.06, crack=0.8, glide=0.55), F(529), 0.4, 0, "PEAK: BEAN's ENORMOUS yawn voice (wobbly, squeaky crack at the top) (529-549)")
S(G.creak(0.5, r_(), 60, 130, scale=0.8), F(531), 0.12, -0.2, "jaw creak (531)")
suck = G.whoosh(dP, r_(), dP * 0.85, 4000, 400, 1.0, 0.06, 0.5)
S(suck, F(529), 0.2, 0, "icy suction VACUUM whoosh into his mouth (529-548)")
for i, (f, p) in enumerate([(2350, -0.7), (2620, 0.7)]):
    nk = ns(F(546) - F(533)); tk = np.arange(nk) / SR
    kw = np.sin(phase(f * (1 + 0.03 * np.sin(TAU * 7 * tk)))) * 0.6 + hp(r_().standard_normal(nk), 3000) * 0.5
    S(kw * np.clip(tk / 0.08, 0, 1) * np.clip((tk[-1] - tk) / 0.1, 0, 1), F(533), 0.06, p, "two kettle-whistle steam jets from the ears (533-546)" if i == 0 else None)
S(G.flap(r_(), 0.15, 1.0, 600, 6000), F(536), 0.1, 0.6, "cap 'fwip' (536)")
for i in range(5): S(G.page(r_(), 0.7), F(538) + 0.05 * i, 0.06, -0.5 + 0.25 * i, "newspaper flutter flying past (538)" if i == 0 else None)
H(rev_cymbal(r_(), F(547) - F(530)), F(530), 0.22, 0.1, "single bright cymbal swell (530-547)")
H(G.chomp(r_()), F(548), 0.38, 0, "jaw snaps shut: comic CHOMP (548)")
S(G.hm(r_(), 190, 0.3), F(551), 0.12, 0, "satisfied 'mm!' (551)")

# ============================ F: SOCIAL 557-800 ============================
gF = tune(F(557), F(790), 104, PROG, MEL, "pizz", 0.9, mshift=0, swing=0.08, comp="pizz", kit="none")
mus += gF * envf([(0, 0), (557, 0), (565, 0.9), (690, 0.9), (700, 0.55), (760, 0.5), (782, 0.0), (1080, 0)])[None, :]
ev(F(557), "MUSIC F: light pizzicato bounce (557-782)")
for i, m in enumerate([72, 77, 81, 79]):
    M(vibes(m2f(m), 0.6, r_(), 1.6), F(716) + 0.24 * i, 0.12, -0.2, None, "heartwarming 'family' motif (716)" if i == 0 else None)
    M(celesta(m2f(m + 12), 0.5, r_(), 1.2), F(716) + 0.24 * i, 0.04, 0.3)
for i, m in enumerate([76, 79]): M(vibes(m2f(m), 0.5, r_(), 1.2), F(738) + 0.22 * i, 0.08, 0.2, None, "smaller 'friends' motif (738)" if i == 0 else None)
M(brass(m2f(34), 0.6, 0.85, r_(), "tuba", scoop=-30, rel=0.25, fall=-4), F(780), 0.2, 0, None, "deflated tuba BWOMP after 'strangers' (780)")
for i, (tq, m) in enumerate([(784, 79), (787, 76), (790.5, 72), (795, 74)]): M(musicbox(m2f(m + 12), 0.6, r_(), 1.2), F(tq), 0.09, 0.2, None, "slowing music box (784-797)" if i == 0 else None)
S(G.sigh(r_(), 170, 0.8), F(785), 0.07, 0, "heavy sleepy sigh (785)")
for i, tq in enumerate([606, 618, 630, 642]):
    S(G.whirr(0.25, r_(), 300, 600), F(tq), 0.04, 0.4, "photocopier whirr + ka-chunk per copy (606-642)" if i == 0 else None)
    S(G.stamp(r_()), F(tq) + 0.25, 0.06, 0.4)
S(ding(r_(), m2f(91), 0.8, 1.0), F(640), 0.06, -0.3, "'aww' chime on 'cares' (640)")
for i, m in enumerate([96, 100]): S(glock(m2f(m), 0.5, r_(), 0.5), F(644) + 0.15 * i, 0.04, -0.3, "heart plinks (644)" if i == 0 else None)
S(G.creak(1.0, r_(), 200, 90, scale=0.6), F(662), 0.04, 0, "bus braking creak (662-692)")
S(nz_burst(r_(), 0.6, 2000, 9000, 0.02, 0.25), F(692), 0.12, 0.5, "air-brake PSSHH (692)")
S(G.airline_chime(r_(), m2f(79), m2f(76)), F(704), 0.06, 0.4, "door 'ding-dong' (704)")
S(bloop(300, 1200, 0.55, 1.0, 0.33, 0.2), F(710), 0.1, 0.3, "CATCH-O-METER rising bloop -> happy ding 100% (710)")
S(ding(r_(), m2f(96), 1.0, 1.2), F(710) + 0.55, 0.08, 0.3)
S(bloop(300, 800, 0.35, 1.0, 0.2, 0.2), F(734), 0.1, 0.3, "meter shorter bloop 60% (734)")
S(brass(m2f(38), 0.35, 0.6, r_(), "tuba", scoop=-20, fall=-3), F(776), 0.1, 0.3, "meter sad 'bwomp' 10% (776)")
S(G.flap(r_(), 0.12, 0.6, 500, 3000), F(778), 0.05, -0.2, "shrug 'shff' (778)")
b3 = bus(); place(b3, bus_bed(F(146), r_()), F(557)); place(b3, bus_bed(F(102), r_(), idle=1.0), F(698))
amb += b3 * envf([(0, 0), (557, 0), (562, 1), (690, 1), (702, 0.7), (790, 0.7), (800, 0), (1080, 0)])[None, :]
ev(F(557), "AMB: bus resumes (557-700), idles at the stop (700-800)")

# ============================ TURN 800 + G: evening room ============================
S(G.whoosh(F(800) - F(788), r_(), F(10), 300, 1500, 0.8, 0.05, 0.05), F(788), 0.1, 0, "eyelid blink whoosh closing (788-800)")
H(thump(r_(), 80, 40, 1.0, 0.4, 0.07), F(799.5), 0.2, 0, "muffled lid thump (800)")
for b_ in (mus, sfx, amb, yb): cut_after(b_, F(800), 0.03)
H(rev_cymbal(r_(), 0.5), F(800) - 0.5, 0.08, 0)
for i, m in enumerate([53, 60, 64, 69, 72, 76]):
    H(fm_bell(m2f(m), 2.5, 0.6, 1.0, 1.8, 0.2, 1.3), F(800) + 0.03 * i, 0.12, -0.4 + 0.16 * i, "TURN sting: soft Rhodes Fmaj9 bloom + glock sparkle (800)" if i == 0 else None)
for i, m in enumerate([84, 88, 91]): H(glock(m2f(m), 0.5, r_(), 1.2), F(801) + 0.07 * i, 0.06, 0.3)
LPROG = [(41, [64, 69, 72, 76]), (38, [65, 69, 72, 77]), (46, [65, 69, 74, 77]), (36, [64, 67, 70, 74])]
LMEL = [(0, 72, 1), (1.5, 76, 0.5), (2, 74, 1.5), (4, 69, 1), (5.5, 72, 0.5), (6, 70, 2),
        (8, 69, 1), (9.5, 74, 0.5), (10, 72, 1.5), (12, 67, 1), (13, 70, 1), (14, 69, 2)]
gG = tune(F(803), F(1068), 74, LPROG, LMEL, "rhodes", 1.0, swing=0.1, comp="rhodes", kit="shaker")
gG = lp(gG, 5500)
mus += gG * envf([(0, 0), (803, 0), (812, 1), (944, 1), (952, 0.2), (962, 0.0), (987, 0.0), (995, 0.6), (1014, 0.6), (1030, 0.35), (1046, 0.35), (1056, 0.0), (1080, 0)])[None, :]
ev(F(803), "MUSIC G: lo-fi lullaby (Rhodes + sub + shaker + vinyl crackle) (803-1046); drops to SILENCE 958-987")
vin = bus(); vn = ns(F(1078) - F(800))
place(vin, widen(G.crackle(r_(), vn / SR, 25, (1500, 7000), None, 0.6) + hp(colored(vn, r_(), 0.3), 3000) * 0.015, r_(), 7, 0.6), F(800))
mus += vin * envf([(0, 0), (800, 0), (806, 1), (950, 1), (958, 0), (987, 0), (995, 1), (1070, 1), (1078, 0), (1080, 0)])[None, :] * 0.25
for i, (b_, m) in enumerate([(0, 62), (0.5, 63), (1, 64), (2, 60), (2.5, 61), (3, 62), (4, 57), (4.5, 58), (5, 60), (6.5, 65)]):
    M(pluck(m2f(m), 0.7, r_(), 0.3, 0.75), F(988) + b_ * 0.27, 0.13, 0.3, None, "sneaky plucked tiptoe figure (988-1012)" if i == 0 else None)
S(G.whoosh(0.8, r_(), 0.5, 150, 700, 0.8, 0.15, 0.05), F(996), 0.08, 0, "camera push 'whoomp' (soft) (996)")
for i, m in enumerate([79, 84]): H(glock(m2f(m), 0.6, r_(), 0.7), F(1038) + 0.1 * i, 0.12, 0.2, "smug sting after 'yet': glock 'ting-TING' + muted wah (1038)" if i == 0 else None)
H(mute_tpt(m2f(67), 0.3, 0.6, r_(), fall=-1), F(1038) + 0.05, 0.12, -0.2)
S(lp(G.grunt(r_(), 150, 0.35), 700), F(1036), 0.08, 0, "the fight: muffled 'mmmph' (1036)")
M(brass(m2f(46), F(1072) - F(1050), 0.7, r_(), "tuba", scoop=-30, rel=0.2, fall=-7), F(1050), 0.11, 0.1, None, "deflating trombone glide (1050-1072)")
for i, m in enumerate([41, 53, 60, 64, 69, 72]):
    x = fm_bell(m2f(m), F(1078) - F(1062) - 0.04 * i, 0.5, 1.0, 1.0, 0.25, 1.0)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.25), len(x)], [1, 1, 0])
    M(x, F(1062) + 0.04 * i, 0.12, -0.4 + 0.16 * i, None, "BUTTON: lullaby resolves on a soft last Fmaj7 chord, out by 1078" if i == 0 else None)
S(G.snore(r_(), 0.7, 30, 0.5), F(800), 0.07, -0.3, "dog snoring softly 'zzz' (800-812)")
S(G.snore(r_(), 0.4, 30, 0.4), F(806) + 0.25, 0.05, -0.3)
S(G.sniff(r_()), F(812), 0.12, -0.3, "dog snort as it wakes (812)")
for i, tq in enumerate([880, 885]): S(thump(r_(), 110, 55, 1.0, 0.25, 0.05), F(tq), 0.14, -0.3, "tail thump-thump (880)" if i == 0 else None)
for i, m in enumerate([70, 74, 77]): M(mute_tpt(m2f(m), 0.14 if i < 2 else 0.4, 0.6, r_()), F(896) + 0.13 * i, 0.1, 0.2, None, "small proud brass 'ta-da' on 'humans' (896)" if i == 0 else None)
S(ding(r_(), m2f(91), 1.0, 1.4), F(944), 0.12, 0.3, "big satisfying tick 'DING!' (944)")
S(G.zap(r_(), 0.18), F(966), 0.06, 0.4, "cross 'bzzt' (966)")
S(G.cricket(0.5, r_(), 4400, 2.0), F(968), 0.08, 0.5, "one cricket chirp in the silence (968)")
S(G.tumbleweed(F(986) - F(972), r_()), F(972), 0.08, -0.4, "tumbleweed rustle (972-986)")
roomn = F(1080) - F(800)
rm = bus(); place(rm, G.room_tone(roomn, r_()), F(800), 0.6)
for i, tq in enumerate(np.arange(F(800) + 0.2, DUR - 0.3, 1.0)): place(rm, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), 0.5), tq, 0.08)
place(rm, widen(G.crickets(roomn, r_(), 2) * 0.03, r_(), 9, 0.6), F(800))
hn = ns(roomn); place(rm, pan(np.sin(phase(np.full(hn, 120.0))) * 0.004 + np.sin(phase(np.full(hn, 240.0))) * 0.002, -0.4), F(800))
amb += rm * envf([(0, 0), (800, 0), (803, 1), (950, 1), (958, 0.5), (1070, 1), (1078, 0), (1080, 0)])[None, :]
ev(F(800), "AMB: evening room: room tone, ticking clock, faint crickets, lamp hum (800-1078)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.4, 13, hf=1.6); IR_BUS = make_ir(0.25, 7, hf=1.8)
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N]
sfx = sfx + 0.1 * convolve_st(sfx, IR_ROOM)[:, :N]
yb = yb + 0.12 * convolve_st(yb, IR_BUS)[:, :N]
hit = hit + 0.08 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.05 * convolve_st(amb, IR_ROOM)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb, yb = trim(mus), trim(sfx), trim(hit), trim(amb), trim(yb)
for b_ in (mus, sfx, amb, yb, hit): b_[:, ns(F(528)):ns(F(529))] = 0.0   # no reverb tails across the 528 hard cut

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -23.0))
YB_T = float(os.environ.get("YB_T", -22.0)); HIT_T = float(os.environ.get("HIT_T", -11.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.0 * duck) / 20))
yy = carve(to_lufs(yb, YB_T) * 10 ** ((-9.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-3.0 * duck) / 20)
s = s + yy
raw = hp(v + m + s + hm + a, 25)
cg = np.ones(N); i0, i1 = ns(F(528)), ns(F(529)) - ns(0.003)   # the 528 hard cut stays dead (kills the HP filter's ring-out)
cg[i0 - ns(0.003):i0] = np.linspace(1, 0, ns(0.003)); cg[i0:i1] = 0; cg[i1:i1 + ns(0.003)] = np.linspace(0, 1, ns(0.003))
raw = raw * cg[None, :]
def limit(x): return limiter(x, -1.4, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
tail_n = ns(0.06); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
print("hard cut 528 window peak dBFS", round(20 * np.log10(np.abs(mix[:, ns(F(528)) + 50:ns(F(529)) - 50]).max() + 1e-12), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
