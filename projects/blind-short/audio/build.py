# Sound for "Blind Spot" (BlindShort), Bean Stories: 32.0 s (960 frames @ 30 fps), 48 kHz stereo, N = 1536000.
# Adapted from finger-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no
# real voices: the "arr", the "meh", the "mwah", the "brrr", the gulp are reeds, bassoons, pops and filtered buzzes; the formant
# 'vox' engine is NOT used). All melodies are original.
# Cues keyed off /home/user/lookmatch/BLIND_BRIEF.md (AUDIO) + BEAT / SHOTS in src/videos/blind/story.ts + ../voice/words.json.
# THE CONCEPT: A CINEMA + AN OPTICIAN'S TEST. (1) THE HOLE: a rubbery hollow jelly "bwomp" (pitch-dropping sine + low formant +
# wobble): frame 0, the slide blinks, the peel; (2) a cheeky cinema-organ / celesta HOOK tune (F major 4/4, 120 bpm) in the street,
# a very calm pad + clock tick under THE TEST (126-346), THE PEAK (346: BOING + slide whistle down + orchestra hit + cymbal, cut
# dead at 368), a curious celesta in the eye, a low organ chord at THE TURN, a soft PROJECTOR WALTZ in the cinema (F major 3/4),
# a held suspense note under the twist, the hook's reprise at 866 ending on its PICKUP into frame 0 (THE LOOP).
# Every hard cut (346, 368, 534, 570, 866) is a per-section buffer with 4 ms ramps; 84, 669, 773 are seamless.
# THE LOOP: the street ambience is one circular bed; everything that rings past 960 is wrapped onto the start; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, musicbox, pluck, pad, cymbal, brass, timpani, celesta, bassoon, organ)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 960
DUR = TOTAL / FPS; N = 1536000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 32.0) < 1e-6 and TOTAL * SR // FPS == N == 1536000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261206 + 38)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
TIME = np.arange(N) / SR

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 346, 368, 534, 570, 866, 960]
LAST = len(CUTS) - 2
WRAP = ns(3.0)  # the last section rings past 960: wrapped onto the start (THE LOOP)
KINDS = ("m", "s", "d", "h", "a", "c")  # music, sfx (room), sfx dry, the peak, ambience, the calm test bed
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, span=False):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    if span:  # continuous beds crossing a cut: each section gets its part (and is gated at the cut)
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(CUTS[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, name)
def C(x, t, g=1.0, p=0.0, name=None): put("c", x, t, g, p, ("TEST BED: " + name) if name else None, norm=False)
def A(x, t, g=1.0, p=0.0, name=None, span=False): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False, span=span)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]

# ============================ KIT (own synthesis) ============================
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dg=0.0, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 + dg * i)
    return sh
def bwomp(r, f0=190, d=0.55, wob=1.0):
    """THE HOLE: a soft rubbery hollow jelly 'bwomp' (a pitch-dropping sine + a low formant + a jelly wobble)"""
    n = ns(d); t = np.arange(n) / SR
    f = f0 * (0.42 + 0.58 * np.exp(-t / 0.08)) * (1 + 0.11 * wob * np.exp(-t / 0.2) * np.sin(TAU * 8.5 * t))
    ph = phase(f); y = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.5) + 0.12 * np.sin(3 * ph + 1.1)
    y = peq(y, 380, 7, 2.0)
    env = (1 - np.exp(-t / 0.006)) * np.exp(-t / 0.17)
    hol = bp(r.standard_normal(n), 180, 900, 1) * np.exp(-t / 0.025) * 0.15
    return fades(lp(nrm(y * env) + hol, 2200), 0.002, 0.06)
def plop(r):
    """a rubbery 'PLOP' out of the hole"""
    y = add(G.bloop(200, 760, 0.16, 1.0, 0.05, 0.25), 0.25 * G.tick(r, 1800, 0.0015, 1.0))
    return fades(lp(y, 4000), 0.0008, 0.03)
def squelch(r, d=0.22):
    return fades(lp(nrm(G.splort(r, max(d, 0.3))[:ns(d)]), 2600), 0.002, 0.04)
def slap(r):
    """a cartoon hand 'SLAP!'"""
    d = 0.25; n = ns(d); t = np.arange(n) / SR
    crack = bp(r.standard_normal(n), 900, 7000, 1) * np.exp(-t / 0.011)
    body = fit(thump(r, 320, 130, 1.0, d, 0.025), n)
    return fades(np.tanh(1.4 * nrm(crack + 0.8 * body)), 0.0004, 0.05)
def reed(ch, d, r, vel=0.6):
    """a squeezebox / cinema-organ reed chord (organ drawbars, reedy) with a bellows tremolo"""
    y = organ([m2f(m) for m in ch], d, vel, r, 0.03, 0.15, ((1, 1.0), (2, 0.7), (3, 0.6), (4, 0.4), (5, 0.3), (6, 0.2)), 6.5)
    tv = np.arange(y.shape[1]) / SR
    return y * (0.85 + 0.15 * np.sin(TAU * 5.5 * tv))[None, :]
def brrr(r, d):
    """the head-shake tremble 'brrr': a low rattly buzz pulsing on the frame pairs (7.5 Hz shake), not a voice"""
    n = ns(d); t = np.arange(n) / SR
    f = 82 * (1 + 0.03 * np.sin(TAU * 7.5 * t))
    ph = phase(f); y = sum(np.sin(k * ph + 0.4 * k) / k ** 0.8 for k in range(1, 30))
    y = peq(lp(y, 1400, 2), 500, 5, 1.5)
    am = (0.35 + 0.65 * np.abs(np.sin(TAU * 7.5 * t))) ** 1.5
    return fades(np.tanh(1.5 * nrm(y)) * am, 0.01, 0.006)
def kaclack(r):
    """THE BIG SWITCH: a big mechanical 'KA-CLACK' (latch clank + heavy thud + spring ring)"""
    y = add(nrm(G.clank(r, 520, 1.0)), at(nrm(G.clank(r, 360, 1.0)), 0.055), 0.6 * nrm(G.switch_click(r)),
            0.8 * nrm(thump(r, 120, 45, 1.0, 0.4, 0.1)), 0.25 * nrm(modal(0.6, [(1500, 1.0, 0.2), (3100, 0.5, 0.1)], r)))
    return fades(np.tanh(1.6 * nrm(y)), 0.0004, 0.08)
def fwoom(r, d=0.32):
    """the sconces dying: a falling 'fwoom' (a filament whine dropping + a low air fall)"""
    n = ns(d); t = np.arange(n) / SR
    pdn = fit(nrm(G.power_down(r, d, 320, 45)), n)
    air = lp(colored(n, r, 1.0), 900) * np.exp(-t / 0.12)
    return fades(pdn + 0.5 * nrm(air), 0.004, 0.05)
def projector_thunk(r):
    """THE PROJECTOR bangs on: a heavy 'THUNK' + a motor kick"""
    d = 1.0; n = ns(d); t = np.arange(n) / SR
    sub = np.sin(phase(np.geomspace(95, 40, n))) * np.exp(-t / 0.25)
    y = nrm(sub) + 0.7 * nrm(fit(G.clank(r, 240, 1.0), n)) + 0.3 * nrm(fit(G.zhoom(r, 0.5, 50, 140), n))
    return fades(y, 0.0005, 0.1)
def projector_bed(d, r):
    """the projector: a motor whirr + the film gate clatter (24 fps) + a faint fan hiss; flickers on frame pairs for 4 frames"""
    n = ns(d); t = np.arange(n) / SR
    ph = phase(np.full(n, 72.0) * (1 + 0.003 * smooth_noise(n, r, 3)))
    mot = bp(sum(np.sin(k * ph + 0.3 * k) / k for k in range(1, 20)), 120, 3000, 1)
    gate = np.zeros(n); k = 0
    while k / 24 < d - 0.05:
        G._place_mono(gate, G.tick(r, 1900 + 300 * (k % 2), 0.003, 0.9 if k % 2 == 0 else 0.6), k / 24); k += 1
    hiss = bp(colored(n, r, 0.5), 2000, 7000, 1)
    y = 0.5 * nrm(mot) + 0.6 * nrm(gate) + 0.05 * nrm(hiss)
    fl = np.where(t < F(4), np.where(np.floor(t * FPS / 2) % 2 == 0, 1.0, 0.25), 1.0)
    return fades(y * ndimage.uniform_filter1d(fl, ns(0.004)), 0.003, 0.05)
def kachik(r):
    """a projector slide change 'ka-chik'"""
    return add(nrm(G.switch_click(r)), at(0.6 * nrm(G.clank(r, 1300, 0.5)), 0.045))
def roll_squeak(r, d, rate=7.0):
    """a rolling scaffold: rhythmic wheel squeaks + a soft wheel rumble"""
    n = ns(d); y = np.zeros(n); tm = 0.0; k = 0
    while tm < d - 0.12:
        G._place_mono(y, G.squeak(r, 700 + 60 * (k % 2), 980, 0.1, 1.0, 37), tm); tm += 1 / rate; k += 1
    t = np.arange(n) / SR
    rum = lp(colored(n, r, 1.0), 300)
    return fades(nrm(y) * 0.7 + nrm(rum) * 0.35 * np.sin(np.pi * np.clip(t / d, 0, 1)), 0.02, 0.06)
def bulb_squeeze(r):
    """the eyedropper bulb squeeze: a rubbery squeak + an air puff"""
    return add(nrm(G.squeak(r, 420, 300, 0.1, 1.0, 23)), 0.4 * nrm(G.flap(r, 0.08, 1.0, 400, 2500)))
def squirt(r, d=0.2):
    n = ns(d); t = np.arange(n) / SR
    y = bp(r.standard_normal(n), 900, 4500, 1) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.004))
    return fades(nrm(y) + 0.5 * nrm(fit(G.bloop(500, 1200, 0.1, 1.0, 0.03, 0.1), n)), 0.001, 0.03)
def fwish(r, d=0.22):
    """a wet brush stroke 'fwish': a bristly swish + tiny wet clicks"""
    n = ns(d); t = np.arange(n) / SR
    w = fit(nrm(G.whoosh(d, r, d * 0.35, 700, 3800, 0.6, d * 0.3, 0.5)), n)
    wet = fit(G.bubbles(d, r, 110, 900, 3200, (0.002, 0.007), np.sin(np.pi * t / d) ** 1.5, rise=(5, 15)), n)
    bri = bp(colored(n, r, 0.3), 3000, 9000, 1); bri = 0.3 * nrm(bri) * np.sin(np.pi * t / d) ** 2
    return fades(w + 0.35 * nrm(wet) + bri, 0.003, 0.04)
def mwah(r):
    """a synth 'chef's kiss' smack (a lip-pop click + a small rising pop: no voice)"""
    y = add(0.6 * hp(r.standard_normal(ns(0.01)), 2500) * np.exp(-tt(0.01) / 0.0012), G.bloop(900, 2300, 0.09, 1.0, 0.025, 0.1))
    return fades(y, 0.0005, 0.02)
def peel(r, d=0.4, rise=True):
    """a sticky sticker-peel 'skrrrrtch': adhesive stick-slip crackle whose rate rises, through a papery band"""
    n = ns(d); t = np.arange(n) / SR
    rate = np.linspace(90, 380, 64) if rise else np.linspace(200, 120, 64)
    env = np.interp(t / d, [0, 0.1, 0.85, 1], [0, 1, 1, 0])
    imp = G.stick_slip(d, rate, r, 0.25, env)
    kern = r.standard_normal(ns(0.002)) * np.exp(-np.arange(ns(0.002)) / ns(0.0004))
    y = bp(np.convolve(imp, kern)[:n], 1200, 8000, 1)
    y = nrm(y) + 0.25 * nrm(bp(colored(n, r, 0.4), 1500, 6000, 1)) * env
    return fades(nrm(y), 0.003, 0.03)
def flutter(r, d=0.5):
    """a paper patch fluttering down (slowing flaps)"""
    y = np.zeros(ns(d + 0.15)); tm = 0.0
    while tm < d:
        G._place_mono(y, G.flap(r, 0.05, 1.0 - 0.6 * tm / d, 900, 5000), tm); tm += 0.045 + 0.06 * tm / d
    return fades(y, 0.002, 0.05)
def bike_bell(r):
    """a generic distant bicycle bell 'brring-brring' (a struck small bell, repeated strikes)"""
    y = np.zeros(ns(1.2))
    for j, t0 in enumerate([0, 0.06, 0.12, 0.18, 0.42, 0.48, 0.54, 0.60]):
        G._place_mono(y, modal(0.5, [(2950, 1.0, 0.25), (4150, 0.6, 0.15), (6400, 0.3, 0.07)], r) * (0.9 - 0.1 * (j % 4)), t0)
    return fades(lp(y, 6000), 0.001, 0.1)
def ping(r, f, d=0.05, up=1.03):
    return fades(blip(f, f * up, d, 1.0, 0, 0.1), 0.002, 0.02)
def brass_chord(ms, d, cents=0.0, fall=0.0):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m + cents / 100), d, 0.98, r_(), "tuba" if m < 45 else "horn", scoop=-40, rel=0.25, fall=fall)[:len(y)]
        y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y

# ============================ MUSIC ============================
# ---- A THE HOOK (0-112): a cheeky cinema-organ / celesta tune, F major 4/4, one beat = 15 frames (120 bpm), bar = 60 frames ----
BH = 15 / FPS
HPROG = [(41, [57, 60, 65]), (38, [57, 62, 65]), (46, [58, 62, 65]), (36, [58, 60, 64])]
HMEL = [[(0, 77), (0.75, 76), (1, 72), (2, 69), (2.5, 72), (3, 74)],
        [(0, 77), (0.5, 74), (1, 69), (2, 74), (3, 72)],
        [(0, 70), (0.5, 74), (1, 77), (1.5, 79), (2, 77), (3, 74)],
        [(0, 72), (1, 67), (1.5, 70), (2, 76), (3, 72), (3.5, 74), (3.75, 76)]]  # ends on the PICKUP 72-74-76 -> 77 (frame 0)
def hook(tg, t1, vol=1.0, bar0=0, ts=None, bounce=False):
    """the hook on a bar grid starting at tg (bar index bar0); notes before ts are skipped"""
    ts = tg if ts is None else ts
    bar = 4 * BH; k = 0
    while tg + k * bar < t1 - 0.02:
        tb = tg + k * bar; bm, ch = HPROG[(k + bar0) % 4]
        p0 = max(tb, ts)
        if p0 < min(tb + bar, t1): M(pad([m2f(m) for m in ch], min(tb + bar, t1) - p0 + 0.05, 0.4, r_(), 0.25, 0.5, 1100, 6), p0, 0.04 * vol)
        for b_, off in ((0, 0), (2, 7)):
            tq = tb + b_ * BH
            if ts - 0.01 <= tq < t1: M(pluck(m2f(bm + off), 0.7, r_(), 0.55, 0.3, 0.2), tq, 0.20 * vol, -0.15)
        for b_ in ((1, 3) if not bounce else (1, 2.5, 3)):
            tq = tb + b_ * BH
            if ts - 0.01 <= tq < t1: M(reed(ch, BH * 0.45, r_()), tq, 0.075 * vol, 0.25)
        for b_, m in HMEL[(k + bar0) % 4]:
            tq = tb + b_ * BH
            if ts - 0.01 <= tq < t1:
                M(celesta(m2f(m), 0.75, r_(), 1.0), tq, 0.12 * vol, 0.1)
                M(glock(m2f(m + 12), 0.45, r_(), 0.5), tq + 0.003, 0.03 * vol, -0.1)
        k += 1
hook(0.0, F(112), 1.0)
ev(0, "MUSIC: A the sunny street: a cheeky cinema-organ HOOK tune, F major 4/4 120 bpm (celesta + glock tune, reed-organ offbeats, pizz bass) (0-112)")
# ---- B THE TEST (112-346): ONLY a warm, slowly breathing held pad + a gentle clock tick every 15 frames (own bus, ~ -30 LUFS) ----
tp = pad([m2f(m) for m in (41, 53, 57, 60, 67)], F(346) - F(112) + 0.1, 0.5, r_(), 1.0, 0.3, 650, 5,
         trem=lambda t: 0.82 + 0.18 * np.sin(TAU * 0.22 * t - np.pi / 2))
C(tp, F(112), 1.0, 0, "a warm, slowly breathing held Fadd9 pad, very low (112-346, faded in over 1 s; no swells)")
for k in range(15):
    fr_ = 135 + 15 * k
    if fr_ > 340: break
    C(pan(lp(G.clock_tick(r_(), k % 2 == 1, 1.0), 5000), 0.15 * (1 if k % 2 else -1)), F(fr_), 0.07, 0,
      "a gentle, regular clock TICK every 15 frames (135-330); nothing else; 'It's gone.' lands on the same bed" if k == 0 else None)
# ---- C INSIDE THE EYE (368-534): a curious, sparse celesta motif over a soft low pad ----
M(pad([m2f(m) for m in (50, 57, 62, 66)], F(534) - F(372), 0.35, r_(), 0.6, 0.2, 700, 6), F(372), 0.035)
CUR = [(380, 74), (384, 78), (388, 81), (396, 80), (458, 74), (462, 76), (466, 80), (474, 79), (512, 81), (516, 78)]
for fr_, m in CUR:
    M(pan(celesta(m2f(m), 0.6, r_(), 1.2), 0.25 - 0.1 * (m % 3)), F(fr_), 0.07); M(pan(musicbox(m2f(m + 12), 0.4, r_(), 0.8), -0.2), F(fr_), 0.02)
ev(F(380), "MUSIC: C the eye: a curious, sparse celesta motif (whole-tone-ish, 380-396, 458-474, 512-516) over a soft low D pad (372-534)")
# ---- D THE TURN (534-570): velvet hush; a dramatic low organ chord under 'now the weird part' ----
M(organ([m2f(m) for m in (26, 38, 45, 50, 53)], F(566) - F(542), 0.7, r_(), 0.12, 0.1, ((0.5, 1.0), (1, 1.0), (2, 0.6), (3, 0.4), (4, 0.25)), 0.9),
  F(542), 0.16, 0, "D the TURN: a dramatic low D-minor organ chord under 'now the weird part' (542-570)")
M(pan(timpani(m2f(38), 0.7, r_(), 1.5)), F(542), 0.08)
# ---- E THE CINEMA (570-776): the soft PROJECTOR WALTZ, F major 3/4, beat = 12 frames (150 bpm), bar = 36 frames ----
BW = 12 / FPS
WPROG = [(41, [57, 60, 65]), (36, [55, 60, 64]), (38, [57, 62, 65]), (46, [58, 62, 65]),
         (41, [57, 60, 65]), (43, [58, 62, 67]), (36, [55, 58, 64]), (41, [57, 60, 65])]
WMEL = [[(0, 72), (1, 77), (2, 76)], [(0, 72), (2, 67)], [(0, 69), (1, 74), (2, 72)], [(0, 70), (1.5, 74), (2, 77)],
        [(0, 76), (1, 77), (2, 72)], [(0, 74), (1, 70), (2, 67)], [(0, 72), (1, 70), (2, 67)], [(0, 65), (2, 72)]]
def waltz(tg, t1, vol=1.0, bar0=0, fade=None):
    bar = 3 * BW; k = 0
    while tg + k * bar < t1 - 0.02:
        tb = tg + k * bar; bm, ch = WPROG[(k + bar0) % 8]
        vv = vol * (1.0 if fade is None else float(np.interp(tb, fade[0], fade[1])))
        M(pan(pluck(m2f(bm), 0.8, r_(), 0.6, 0.3, 0.2), -0.15), tb, 0.20 * vv)
        for b_ in (1, 2):
            tq = tb + b_ * BW
            if tq < t1: M(reed(ch, BW * 0.5, r_()), tq, 0.065 * vv)
        for b_, m in WMEL[(k + bar0) % 8]:
            tq = tb + b_ * BW
            if tq < t1:
                M(pan(celesta(m2f(m + 12), 0.6, r_(), 1.0), 0.12), tq, 0.08 * vv)
                M(pan(musicbox(m2f(m + 12), 0.5, r_(), 1.0), -0.12), tq + 0.004, 0.035 * vv)
        k += 1
waltz(F(572), F(776), 0.9, 0, fade=([F(572), F(740), F(776)], [1.0, 1.0, 0.35]))
ev(F(572), "MUSIC: E the cinema: a soft PROJECTOR WALTZ, F major 3/4 150 bpm (celesta + music-box tune, pizz bass, reed-organ pah-pah) (572-776, thinning 740-776; seamless across 669, 773)")
M(pad([m2f(m) for m in (46, 57, 62, 65, 69)], F(662) - F(644), 0.5, r_(), 0.15, 0.6, 1300, 6), F(644), 0.06, 0,
  "... a gentle 'hmm, never noticed' nod chord (Bbmaj7 pad + celesta, 644-662)")
M(pan(celesta(m2f(81), 0.5, r_(), 1.4), 0.2), F(646), 0.05); M(pan(celesta(m2f(77), 0.5, r_(), 1.4), -0.2), F(652), 0.05)
# ---- F THE TWIST (768-846): the music thins to a held suspense note; everything stops dead on the CAUGHT freeze (846) ----
sus = organ([m2f(81)], F(846) - F(768), 0.5, r_(), 0.6, 0.05, ((1, 1.0), (2, 0.25), (3, 0.1)), 4.0)
sus = sus * np.interp(np.arange(sus.shape[1]) / SR, [0, F(830) - F(768), F(846) - F(768)], [0.7, 1.0, 1.25])[None, :]
M(sus, F(768), 0.07, 0, "F the twist: the music thins to a single held suspense note (A, 768-846) ...")
M(pad([m2f(m) for m in (41, 48)], F(846) - F(772), 0.4, r_(), 1.0, 0.05, 500, 4), F(772), 0.05)
ev(F(846), "... THE CAUGHT FREEZE: music + ambience + room sfx stop dead for a beat (846; ambience back from 852)")
# ---- G FOLLOW + THE LOOP (866-960): the hook's warm reprise, landing on its PICKUP into frame 0 ----
hook(F(840), F(960), 0.9, 2, ts=F(870), bounce=True)
ev(F(870), "MUSIC: G FOLLOW: the hook tune's warm reprise (from bar 3 beat 3 at 870, bar 4 at 900), ending on its PICKUP run 945-956 into frame 0's downbeat")
M(pad([m2f(m) for m in (53, 57, 60, 65)], F(960) - F(868), 0.4, r_(), 0.4, 0.4, 900, 6), F(868), 0.03)

# ============================ SFX ============================
# A THE HOOK (0-84)
S(bwomp(r_(), 190, 0.6, 1.0), 0.0, 0.30, 0.15, "the HOLE's jelly wobble 'bwomp' on frame 0 (the loop's landing)")
S(squelch(r_(), 0.22), F(10), 0.16, 0.2, "the fingertip pokes IN: a squishy 'squelch' (10-16)")
S(plop(r_()), F(18), 0.20, 0.2, "a rubbery 'PLOP' out (18-22)")
S(G.whoosh(F(56) - F(30), r_(), F(44) - F(30), 300, 2200, 0.8, 0.25, 0.25), F(30), 0.12, -0.2, "the orbit out: a soft whoosh (30-56)")
S(add(nrm(G.boink(r_(), 420, 1.0)), 0.6 * nrm(pluck(m2f(84), 0.8, r_(), 0.35, 0.7, 0.12))), F(58), 0.10, 0.3, "the POINT at the viewer: a playful 'you!' boing-pluck (58)")
# B CLOSE YOUR LEFT EYE (84-126)
S(G.slide_whistle(r_(), [(0, 520), (0.24, 1150)], 0.26), F(90), 0.07, 0.3, "the pirate wind-up: a tiny rising slide (90-97)")
D(slap(r_()), F(99), 0.42, 0.25, "a cartoon 'SLAP!' (99)")
S(reed([50, 57, 62, 65], 0.24, r_(), 0.8), F(101), 0.16, -0.1, "a cheeky pirate 'arr' squeezebox chord (D minor, 101-108)")
S(G.whoosh(F(124) - F(110), r_(), F(119) - F(110), 400, 2600, 0.8, 0.08, 0.35), F(110), 0.13, 0, "THE CARD slides up: a smooth paper 'whoosh' (110-122) ...")
S(add(nrm(thump(r_(), 170, 90, 1.0, 0.15, 0.025)), 0.5 * nrm(G.page(r_(), 1.0))), F(122), 0.10, 0, "... + a soft 'thup' on the settle (122)")
ev(F(126), "THE TEST 126-346: the calm pad + the tick ONLY (no sfx)")
# C THE PEAK 346-368 (hit section): cut dead at 368
waa = add(brass_chord([41, 53, 60, 65, 69], 0.4, 0, -0.5), brass_chord([41, 53, 60, 65, 69], 0.4, 18, -0.5))
orch = add(thump(r_(), 110, 36, 1.0, 0.8, 0.22), 0.8 * timpani(m2f(29), 0.95, r_(), 0.9))
sting = add(0.8 * nrm(waa), 0.9 * nrm(orch), 0.45 * nrm(cymbal(1.0, r_(), 1.2, 1.3)))
H(widen(np.tanh(1.4 * nrm(sting)), r_(), 13, 0.9), F(346), 0.50, 0, "HARD CUT THE PEAK 346: an orchestra hit (brass F chord + timpani + thump) + a CYMBAL crash ...")
H(widen(np.tanh(1.3 * nrm(add(G.boing(r_(), 105, 1.1), 0.6 * G.boing(r_(), 158, 1.0)))), r_(), 9, 0.5), F(346), 0.75, 0, "... + a huge cartoon 'BOING' ...")
H(G.slide_whistle(r_(), [(0, 2100), (0.12, 2050), (0.6, 330)], 0.62), F(346) + 0.02, 0.38, 0.25, "... + a slide-whistle DOWN (the jaw drop, 346-365)")
H(widen(nrm(G.boing(r_(), 175, 0.6)), r_(), 9, 0.5), F(357), 0.45, 0, "a 2nd, smaller BOING (357, the eye's 2nd bulge)")
H(brrr(r_(), F(368) - F(349)), F(349), 0.26, 0, "a trembling 'brrr' under the head shake (frame pairs, 349-368)")
# D INSIDE THE EYE (368-534)
for j, fr_ in enumerate((368, 370, 372)):
    S(add(glock(m2f(96 + 2 * j), 0.6, r_(), 0.6), 0.4 * G.tick(r_(), 4500, 0.001, 1.0)), F(fr_), 0.09, -0.3 + 0.3 * j,
      "HARD CUT the eye: the BLIND SPOT sign's bulbs 'tink-tink-tink' (368-372)" if j == 0 else None)
S(G.whoosh(F(416) - F(392), r_(), F(404) - F(392), 250, 1800, 0.8, 0.2, 0.2), F(392), 0.10, 0.2, "the glide to the plug: a soft whoosh (392-416)")
S(G.crackle(r_(), F(432) - F(400), 35, (2000, 8000), [(0, 0.3), (0.3, 1), (1, 1)], 1.0), F(400), 0.05, 0.1, "the loose plug: an electrical crackle (400-432) ...")
for k in range(7):
    fr_ = 400 + 4 * k
    S(G.zap(r_(), 0.05), F(fr_), 0.05, 0.1 + 0.1 * (k % 2), "... + little spark 'tsk's on the jiggle pairs (400-424)" if k == 0 else None)
S(G.slide_whistle(r_(), [(0, 480), (0.17, 1500)], 0.19), F(427), 0.09, -0.2, "the WIND-UP: a cartoon rising 'wheee' (427-432)")
D(np.tanh(1.5 * nrm(add(nrm(G.clank(r_(), 300, 1.0)), nrm(thump(r_(), 130, 45, 1.0, 0.4, 0.09)), 0.5 * nrm(G.knock(r_(), 1.0))))), F(433), 0.38, 0.1, "the KICK 'CHUNK!' (433)")
wn = ns(F(446) - F(433)); wt = np.arange(wn) / SR; wf = np.geomspace(95, 70, wn)
wub = (np.sin(phase(wf)) + 0.3 * np.sin(2 * phase(wf))) * (0.5 + 0.5 * np.sin(TAU * 11 * wt)) ** 2 * np.exp(-wt / 0.22)
S(add(lp(wub, 900), 0.4 * G.wire_whip(r_(), 0.12)), F(434), 0.13, 0.15, "a cable 'wubwubwub' wobble (433-446)")
for j, fr_ in enumerate((441, 445, 449)):
    S(add(G.swish(r_(), 0.07), 0.6 * G.flap(r_(), 0.05, 1.0, 1200, 6000)), F(fr_), 0.07, 0.3, "a hand-dusting 'pat-pat' (441-452)" if j == 0 else None)
S(G.whoosh(F(476) - F(456), r_(), F(466) - F(456), 250, 1800, 0.8, 0.2, 0.2), F(456), 0.09, -0.2, "the glide back to the wall (456-476)")
S(add(nrm(bassoon(m2f(55), 0.12, 0.8, r_())), at(nrm(bassoon(m2f(52), 0.22, 0.8, r_())), 0.16)), F(476), 0.13, -0.1, "the fixer's SHRUG: a deadpan two-note 'meh' bassoon (476-485)")
S(add(nrm(G.flap(r_(), 0.12, 1.0, 300, 3000)), 0.6 * nrm(thump(r_(), 160, 90, 1.0, 0.12, 0.02))), F(482), 0.12, -0.15, "the NO SENSORS sign: a cardboard 'flap' (482)")
for j, fr_ in enumerate((491, 497, 503)):
    S(ping(r_(), m2f(91 + j), 0.11, 1.3), F(fr_), 0.045, -0.5 + 0.4 * j, "the sensors peeking: curious rising 'beep?' pings (491-505)" if j == 0 else None)
# E THE TURN (534-570)
S(add(nrm(G.creak(0.12, r_(), 60, 120, G.WOOD, [(0, 0.3), (0.5, 1), (1, 0)], 0.1, 0.02)), 0.6 * nrm(G.clink(r_(), 900))), F(534), 0.09, -0.4, "HARD CUT THE TURN: velvet hush; the switch grab (534)")
D(kaclack(r_()), F(540), 0.42, -0.35, "the throw: a big mechanical 'KA-CLACK' (540) = the audible cause of the light change")
S(fwoom(r_()), F(540) + 0.02, 0.14, 0.4, "the sconces dying: a falling 'fwoom' (540-550)")
D(projector_thunk(r_()), F(540), 0.34, 0.15, "THE PROJECTOR bangs on: a heavy 'THUNK' (540) + the whirr + film clatter starting on the flicker pairs (540-544)")
# F THE CINEMA (570-866)
for j, fr_ in enumerate((597, 627)):
    S(kachik(r_()), F(fr_), 0.10, 0.4, "a projector slide change 'ka-chik' (597, 627) ..." if j == 0 else None)
    S(bwomp(r_(), 230, 0.35, 0.6), F(fr_ + 1), 0.09, 0.0, "... + the hole's 'bwomp' blink (598, 628) ..." if j == 0 else None)
    S(G.splat(r_()), F(601 if j == 0 else 629), 0.12, -0.15, "... + a quick paint 'SPLAT' as the painter slaps the patch on (601, 629)" if j == 0 else None)
for j, fr_ in enumerate((575, 584, 612, 621, 664, 680)):
    S(G.crackle(r_(), 0.08, 450, (900, 6000), [(0, 1), (1, 0.2)], 1.0), F(fr_), 0.025, -0.5 if j % 2 else 0.5, "popcorn crunches (the crew munching, 575-680)" if j == 0 else None)
S(roll_squeak(r_(), F(681) - F(664)), F(664), 0.08, 0.4, "THE PAINTER: the scaffold's rolling squeak (664-681, across the seamless 669)")
for j, (fr_, fr2) in enumerate(((686, 688), (699, 701))):
    S(bulb_squeeze(r_()), F(fr_), 0.08, 0.2, "the EYEDROPPER: bulb squeezes + 'SLURP's (686-697 stripes, 699-710 sky)" if j == 0 else None)
    S(G.slurp(r_(), 0.28), F(fr2), 0.08, 0.2)
S(squirt(r_()), F(709), 0.10, -0.1, "squirt on the palette (709) ...")
for j, fr_ in enumerate((714, 719, 724)): S(squelch(r_(), 0.15), F(fr_), 0.06, -0.15, "... + mixing squelches (714-726)" if j == 0 else None)
for j in range(4):
    fr_ = 734 + 6.5 * j
    S(fwish(r_(), 0.2), F(fr_), 0.13, -0.35 + 0.2 * j, "THE 4 BRUSH STROKES: wet 'fwish' swipes (734, 740.5, 747, 753.5)" if j == 0 else None)
S(G.plip(r_()), F(752), 0.10, 0.4, "the drip 'plip' (752) ...")
S(G.swish(r_(), 0.1), F(755), 0.06, 0.4, "... + the flick (755)")
S(mwah(r_()), F(761), 0.10, 0.1, "the chef's-kiss 'mwah' (a synth lip-pop, 761) ...")
S(sparkle([93, 98, 101, 105], 0.05, -0.2, 0.15, 0.6), F(765), 0.09, 0, "... + a sparkle 'ting' (765-771)")
S(roll_squeak(r_(), F(791) - F(774)), F(774), 0.06, 0.5, "the painter rolls out (squeak, 774-791)")
S(peel(r_(), F(843) - F(830)), F(830), 0.11, 0.3, "THE PEEL: a sticky sticker-peel 'skrrrrtch' (830-843) ...")
S(bwomp(r_(), 150, 0.6, 1.0), F(832), 0.08, 0.2, "... + the hole's low 'bwomp' under it (832)")
D(G.gulp(r_(), 1.0), F(848), 0.10, 0.3, "CAUGHT: a nervous 'gulp' in the freeze (848)")
for j, fr_ in enumerate((850, 854)):
    D(G.squeak(r_(), 1000 + 150 * j, 1350 + 150 * j, 0.13, 1.0, 29), F(fr_), 0.05, 0.3, "a rubbing 'squeak-squeak' smooth (850-858)" if j == 0 else None)
D(G.slide_whistle(r_(), [(0, 740), (0.09, 760), (0.12, 600), (0.24, 560)], 0.25), F(857), 0.06, 0.2, "a sheepish two-note slide (857-864)")
# G FOLLOW + THE LOOP (866-960)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.5 * nrm(G.tick(r_(), 4000, 0.002, 1.0))), F(867), 0.18, 0.1, "HARD CUT the street: the FOLLOW sign up: a 'bloop' (867) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(870), 0.09, 0.2, "... + a sparkle (870-878)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(914), 0.08, 0.35, "the wink 'ting' (914)")
S(peel(r_(), 0.14), F(936), 0.07, -0.2, "THE LOOP: the patch peels 'skrtch' (936-940) ...")
S(flutter(r_(), F(952) - F(940)), F(940), 0.06, -0.3, "... + flutters down (940-952)")
rw = G.whoosh(F(960) - F(936) + 0.35, r_(), F(959) - F(936), 250, 2000, 0.9, 0.12, 0.2)
S(rw, F(936), 0.10, 0, "a soft reverse-whoosh: the orbit back into his head (936-960, peaking into frame 0)")

# ============================ AMBIENCE ============================
def circ(x, L):
    """make a (2, N + L) bed circular: its last L samples crossfade into its head (equal power)"""
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
XL = ns(1.0); dlen = DUR + 1.0; nB = N + XL
r = r_()
street = G.breeze(dlen, r, 0.8, 0.15, 800)[:, :nB]
street = street / (np.abs(street).max() + 1e-9)
birds = fit(G.bird_chirps(dlen, r, 0.55, "sparrow"), nB); birds2 = fit(G.bird_chirps(dlen, r, 0.3, "blackbird"), nB)
street = street + pan(nrm(birds), -0.5) * 0.45 + pan(nrm(birds2), 0.55) * 0.3
bb = np.zeros((2, nB)); place(bb, pan(bike_bell(r), 0.6), F(74), 0.10); place(bb, pan(bike_bell(r), -0.55), F(926), 0.08)
street = circ(street + bb, XL)
calm = np.interp(np.arange(N) / SR, [0, F(110), F(140), F(346)], [1.0, 1.0, 0.3, 0.3])
street = street * calm[None, :]
A(street[:, :ns(F(346))], 0.0, 1.0, 0, "the sunny street: a light breeze, soft birds, a distant generic bicycle bell 'brring' (74, 926); ONE CIRCULAR bed (0-346 + 866-960 = THE LOOP), dipped to 30% under the test")
A(street[:, ns(F(866)):], F(866), 1.0, 0, "the street again (866-960, continuous into frame 0)")
# the eye: warm wet muffled room tone + slow jelly bubbles + a faint chorus of tiny sensor 'beep' dish pings
d_ = F(534) - F(368); n_ = ns(d_)
eye = np.stack([lp(colored(n_, r, 1.2), 420) for _ in range(2)]) * (0.8 + 0.2 * smooth_noise(n_, r, 0.4))[None, :]
eye = eye / (np.abs(eye).max() + 1e-9)
bub = fit(G.bubbles(d_, r, 3.0, 250, 900, (0.01, 0.04), None, rise=(2, 6)), n_)
eye = eye + st(lp(nrm(bub), 1200)) * 0.25
pg = np.zeros((2, n_)); tm = 0.1
while tm < d_ - 0.1:
    place(pg, pan(ping(r, float(r.uniform(2400, 4200)), 0.04, 1.02), float(r.uniform(-0.8, 0.8))), tm, float(r.uniform(0.03, 0.07))); tm += float(r.exponential(0.22))
A(fades(eye + pg, 0.003, 0.003), F(368), 1.0, 0, "INSIDE THE EYE: a warm, wet, muffled room tone + slow jelly bubbles + a faint chorus of tiny sensor 'beep' pings (368-534)")
# the cinema: a velvet hush 534-866 (crossing 570) + THE PROJECTOR whirr + film clatter from 540 (crossing 570)
d_ = F(866) - F(534); hush = G.room_tone(d_, r, 0.6); hush = hush / (np.abs(hush).max() + 1e-9)
A(hush * 0.8, F(534), 1.0, 0, "the cinema: a velvet hush (534-866)", span=True)
pj = projector_bed(F(866) - F(540), r)
A(pan(nrm(pj) * 0.22, 0.1), F(540), 1.0, 0, "THE PROJECTOR: a motor whirr + 24 fps film clatter, on with frame-pair flickers (540-544), steady to 866", span=True)

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(1.1, 31, pre=0.015, hf=0.6), 0.20), "s": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.14),
      "d": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.07), "h": (make_ir(1.0, 17, pre=0.02, hf=0.85), 0.12),
      "c": (make_ir(1.6, 23, pre=0.02, hf=0.5), 0.25)}
CIN_IR = make_ir(1.3, 53, pre=0.02, hf=0.6)
CINEMA_SECS = (3, 4)
FREEZE = (F(846), F(852))
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i in CINEMA_SECS and k in ("s", "d"): b = b + 0.10 * convolve_st(b, CIN_IR)[:, :b.shape[1]]
    if i == 4 and k in ("m", "s", "a"):  # THE CAUGHT FREEZE: stop dead at 846 (6 ms); only the ambience returns (852, 0.25 s)
        tl = np.arange(b.shape[1]) / SR + F(CUTS[i])
        e = np.interp(tl, [FREEZE[0], FREEZE[0] + 0.006], [1, 0])
        if k == "a": e = np.maximum(e, np.clip((tl - FREEZE[1]) / 0.25, 0, 1) ** 2)
        b = b * e[None, :]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 960 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(960) - 0.001, "THE LOOP 959 -> 0: no fade; the street bed is circular, the tails past 960 wrap onto frame 0; the pickup lands on the 'bwomp'")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -21.5))
HIT_T = float(os.environ.get("HIT_T", -8.5)); AMB_T = float(os.environ.get("AMB_T", -33.0)); CAL_T = float(os.environ.get("CAL_T", -29.5))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
# THE LOOP: every filter / STFT / limiter runs CIRCULARLY (padded with the other end), so sample N-1 flows into sample 0
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
_c0, _c1 = ns(F(128)), ns(F(345))
cb = BUS["c"] * 10 ** ((CAL_T - integrated(BUS["c"][:, _c0:_c1])) / 20) * 10 ** ((-2.0 * duck) / 20)
hit = BUS["h"]; _w0, _w1 = ns(F(346)), ns(F(368))
hm = carve(hit * 10 ** ((HIT_T - integrated(hit[:, _w0:_w1])) / 20) * 10 ** ((-2.0 * duck) / 20), 4.0)
raw = v + crop(hp(ext(m + s + hm + a + cb), 25))
def limit(x): return crop(limiter(ext(x), -1.5, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
mix = fades(mix, 0.002, 0.002)  # file ends only (2 ms): THE LOOP has no fade-out
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m + cb), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.002), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last/first samples", np.round(mix[:, -3], 4), np.round(mix[:, 2], 4), "raw jump", np.round(np.abs((raw[:, -1] - raw[:, 0]) * 10 ** (gain / 20)), 4))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[:ns(0.01)] = 0; gr_[-ns(0.01):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
g_ = 10 ** (gain / 20)
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 126, "HOOK+CLOSE"), (128, 346, "TEST"), (346, 368, "PEAK"), (368, 534, "EYE"), (534, 570, "TURN"), (570, 773, "CINEMA"), (773, 866, "TWIST"), (866, 960, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated((m + cb)[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
