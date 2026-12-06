# Sound for "Puppet Fingers" (FingerShort), Bean Stories: 33.0 s (990 frames @ 30 fps), 48 kHz stereo, N = 1584000.
# Adapted from weight-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: the groan "NNNNGH", the heave blats, the snore, the "hm?" / "eh?" / "nope" are filtered noise, brass, plucks and
# synth tones, never a voice; the formant 'vox' engine is NOT used). All melodies are original.
# Cues keyed off /home/user/lookmatch/FINGER_BRIEF.md (AUDIO), BEAT / deskAt / stageAt / pupAt / tiedAt / trickAt / memeAt /
# endAt in src/videos/finger/story.ts, ../voice/words.json.
# THE CONCEPT: A MARIONETTE SHOW. (1) THE STRINGS: a plucked-string motif (every finger wiggle / puppet hop = a pluck, rising
# thumb -> little); (2) a playful clip-clop puppet-theatre WALTZ (G major 3/4: music box, celesta, pizzicato, woodblocks, a toy
# reed pad), a cheeky pizzicato hook tune in the sunny kitchen, a DRAMATIC E-minor spotlight waltz after THE TURN (459), a sneaky
# dusk tiptoe theme, THE PEAK (644: brass WAH + the rubbery "NNNNGH" strain, cut dead at 682) and a light bouncy outro.
# Every hard cut (459, 502, 644, 682, 900) is a per-section buffer with 4 ms ramps; the FOREARM IRIS (204-219) is not a cut.
# 74, 365, 762 are seamless (nothing changes there). The narration gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, musicbox, pluck, pad, cymbal, brass, timpani, celesta, bassoon, organ,
                         cello, snare, snare_roll)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 990
DUR = TOTAL / FPS; N = 1584000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 33.0) < 1e-6 and TOTAL * SR // FPS == N == 1584000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261206 + 37)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
TIME = np.arange(N) / SR

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 459, 502, 644, 682, 900, 990]
KINDS = ("m", "s", "d", "h", "a")  # music (room), sfx (room), sfx dry, the peak, ambience
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])))) for i in range(len(CUTS) - 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(len(CUTS) - 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    i = sec_of(t)
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    place(B[(i, kind)], pan(x, p) if x.ndim == 1 else x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, name)
def A(x, t, g=1.0, p=0.0, name=None): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))

# ============================ KIT (own synthesis) ============================
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dg=0.0, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 + dg * i)
    return sh
def boop2(f1, f2, d1=0.07, d2=0.11, gap=0.02):
    return add(blip(f1, f1 * 1.02, d1, 1.0, 0, 0.15), at(blip(f2 * 0.96, f2, d2, 1.0, 0, 0.15), d1 + gap))
def tap(r, g=1.0):
    """a soft fingertip tap (a little muffled knock)"""
    return add(thump(r, 260, 150, 1.0, 0.06, 0.012), 0.25 * G.tick(r, 1600, 0.002, 1.0)) * g
def twang(f, r, d=0.5, bend=0.12, wob=0.0):
    """a taut string 'twang': a bright pluck whose pitch springs up + settles (+ an optional rattly wobble)"""
    n = ns(d); t = np.arange(n) / SR
    fr = f * (1 + bend * np.exp(-t / 0.03)) * (1 + wob * np.exp(-t / 0.15) * np.sin(TAU * 17 * t))
    ph = phase(fr); y = sum(np.sin(k * ph + 0.3 * k) / k ** 0.9 * np.exp(-t * (6 + 5 * k)) for k in range(1, 12))
    y += hp(r.standard_normal(n), 2500) * np.exp(-t / 0.002) * 0.3
    return fades(np.tanh(1.3 * nrm(y)), 0.0004, 0.05)
def clack(r, f=1700, g=1.0):
    """a wooden marionette clack (two hard wood bars)"""
    y = add(G.woodblock(r, f, 1.0, 0.1), at(0.6 * G.woodblock(r, f * 1.33, 1.0, 0.08), 0.018))
    return fades(y * g, 0.0004, 0.02)
def glorp(r, f0=170, d=0.32):
    """a muffled squishy 'glorp' lump under the skin: a wet low bloop + a squelch flutter (no voice)"""
    n = ns(d); t = np.arange(n) / SR
    f = f0 * np.interp(t, [0, d * 0.4, d], [0.8, 1.35, 0.9])
    y = np.sin(phase(f)) * np.interp(t, [0, 0.03, d * 0.6, d], [0, 1, 0.6, 0])
    sq = bp(colored(n, r, 0.6), 250, 1400, 1) * (0.5 + 0.5 * np.sin(phase(np.interp(t, [0, d], [28, 16])))) ** 3
    sq *= np.interp(t, [0, 0.05, d], [0, 1, 0])
    return fades(lp(nrm(y) + 0.6 * nrm(sq), 1800), 0.004, 0.04)
def rope_creak(r, d=0.35, a=1.0, scale=1.0):
    return G.creak(d, r, 60, 140, G.WOOD, [(0, 0), (0.2, 1), (0.7, 0.8), (1, 0)], rough=0.18, noise=0.03, scale=scale) * a
def whizz(r, d=0.4, up=True):
    """a rope whizz (a placard flying on its lines): a fast airy zip + a pulley ratchet"""
    w = nrm(G.whoosh(d, r, d * (0.6 if up else 0.3), 700, 4500, 0.6, d * 0.2, 0.4))
    n = len(w); t = np.arange(n) / SR
    rt = np.zeros(n); tm = 0.0
    while tm < d * 0.9:
        G._place_mono(rt, G.tick(r, 2800, 0.0015, 1.0), tm); tm += 1 / (40 + 30 * np.sin(np.pi * tm / d))
    return fades(w + 0.25 * nrm(rt) * np.sin(np.pi * np.clip(t / d, 0, 1)), 0.003, 0.04)
def synth_grunt(r, d=0.16, f0=140):
    """a 'hup!' heave: a short muted-brass blat + an air push (no voice)"""
    b = G.mute_tpt(f0, d, 0.9, r, fall=-1.0)
    n = len(b); t = np.arange(n) / SR
    air = bp(r.standard_normal(n), 300, 2000, 1) * np.interp(t, [0, 0.01, d, d + 1], [0, 1, 0, 0])
    return fades(nrm(b) + 0.35 * nrm(air), 0.002, 0.03)
def strain_groan(r, d):
    """THE PEAK 'NNNNNGGGHHH': a rubbery, nasal strained synth buzz (a pulse through a muffled nasal resonance, NOT a voice):
    the pitch climbs + wobbles on the frame-pair quake (7.5 Hz), throbs on the 4-frame vein, + a gritted-teeth hiss of noise"""
    n = ns(d); t = np.arange(n) / SR
    quake = np.sign(np.sin(TAU * 7.5 * t + 0.1)); quake = ndimage.uniform_filter1d(quake, ns(0.02))
    f = np.interp(t, [0, 0.25, d * 0.75, d], [118, 132, 165, 175]) * (1 + 0.035 * quake) * (1 + 0.01 * smooth_noise(n, r, 9))
    ph = phase(f)
    y = sum(np.sin(k * ph + 0.17 * k) / k ** 0.7 for k in range(1, 40))
    y = lp(y, 1500, 2); y = peq(y, 260, 10, 2.5); y = peq(y, 1100, 6, 3.0)
    hiss = bp(colored(n, r, 0.2), 3000, 8000, 1); hiss = 0.12 * hiss / (np.abs(hiss).max() + 1e-9)
    vein = 1 + 0.18 * (np.floor(t * FPS / 4) % 2)
    e = np.interp(t, [0, 0.03, 0.4, d - 0.05, d], [0, 0.85, 1.0, 1.0, 0.9]) * vein
    y = np.tanh(2.2 * nrm(y) + hiss) * ndimage.uniform_filter1d(e, ns(0.01))
    return fades(y, 0.003, 0.004)
def tension_eee(r, d):
    """a stretched-rope / creaking-string tension 'eeeeEEE' rising"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 520 * 3.2 ** (u ** 1.3) * (1 + 0.006 * np.sin(TAU * 7.5 * t))
    y = np.sin(phase(f)) + 0.3 * np.sin(2 * phase(f))
    cr = nrm(G.creak(d, r, 35, 160, G.RUBBER, [(0, 0.2), (0.6, 0.7), (1, 1)], rough=0.2, noise=0.02))[:n]
    return fades((nrm(y) * 0.6 + cr * 0.5) * np.interp(u, [0, 0.2, 1], [0.2, 0.7, 1.0]), 0.01, 0.004)
def kachunk(r):
    """the BIG LEVER: a huge metallic 'KA-CHUNK' (latch clank + heavy thud + spring ring)"""
    y = add(nrm(G.clank(r, 420, 1.0)), at(nrm(G.clank(r, 300, 1.0)), 0.06), 0.9 * nrm(thump(r, 110, 40, 1.0, 0.5, 0.12)),
            0.3 * nrm(modal(0.7, [(1350, 1.0, 0.25), (2900, 0.5, 0.12), (4400, 0.3, 0.06)], r)))
    return fades(np.tanh(1.6 * nrm(y)), 0.0004, 0.08)
def spot_thoom(r):
    """the SPOTLIGHT bang-on: a heavy hollow 'THOOM' (sub drop + a big filtered boom) + an arc-carbon buzz"""
    d = 1.4; n = ns(d); t = np.arange(n) / SR
    sub = np.sin(phase(np.geomspace(90, 38, n))) * np.exp(-t / 0.35)
    boom = lp(colored(n, r, 1.0), 300) * np.exp(-t / 0.18)
    buzz = G.bzzzt(r, 0.18); buzz = np.pad(buzz, (0, max(0, n - len(buzz))))[:n]
    return fades(nrm(sub) + 0.6 * nrm(boom) + 0.18 * nrm(buzz), 0.0005, 0.1)
def fizz_out(r, d=0.22):
    """the footlights fizzing out: a crackle + a falling filament whine"""
    n = ns(d); t = np.arange(n) / SR
    cr = G.crackle(r, d, 70, (2000, 8000), None, 0.6)[:n]
    cr = np.pad(cr, (0, n - len(cr)))
    wh = np.sin(phase(np.geomspace(2400, 500, n))) * np.exp(-t / 0.08) * 0.3
    return fades(nrm(cr) + wh, 0.002, 0.04)
def tremolo_strain(r, d):
    """'lift your ring finger': a rising string tremolo (bowed, fast strokes), pitch + intensity climbing, unresolved"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    y = np.zeros(n)
    for mm_, g in ((62, 1.0), (63, 0.7), (50, 0.6)):
        f = m2f(mm_) * 2 ** (5 * u ** 1.4 / 12)
        ph = phase(f); y += g * sum(np.sin(k * ph + k) / k for k in range(1, 14))
    trem = (0.5 + 0.5 * np.sin(phase(np.interp(t, [0, d], [11, 18])))) ** 1.5
    y = peq(lp(y, 3500, 2), 900, 4, 1.0) * trem
    return fades(y * np.interp(u, [0, 0.15, 1], [0.0, 0.45, 1.0]), 0.02, 0.004)
def nope2(r):
    """a deadpan two-note 'nope' (a muted trumpet falling a third, not a voice)"""
    return add(nrm(G.mute_tpt(m2f(67), 0.12, 0.8, r)), at(nrm(G.mute_tpt(m2f(63), 0.28, 0.8, r, fall=-0.6)), 0.15))
def zipwind(r, d):
    """the TANGLE: a frantic whirring string 'zzzip-zip-zip' winding on (accelerating zips + a spinning whirr)"""
    n = ns(d); y = np.zeros(n); tm = 0.0; k = 0
    while tm < d - 0.05:
        z = G.whoosh(0.09, r, 0.05, 1500 + 300 * (k % 3), 6000, 0.5, 0.02, 0.6)
        G._place_mono(y, nrm(z) * (0.6 + 0.4 * (k % 2)), tm); k += 1; tm += 0.12 * (1 - 0.5 * tm / d)
    y = nrm(y) + 0.4 * nrm(G.whirr(d, r, 200, 700))[:n]
    return fades(y, 0.004, 0.03)
def sproing(r):
    """a messy tangle 'sproing': two detuned boings + a rattle"""
    return add(nrm(G.boing(r, 210, 0.9)), 0.7 * nrm(G.boing(r, 290, 0.8)), at(0.3 * nrm(G.rattle(0.3, r, 60, None, False)), 0.02))

# ============================ MUSIC ============================
# ---- A THE HOOK (0-112): a cheeky pizzicato hook tune, G major, 4/4, one beat = 15 frames (120 bpm) ----
BH = 15 / FPS
HPROG = [(43, [59, 62, 67]), (48, [60, 64, 67]), (38, [57, 62, 66]), (43, [59, 62, 67])]
HMEL = [[(0, 74), (0.5, 76), (1, 74), (1.5, 71), (2.5, 67), (3, 71)],
        [(0, 72), (0.5, 76), (1, 79), (2, 76), (3, 72)],
        [(0, 74), (0.5, 72), (1, 69), (1.5, 72), (2, 78), (3, 74)],
        [(0, 71), (1, 67), (1.5, 69), (2, 71), (3, 74)]]
def hook(t0, t1, vol=1.0, bar0=0, bounce=False):
    bar = 4 * BH; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = HPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.05, 0.4, r_(), 0.3, 0.5, 1100, 6), tb, 0.05 * vol)
        for b_, off in ((0, 0), (2, 7)):
            if tb + b_ * BH < t1: M(pluck(m2f(bm + off), 0.7, r_(), 0.55, 0.3, 0.2), tb + b_ * BH, 0.20 * vol, -0.15)
        for b_ in ((1, 3) if not bounce else (0.5, 1, 1.5, 2.5, 3, 3.5)):
            if tb + b_ * BH < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m + 12), 0.4, r_(), 0.25, 0.6, 0.15), tb + b_ * BH + 0.01 * j, 0.035 * vol, 0.3)
        if bounce:
            for b_ in (1, 3):
                if tb + b_ * BH < t1: M(G.woodblock(r_(), 1500, 1.0, 0.08), tb + b_ * BH, 0.05 * vol, 0.35)
        for b_, m in HMEL[(k + bar0) % 4]:
            if tb + b_ * BH < t1:
                M(pluck(m2f(m), 0.75, r_(), 0.5, 0.75, 0.13), tb + b_ * BH, 0.13 * vol, 0.1)
                M(glock(m2f(m + 12), 0.45, r_(), 0.5), tb + b_ * BH + 0.003, 0.035 * vol, -0.1)
        k += 1
hook(0.0, F(112), 1.0)
ev(0, "MUSIC: A the sunny kitchen: a cheeky pizzicato HOOK tune, G major 4/4 120 bpm (pizz + glock doubling, soft pad) (0-112)")
# ---- B THE FOREARM (112-204): a creepy-curious low woodwind + a tense held note on the stare, then the riser into the iris ----
CRP = [(0, 55), (1, 56), (2, 55), (3, 51), (4, 52), (6, 55), (7, 58)]
for b_, m in CRP:
    tq = F(114) + b_ * BH
    if tq < F(150): M(bassoon(m2f(m - 12), 0.22, 0.7, r_()), tq, 0.12, 0.05)
for b_ in range(0, 9, 2):
    tq = F(114) + b_ * BH
    if tq < F(150): M(pluck(m2f(43 - (b_ // 2) % 2), 0.6, r_(), 0.5, 0.2, 0.2), tq, 0.12, -0.2)
M(pad([m2f(m) for m in (43, 50, 56)], F(150) - F(114), 0.4, r_(), 0.3, 0.3, 700, 8), F(114), 0.05)
ev(F(114), "MUSIC: B 'watch your forearm': a creepy-curious low staccato bassoon + low pizz (114-150)")
M(cello(m2f(51), F(186) - F(150), 0.6, r_(), 0.25, 0.25, 8.0), F(150), 0.10, -0.1)
M(cello(m2f(62), F(186) - F(152), 0.45, r_(), 0.35, 0.25, 10.0), F(152), 0.06, 0.15)
ev(F(150), "MUSIC: ... the STARE: a tense held cello Eb + D (150-186)")
rz = st(pad([m2f(m) for m in (55, 62, 67, 71, 74)], F(219) - F(186), 0.5, r_(), 0.3, 0.05, 2400, 10))
rz = fades(rz * np.linspace(0.15, 1, rz.shape[1])[None, :], 0.02, 0.01); M(rz, F(186), 0.07)
for j, m in enumerate((67, 71, 74, 79, 83, 86, 91)): M(musicbox(m2f(m + 12), 0.5, r_(), 1.0), F(196) + 0.06 * j, 0.05, -0.4 + 0.13 * j)
ev(F(186), "MUSIC: ... a rising G-major pad + a music-box run up into the iris (186-219)")
# ---- C THE PUPPET THEATRE WALTZ (219-459): G major 3/4, one beat = 12 frames (150 bpm), bar = 36 frames ----
BW = 12 / FPS
WPROG = [(43, [59, 62, 67]), (38, [57, 60, 66]), (38, [57, 60, 66]), (43, [59, 62, 67]),
         (48, [60, 64, 67]), (43, [59, 62, 67]), (38, [57, 60, 66]), (43, [59, 62, 67])]
WMEL = [[(0, 71), (1, 74), (2, 79)], [(0, 78), (1.5, 76), (2, 74)], [(0, 72), (1, 74), (2, 76)], [(0, 74), (2, 71)],
        [(0, 76), (1, 79), (2, 84)], [(0, 83), (1.5, 81), (2, 79)], [(0, 78), (1, 79), (2, 81)], [(0, 79), (1, 74), (2, 67)]]
def reed(ch, d, r):
    """a little toy accordion / reed pad (organ drawbars, reedy)"""
    return organ([m2f(m) for m in ch], d, 0.6, r, 0.04, 0.12, ((1, 1.0), (2, 0.7), (3, 0.6), (4, 0.4), (5, 0.3), (6, 0.2)), 6.5)
def waltz(t0, t1, vol=1.0, bar0=0, full=1.0, mel=True):
    bar = 3 * BW; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = WPROG[(k + bar0) % 8]
        M(pluck(m2f(bm), 0.8, r_(), 0.6, 0.3, 0.2), tb, 0.22 * vol, -0.15)
        M(G.woodblock(r_(), 900, 1.0, 0.1), tb, 0.06 * vol * full, -0.3)
        for b_ in (1, 2):
            tq = tb + b_ * BW
            if tq < t1:
                M(reed(ch, BW * 0.55, r_()), tq, 0.10 * vol * full)
                for j, m in enumerate(ch): M(pluck(m2f(m + 12), 0.4, r_(), 0.22, 0.55, 0.15), tq + 0.008 * j, 0.03 * vol, 0.3)
                M(G.woodblock(r_(), 1500 if b_ == 1 else 1250, 1.0, 0.08), tq, 0.07 * vol * full, 0.35 if b_ == 1 else -0.35)
        if mel:
            for b_, m in WMEL[(k + bar0) % 8]:
                tq = tb + b_ * BW
                if tq < t1:
                    M(musicbox(m2f(m + 12), 0.6, r_(), 1.0), tq, 0.10 * vol, 0.12)
                    M(celesta(m2f(m), 0.6, r_(), 0.8), tq + 0.004, 0.08 * vol, -0.12)
        k += 1
waltz(F(219), F(363), 0.85, 0, 0.6)
ev(F(219), "MUSIC: C the PUPPET-THEATRE WALTZ in, G major 3/4 150 bpm (music box + celesta tune, pizz oom-pah-pah, toy reed pad, woodblock clip-clop) (219-363)")
waltz(F(363), F(459), 1.0, 4, 1.0)  # the same bar grid (bar 4 at 363): seamless across 365
ev(F(363), "MUSIC: ... the waltz FULL for the strings (363-459)")
# ---- D THE TURN (459-502): music cut dead; a dramatic low drone + timpani roll under 'now the weird part' + minor stabs ----
dr = organ([m2f(m) for m in (28, 40, 47)], F(502) - F(468), 0.7, r_(), 0.25, 0.05, ((0.5, 1.0), (1, 1.0), (2, 0.5), (3, 0.3)), 0.8)
M(dr, F(468), 0.14, name="D the TURN: a dramatic low E drone (468-502) ...")
for tq, v_ in snare_roll(F(468), F(500), 0.25, 0.7, r_(), 18):
    M(timpani(m2f(28), v_, r_(), 0.5), tq, 0.10, -0.1)
ev(F(468), "MUSIC: ... + a timpani roll swelling under 'now the weird part' (468-500)")
for fr_, ch in ((471, [52, 55, 59, 64]), (483, [52, 55, 60, 64])):
    M(pad([m2f(m) for m in ch], 0.35, 0.8, r_(), 0.02, 0.3, 2500, 6), F(fr_), 0.10)
    M(pan(brass(m2f(ch[0] - 12), 0.3, 0.8, r_(), "horn", rel=0.15)), F(fr_), 0.09)
ev(F(471), "MUSIC: ... the dramatic spotlight version: two E-minor brass/string stabs (471, 483)")
# ---- E THE TRICK (502-644): the dusk kitchen, a sneaky tiptoe pizzicato 'trick' theme (low, sparse), E minor ----
TIP = [(0, 52), (0.5, 55), (1, 59), (1.5, 55), (2, 57), (2.5, 60), (3, 63), (3.5, 59)]
for rep in range(5):
    for b_, m in TIP:
        tq = F(504) + (rep * 4 + b_) * BH
        if tq < F(600): M(pluck(m2f(m), 0.5, r_(), 0.22, 0.4, 0.2), tq, 0.10, -0.2 + 0.15 * (b_ % 2))
    if F(504) + rep * 4 * BH < F(600): M(pluck(m2f(40), 0.6, r_(), 0.5, 0.2, 0.2), F(504) + rep * 4 * BH, 0.12, -0.1)
M(pad([m2f(m) for m in (40, 52, 55, 59)], F(603) - F(504), 0.3, r_(), 0.6, 0.3, 700, 6), F(504), 0.05)
ev(F(504), "MUSIC: E the dusk kitchen: a sneaky tiptoe pizzicato 'trick' theme, E minor, sparse (504-600)")
M(pan(tremolo_strain(r_(), F(644) - F(603))), F(603), 0.16, 0, "... 'lift your ring finger': a RISING STRAIN string tremolo, building, unresolved (603-644)")
# ---- G THE KNOT + THE BUTTON (682-900): the DRAMATIC SPOTLIGHT WALTZ, E minor 3/4, beat = 16 frames, bar = 48 ----
BS = 16 / FPS
SPROG = [(40, [55, 59, 64]), (47, [54, 57, 63]), (45, [57, 60, 64]), (40, [55, 59, 64])]
SMEL = [[(0, 71), (1, 72), (2, 71)], [(0, 66), (2, 63)], [(0, 69), (1, 72), (2, 76)], [(0, 71)]]
dr2 = organ([m2f(m) for m in (28, 40, 47)], F(858) - F(682), 0.55, r_(), 0.05, 0.6, ((0.5, 1.0), (1, 1.0), (2, 0.5), (3, 0.3)), 0.7)
M(dr2, F(682), 0.10)
for k in range(5):
    tb = F(684) + k * 3 * BS
    if tb >= F(858): break
    bm, ch = SPROG[k % 4]
    M(timpani(m2f(bm - 12), 0.6, r_(), 1.2), tb, 0.10, -0.1)
    M(pan(cello(m2f(bm), 3 * BS * 0.9, 0.55, r_(), 0.05, 0.2, 10.0)), tb, 0.08, -0.15)
    for b_ in (1, 2):
        if tb + b_ * BS < F(858):
            for j, m in enumerate(ch): M(pluck(m2f(m), 0.45, r_(), 0.3, 0.4, 0.15), tb + b_ * BS + 0.01 * j, 0.04, 0.25)
    for b_, m in SMEL[k % 4]:
        if tb + b_ * BS < F(858):
            M(celesta(m2f(m + 12), 0.6, r_(), 1.2), tb + b_ * BS, 0.07, 0.1); M(musicbox(m2f(m), 0.5, r_(), 1.0), tb + b_ * BS, 0.04, -0.1)
ev(F(682), "MUSIC: G the DRAMATIC SPOTLIGHT WALTZ, E minor 3/4 112.5 bpm (low E drone, timpani + cello downbeats, celesta tune) (682-858)")
waltz(F(862), F(900), 0.45, 4, 0.4)
ev(F(862), "MUSIC: ... the shrug: the G-major waltz returns softly (862-900)")
# ---- H FOLLOW (900-990): a light bouncy outro reprise of the hook + a warm final chord ----
hook(F(900), F(960), 0.9, 0, bounce=True)
ev(F(900), "MUSIC: H the light BOUNCY OUTRO: the hook tune reprise (pizz + glock, bouncy offbeats, woodblock) (900-960)")
fin = [43, 55, 59, 62, 67, 69, 71, 74]
M(pad([m2f(m) for m in fin], F(985) - F(960), 0.5, r_(), 0.05, 0.4, 1500, 7), F(960), 0.11)
for j, m in enumerate(fin[1:]): M(G.harp(m2f(m), 0.55, r_(), 1.2), F(960) + 0.03 * j, 0.06, -0.3 + 0.1 * j)
ev(F(960), "MUSIC: a warm final Gadd9 chord + harp roll (960-987, tails faded by 987)")

# ============================ SFX ============================
# A THE HOOK (0-74)
S(G.xray_vwoom(r_(), 0.9), F(15), 0.16, 0.2, "the X-RAY 'vwomm' shimmer as the hand glows (15-21 ...)")
S(add(blip(500, 1400, 0.08, 1.0, 0, 0.2), at(G.bloop(600, 1300, 0.12, 1.0, 0.04, 0.2), 0.05)), F(17), 0.12, 0.3, "the 'MUSCLES: 0' tag pop-in (17-23)")
S(G.ding(r_(), m2f(84), 1.0, 0.9), F(26), 0.14, 0.3, "a dry 'zero' ding on 'muscle' (26)")
S(add(pluck(m2f(74), 0.8, r_(), 0.4, 0.6, 0.15), at(pluck(m2f(79), 0.8, r_(), 0.5, 0.6, 0.15), 0.12)), F(44), 0.12, 0.3, "a puzzled 'hm?' pluck pair on the hand shrug (44)")
# B THE WIGGLE (74-104): pitter-patter: a rippling run of five plucks thumb -> little on the wiggle phase (wph = (f-74)/9)
PENT = [67, 69, 71, 74, 76]
first = True
for c in range(0, 4):
    for i in range(5):
        fr_ = 74 + 9 * (c + i / 5)
        if fr_ >= 104: continue
        env = min(1.0, (fr_ - 74) / 6 + 0.3) * min(1.0, (104 - fr_) / 6)
        S(add(pluck(m2f(PENT[i] + 12), 0.6, r_(), 0.22, 0.45, 0.15), 0.5 * tap(r_())), F(fr_), 0.06 * env, -0.3 + 0.15 * i,
          "THE WIGGLE: a soft pitter-patter ripple of five plucks + fingertip taps, thumb -> little (74-104)" if first else None); first = False
# C THE FOREARM (112-204): a squishy 'glorp' per ripple lump (rph = (f-112)/14), louder + squelchier on 'something's moving'
k = 0
while True:
    fr_ = 113 + 14 * k
    if fr_ >= 200: break
    creepy = 150 <= fr_ <= 182
    S(glorp(r_(), 150 + 25 * (k % 3), 0.3), F(fr_), (0.11 if creepy else 0.07), (-0.25 if k % 2 else 0.25),
      "the forearm RIPPLE: a muffled squishy 'glorp' per lump, panned (113-200)" if k == 0 else None); k += 1
S(G.hose_squish(r_(), F(179) - F(154)), F(154), 0.10, 0.1, "'something's moving in there': a creepy-funny SQUELCHY rubbery ripple (154-179)")
S(add(G.splort(r_(), 0.4) * 0.5, at(glorp(r_(), 120, 0.35), 0.15)), F(165), 0.07, -0.2)
S(G.gulp(r_(), 1.2), F(180), 0.12, 0.0, "the nervous GULP (180-185)")
S(G.whoosh(F(222) - F(186), r_(), F(219) - F(186), 200, 3800, 0.9, F(5), 0.35), F(186), 0.24, 0, "the push in + THE FOREARM IRIS: a rising X-ray whoosh (186-222, carries across 219) ...")
S(G.xray_vwoom(r_(), F(222) - F(196)), F(196), 0.14, 0, "... + an X-ray 'vwomm' shimmer opening (196-222)")
S(sparkle([79, 83, 86, 91, 95, 98], 0.06, -0.5, 0.2, 0.4, 0.1), F(204), 0.10, 0, "... + an iris sparkle across 219")
# D THE PUPPETS (219-365)
S(rope_creak(r_(), 0.5), F(226), 0.05, -0.4, "creaky stage boards (226, 286)")
S(rope_creak(r_(), 0.45, scale=0.8), F(286), 0.04, 0.4)
S(add(nrm(brass(m2f(67), 0.1, 0.9, r_(), "stab")), at(nrm(brass(m2f(71), 0.1, 0.9, r_(), "stab")), 0.09),
      at(nrm(brass(m2f(74), 0.45, 0.95, r_(), "stab", rel=0.2)), 0.18)), F(238), 0.20, 0.0, "a 'TA-DA!' brass fanfare stab on 'puppets' (238-253) ...")
S(sparkle([86, 91, 95, 98, 103], 0.05, -0.4, 0.2, 0.6), F(245), 0.10, 0, "... + a sparkle (245)")
for j, fr_ in enumerate((310, 314, 318, 322, 326)):
    S(boop2(m2f(76 + 2 * j), m2f(81 + 2 * j), 0.05, 0.08), F(fr_), 0.05, -0.5 + 0.25 * j, "a friendly 'hey!' boop chorus on the puppeteers' wave (310-328)" if j == 0 else None)
S(twang(m2f(62), r_(), 0.6, 0.15), F(332), 0.12, 0.6, "a single tug 'TWANG' on 'palm' (332)")
# E THE STRINGS (365-459): a twang-pluck per puppet hop, a wooden clack per landing (frame-locked to pupAt: ph = (f-371)/14 + 0.37 i)
first = True
for i in range(5):
    for kk in range(-1, 8):
        f_up = 371 + 14 * (kk - 0.37 * i)
        for fr_, kind in ((f_up, "up"), (f_up + 7, "dn")):
            if fr_ < 372 or fr_ > 444: continue
            d_ = min(1.0, (fr_ - 371) / 8) * min(1.0, (448 - fr_) / 8)
            p_ = -0.6 + 0.3 * i
            if kind == "up":
                S(add(twang(m2f(PENT[i] + 12), r_(), 0.35, 0.06), 0.6 * pluck(m2f(PENT[i] + 12), 0.7, r_(), 0.3, 0.5, 0.12)), F(fr_), 0.08 * d_, p_,
                  "THE DANCE: a string 'twang'-pluck per puppet hop (rising thumb -> little) + a wooden marionette CLACK per landing (372-444)" if first else None); first = False
            else:
                S(clack(r_(), 1500 + 120 * i), F(fr_), 0.07 * d_, p_)
for fr_ in (388, 402):
    S(G.boing(r_(), 330, 0.4), F(fr_), 0.04, 0.5, "little 'boing's (388, 402)" if fr_ == 388 else None)
S(whizz(r_(), F(424) - F(412)), F(412), 0.11, -0.5, "the TENDONS sign flies in: a rope whizz (412-424) ...")
S(add(clack(r_(), 800), 0.7 * G.knock(r_(), 1.0)), F(424), 0.14, -0.5, "... + a wooden 'CLONK' landing (424)")
# F THE TURN (459-502)
S(G.creak(F(462) - F(459) + 0.08, r_(), 50, 110, G.WOOD, [(0, 0.3), (0.3, 1), (1, 0.4)], 0.15, 0.03), F(459), 0.12, -0.6, "HARD CUT THE TURN: the lever creak wind-up (459-462) ...")
S(G.creak(F(469) - F(462), r_(), 80, 200, G.WOOD, [(0, 0.3), (0.5, 1), (1, 0.6)], 0.15, 0.03), F(462), 0.10, -0.6, "... the throw groans (462-469)")
D(kachunk(r_()), F(469), 0.55, -0.55, "the BIG LEVER: a huge metallic 'KA-CHUNK' / CLUNK! (469)")
D(spot_thoom(r_()), F(469), 0.55, -0.2, "the SPOTLIGHT bangs on: a heavy 'THOOM' + arc buzz with the light change (469-473)")
S(fizz_out(r_()), F(469), 0.10, 0.3, "the footlights FIZZING out (469-475)")
# G THE TRICK (502-644)
S(add(thump(r_(), 200, 110, 1.0, 0.15, 0.03), 0.3 * G.flap(r_(), 0.06, 1.0, 600, 3000)), F(513), 0.18, 0.2, "'lay your hand flat': a soft table 'pat' (513) ...")
S(add(thump(r_(), 220, 120, 1.0, 0.15, 0.025), 0.3 * G.flap(r_(), 0.06, 1.0, 600, 3000)), F(520), 0.26, 0.2, "... + a pat on 'flat' (520)")
S(G.creak(F(566) - F(548), r_(), 40, 110, G.RUBBER, [(0, 0), (0.2, 1), (0.8, 0.8), (1, 0)], 0.15, 0.02), F(548), 0.11, 0.2, "THE FOLD: a slow comic 'creeeak' bend (548-566) ...")
S(add(G.flap(r_(), 0.1, 1.0, 800, 5000), at(G.tick(r_(), 2600, 0.002, 1.0), 0.06), at(G.woodblock(r_(), 2400, 0.6, 0.04), 0.065)), F(564), 0.20, 0.2,
  "... + a soft tuck 'fwip' + a little fold CLICK (564-566)")
S(G.tick(r_(), 3200, 0.002, 1.0), F(579), 0.06, 0.2, "a tiny settle click on 'under' (579)")
for j, (fr_, m) in enumerate(((594, 79), (598, 86))):
    S(pluck(m2f(m), 0.8, r_(), 0.4, 0.6, 0.15), F(fr_), 0.10, 0.4 * j, "the index + little lift freely: two light plucks (594, 598)" if j == 0 else None)
for j in range(5):
    fr_ = 608 + 8 * j
    if fr_ < 642: S(twang(m2f(50 + j), r_(), 0.25, 0.04, 0.05), F(fr_), 0.05 + 0.012 * j, 0.25, "a stuck-string 'twang-twang' on the tremble pairs, building (608-640)" if j == 0 else None)
# ============================ THE PEAK 644-682 (hit section) ============================
def brass_chord(ms, d, cents=0.0, fall=0.0):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m + cents / 100), d, 0.98, r_(), "tuba" if m < 45 else "horn", scoop=-70, rel=0.25, fall=fall)[:len(y)]
        y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y
waa = add(brass_chord([40, 52, 59, 64, 67], 0.45, 0, -2.0), brass_chord([40, 52, 59, 64, 67], 0.45, -35, -2.0))
waa *= 1 - 0.35 * (0.5 + 0.5 * np.sin(TAU * 7.5 * np.arange(len(waa)) / SR))
orch = add(thump(r_(), 110, 36, 1.0, 0.8, 0.22), 0.8 * timpani(m2f(28), 0.95, r_(), 0.9))
sting = add(nrm(waa), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 1.2, 1.3)))
H(widen(np.tanh(1.5 * nrm(sting)), r_(), 13, 0.9), F(644), 0.42, 0, "THE PEAK (hard cut 644): a brass 'WAH' + orchestra hit + cymbal")
H(widen(strain_groan(r_(), F(681) - F(645)), r_(), 9, 0.4), F(645), 0.80, 0, "the comic STRAIN 'NNNNNGGGHHH': a rubbery nasal synth buzz, pitch wobbling on the quake (645-681)")
H(tension_eee(r_(), F(681) - F(648)), F(648), 0.22, 0.45, "a stretched-rope tension 'eeeeEEE' rising (648-681)")
for k in range(5):
    fr_ = 648 + 8 * k
    if fr_ < 678: H(add(thump(r_(), 90, 50, 1.0, 0.12, 0.04), at(thump(r_(), 85, 48, 0.8, 0.12, 0.04), 0.1)), F(fr_), 0.30, 0, "the throbbing vein 'dum-dum' (4-frame steps, 648-672)" if k == 0 else None)
for k in range(4):
    fr_ = 652 + 8 * k
    if fr_ < 680: H(G.plip(r_()), F(fr_), 0.10, -0.5 + 0.35 * k, "little sweat 'plip's (652-676)" if k == 0 else None)
ev(F(682), "... THE PEAK CUT DEAD at 682")
# ============================ THE KNOT + THE BUTTON (682-900) ============================
for k in range(5):
    fr_ = 684 + 16 * k
    if fr_ > 750: break
    S(synth_grunt(r_(), 0.14, 130 + 6 * k), F(fr_ + 2), 0.07, 0.15, "each HEAVE (every 16 frames 684-748): a 'hup!' blat (muted brass) + a taut rope creak + a rattling 'boing' (no voice)" if k == 0 else None)
    S(rope_creak(r_(), 0.3, 0.8, 1.2), F(fr_ + 2), 0.06, 0.25)
    if fr_ not in (700, 716): S(G.boing(r_(), 230, 0.45), F(fr_ + 6), 0.04, 0.4)
S(add(nrm(twang(m2f(55), r_(), 0.7, 0.2, 0.12)), 0.5 * nrm(G.boing(r_(), 196, 0.6))), F(705), 0.16, 0.35, "the KNOT: a tight string 'BOING' on 'tied' (705) ...")
S(twang(m2f(57), r_(), 0.6, 0.15, 0.1), F(722), 0.12, 0.45, "... + a second taut twang on 'neighbours' (722)")
for k, fr_ in enumerate((688, 740, 790)):
    S(G.snore(r_(), 1.3, 30, 0.6, 1100 + 80 * k), F(fr_), 0.035, -0.3, "the sleeping MIDDLE puppeteer's slow snore (synth: stick-slip rattle + whistle out) (688, 740, 790)" if k == 0 else None)
S(nope2(r_()), F(769), 0.08, 0.0, "a deadpan two-note 'nope' (769; muted trumpet)")
S(whizz(r_(), F(780) - F(766)), F(766), 0.10, 0.3, "the LAZY? placard flies in: a rope whizz (766-780) ...")
S(G.creak(0.4, r_(), 40, 70, G.WOOD, [(0, 0), (0.3, 1), (1, 0)], 0.1, 0.02), F(778), 0.06, 0.3, "... + a swing creak (778)")
for tq, v_ in snare_roll(F(814), F(824), 0.3, 0.8, r_(), 26):
    S(snare(v_, r_(), 0.2), tq, 0.05 * v_, 0.0)
ev(F(814), "a judge-like snare drum roll (814-824)")
D(add(nrm(G.stamp(r_())), 0.8 * nrm(thump(r_(), 140, 50, 1.0, 0.4, 0.1)), at(0.4 * nrm(G.splat(r_())), 0.02)), F(825), 0.45, 0.3, "the big red STAMP 'KA-THUNK' + ink splat on LAZY? (825)")
S(whizz(r_(), F(850) - F(840), False), F(840), 0.08, 0.6, "the placard whizzes out (840-850)")
S(zipwind(r_(), F(858) - F(846)), F(846), 0.11, 0.35, "THE TANGLE: a frantic whirring string 'zzzip-zip-zip' winding on (846-858) ...")
S(sproing(r_()), F(856), 0.15, 0.35, "... + a messy tangle 'SPROING' on 'tangled' (856)")
S(add(pluck(m2f(72), 0.7, r_(), 0.4, 0.5, 0.15), at(pluck(m2f(67), 0.7, r_(), 0.5, 0.5, 0.15), 0.13)), F(862), 0.10, 0.35, "the shrug: a sheepish little 'eh?' pluck pair (862)")
# H FOLLOW (900-990)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.5 * nrm(G.tick(r_(), 4000, 0.002, 1.0))), F(901), 0.24, 0.1, "the FOLLOW badge: a bright 'bloop' POP on 'Follow' (901) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(903), 0.12, 0.2, "... + a sparkle (903-910)")
S(glock(m2f(103), 0.6, r_(), 0.6), F(906), 0.08, 0.3, "the point-up 'tink' (906)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(930), 0.09, 0.35, "the wink 'ting' (930)")
for j, fr_ in enumerate((944, 952)):
    S(pluck(m2f(79 + 5 * j), 0.7, r_(), 0.35, 0.6, 0.15), F(fr_), 0.07, 0.3, "two tiny plucks for the finger wiggles (944, 952)" if j == 0 else None)

# ============================ AMBIENCE ============================
def tick_track(d, r, step=1.0):
    y = np.zeros(ns(d)); k = 0
    while k * step < d - 0.05: G._place_mono(y, G.clock_tick(r, k % 2 == 1, 1.0), k * step); k += 1
    return y
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def kitchen(f0, f1, r, birds=0.5, evening=False):
    d = F(f1) - F(f0); n = ns(d); amb = G.room_tone(d, r, 0.9)[:, :n]
    amb = amb + pan(fit(G.fridge_hum(d, r), n), 0.4) * 0.25
    amb += pan(fit(G.bird_chirps(d, r, birds, "blackbird" if evening else "sparrow"), n), -0.55) * (0.10 if evening else 0.12)
    amb += pan(fit(tick_track(d, r), n), 0.6) * 0.10
    return amb
k0 = kitchen(0, 219, r_(), 0.6)
k0 *= np.interp(np.arange(k0.shape[1]) / SR, [0, F(200), F(219)], [1, 1, 0])[None, :]
A(k0, 0.0, 0.30, 0, "the sunny kitchen: soft birdsong outside, a fridge hum, a ticking kitchen clock (0-219, fading through the iris)")
n1 = ns(F(459) - F(204)); th = G.room_tone(F(459) - F(204), r_(), 1.3)[:, :n1]
th *= np.interp(np.arange(n1) / SR, [0, F(219) - F(204), 99], [0, 1, 1])[None, :]
A(th, F(204), 0.30, 0, "the theatre: a warm room tone, a hush (204-459)")
n2 = ns(F(502) - F(469)); sp = G.room_tone(F(502) - F(469), r_(), 0.7)[:, :n2]
hum = np.sin(phase(np.full(n2, 110.0))) * 0.05 + np.sin(phase(np.full(n2, 220.0))) * 0.02
sp = sp + st(hum)[:, :n2] * np.clip(np.arange(n2) / SR / 0.15, 0, 1)[None, :]
A(sp, F(469), 0.30, 0, "the spot: a hollow, dramatic lamp hum (469-502)")
n3 = ns(F(644) - F(502))
A(kitchen(502, 644, r_(), 0.25, True) + st(np.sin(phase(np.full(n3, 100.0))) * 0.02), F(502), 0.30, 0,
  "the dusk kitchen: evening birds, the lamp's faint buzz (502-644)")
n4 = ns(F(900) - F(682)); sp2 = G.room_tone(F(900) - F(682), r_(), 0.7)[:, :n4]
sp2 = sp2 + st(np.sin(phase(np.full(n4, 110.0))) * 0.05 + np.sin(phase(np.full(n4, 220.0))) * 0.02)[:, :n4]
A(sp2, F(682), 0.30, 0, "the theatre under the spot: room tone + the spot's hollow hum (682-900)")
A(kitchen(900, 990, r_(), 0.25, True), F(900), 0.30, 0, "the dusk kitchen again (900-990)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(1.1, 31, pre=0.015, hf=0.6), 0.22), "s": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.16),
      "d": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.08), "h": (make_ir(1.0, 17, pre=0.02, hf=0.85), 0.12)}
TH_IR = make_ir(1.2, 53, pre=0.02, hf=0.7)
THEATRE_SECS = (1, 4)  # the turn + the knot/button are in the theatre
BUS = {k: np.zeros((2, N)) for k in KINDS}
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i in THEATRE_SECS and k in ("s", "d"): b = b + 0.12 * convolve_st(b, TH_IR)[:, :b.shape[1]]
    kk = ns(0.004)
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < len(CUTS) - 2: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i])); BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
for k in KINDS:
    b_ = BUS[k]; i0, i1 = ns(F(968)), ns(F(987)); b_[:, i0:i1] *= np.linspace(1, 0, i1 - i0)[None, :] ** 2; b_[:, i1:] = 0.0

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -12.0)); AMB_T = float(os.environ.get("AMB_T", -33.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256)[:x.shape[1]] for c in range(2)])
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hit = BUS["h"]
_w0, _w1 = ns(F(646)), ns(F(681))  # level the GROAN itself (not the sting) so it sits clearly over the voice
hm = carve(hit * 10 ** ((HIT_T - integrated(hit[:, _w0:_w1])) / 20) * 10 ** ((-2.0 * duck) / 20), 6.0)
raw = v + hp(m + s + hm + a, 25)
def limit(x): return limiter(x, -1.5, 0.003, 0.05, 0.002)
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
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
g_ = 10 ** (gain / 20)
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 219, "HOOK+WIGGLE"), (219, 459, "THEATRE"), (459, 502, "TURN"), (502, 644, "TRICK"), (644, 682, "PEAK"), (682, 900, "KNOT+BUTTON"), (900, 990, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
