# Sound for "Shower Star" (ShowerShort), Bean Stories #32: 26.667 s (800 frames @ 30 fps), 48 kHz stereo, N = 1280000.
# Adapted from hangry-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: every "voice-like" sound (la-la tones, AAAH choir, crowd roar, cat mrrp, speaker chorus) is synthesized
# formant tones / filtered noise). All melodies are original.
# Cues keyed off /home/user/lookmatch/SHOWER_BRIEF.md (AUDIO), BEAT in src/videos/shower/story.ts and ../voice/words.json.
# REVERB IS THE STORY: bathroom = big bright tiled reverb; hallway = bone dry; peak = arena; studio dry -> the ECHO knob
# (546-566) sweeps the studio reverb send up. The narration voice gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter, reson)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, fm_bell, timpani, celesta, kazoo, chip,
                         chip_noise, sub_bass, synth_lead)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, squeak, blip, vox, vowel_track

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 800
DUR = TOTAL / FPS; N = 1280000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 26.6667) < 1e-4 and TOTAL * SR // FPS == N
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261203 + 32)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
# buses: bath music / hall music / studio music, bath sfx (tiled reverb) / dry sfx (hall, studio, curtain), the peak, ambience
mB, mH, mS, sB, sD, hit, amb = (bus() for _ in range(7))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mB if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sB if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def D(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sD)
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def gate(b, t0, t1, ramp=0.004):
    """silence b in [t0, t1) with short linear ramps on both sides (no clicks)"""
    i0, i1, k = ns(t0), min(ns(t1), b.shape[1]), ns(ramp)
    b[:, i0 - k:i0] *= np.linspace(1, 0, k)[None, :]; b[:, i0:i1] = 0.0
    if i1 + k <= b.shape[1]: b[:, i1:i1 + k] *= np.linspace(0, 1, k)[None, :]
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)
def mono_env(x, pts):
    t = np.arange(len(x)) / SR; return x * np.interp(t, [p[0] for p in pts], [p[1] for p in pts])

# ---------------- kit (own synthesis)
def marimba(f, vel=0.7, r=None, dur=0.9):
    r = r or rng(0); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.45 * (300 / f) ** 0.3), (f * 3.93, 0.25 * vel, 0.06), (f * 9.2, 0.06 * vel, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.12 * vel
    return fades(y * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.05)
def snap(r, g=1.0):
    """finger snap: a bright crack + a tiny skin body"""
    d = 0.12; t = tt(d)
    y = bp(r.standard_normal(len(t)), 1800, 7000, 1) * np.exp(-t / 0.006) + 0.5 * modal(d, [(2300, 1.0, 0.012), (3400, 0.4, 0.008)], r)
    return fades(y * g * (1 - np.exp(-t / 0.0004)), 0.0003, 0.02)
def tink(r, f=4200, g=1.0):
    return fades(modal(0.14, [(f, 1.0, 0.03), (f * 1.53, 0.5, 0.017), (f * 2.4, 0.3, 0.009)], r) * g, 0.0003, 0.01)
def tile_ping(r, f=2200):
    """glassy ceramic tile PING"""
    d = 0.9; t = tt(d)
    y = modal(d, [(f, 1.0, 0.32), (f * 2.76, 0.45, 0.12), (f * 5.4, 0.2, 0.04), (f * 0.5, 0.15, 0.2)], r)
    y += hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0008) * 0.6
    return fades(y, 0.0003, 0.08)
def la(f, d, r, syl=2, bright=1.15):
    """a synthesized 'la-la' tone: formant synth (vowel 'u'->'a' glide makes the L), no words, no real voice"""
    n = ns(d); t = np.arange(n) / SR; sd = d / syl; segs = []; ap = []
    for s in range(syl):
        t0 = s * sd; segs += [(t0 + 0.001, "u"), (t0 + 0.05, "a"), (t0 + sd - 0.02, "a")]
        ap += [(t0, 0.25 if s else 0.0), (t0 + 0.04, 1.0), (t0 + sd - 0.03, 0.8)]
    ap += [(d, 0.0)]
    f0 = f * (1 + 0.012 * np.sin(TAU * 5.6 * t) * np.clip((t - 0.08) / 0.12, 0, 1))
    amp = np.interp(t, [p[0] for p in ap], [p[1] for p in ap])
    y = vox(f0, vowel_track(n, segs), amp, r, bright, tilt=1.1, breath=0.04, fmax=7000)
    return fades(nrm(lp(y, 7000)), 0.004, 0.03)
def echo_taps(x, times, pans, g=0.6, lpf=5200):
    """the la-la's ECHO TAPS: darker, quieter copies at the tile-hit times, panned to the wall that was hit"""
    out = np.zeros((2, len(x) + ns(times[-1] + 0.05)))
    y = x.copy()
    for k, (tq, p) in enumerate(zip(times, pans)):
        if k: y = lp(y, lpf / (1 + 0.35 * k)) * g
        place(out, pan(y, p), tq)
    return out
def ratchet(d, r, f0=1600, f1=3200, rate0=8, rate1=22):
    n = ns(d); y = np.zeros(n); tm = 0.0
    while tm < d - 0.03:
        u = tm / d; G._place_mono(y, add(tink(r, f0 + (f1 - f0) * u, 0.4 + 0.6 * u), 0.5 * nz_burst(r, 0.02, 800, 5000, 0.0005, 0.004)), tm)
        tm += 1.0 / (rate0 + (rate1 - rate0) * u)
    return fades(y, 0.002, 0.02)
def ring_rattle(d, r, rate=26, f=(3200, 5200)):
    """curtain rings rattling along the rail"""
    n = ns(d); y = np.zeros(n); tm = 0.0
    while tm < d - 0.05:
        u = tm / d
        G._place_mono(y, modal(0.09, [(float(r.uniform(*f)), 1.0, 0.02), (float(r.uniform(*f)) * 1.6, 0.4, 0.01)], r) * float(r.uniform(0.4, 1.0)), tm)
        tm += float(r.exponential(1 / rate))
    t = np.arange(n) / SR
    return fades(y * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5, 0.003, 0.03)
def curtain(d, r, peak=0.45):
    """cloth SHHHWOOP + rings on the rail"""
    w = G.whoosh(d, r, d * peak, 250, 2600, 0.9, d * 0.3, 0.35)
    return fades(add(nrm(w), 0.45 * nrm(ring_rattle(d * 0.85, r))), 0.004, 0.05)
def boom(r, f=41.0, d=1.3):
    """huge sub-bass room-mode BOOM (fundamental + 2nd/3rd for small speakers + a 70 Hz room-mode ring)"""
    t = tt(d); fr_ = f * (1 + 0.6 * np.exp(-t / 0.035)); ph = phase(fr_)
    y = np.sin(ph) * np.exp(-t / 0.5) + 0.45 * np.sin(2 * ph) * np.exp(-t / 0.35) + 0.25 * np.sin(3 * ph) * np.exp(-t / 0.2)
    y += reson(r.standard_normal(len(t)) * np.exp(-t / 0.02), 72, 6) * 0.25
    y += lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.03) * 0.3
    return fades(np.tanh(1.4 * y) * (1 - np.exp(-t / 0.003)), 0.001, 0.12)
def tile_rattle(r, d=0.45):
    y = np.zeros(ns(d))
    for k in range(9): G._place_mono(y, modal(0.07, [(float(r.uniform(2400, 4200)), 1.0, 0.015), (5100, 0.3, 0.006)], r) * (1 - k / 10), 0.04 * k + float(r.uniform(0, 0.012)))
    return fades(y, 0.001, 0.03)
def duck_sq(r, f0=1100, g=1.0):
    y = np.concatenate([squeak(r, f0, f0 * 1.36, 0.11, 0.6, 45), np.zeros(ns(0.035)), squeak(r, f0 * 1.3, f0 * 0.95, 0.15, 0.6, 45)])
    return fades(lp(y, 5000) * g, 0.002, 0.02)
def sour_crack(r):
    """the hallway note: a dry, sour, nasal synth note (35 cents flat, wobbling) that CRACKS up into a squeak"""
    d = 0.5; n = ns(d); t = np.arange(n) / SR
    m = np.interp(t, [0, 0.06, 0.16, 0.215, 0.235, 0.3, d], [67.2, 68.6, 68.3, 68.75, 81.0, 82.2, 79.5])
    m = m + 0.35 * np.sin(TAU * 6.5 * t) * (t < 0.22)
    ph = phase(m2f(m))
    y = sum(np.sin(k * ph + 0.4 * k) / k ** 0.75 for k in range(1, 24))
    y = peq(peq(bp(y, 350, 6000, 1), 1450, 9, 1.5), 2900, 5, 2)
    y = np.tanh(1.6 * nrm(y))
    a = np.interp(t, [0, 0.03, 0.2, 0.225, 0.24, 0.3, 0.42, d], [0, 1, 0.85, 0.25, 1.0, 0.8, 0.3, 0])
    y = y * a * (1 + 0.3 * np.sin(TAU * 31 * t) * (t > 0.23))
    return fades(y, 0.003, 0.03)
def cat_mrrp(r, base=560):
    """an offended cat 'mrrp' (formant synth: rolled 'mrr' + short rising vowel; no recording)"""
    d = 0.34; n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.1, 0.22, d], [base * 0.9, base * 1.05, base * 1.45, base * 1.2])
    amp = np.interp(t, [0, 0.02, 0.1, 0.13, 0.25, d], [0, 0.7, 0.7, 1.0, 0.8, 0]) * (1 - 0.6 * (t < 0.11) * (0.5 + 0.5 * np.sin(TAU * 28 * t)))
    y = vox(f0, vowel_track(n, [(0, "u"), (0.1, "u"), (0.18, "ae"), (d, "E")]), amp, r, 1.6, tilt=1.0, breath=0.25, fmax=9000)
    return fades(nrm(y), 0.003, 0.03)
def power_chord(ms, d, r):
    """distorted detuned-saw power chord"""
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for m in ms:
        f = m2f(m)
        for det in (-0.006, 0.0, 0.0055):
            ph = phase(np.full(n, f * (1 + det))) + float(r.uniform(0, TAU))
            y += sum(np.sin(k * ph) / k for k in range(1, int(min(50, 9000 / f)) + 1))
    y = lp(np.tanh(3.0 * nrm(y)), 5200)
    return fades(y * np.interp(t, [0, 0.006, 0.4, d], [0, 1, 0.75, 0]), 0.0008, 0.1)
def aah(f, d, r):
    """synth-choir 'AAAH' voice (formant tone, no words)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = f * (1 + 0.009 * np.sin(TAU * float(r.uniform(4.8, 5.8)) * t + float(r.uniform(0, 6))) * np.clip(t / 0.3, 0, 1))
    amp = np.interp(t, [0, 0.12, d - 0.35, d], [0, 1, 0.9, 0])
    return vox(f0, vowel_track(n, [(0, "o"), (0.14, "a"), (d, "a")]), amp, r, 1.0 if f < 300 else 1.12, tilt=1.2, breath=0.08, fmax=6500)
def crowd_roar(d, r, voices=22):
    """crowd-roar-like swell: layered formant-filtered noise bursts (no recording)"""
    n = ns(d); t = np.arange(n) / SR; out = np.zeros((2, n))
    for k in range(voices):
        nz = colored(n, r, 0.6)
        y = reson(nz, float(r.uniform(450, 900)), 5) + 0.7 * reson(nz, float(r.uniform(1050, 2000)), 6)
        y = nrm(y) * (0.55 + 0.45 * smooth_noise(n, r, float(r.uniform(2, 5))))
        on = float(r.uniform(0, 0.25)); y *= np.clip((t - on) / 0.25, 0, 1)
        place(out, pan(y, float(r.uniform(-0.9, 0.9))), 0)
    e = np.interp(t, [0, 0.35, 0.9, d], [0.15, 1.0, 0.85, 0])
    return fades(out * e[None, :] / voices ** 0.5, 0.01, 0.05)
def rhodes(f, d, vel=0.6, r=None):
    y = fm_bell(f, d, vel, 1.0, 1.4, 0.12, 0.9 + 0.3 * (220 / f)) + 0.3 * fm_bell(f * 2, d, vel * 0.4, 1.0, 0.6, 0.05, 0.4)
    return y
def fwoom(d, r):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    w = G.whoosh(d, r, d * 0.35, 150, 1500, 0.9, d * 0.4, 0.2)
    sub = np.sin(phase(70 * 2 ** (np.interp(u, [0, 0.35, 1], [0, 1, 0.5])))) * np.interp(u, [0, 0.35, 1], [0, 1, 0]) ** 1.5
    return fades(nrm(w) + 0.5 * sub, 0.01, 0.06)
def radio_voice(f, d, r, vowel="a"):
    """one gadget's synth 'voice' tone: formant synth through a small-speaker band + grit (no words)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = f * (1 + 0.01 * np.sin(TAU * float(r.uniform(5, 6)) * t))
    y = vox(f0, vowel_track(n, [(0, "u"), (0.06, vowel), (d, vowel)]), np.interp(t, [0, 0.08, d - 0.25, d], [0, 1, 0.9, 0]), r, 1.1, tilt=1.1, breath=0.06)
    y = np.tanh(1.8 * nrm(bp(y, 380, 3400, 2)))
    return fades(y, 0.004, 0.04)
def tune_in(r):
    """radio tune-in chirp + a breath of static"""
    return fades(add(nrm(blip(3200, 900, 0.12, 1.0, 0.0, 0.3)), 0.4 * nrm(chip_noise(r, 0.1, 1.0, 7000, 0.04, 1500))), 0.002, 0.02)
def glass_rub(r):
    y = np.concatenate([squeak(r, 1500, 2150, 0.11, 1.0, 38), np.zeros(ns(0.02)), squeak(r, 2000, 1400, 0.13, 1.0, 38)])
    return fades(lp(y, 5000), 0.003, 0.02)

# ---------------- the SHOWER-POP generator (original tune, F major, 120 bpm: 1 beat = 15 frames, 1 bar = 60 frames)
PROG = [(41, [65, 69, 72]), (38, [65, 69, 74]), (46, [65, 70, 74]), (48, [64, 67, 72])]
MEL = [(0, 72, 0.5), (0.5, 69, 0.5), (1, 72, 0.5), (1.5, 74, 0.5), (2, 77, 1), (3, 76, 0.5), (3.5, 74, 0.5),
       (4, 74, 0.5), (4.5, 69, 0.5), (5, 74, 0.5), (5.5, 76, 0.5), (6, 77, 0.75), (6.75, 74, 0.25), (7, 72, 1),
       (8, 70, 0.5), (8.5, 74, 0.5), (9, 77, 0.5), (9.5, 79, 0.5), (10, 77, 1), (11, 74, 0.5), (11.5, 72, 0.5),
       (12, 72, 0.5), (12.5, 76, 0.5), (13, 79, 0.5), (13.5, 76, 0.5), (14, 77, 1.5)]
def pop_groove(buf, t0, t1, bpm=120, mshift=0, bshift=0, vol=1.0, lead_v=1.0, snaps=True, bubbles=True, mel=MEL):
    bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = PROG[k % len(PROG)]; bm += bshift
        for b_, off, L, v_ in ((0, 0, 0.45, 1.0), (0.75, 12, 0.2, 0.6), (1.5, 7, 0.3, 0.8), (2, 0, 0.45, 0.9), (2.75, 12, 0.2, 0.6), (3.5, 7, 0.3, 0.8)):
            if tb + b_ * bt < t1: M(pluck(m2f(bm + off), 0.8 * v_, r_(), L * 1.6, 0.42, 0.2), tb + b_ * bt, 0.30 * vol, 0, buf)
        for b_ in (0.5, 1.5, 2.5, 3.5):
            if tb + b_ * bt < t1:
                for i, m in enumerate(ch): M(pluck(m2f(m + 12), 0.5, r_(), 0.22, 0.75), tb + b_ * bt + 0.006 * i, 0.04 * vol, -0.4 + 0.35 * i, buf)
        if snaps:
            for b_ in (1, 3):
                if tb + b_ * bt < t1: M(snap(r_()), tb + b_ * bt, 0.11 * vol, 0.3, buf)
        if bubbles and tb + 3.75 * bt < t1:
            M(bloop(520, 1500, 0.15, 1.0, 0.05, 0.1), tb + 3.75 * bt, 0.05 * vol, -0.45 if k % 2 else 0.45, buf)
            M(bloop(700, 1900, 0.12, 1.0, 0.04, 0.1), tb + 1.75 * bt, 0.035 * vol, 0.45 if k % 2 else -0.45, buf)
        k += 1
    nb = len(PROG); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + b_ * bt; f = m2f(m + mshift)
            if tm > t1 - 0.05: continue
            M(marimba(f, 0.75, r_(), 0.9), tm, 0.15 * vol * lead_v, 0.15, buf)
            M(glock(f * 2, 0.45, r_(), 0.7), tm, 0.035 * vol * lead_v, -0.15, buf)
        rep += 1

# ============================ MUSIC ============================
# A-C: the bathroom shower-pop tune (0-268), D: the same tune an octave down (262-408): both in the big tiled reverb
gA = bus(); pop_groove(gA, 0.0, F(285))
mB += gA * envf([(0, 0.8), (4, 0.9), (60, 0.9), (84, 0.55), (158, 0.55), (170, 0.5), (226, 0.5), (232, 0.22), (250, 0.25), (258, 0.5), (264, 0.5), (276, 0), (800, 0)])[None, :]
ev(0, "MUSIC A: bright bubbly SHOWER-POP tune 120 bpm F major (plucky bass, marimba + glock lead, finger snaps, bubble bloops), big tiled reverb (0-268)")
gD = bus(); pop_groove(gD, 0.0, F(410), mshift=-12, bshift=-12, vol=1.0, lead_v=1.2)
mB += gD * envf([(0, 0), (262, 0), (276, 0.8), (290, 0.8), (296, 0.55), (336, 0.55), (350, 0.7), (408, 0.7), (800, 0)])[None, :]
ev(F(268), "MUSIC D: the tune DROPS AN OCTAVE (deep plucked bass, low marimba) (268-408)")
# C SMEAR shimmer pad (the pings melt)
def trem(t): return 0.75 + 0.25 * np.sin(TAU * 6 * t)
M(pad([m2f(m) for m in (77, 81, 84, 88)], F(262) - F(163), 0.5, r_(), 1.3, 0.5, 4500, 9, trem), F(163), 0.11, 0, None, "C SMEAR: the pings melt into a shimmering pad (163-268)")
for k in range(14):
    M(glock(m2f(int(R.choice([84, 86, 88, 89, 91, 93]))), 0.35, r_(), 1.2), F(166) + k * 0.24 + float(R.uniform(0, 0.08)), 0.03, float(R.uniform(-0.8, 0.8)))
# D "deep and rich": warm brass-pad swell + golden harp gliss
rich = np.zeros((2, ns(1.8)))
for m, kind, g_ in ((29, "tuba", 0.9), (41, "tuba", 0.8), (53, "horn", 0.6), (57, "horn", 0.5), (60, "horn", 0.5), (65, "horn", 0.4)):
    b = brass(m2f(m), 1.4, 0.75, r_(), kind, scoop=-18, rel=0.4); place(rich, pan(nrm(b) * g_, -0.3 + 0.012 * m), 0)
rich = rich * np.interp(np.arange(rich.shape[1]), [0, ns(0.5), ns(1.3), rich.shape[1]], [0.25, 1, 0.9, 0])[None, :]
M(rich, F(357), 0.15, 0, None, "'deep and rich': warm brass-pad swell, F major (357-410)")
M(pad([m2f(m) for m in (41, 53, 57, 60, 65)], F(408) - F(355), 0.6, r_(), 0.7, 0.05, 1200, 6), F(355), 0.12, 0)
for i, m in enumerate([53, 57, 60, 65, 69, 72, 77, 81, 84, 89, 93]):
    M(G.harp(m2f(m), 0.55, r_(), 1.4), F(363) + 0.055 * i, 0.08, -0.6 + 0.12 * i, None, "golden harp glissando (363-383)" if i == 0 else None)
# E HALL 408-448: BONE DRY: a thin, plinky little melody (one instrument, slightly flat)
for k, (fr_, m) in enumerate([(408, 72), (411, 69), (414, 70)]):
    M(pluck(m2f(m - 0.2), 0.55, r_(), 0.35, 0.85, 0.1), F(fr_), 0.35, -0.1, mH, "E HALL (hard cut 408): bone DRY, a thin plinky little melody, no reverb" if k == 0 else None)
# G STUDIO 484-745: moody slinky late-night groove (D minor, 90 bpm: bar = 80 frames), DRY at first
SPROG = [(38, [62, 65, 69, 72]), (43, [62, 65, 70, 74]), (46, [62, 65, 69, 74]), (45, [61, 64, 67, 71])]
SMOT = [[(0.5, 74, 0.5), (1, 72, 0.5), (1.5, 69, 1.5)], [(2.5, 70, 0.5), (3, 69, 0.5), (3.5, 65, 1)],
        [(0.5, 72, 0.5), (1, 74, 0.5), (1.5, 77, 1.5)], [(2, 76, 0.5), (2.5, 73, 1), (3.5, 69, 0.5)]]
gS = bus(); bt = 60 / 90; bar = 4 * bt; t0s = F(484)
for k in range(int((F(748) - t0s) / bar) + 1):
    tb = t0s + k * bar; bm, ch = SPROG[k % 4]
    for b_, off, L in ((0, 0, 1.0), (1.5, 0, 0.35), (2.5, 7, 0.5), (3.5, 12, 0.3)):
        M(sub_bass(m2f(bm + off), L * bt * 1.3, 0.8), tb + b_ * bt, 0.30, 0, gS)
    for b_ in (0, 1.5, 2.5):
        M(G.bassdrum(r_(), 1.0 if b_ == 0 else 0.6), tb + b_ * bt, 0.20, 0, gS)
    for b_ in (1, 3):
        M(brush(0.8, r_(), 0.35), tb + b_ * bt, 0.10, 0.2, gS); M(snap(r_(), 0.5), tb + b_ * bt, 0.04, 0.2, gS)
    for e in range(8): M(G.hat(r_(), 0.2, 0.05, 0.01), tb + e * bt / 2 + (0.04 if e % 2 else 0), 0.05 if e % 2 else 0.08, -0.35, gS)
    for i, m in enumerate(ch): M(rhodes(m2f(m), bt * 1.8, 0.5, r_()), tb + 0.01 * i, 0.06, -0.35 + 0.2 * i, gS)
    for i, m in enumerate(ch): M(rhodes(m2f(m), bt * 0.5, 0.35, r_()), tb + 2.5 * bt + 0.01 * i, 0.04, 0.35 - 0.2 * i, gS)
    for b_, m, d in SMOT[k % 4]: M(vibes(m2f(m), 0.5, r_(), 1.2), tb + b_ * bt, 0.07, 0.3, gS)
mS += gS * envf([(0, 0), (484, 0), (488, 0.9), (655, 0.9), (668, 0.65), (728, 0.65), (742, 0), (800, 0)])[None, :]
ev(F(484), "MUSIC G (THE TURN 484): moody slinky STUDIO groove 90 bpm D minor (soft kick, brushed snare, Rhodes, round sub bass, vibes), DRY")
ev(F(659), "MUSIC H: the groove continues softer under 'So your favourite singer' (659-742)")
# H REVEAL 735: the shower-pop hook RETURNS in the big tiled reverb, then a bright two-chord button
gH = bus(); pop_groove(gH, F(733), F(764), vol=0.95)
mB += gH * envf([(0, 0), (732, 0), (735, 1), (762, 1), (770, 0), (800, 0)])[None, :]
ev(F(735), "MUSIC H 'shower': the SHOWER-POP HOOK RETURNS in the big tiled reverb (735-765)")
for j, (fr_, bm, ch) in enumerate([(762, 46, [65, 70, 74, 77]), (775, 41, [65, 69, 72, 77, 81])]):
    dd = F(796) - F(fr_)
    M(pluck(m2f(bm), 0.9, r_(), dd, 0.4, 0.2), F(fr_), 0.25, 0, None, "the BUTTON STING: bright two-chord ending Bb -> F (762, 775), tails out by 798" if j == 0 else None)
    for i, m in enumerate(ch):
        M(pluck(m2f(m), 0.8, r_(), dd, 0.7), F(fr_) + 0.012 * i, 0.07, -0.4 + 0.2 * i)
        M(glock(m2f(m + 12), 0.6, r_(), dd), F(fr_) + 0.012 * i, 0.04, 0.4 - 0.2 * i)
    M(snap(r_()), F(fr_), 0.15, 0.2)
for i, m in enumerate([77, 81, 84, 89, 93, 96]): M(G.harp(m2f(m), 0.5, r_(), 0.6), F(777) + 0.04 * i, 0.06, -0.5 + 0.2 * i)

# ============================ SFX ============================
# A HOOK
cn = [72, 76, 79, 84, 88, 91]
for i, m in enumerate(cn):
    S(chip(m2f(m), 0.06, 0.8, 0.25, rel=0.03), F(24) + 0.045 * i, 0.10 + 0.01 * i, -0.2, "'cheat code': 8-bit POWER-UP arpeggio (24-33)" if i == 0 else None)
for i, m in enumerate([84, 88, 91, 96]): S(chip(m2f(m), 0.05, 0.7, 0.125, rel=0.02), F(29) + 0.04 * i, 0.06, 0.2)
S(add(chip(m2f(83), 0.07, 0.8, 0.5, rel=0.01), at(chip(m2f(88), 0.35, 0.8, 0.5, rel=0.25, decay=0.12, sus=0.3), 0.07)), F(33), 0.14, 0.1, "coin 'BLING' (33)")
S(add(chip(m2f(79), 0.05, 0.8, 0.25), at(chip(m2f(86), 0.05, 0.8, 0.25), 0.05), at(chip(m2f(91), 0.12, 0.8, 0.25, rel=0.06), 0.1)), F(44), 0.10, -0.25, "pixel '+100' chirp (44)")
S(curtain(F(60) - F(46), r_(), 0.3), F(46), 0.16, 0.4, "curtain FLUNG open: rings 'SHHK' along the rail (46-58)")
# B BOUNCE: the la-la tones bounce off the tiles (echo taps at the hit times, panned to the hit side) + tile PINGs
la1 = la(m2f(72), 0.42, r_(), 2)
taps1 = [0.0, F(92) - F(86), F(100) - F(86), F(106) - F(86), F(114) - F(86)]
S(echo_taps(la1, taps1, [-0.15, -0.85, 0.85, -0.85, 0.0], 0.62), F(86), 0.30, 0, "'bounce': synth 'LA-LA' tone (formant synth, no voice) with ECHO TAPS bouncing L/R at 92, 100, 106 + back at 114 (86-120)")
for k, (fr_, p, f) in enumerate([(92, -0.85, 2200), (100, 0.85, 2600), (106, -0.85, 2350)]):
    S(tile_ping(r_(), f), F(fr_), 0.17, p, "glassy tile PINGs panned to the hit side (92 L, 100 R, 106 L)" if k == 0 else None)
S(G.boing(r_(), 260, 0.45), F(114), 0.06, 0, "soft 'boing' as the wave comes BACK (114)")
la2 = la(m2f(77), 0.36, r_(), 2)
hits2 = [133, 138, 143, 148, 153, 158]
taps2 = [0.0] + [F(h) - F(128) for h in hits2]; pans2 = [0.0] + [(-0.9 if i % 2 == 0 else 0.9) for i in range(len(hits2))]
S(echo_taps(la2, taps2, pans2, 0.72, 6000), F(128), 0.30, 0, "'over and over': la-la ping-pong ECHO TAPS L-R-L-R (128-160)")
for k, h in enumerate(hits2):
    S(tile_ping(r_(), 2000 + 300 * (k % 2) + 60 * k), F(h), 0.13 * (1 - 0.06 * k), pans2[k + 1], "faster tile PINGs ping-pong (133-158)" if k == 0 else None)
# C SMEAR: the wobbly off-key note -> smoothed by a reverb swell -> a pure bright ding
wn = F(244) - F(231)
wob = kazoo([(0, 68.4), (0.08, 69.7), (0.16, 68.8), (0.24, 70.1), (0.32, 68.6), (wn, 69.4)], wn, 0.8, r_(), 7.5)
S(wob, F(231), 0.28, 0.0, "the sour WOBBLY off-key kazoo-ish synth note (231-244)")
nw = len(wob); send = np.interp(np.arange(nw) / SR, [0, wn * 0.4, wn], [0.1, 0.6, 1.0])
IR_SMOOTH = make_ir(2.6, 77, pre=0.01, hf=0.7)
swell = convolve_st(np.pad(wob * send, (0, ns(1.8))), IR_SMOOTH)
swell *= np.interp(np.arange(swell.shape[1]) / SR, [0, wn * 0.5, wn + 0.35, wn + 1.0, wn + 1.8], [0.4, 0.8, 1.0, 0.4, 0])[None, :]
place(sB, swell / (np.abs(swell).max() + 1e-9), F(231), 0.17); ev(F(238), "REVERB SWELL smooths the wobbly note (238-260)")
S(G.whoosh(F(251) - F(240), r_(), 0.2, 400, 3000, 0.8, 0.1, 0.25), F(240), 0.07, -0.2, "smoothing 'whoosh-swirl' (240-251)")
pure = pad([m2f(69), m2f(81)], F(258) - F(243), 0.6, r_(), 0.25, 0.4, 3000, 2)
M(pure, F(243), 0.06, 0, None, "the note comes out pure + in tune (243-262)")
S(G.ding(r_(), m2f(93), 1.0, 1.4), F(250), 0.12, 0.15, "pure bright bell 'DING!' (250)")
# D BOOM
for k, fr_ in enumerate([296, 306, 317, 328]):
    S(boom(r_(), 41.0 if k % 2 == 0 else 46.0), F(fr_), 0.28, 0, "'booms': four huge SUB-BASS BOOMS (296, 306, 317, 328)" if k == 0 else None)
    S(tile_rattle(r_()), F(fr_) + 0.03, 0.06, -0.5 + 0.33 * k, "tile-rattle clatters on each boom" if k == 0 else None)
    S(duck_sq(r_(), 1050 + 60 * k), F(fr_) + 0.12, 0.05, 0.55, "rubber-duck SQUEAK on each hop" if k == 0 else None)
# E HALL (dry sfx)
D(sour_crack(r_()), F(417), 0.26, -0.05, "'singer?': the DRY, SOUR synth note CRACKS up into a squeak (417-432)")
D(add(tink(r_(), 5200), at(tink(r_(), 6900, 0.6), 0.02)), F(424), 0.10, 0.1, "glass 'tink' as the note cracks (424)")
tq = F(426); f_ = 5000; g_ = 0.10
for k in range(8):
    D(tink(r_(), f_), tq, g_, float(R.uniform(-0.6, 0.6)), "the note's shards tinkle down + shatter (426-442)" if k == 0 else None)
    tq += 0.07 + 0.02 * k; f_ *= 0.9; g_ *= 0.85
D(G.crackle(r_(), 0.15, 200, (3000, 9000), None, 0.6), F(441), 0.04, 0.0)
D(cat_mrrp(r_()), F(423) + 0.02, 0.18, 0.55, "cat's offended 'mrrp' (synth, 423)")
D(G.clock_tick(r_(), False, 1.0), F(444), 0.05, -0.4, "deadpan silence + ONE clock tick (444)")
# G STUDIO
D(G.switch_click(r_()), F(546), 0.22, 0.1, "'fake this on purpose': chunky knob CLICK-RATCHET (546-564)")
D(ratchet(F(564) - F(546), r_(), 900, 1900, 9, 20), F(546), 0.30, 0.1)
D(G.switch_click(r_()), F(564), 0.22, 0.1)
D(G.rev_cymbal(r_(), F(566) - F(552)), F(552), 0.09, 0, "reverse-cymbal swell into the reverb BLOOM (552-566)")
D(fwoom(F(598) - F(564), r_()), F(564), 0.26, -0.1, "reverb 'FWOOM' bloom as the echo ribbon pours (564-598)")
ev(F(546), "STUDIO REVERB SEND sweeps up dry -> lush (546-566): the groove blooms")
# "almost every voice you hear": a chorus of many speakers (synth voices, staggered tune-in chirps, panned right, building)
CHM = [62, 69, 65, 74, 72, 57, 77, 70, 81, 67, 60, 76]
for k, m in enumerate(CHM):
    tq = F(600) + k * F(3.2); dd = F(648) - tq
    D(tune_in(r_()), tq, 0.035, 0.25 + 0.06 * k, "'almost every voice you hear': staggered gadget tune-in chirps + a CHORUS OF SPEAKERS (synth voice tones, panned right, building) (600-648)" if k == 0 else None)
    D(radio_voice(m2f(m), dd, r_(), "aeoAU"[k % 5]), tq + 0.03, 0.028 + 0.003 * k, 0.2 + 0.065 * k)
for k, fr_ in enumerate([712, 719, 726]):
    D(glass_rub(r_()), F(fr_), 0.12, 0.25, "squeaky glass 'squeak-squeak' rubs, one per wipe circle (712-734)" if k == 0 else None)
# H REVEAL (bath sfx again, tiled reverb)
S(duck_sq(r_(), 1150), F(739), 0.16, 0.3, "rubber-duck SQUEAK (739)")
S(G.ding(r_(), m2f(96), 1.0, 1.2), F(750), 0.14, -0.2, "cheerful 'ding' sparkle on the thumbs-up (750)")

# ============================ AMBIENCE ============================
def shower_hiss(dur, r):
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    for c in range(2):
        rr = rng(int(r.integers(1 << 30)))
        h = bp(colored(n, rr, 0.3), 1500, 11000, 1) * (0.85 + 0.15 * smooth_noise(n, rr, 3))
        sp = G.bubbles(dur, rr, 14, 900, 3200)[:n]; sp = np.pad(sp, (0, n - len(sp)))
        out[c] = h / (np.std(h) + 1e-9) + 0.25 * sp / (np.std(sp) + 1e-9)
    fan = sum(np.sin(TAU * 100 * k * t + k) / k ** 1.3 for k in range(1, 6)) * 0.08
    out += fan[None, :]
    return fades(out, 0.05, 0.05)
bh = bus(); place(bh, shower_hiss(F(410), r_()), 0); place(bh, shower_hiss(F(800) - F(726), r_()), F(726))
amb += bh * envf([(0, 1), (408, 1), (409, 0), (726, 0), (735, 0.8), (745, 1.6), (765, 1.0), (800, 1.0)])[None, :]
ev(0, "AMB: the bathroom: shower water HISS + spatter, faint extractor-fan hum (0-408)")
ev(F(735), "AMB: shower HISS SWELL on 'shower' (735-760)")
# drips (in the tiled reverb)
tq = 0.35; k = 0
while tq < F(404):
    S(G.drip(r_(), float(R.uniform(800, 1500))), tq, 0.035, float(R.uniform(-0.7, 0.7)), "water DRIPS (0-404, tiled reverb)" if k == 0 else None)
    tq += float(R.uniform(0.6, 1.5)); k += 1
for tq in (F(742), F(757), F(770)): S(G.drip(r_(), float(R.uniform(900, 1400))), tq, 0.03, float(R.uniform(-0.6, 0.6)))
hl = bus(); place(hl, G.room_tone(F(448) - F(408), r_()) * 1.0, F(408)); amb += hl * 0.5
ev(F(408), "AMB: the hallway: a flat, dry room tone (408-448)")
sn = ns(F(800) - F(484)); tsn = np.arange(sn) / SR; stu = np.zeros((2, sn))
for c in range(2):
    rr = r_(); stu[c] = (sum(np.sin(TAU * 60 * k * tsn + k + c) / k ** 1.5 for k in range(1, 7)) * 0.12
                        + lp(colored(sn, rr, 0.8), 1800) * 0.6)
stu = stu / (np.std(stu) + 1e-9)
place(amb, fades(stu, 0.01, 0.3) * 0.35, F(484))
ev(F(484), "AMB: the studio: low console hum + soft air-con (484-800)")

# ============================ THE PEAK 448-484 (hit stem, ARENA reverb) ============================
pc = power_chord([29, 36, 41, 48, 53], 1.6, r_())
stb = np.zeros(ns(1.5))
for m in (41, 53, 57, 60, 65, 69, 72):
    b = brass(m2f(m), 0.9, 0.98, r_(), "tuba" if m < 45 else "stab", scoop=-80, rel=0.4)[:len(stb)]; stb[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
orch = add(thump(r_(), 110, 36, 1.0, 1.2, 0.25), 0.8 * timpani(m2f(29), 0.95, r_(), 1.3))
sting = add(nrm(pc), 0.8 * nrm(stb), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 2.4, 1.3)))
sting = fades(np.tanh(1.6 * nrm(sting)), 0.0003, 0.1)
H(widen(sting, r_(), 13, 0.9), F(448), 1.0, 0, "THE PEAK (hard cut 448): DIVA POWER-CHORD stab + brass + orchestra hit + cymbal crash, huge ARENA reverb")
choir = np.zeros((2, ns(1.25)))
for i, m in enumerate([53, 57, 60, 65, 69, 72, 77]):
    for j in range(2): place(choir, pan(nrm(aah(m2f(m) * (1 + 0.004 * (j - 0.5)), 1.2, r_())), -0.7 + 0.23 * i), 0.0)
H(choir, F(452), 0.55, 0, "gospel-ish 'AAAH' synth-choir pad (formant synth, no words) (452-484)")
H(crowd_roar(1.2, r_()), F(450), 0.45, 0, "synth CROWD-ROAR-like swell (filtered noise + formants, no recording) (450-484)")
spk = np.zeros((2, ns(1.0)))
for k in range(26):
    m = int(R.choice([89, 93, 96, 101, 105, 108])); place(spk, pan(glock(m2f(m), 0.5, r_(), 0.5), float(R.uniform(-0.9, 0.9))), k * 0.03 + float(R.uniform(0, 0.02)), 0.5 + 0.5 * k / 26)
H(spk, F(449), 0.30, 0, "glittering SPARKLE shimmer (449-470)")
D(curtain(F(497) - F(470), r_(), 0.5), F(470), 0.45, -0.2, "the CURTAIN WIPE: big cloth 'SHHHWOOP' + rings rattling (470-497)")

# ============================ ROOMS ============================
early = [(0.003, 0.9, -0.7), (0.0055, 0.8, 0.7), (0.009, 0.7, -0.4), (0.013, 0.6, 0.5), (0.018, 0.5, -0.2), (0.024, 0.4, 0.3)]
IR_BATH = make_ir(1.5, 41, pre=0.006, hf=0.55, early=early)          # bright dense tiled room
IR_ARENA = make_ir(3.4, 17, pre=0.045, hf=0.9)
IR_STUDIO = make_ir(2.2, 23, pre=0.02, hf=0.7)                       # lush plate-ish
mB = mB + 0.42 * convolve_st(mB, IR_BATH)[:, :N]
sB = sB + 0.32 * convolve_st(sB, IR_BATH)[:, :N]
ssend = envf([(0, 0), (546, 0.0), (566, 1.0), (800, 1.0)])[None, :]
ev(F(546), "STUDIO: echo send swept 0 -> full (546-566)")
mS = mS + 0.55 * convolve_st(mS * ssend, IR_STUDIO)[:, :N]
sD = sD + 0.4 * convolve_st(sD * ssend, IR_STUDIO)[:, :N]
hit = hit + 0.55 * convolve_st(hit, IR_ARENA)[:, :N]
# hard cuts: 408 (bath -> dry hall), 448 (everything -> the peak), the peak fades under the curtain (470-484)
gate(mB, F(408), F(733)); gate(sB, F(408), F(733))
gate(mH, F(448), DUR + 1); gate(amb, F(448), F(484)); gate(sD, F(448), F(469))
hit[:, :ns(F(448)) - ns(0.004)] = 0.0
hit *= envf([(0, 1), (470, 1), (484, 0), (800, 0)])[None, :]
ev(F(408), "HARD CUT 408: the bathroom reverb cuts dead: the hallway is BONE DRY")
ev(F(448), "HARD CUT 448: everything cuts dead; the PEAK alone; it fades under the curtain (470-484)")
for b_ in (mB, mH, mS, sB, sD, amb, hit): b_[:, -ns(0.08):] = 0.0; b_[:, -ns(0.4):-ns(0.08)] *= np.linspace(1, 0, ns(0.4) - ns(0.08))[None, :] ** 2

# ============================ MIX ============================
mus = mB + mH + mS; sfx = sB + sD
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -5.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.0 * duck) / 20), 4.0)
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
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
g_ = 10 ** (gain / 20)
for a_, b_, lab_ in [(448, 456, "sting 448-456"), (448, 470, "PEAK 448-470"), (86, 160, "bounce 86-160")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 1), "s (frame", int(np.argmax(mm)) * 3, ")")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
