# Sound for "Muscle Rumble" (RumbleShort), Bean Stories: 38.2333 s (1147 frames @ 30 fps), 48 kHz stereo, N = 1835200.
# Adapted from ghost-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / hup / grunt / hm / sigh ...) are used: the snore is a stick-slip buzz through resonators, the sigh is a
# filtered air puff, the crowd is a noise + whistle swell, the "hm?" is a synth bassoon blip. All melodies are original.
# Cues keyed off /home/user/lookmatch/RUMBLE_BRIEF.md (AUDIO) + src/videos/rumble/story.ts (BEAT, PAUSE, CUTS) + ../voice/words.json.
# THE CONCEPT: "YOUR BODY IS AN INSTRUMENT".
#   (1) THE RUMBLE (own bus, circular): a ~20-25 Hz throb made of out-of-step "fibre" units (each an AM pulse train at its own rate,
#       19.5-25.5 Hz, on a 60-120 Hz carrier) + a 22 Hz fundamental; a strain control adds drive (harmonics) for the squeeze.
#   (2) An own bouncy "body orchestra" theme in G major (marimba lead, plucked bass, muted guitar chops, brushed kit; quarter = 15 frames,
#       bar = 60, 8 bars = 480). Hook origin 0; FOLLOW origin 667 so the theme's bar 0 lands on 1147 == frame 0.
#   (3) An own synth rock-guitar riff (distorted detuned saws, E-minor power chords, every 7 frames) for THE MEME.
# Hard cuts = per-section buffers with 4 ms ramps. LET GO (921) = every bus gated to silence over 921-924 (cos ramp, no click).
# THE LOOP: beds + rumble are circular pure functions of global time; the last section's tail wraps onto the start; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, bassoon, brass, fm_bell, sub_bass, synth_lead, snare, snare_roll,
                         timpani, brush, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1147
DUR = TOTAL / FPS; N = 1835200
assert N == ns(DUR) and SR == 48000 and abs(DUR - 38.2333) < 1e-3 and TOTAL * SR // FPS == N == 1835200
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261210 + 21)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 397, 548, 690, 769, 999, 1060, 1147]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "q", "k")  # music, sfx (room), sfx dry, hits, ambience, post-let-go quiet sfx, rock (meme)
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def A(x, t, g=1.0, p=0.0, name=None): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False)
def Q(x, t, g=1.0, p=0.0, name=None): put("q", x, t, g, p, name)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("MEME: " + name) if name else None, norm=False)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff; not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def fwip(r, d=0.12, up=True):
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 * (1 - 0.1 * i))
    return sh
def bassoon_blip(r, ms, d):
    """a puzzled 'hm?' woodwind blip (a synth bassoon sliding, never a voice)"""
    y = np.zeros(ns(d + 0.3)); tm = 0.0; L = d / len(ms)
    for m in ms: G._place_mono(y, bassoon(m2f(m), L * 0.9, 0.8, r), tm); tm += L
    return fades(y, 0.003, 0.05)
def doink(r):
    return fades(add(nrm(G.boink(r, 300, 1.0)), 0.4 * fit(nrm(thump(r, 200, 90, 1.0, 0.12, 0.03)), ns(0.3))), 0.0008, 0.05)
def marimba(f, vel=0.7, r=None, dur=0.9):
    r = r or rng(0)
    y = modal(dur, [(f, 1.0, 0.32 * (440 / f) ** 0.4), (f * 3.93, 0.22, 0.05), (f * 9.2, 0.05, 0.015)], r)
    t = tt(dur); y += bp(r.standard_normal(len(t)), 800, 4000, 1) * np.exp(-t / 0.002) * 0.25
    return fades(y * vel * (1 - np.exp(-t / 0.001)), 0.0004, 0.04)
def chop(ms, r, vel=0.7):
    """a muted funk-guitar chop: short bright plucked chord, choked"""
    y = np.zeros(ns(0.12))
    for j, m in enumerate(ms): G._place_mono(y, fit(pluck(m2f(m), vel, r, 0.12, 0.9, 0.12), ns(0.12)), 0.004 * j)
    t = tt(0.12)[:len(y)]; y = y * np.exp(-t / 0.03)
    return fades(bp(y, 250, 5000, 1), 0.0005, 0.02)
def roll(d, v0, v1, r, tune=0.8):
    y = np.zeros(ns(d + 0.4))
    for tm, vel in snare_roll(0.0, d, v0, v1, r, 26.0): G._place_mono(y, snare(vel, r, 0.2, tune, 0.5), max(0.0, tm))
    return fades(y, 0.01, 0.05)
def brrrm(r, d, f0=62, f1=80, rate=22.0, bright=900):
    """the funny low 'brrrm' buzz (synth: a saw AM-chopped at ~22 Hz, i.e. the muscle hum; not a voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.3, 0.8, 1], [f0, f1, f1 * 1.04, f1 * 0.9]) * (1 + 0.02 * smooth_noise(n, r, 8))
    ph = phase(f); y = sum(np.sin(k * ph + k) / k for k in range(1, 14))
    am = (0.5 + 0.5 * np.sin(phase(rate * (1 + 0.08 * smooth_noise(n, r, 5))))) ** 2
    y = np.tanh(1.8 * nrm(y * (0.3 + 0.7 * am)))
    y = peq(lp(y, bright), 260, 4, 1.0)
    env = np.interp(u, [0, 0.08, 0.7, 1], [0, 1, 0.85, 0]) ** 1.2
    return fades(y * env, 0.005, 0.04)
def thup(r):
    """a soft, muffled 'thup' (an ear being plugged): a low pressure thump + a tiny suck, low-passed"""
    d = 0.3; t = tt(d)
    y = np.sin(phase(np.geomspace(180, 70, len(t)))) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.003))
    y += 0.4 * lp(r.standard_normal(len(t)), 400) * np.exp(-t / 0.02)
    return fades(lp(y, 600), 0.001, 0.05)
def plip(r, f0=900):
    t = tt(0.08); f = np.geomspace(f0, f0 * 2, len(t))
    return fades(np.sin(phase(f)) * np.exp(-t / 0.018) * (1 - np.exp(-t / 0.001)), 0.0005, 0.02)
def squeeze_crrk(r, d=0.35):
    """a leathery fist-squeeze 'crrk': a slow stick-slip creak through skin-ish low resonances"""
    x = G.creak(d, r, 40, 95, [(380, 6, 1.0), (820, 7, 0.6), (1500, 8, 0.3)], [(0, 0), (0.2, 1), (0.8, 0.8), (1, 0)], 0.25, 0.08)
    return fades(nrm(x), 0.003, 0.03)
def tension_stab(r):
    y = np.zeros(ns(0.7))
    for m in (43, 50, 55, 58): G._place_mono(y, pluck(m2f(m), 0.8, r, 0.6, 0.6), 0.0)
    G._place_mono(y, 0.5 * nrm(fit(thump(r, 120, 60, 1.0, 0.3, 0.06), ns(0.3))), 0.0)
    return fades(y, 0.001, 0.08)
def scribble(r, d):
    """the seismograph pen scratch-scribble: bright friction noise chopped irregularly at ~20 /s (the pen shaking)"""
    n = ns(d)
    rate = 20 * (1 + 0.15 * smooth_noise(n, r, 3))
    am = np.abs(np.sin(phase(rate) / 2)) ** 3 * (0.6 + 0.4 * smooth_noise(n, r, 9))
    y = bp(colored(n, r, 0.3), 1800, 7000, 1) * am + 0.3 * bp(colored(n, r, 0.8), 500, 1500, 1) * am
    return fades(y, 0.02, 0.02)
def ding(r, f=1568.0):
    return fades(add(nrm(glock(f, 0.9, r, 1.8)), 0.6 * nrm(fm_bell(f / 2, 1.8, 0.8, 3.5, 1.4, 0.06, 0.8, r))), 0.0004, 0.15)
def wub_wave(r, d):
    """the travelling wave: 'wub-wub-WUB': low swept sine wubs speeding up and growing"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    am = (0.5 - 0.5 * np.cos(phase(np.interp(u, [0, 1], [3.0, 7.0])))) ** 1.5
    f = 55 + 70 * am + 30 * u
    ph = phase(f); y = np.sin(ph) + 0.4 * np.sin(2 * ph + 0.5) + 0.2 * np.sin(3 * ph + 1)
    y = y * am * np.interp(u, [0, 1], [0.35, 1.0]) + 0.15 * bp(colored(n, r, 1.0), 200, 900, 1) * am * u
    return fades(np.tanh(1.5 * nrm(y)), 0.01, 0.03)
def eardrum(r):
    """the eardrum 'BOING-thump': a big low thump + a drum-skin spring wobble"""
    y = add(nrm(thump(r, 130, 42, 1.0, 0.7, 0.18)), 0.7 * nrm(G.boing(r, 95, 1.0)), 0.25 * nrm(fit(timpani(m2f(36), 0.9, r, 1.0), ns(1.0))))
    return fades(y, 0.0008, 0.1)
def clunk(r, f=520):
    """a heavy spotlight CLUNK: a low knock + metal clank + a mains hum tail"""
    n = ns(0.9); t = np.arange(n) / SR
    hm = (np.sin(TAU * 100 * t) + 0.4 * np.sin(TAU * 200 * t)) * np.clip((t - 0.03) / 0.05, 0, 1) * np.exp(-t / 0.45) * 0.25
    return fades(add(fit(nrm(G.clank(r, f, 1.0)), n) * 0.7, nrm(thump(r, 110, 45, 1.0, 0.5, 0.09)), 0.6 * nrm(G.knock(r, 1.0)), hm), 0.0005, 0.1)
def meter_tone(r, d):
    """the meter: a rising strained buzzy tone (pitch + brightness + level climb)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 110 * 2 ** (np.interp(u, [0, 0.3, 0.55, 0.7, 1], [0, 0.4, 0.75, 0.85, 1.25])) * (1 + 0.006 * np.sin(TAU * 21 * t))
    ph = phase(f); y = sum((1 / k) * np.sin(k * ph + 0.3 * k) for k in range(1, 12))
    y = np.tanh((1 + 3 * u) * nrm(y))
    y = shape(y, lambda T, Fq: 1 / (1 + (Fq[:, None] / (500 + 2500 * np.clip(T / d, 0, 1))[None, :]) ** 2), 1024, 256)[:n]
    env = np.interp(u, [0, 0.1, 1], [0, 0.35, 1.0]) ** 1.3
    return fades(y * env, 0.02, 0.01)
def needle_buzz(r, d, f=180):
    n = ns(d); t = np.arange(n) / SR
    y = np.tanh(3 * np.sin(phase(np.full(n, f) * (1 + 0.01 * np.sin(TAU * 23 * t))))) * (0.7 + 0.3 * np.sin(TAU * 13 * t))
    return fades(bp(y, 300, 4000, 1) * np.clip(t / d, 0, 1) ** 1.5, 0.01, 0.02)
def bwaamm(r):
    """the 'louder' BWAAMM: a low brass power stab + a big thump + a cymbal splash"""
    y = np.zeros(ns(1.6))
    for m in (31, 38, 43, 50, 55): G._place_mono(y, brass(m2f(m), 0.7, 0.95, r, "tuba" if m < 40 else "stab", scoop=-40), 0.0)
    y = nrm(y); G._place_mono(y, 0.8 * nrm(thump(r, 100, 38, 1.0, 0.8, 0.2)), 0.0)
    G._place_mono(y, 0.2 * nrm(cymbal(0.9, r, 1.4)), 0.01)
    return fades(np.tanh(1.3 * nrm(y)), 0.001, 0.15)
def cricket_chirp(r, f=4300):
    y = np.zeros(ns(0.2))
    for j in range(3):
        L = ns(0.022); tl = np.arange(L) / SR
        G._place_mono(y, np.sin(TAU * f * tl) * (0.6 + 0.4 * np.sin(TAU * f / 2 * tl)) * np.sin(np.pi * tl / 0.022) ** 2, j * 0.032)
    return fades(y, 0.001, 0.01)
def murmur(r, d):
    """a crowd-ish 'ooh' murmur WITHOUT voices: several slowly wandering resonant noise bands, swelling and fading"""
    n = ns(d); t = np.arange(n) / SR; u = t / d; y = np.zeros(n)
    for j in range(6):
        c = 300 + 90 * j
        z = shape(colored(n, r, 0.6), lambda T, Fq: np.exp(-0.5 * ((Fq[:, None] - c * (1 + 0.12 * np.sin(0.7 * T + j))[None, :]) / (40 + 10 * j)) ** 2), 2048, 512)[:n]
        y += nrm(z) * (0.6 + 0.4 * smooth_noise(n, r, 1.5))
    env = np.interp(u, [0, 0.35, 0.7, 1], [0, 1, 0.7, 0]) ** 1.3
    return fades(lp(y, 1500) * env, 0.02, 0.05)
def crowd_cheer(r, d):
    """a synthesized crowd cheer (no voices): a broad fluttering noise swell + many tiny whistle glides"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    nz = bp(colored(n, r, 0.4), 500, 5000, 1) * (0.6 + 0.4 * smooth_noise(n, r, 14))
    wh = np.zeros(n)
    for _ in range(14):
        s0 = r.uniform(0, d * 0.7); L = r.uniform(0.25, 0.6); nl = ns(L); tl = np.arange(nl) / SR
        fq = r.uniform(1500, 2800) * np.interp(tl, [0, L * 0.3, L], [0.8, 1.15, 0.9])
        G._place_mono(wh, np.sin(phase(fq)) * np.sin(np.pi * tl / L) ** 2 * r.uniform(0.3, 1.0), s0)
    env = np.interp(u, [0, 0.1, 0.8, 1], [0, 1, 0.85, 0.6])
    return fades((nrm(nz) + 0.15 * nrm(wh)) * env, 0.02, 0.02)
def pyro(r, d=0.6):
    t = tt(d); y = hp(colored(len(t), r, 0.2), 1500) * np.exp(-t / 0.18) * (1 - np.exp(-t / 0.006))
    y = y + 0.4 * lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.05)
    return fades(y, 0.001, 0.05)
def dist_guitar(ms, dur, vel=0.9, r=None, mute=False):
    """an own synth 'rock guitar': two detuned band-limited saws per note, hard-clipped, cab-filtered; palm-mute = short + darker"""
    r = r or rng(0); n = ns(dur + 0.08); t = np.arange(n) / SR; y = np.zeros(n)
    for m in ms:
        for dc in (-7, 7):
            f = m2f(m) * 2 ** (dc / 1200); ph = phase(np.full(n, f)); Kp = int(min(60, 6000 / f))
            y += sum(np.sin(k * ph + r.uniform(0, TAU)) / k for k in range(1, Kp + 1))
    y = hp(y, 90); y = np.tanh(7 * nrm(y))
    y = peq(lp(y, 1600 if mute else 4200, 2), 900, -4, 0.8); y = peq(y, 2400, 3, 1.0)
    env = np.exp(-t / (0.07 if mute else 0.9)) * (1 - np.exp(-t / 0.002))
    rel = np.clip((dur + 0.08 - t) / 0.08, 0, 1)
    return fades(y * env * rel * vel, 0.001, 0.02)
def alarm_sting(r):
    """THE LOOP sting: a tiny comic twin-bell 'brrring!' (struck ~20 /s, the muscle rate) + a ringing tail; own, not an OS sound"""
    y = np.zeros(ns(1.6)); fa, fb = 1760.0, 2217.0
    for k in range(7):
        f = fa if k % 2 == 0 else fb
        b = modal(0.5, [(f, 1.0, 0.18), (f * 2.32, 0.4, 0.08), (f * 3.1, 0.2, 0.05)], r)
        G._place_mono(y, b * (0.6 + 0.4 * k / 6), k * 0.05)
    G._place_mono(y, 0.9 * modal(1.2, [(fa, 1.0, 0.5), (fb, 0.7, 0.45), (fa * 2.32, 0.3, 0.2)], r), 0.35)
    return fades(lp(y, 9000), 0.0005, 0.2)

# ============================ MUSIC (own; G major; quarter = 15 frames, bar = 60, 8 bars = 480) ============================
CHD = {"G": (43, [59, 62, 67]), "Em": (40, [59, 64, 67]), "C": (36, [60, 64, 67]), "D": (38, [57, 62, 66]),
       "Bm": (35, [59, 62, 66]), "D7": (38, [57, 60, 66])}
PROG = ["G", "Em", "C", "D", "G", "Bm", "C", "D7"]
# the bouncy "body orchestra" theme (own): (eighth offset, midi, length in eighths); 64 eighths = 480 frames; bar 7 = pickup into bar 0
THEME = [(0, 74, 2), (2, 71, 1), (3, 74, 1), (4, 79, 2), (6, 78, 1), (7, 76, 1),
         (8, 74, 1), (9, 71, 1), (10, 67, 2), (12, 69, 1), (13, 71, 1), (14, 76, 2),
         (16, 72, 1), (17, 76, 1), (18, 79, 2), (20, 76, 1), (21, 72, 1), (22, 74, 2),
         (24, 78, 3), (27, 76, 1), (28, 74, 1), (29, 72, 1), (30, 69, 2),
         (32, 71, 1), (33, 74, 1), (34, 79, 1), (35, 83, 1), (36, 81, 2), (38, 79, 2),
         (40, 78, 1), (41, 74, 1), (42, 71, 2), (44, 74, 1), (45, 78, 1), (46, 81, 2),
         (48, 79, 2), (50, 76, 1), (51, 72, 1), (52, 76, 2), (54, 79, 1), (55, 76, 1),
         (56, 78, 2), (58, 69, 1), (59, 72, 1), (60, 74, 1), (61, 76, 1), (62, 78, 1), (63, 81, 1)]
QF, EF, BAR, PHR = 15, 7.5, 60, 480
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, style="garden"):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; t = F(fr_)
        if style in ("garden", "follow"):
            if e in (0, 3, 4, 6, 7):
                m = bm + {0: 0, 3: 7, 4: 12, 6: 7, 7: 10}[e]
                M(pan(pluck(m2f(m), 0.85 if e in (0, 4) else 0.6, r_(), 0.35, 0.4, 0.2), -0.15), t, 0.13 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(26), 0.6), 0), t, 0.05 * v)
            if e in (1, 3, 5, 7): M(pan(chop([c + 12 for c in ch], r_(), 0.8), 0.4), t, 0.035 * v)
            if e in (0, 5): M(pan(G.bassdrum(r_(), 1.0), 0), t, 0.06 * v)
            if e in (2, 6): M(pan(brush(0.9, r_(), 0.3), -0.25), t, 0.07 * v)
            if e % 2 == 1: M(pan(brush(0.4, r_(), 0.12), 0.3), t, 0.03 * v)
        elif style == "hall":  # the busy tug-of-war groove
            m = bm + (0, 12, 7, 12, 0, 12, 10, 12)[e]
            M(pan(pluck(m2f(m), 0.9 if e % 2 == 0 else 0.6, r_(), 0.25, 0.5, 0.2), -0.15), t, 0.12 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(26), 0.7), 0), t, 0.05 * v)
            if e % 2 == 0: M(pan(G.bassdrum(r_(), 1.0), 0), t, 0.075 * v)
            if e in (2, 6): M(pan(snare(0.7, r_(), 0.25, 1.1, 0.8), 0.1), t, 0.06 * v)
            M(pan(chop([c + 12 for c in ch], r_(), 0.9 if e % 2 else 0.5), 0.45 if e % 2 else -0.45), t, 0.03 * v)
            M(pan(G.hat(r_(), 1.0), 0.35), t + F(EF / 2), 0.012 * v)
        elif style == "lab":  # the nerdy ticking variant
            if e % 2 == 0:
                m = bm + 12 + (0, 7, 12, 7)[e // 2]
                M(pan(pluck(m2f(m), 0.7, r_(), 0.2, 0.4, 0.2), -0.25), t, 0.1 * v)
            M(pan(G.clock_tick(r_(), tock=(e % 2 == 1), g=1.0), 0.4), t, 0.02 * v)
            if e == 3: M(pan(G.woodblock(r_(), 1300, 1.0), -0.4), t, 0.025 * v)
            if e == 2: M(pan(chop(ch, r_(), 0.5), 0.3), t, 0.03 * v)
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                if style == "lab":
                    if o % 2 == 0: M(pan(glock(m2f(m + 12), 0.55, r_(), 0.9), 0.25), F(fr_), 0.03 * v)
                else:
                    M(pan(marimba(m2f(m), 0.8, r_(), 0.6 + 0.15 * dl), 0.15), F(fr_), 0.11 * v)
                    if style == "follow" and dl >= 2: M(pan(celesta(m2f(m + 12), 0.4, r_(), 0.8), 0.3), F(fr_), 0.025 * v)

theme(0, 200, 1.0, fade=([0, 186, 200], [1.0, 1.0, 0.0]))
ev(0, "MUSIC: the curious 'body orchestra' theme (own, G major: marimba lead, plucked bass, muted guitar chops, brushed kit), sounding at 0 (bar 0)")
ev(F(186), "MUSIC: the theme fades OUT under 'fist.' (186-200): gone for THE PAUSE")
theme(309, 397, 0.85, fade=([309, 330, 397], [0.0, 0.85, 0.85]))
ev(F(309), "MUSIC: the theme comes back under 'Hear that rumble?' (309-330 fade in)")
theme(397, 548, 1.0, origin=397, style="hall")
ev(F(397), "MUSIC: THE MUSCLE HALL: the busy tug-of-war groove (eighth-note bass, kick, claps, chops, hats + the marimba theme)")
theme(548, 690, 1.0, fade=([548, 640, 650, 690], [1.0, 1.0, 0.6, 0.6]), origin=548, style="lab")
ev(F(548), "MUSIC: THE HUM LAB: the nerdy ticking variant (staccato pizz bass, tick-tock, woodblock, glock theme); dips under the snore")
M(pad([m2f(m) for m in (31, 43, 50, 55)], F(768 - 690) + 0.1, 1.0, r_(), att=0.6, rel=0.3, warm=500, detune=5), F(690), 0.05, 0,
  "THE EAR CANAL: a low muffled pad (G sus) under the tunnel")
M(pan(roll(F(815 - 769), 0.15, 0.35, r_()), 0), F(769), 0.05, 0, "THE STAGE: a low dark snare roll (769-815) + timpani under the clunks")
for fr_ in (771, 774, 777): M(pan(timpani(m2f(31), 0.8, r_(), 1.2), 0), F(fr_), 0.06)
M(pan(roll(F(921 - 815), 0.3, 1.0, r_()), 0), F(815), 0.06, 0, "THE SQUEEZE: the drum roll climbs (815-921) ...")
M(pad([m2f(m) for m in (43, 50, 56, 61)], F(921 - 815), 1.0, r_(), att=2.5, rel=0.05, warm=1200, detune=14), F(815), 0.05, 0,
  "... + a rising tense strain cluster pad (815-921)")
theme(1060, 1147, 1.0, fade=([1060, 1064, 1147], [0.6, 1.0, 1.0]), origin=1147 - PHR, style="follow")
ev(F(1060), "MUSIC: FOLLOW: the theme's warm reprise, bars 6.5-8 (origin 667): its pickup lands on 1147 == frame 0 = bar 0 (THE LOOP)")

# ---------------- THE MEME: the own synth rock-guitar riff (999-1060, strums every 7 frames, CUT DEAD at 1060)
RIFF = [(0, [40, 47, 52], 0), (1, [40, 47], 1), (2, [40, 47], 1), (3, [43, 50, 55], 0), (4, [40, 47], 1), (5, [45, 52, 57], 0),
        (6, [45, 52], 1), (7, [43, 50, 55], 0), (8, [38, 45, 50], 0)]
for k, ms, mu in RIFF:
    fr_ = 999 + 7 * k
    K(pan(dist_guitar(ms, F(7) * (0.8 if mu else 0.97), 0.7 if mu else 1.0, r_(), bool(mu)), -0.35), F(fr_), 0.5,
      name="the own synth ROCK-GUITAR RIFF slams in: E5 power chords + palm-muted chugs every 7 frames (999-1060)" if k == 0 else None)
    K(pan(dist_guitar([m + 12 for m in ms[:2]], F(7) * 0.9, 0.6, r_(), bool(mu)), 0.35), F(fr_), 0.3)
    if k % 2 == 0: K(pan(G.bassdrum(r_(), 1.0), 0), F(fr_), 0.6)
    if k in (2, 6): K(pan(snare(1.0, r_(), 0.3, 1.0, 1.0), 0.05), F(fr_), 0.5)
    K(pan(G.hat(r_(), 1.0), 0.3), F(fr_ + 3.5), 0.08)
K(pan(cymbal(1.0, r_(), 2.0), 0.2), F(999), 0.25, name="a crash on 999 + big kick-snare")
LICK = [(1042, 76, 3), (1045, 79, 3), (1048, 81, 3), (1051, 83, 2), (1053, 86, 3), (1056, 88, 4)]
for fr_, m, d_ in LICK:
    K(pan(synth_lead(m2f(m), F(d_) * 0.95, 0.8, r_(), 3500, 0.004, 0.03, 10, 25), 0.15), F(fr_), 0.22,
      name="a squealing own lead lick after 'muscles.' (1042-1060)" if fr_ == 1042 else None)
for k in range(1042, 1060, 3): K(pan(dist_guitar([40, 47], F(3) * 0.8, 0.6, r_(), True), -0.35), F(k), 0.35)

# ============================ THE RUMBLE (own bus, circular) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
rr = rng(1147)
tB = np.arange(nB) / SR
ru = np.zeros(nB)
for j, (rate, car) in enumerate(zip((19.5, 20.7, 21.9, 23.1, 24.3, 25.5), (62, 74, 88, 98, 112, 68))):
    rt = rate * (1 + 0.05 * smooth_noise(nB, rr, 1.2))
    pulse = (0.5 + 0.5 * np.cos(phase(rt) + rr.uniform(0, TAU))) ** 4
    ru += pulse * np.sin(phase(car * (1 + 0.01 * smooth_noise(nB, rr, 0.8)))) * (0.8 + 0.2 * smooth_noise(nB, rr, 0.5))
ru = ru / np.abs(ru).max() + 0.35 * np.sin(phase(22 * (1 + 0.03 * smooth_noise(nB, rr, 0.6)))) + 0.25 * norm2(lp(hp(colored(nB, rr, 2.0), 30), 150))
ru = circ(norm2(ru), XL)
FR = np.arange(N) / SR * FPS
R_DB = [(0, -16), (24, -16), (28, -6), (45, -14), (100, -16), (120, -18), (190, -18), (204, -27), (304, -27), (309, -20), (316, -8),
        (321, 0), (340, -2), (396.9, -4), (397, -6), (547.9, -6), (548, -10), (689.9, -10), (690, -7), (768.9, -7), (769, -18),
        (815, -14), (845, -8), (876, -5), (888, -1), (921, -1), (1147, -16)]
rdb = np.interp(FR, [p[0] for p in R_DB], [p[1] for p in R_DB])
ron = np.interp(FR, [0, 921, 924, 1118, 1147], [1, 1, 0, 0, 1]) ** 2
ron = np.where((FR >= 921) & (FR < 924), 0.5 + 0.5 * np.cos(np.pi * np.clip((FR - 921) / 3, 0, 1)), ron)
strain = np.interp(FR, [0, 309, 321, 397, 548, 690, 769, 815, 876, 888, 921, 1147], [0.05, 0.05, 0.35, 0.2, 0.15, 0.2, 0.05, 0.1, 0.7, 1.0, 1.0, 0.05])
drv = 1 + 4 * strain
rum = np.tanh(drv * ru) / np.tanh(drv)
rum = rum + 0.25 * strain * np.tanh(3 * drv * ru)  # more upper harmonics (150-400 Hz) with the strain
rum = lp(hp(rum, 16), 700)
RUM = st(rum * 10 ** (rdb / 20) * ron)
ev(0, "RUMBLE: the signature throb (out-of-step 19.5-25.5 Hz fibre units on 60-120 Hz carriers + a 22 Hz fundamental), faint off the forearm")
ev(F(27), "RUMBLE: a bigger rumble pulse on 'sound' (27)")
ev(F(204), "RUMBLE: THE PAUSE: the faintest steady throb (-27 dB rel), nothing else")
ev(F(316), "RUMBLE: rises to FULL on 'rumble' (316-321), harmonics up")
ev(F(397), "RUMBLE: the hall's rumble chorus (-6), lab (-10), canal (-7), stage hush (-18)")
ev(F(815), "RUMBLE: THE SQUEEZE: rises 815-888 (louder + more drive/harmonics), keeps swelling through PAUSE2 845-876, peak on 'louder' 888")
ev(F(921), "RUMBLE: LET GO: cut to silence 921-924 (cos ramp)")
ev(F(1118), "RUMBLE: fades back in 1118-1147 = frame 0's faint throb (THE LOOP)")

# ============================ AMBIENCE ============================
ra = rng(2147)
bz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 700)[:, :nB])
brd = fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB); brd2 = fit(G.bird_chirps(nB / SR, ra, 0.12, "blackbird"), nB)
ins = bp(colored(nB, ra, 0.5), 4800, 7500, 2) * (0.6 + 0.4 * np.sin(TAU * 0.13 * tB))
gold = circ(0.5 * bz + pan(lp(nrm(brd), 7000), 0.5) * 0.16 + pan(lp(nrm(brd2), 6000), -0.5) * 0.10
            + np.stack([ins, np.roll(ins, 480)]) / (np.abs(ins).max() + 1e-9) * 0.05, XL)
warm = norm2(np.stack([lp(colored(N, ra, 1.6), 260) for _ in range(2)]))  # the pause's faint warm muffled bed
hall_tone = norm2(np.stack([lp(colored(N, ra, 1.3), 500) for _ in range(2)]) + 0.3 * np.stack([peq(lp(colored(N, ra, 1.0), 900), 140, 9, 3) for _ in range(2)]))
hcreak = np.zeros((2, N)); rc = rng(55)
for k in range(14):
    fr_ = 400 + 10.5 * k + rc.uniform(-3, 3)
    place(hcreak, pan(fit(G.creak(rc.uniform(0.4, 0.8), rc, 30, 70, scale=0.55), ns(0.9)), rc.uniform(-0.7, 0.7)), F(fr_), rc.uniform(0.15, 0.35))
lab_room = norm2(G.room_tone(DUR + 0.2, ra)[:, :N]) + 0.15 * norm2(G.control_hum(DUR + 0.2, ra)[:, :N])
canal = np.stack([bp(colored(N, ra, 1.2), 120, 700, 1) for _ in range(2)])
canal = norm2(canal * (0.55 + 0.45 * np.sin(TAU * 0.6 * np.arange(N) / SR + np.array([[0.0], [1.3]]))))
hb = fit(G.heartbeat(DUR + 0.2, ra, 70), N)
canal_bed = canal + 0.5 * st(nrm(hb))
stage_hush = norm2(G.room_tone(DUR + 0.2, ra, 0.7)[:, :N])
gk = np.interp(FR, [0, 186, 204, 309, 330, 397, 1059.9, 1060], [1, 1, 0, 0, 0.7, 0.7, 0, 1])
wk = np.interp(FR, [0, 186, 204, 304, 316, 330, 397], [0, 0, 1, 1, 0.4, 0, 0])
hk = np.interp(FR, [0, 396.9, 397, 547.9, 548], [0, 0, 1, 1, 0])
lk = np.interp(FR, [0, 547.9, 548, 689.9, 690], [0, 0, 1, 1, 0])
ck = np.interp(FR, [0, 689.9, 690, 768.9, 769], [0, 0, 1, 1, 0])
sk = np.interp(FR, [0, 768.9, 769, 998.9, 999], [0, 0, 1, 1, 0])
PAUSE_W = float(os.environ.get("PAUSE_W", 0.2))
amb = (gold * gk[None, :] + PAUSE_W * warm * wk[None, :] + (0.5 * hall_tone + hcreak) * hk[None, :] + 0.5 * lab_room * lk[None, :]
       + 0.6 * canal_bed * ck[None, :] + 0.35 * stage_hush * sk[None, :])
# THUMBS IN EARS: the outside world goes muffled (a low-pass sweeping 18 kHz -> 450 Hz over 119-128, held to the 397 cut)
i1 = ns(F(397))
fcm = lambda T: np.interp(T * FPS, [0, 119, 128, 397], [18000, 18000, 450, 450])
amb[:, :i1] = np.stack([shape(c, lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / fcm(T)[None, :]) ** 4), 2048, 256)[:i1] for c in amb[:, :i1]])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    A(amb[:, a_:b_], F(CUTS[i]), 1.0, 0, "the garden bed: breeze + sparrows + far blackbird + insects (CIRCULAR: 1146 -> 0)" if i == 0 else None)
ev(F(119), "AMB: THUMBS IN EARS: the outside world goes MUFFLED (low-pass 18k -> 450 Hz over 119-128)")
ev(F(186), "AMB: birds / insects fade out (186-204); THE PAUSE bed = ONLY a faint warm muffled room tone (204-304)")
ev(F(309), "AMB: the muffled garden comes back softly (309-330)")
ev(F(397), "AMB: THE MUSCLE HALL: a big warm hall tone + rope creaks")
ev(F(548), "AMB: THE HUM LAB: room tone + machine hum")
ev(F(690), "AMB: THE EAR CANAL: a whooshing low tunnel (slow sweeping band) + a soft heartbeat")
ev(F(769), "AMB: THE STAGE: a dark hall hush")
ev(F(1060), "AMB: FOLLOW: the garden bed again, unmuffled (= frame 0's bed, phase-continuous)")

# ============================ SFX ============================
# 1 THE HOOK (0-100)
S(doink(r_()), F(27), 0.07, 0.15, "'sound' (27): a rubbery 'doink!' ...")
S(brrrm(r_(), 0.75, 58, 78), F(27), 0.10, -0.15, "... + the funny low forearm 'brrrm' (27-50)")
S(fwip(r_(), F(8)), F(42), 0.04, 0.1, "head-off-arm 'fwup' (42)")
S(bassoon_blip(r_(), [50, 53], F(10)), F(56), 0.05, 0.2, "a baffled 'hm?' bassoon blip (56)")
S(pluck(m2f(83), 0.8, r_(), 0.4, 0.6), F(70), 0.05, 0.25, "the 'you try' wink pluck (70)")
S(brrrm(r_(), 0.45, 52, 66), F(86), 0.05, -0.2, "a little 'brrm' as the arm lowers (86)")
# 2 TRY IT (100-197)
for k, fr_ in enumerate((103, 112)): S(fwip(r_(), 0.12), F(fr_), 0.035, -0.3 + 0.6 * k, "hands up 'fwip-fwip' (103, 112)" if k == 0 else None)
S(thup(r_()), F(120), 0.09, 0, "THUMBS IN EARS: a soft muffled 'thup' (120) ...")
for k, fr_ in enumerate((124, 127)): S(plip(r_(), 800 + 120 * k), F(fr_), 0.03, -0.25 + 0.5 * k, "... + two tiny wet 'plip's (124, 127)" if k == 0 else None)
S(squeeze_crrk(r_()), F(170), 0.06, 0, "'fist': a leathery squeeze 'crrk' (170-180) ...")
S(tension_stab(r_()), F(176), 0.05, 0, "... + a little tension stab (176)")
ev(F(197), "THE PAUSE 197-308: near-silence: only the faint warm bed + the faintest steady rumble; no music, no hits")
# 3 RUMBLE (309-397)
S(G.bloop(500, 900, 0.08, 1.0, 0.025, 0.1), F(308), 0.012, 0, "a tiny soft eye 'pop' (308)")
H(brrrm(r_(), F(322 - 313) + 0.35, 45, 72, 22, 1400), F(313), 0.30, 0, "'rumble' (321): a cartoon wobble 'brrrRRM' as the lettering shakes out (313-325)")
H(add(nrm(thump(r_(), 90, 35, 1.0, 0.9, 0.3)), 0.6 * nrm(fit(G.rumble(1.2, r_(), False), ns(0.9)))), F(320), 0.18, 0, "... + a low rumble boom under it (320)")
# 4 THE MUSCLE HALL (397-548)
S(G.whoosh(F(438 - 410), r_(), F(428 - 410), 250, 1600, 0.8, 0.15, 0.2), F(410), 0.05, 0, "'thousands' (415): a rising crane 'whoosh' (410-438)")
S(G.scurry(F(30), r_(), 18, (900, 1700), 1.0), F(414), 0.03, 0.3, "... + a scurry of tiny worker taps (414-444)")
rt_ = rng(491)
for team, (per, f0, p_) in enumerate(((5, 43, -0.6), (6, 47, -0.2), (7, 40, 0.25), (9, 50, 0.6))):
    fr_ = 482 + team * 1.7; first = True
    while fr_ < 546:
        tw = add(nrm(pluck(m2f(f0) * rt_.uniform(0.97, 1.03), 0.9, rt_, 0.35, 0.7, 0.1)), 0.3 * nrm(fit(G.woodblock(rt_, 700 + 90 * team, 1.0, 0.08), ns(0.1))))
        tw = tw * np.exp(-np.arange(len(tw)) / SR / 0.12)
        S(fades(tw, 0.0005, 0.03), F(fr_), 0.035, p_,
          "'twitching' (491): out-of-step rope 'twitch' plucks, 4 teams at 5/6/7/9-frame periods (482-547)" if team == 0 and first else None)
        first = False; fr_ += per + rt_.uniform(-0.8, 0.8)
for k, fr_ in enumerate((486, 503, 521, 538)): S(G.creak(0.5, r_(), 40, 90, scale=0.6), F(fr_), 0.03, -0.5 + 0.33 * k, "rope creaks (486-540)" if k == 0 else None)
# 5 THE HUM LAB (548-690)
S(scribble(r_(), F(689 - 549)), F(549), 0.035, -0.25, "the seismograph scratch-scribble (the whole shot, chopped ~20 /s)")
for k, fr_ in enumerate(range(552, 690, 15)): D(G.clock_tick(rng(9000 + k % 2), tock=k % 2 == 1, g=1.0), F(fr_), 0.012, 0.4, "lab clock ticks every 15 frames" if k == 0 else None)
H(ding(r_()), F(578), 0.22, 0.2, "'20 / SEC' plaque: a bright 'ding' (578)")
S(sparkle([91, 95, 98], 0.04, 0.1, 0.15, 0.5), F(580), 0.02, 0.2)
S(G.slide_whistle(r_(), [(0, 700), (F(8), 1400), (F(10), 1350), (F(12), 1420), (F(14), 1300)], F(14)), F(632), 0.03, 0.1,
  "the HUM tag slide-whistle UP that stalls + wobbles (632-646)")
S(G.snore(r_(), F(16), 30.0, 0.7), F(640), 0.06, 0.3, "THE GUARD'S SNORE (synth stick-slip): 'hnnk' (640) ...")
S(bassoon_blip(r_(), [48, 52], F(9)), F(656), 0.04, 0.3, "a sleepy 'hm?' blip on the peek (656)")
S(G.snore(r_(), F(24), 28.0, 0.8, 900.0), F(665), 0.06, 0.3, "... + 'hnnnk-shoo' whistle snore (665-689)")
# 6 THE EAR CANAL (690-769)
S(G.whoosh(F(30), r_(), F(14), 200, 900, 0.9, 0.2, 0.3), F(690), 0.04, 0, "the tunnel 'whoosh' as we fly in (690-720)")
S(add(nrm(thump(r_(), 160, 55, 1.0, 0.4, 0.08)), 0.6 * fit(nrm(G.bloop(320, 130, 0.25, 1.0, 0.08, 0.2)), ns(0.4))), F(700), 0.08, -0.3,
  "the thumb 'PLOOMP' cork (700-706)")
S(wub_wave(r_(), F(746 - 726)), F(726), 0.10, 0, "the wave: a travelling 'wub-wub-WUB' (726-746)")
H(eardrum(r_()), F(746), 0.32, 0, "the wave hits the eardrum: 'BOING-thump' + drum-skin wobble (746)")
for k, fr_ in enumerate((754, 761)): S(wub_wave(r_(), F(6)), F(fr_), 0.03, 0, "follow-up soft wubs (754, 761)" if k == 0 else None)
# 7 THE STAGE (769-999)
for k, fr_ in enumerate((771, 774, 777)): H(clunk(r_(), 480 + 40 * k), F(fr_), 0.30, -0.5 + 0.5 * k, "THREE spotlight CLUNKs (771, 774, 777)" if k == 0 else None)
S(G.whoosh(F(24), r_(), F(10), 300, 1800, 0.9, 0.3, 0.25), F(776), 0.06, 0, "the curtain 'whoosh' (776-800) ...")
S(G.rattle(F(24), r_(), 26.0), F(777), 0.02, 0.5, "... + rope pulley rattle")
S(murmur(r_(), F(130)), F(790), 0.03, 0, "a synth crowd 'ooh' murmur (790-920, no voices)")
S(meter_tone(r_(), F(921 - 815)), F(815), 0.05, 0.25, "THE SQUEEZE: a rising meter tone (815-921) ...")
S(needle_buzz(r_(), F(921 - 820), 170), F(820), 0.03, 0.35, "... + the meter needle buzz")
S(G.balloon_stretch(F(876 - 845), r_()), F(845), 0.035, -0.2, "PAUSE2 (845-876): a comic rubbery straining stretch (no voice)")
H(bwaamm(r_()), F(888), 0.38, 0, "'louder' (888): a big 'BWAAMM' (low brass power stab + thump + splash) ...")
S(G.clank(r_(), 900, 1.0), F(889), 0.04, 0.4, "... + the needle 'clank' into the red")
S(G.whoosh(F(18), r_(), F(5), 1500, 500, 0.9, 0.2, 0.6), F(887), 0.05, 0, "... + a hair-blow wind gust (887-905)")
ev(F(921), "LET GO (921): EVERYTHING cut to silence 921-924 (cos ramp) -> a dead, empty stage")
Q(breath(r_(), 0.5, 1200, 400, False, 0.05), F(924), 0.012, 0, "a soft relieved air puff (924)")
Q(cricket_chirp(r_()), F(965), 0.03, 0.4, "'gone' (967): ONE tiny cricket chirp (965) ...")
Q(glock(m2f(100), 0.4, r_(), 0.4), F(981), 0.008, -0.2, "... the deadpan blink 'tink' (981)")
Q(cricket_chirp(r_(), 4400), F(983), 0.024, 0.45, "... + a second chirp (983)")
# 8 THE MEME (999-1060)
for fr_ in (1000, 1006): H(pyro(r_()), F(fr_), 0.14, 0.4 if fr_ == 1000 else -0.4, "pyro 'FSSHH' bursts (1000, 1006)" if fr_ == 1000 else None)
S(crowd_cheer(r_(), F(1060 - 1002)), F(1002), 0.07, 0, "a synthesized crowd-cheer swell (noise + whistles, no voices) (1002-1060)")
# 9 FOLLOW + THE LOOP (1060-1147)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.4 * nrm(fit(G.tick(r_(), 4000, 0.002, 1.0), ns(0.18)))), F(1062), 0.06, 0.3, "FOLLOW sign 'bloop' (1062) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(1064), 0.025, 0.3, "... + sparkle (1064-1072)")
S(add(glock(m2f(98), 0.6, r_(), 0.9), at(glock(m2f(103), 0.5, r_(), 0.9), 0.05)), F(1072), 0.035, -0.3, "thumbs-up 'ting' (1072)")
S(G.whoosh(F(10), r_(), F(4), 1100, 250, 0.8, 0.1, 0.2), F(1100), 0.045, 0.3, "the sign 'swoosh' down (1100-1110)")
S(fwip(r_(), 0.12), F(1110), 0.035, -0.1, "the arm-up 'fwip' (1110)")
H(alarm_sting(r_()), F(1126), 0.16, 0, "THE LOOP: the twin-bell 'brrring!' alarm sting (1126-1136) ringing over the seam into frame 0")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "s": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.10),
      "d": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
      "q": (make_ir(1.4, 23, pre=0.02, hf=0.5), 0.25), "k": (make_ir(1.2, 71, pre=0.015, hf=0.7), 0.12)}
HALL_IR = (make_ir(1.6, 13, pre=0.02, hf=0.6), 0.22)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = HALL_IR if (k in "sh" and CUTS[i] == 397) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(1147) - 0.001, "THE LOOP 1146 -> 0: no fade; the garden bed + rumble are circular; the theme's pickup + the alarm sting tail wrap onto frame 0")
# LET GO gate: music / sfx / hits / amb -> 0 over 921-924 (cos), held 0 to the 999 cut (the 'q' bus survives)
GATE = np.where(FR < 921, 1.0, np.where(FR < 924, 0.5 + 0.5 * np.cos(np.pi * (FR - 921) / 3), np.where(FR < 999, 0.0, 1.0)))
for k in ("m", "s", "d", "h", "a"): BUS[k] *= GATE[None, :]
hush = 0.04 * st(lp(colored(N, rng(7), 1.6), 300)) * np.interp(FR, [0, 924, 940, 998.9, 999], [0, 0, 1, 1, 0])[None, :]
BUS["a"] += hush

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -22.5)); SFX_T = float(os.environ.get("SFX_T", -23.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -33.0)); RUM_T = float(os.environ.get("RUM_T", -19.0))
ROCK_REL = float(os.environ.get("ROCK_REL", 1.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk_ = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk_(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
def regate(y, x):
    on = ndimage.maximum_filter1d((np.abs(x).max(0) > 1e-9).astype(float), ns(0.002), mode="wrap")
    return y * ndimage.uniform_filter1d(on, ns(0.001), mode="wrap")[None, :]
mv0 = momentary(v, 0.1)
mh0 = momentary(BUS["h"], 0.1)   # the hits: the loudest hit = the voice's max momentary + HIT_REL dB
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0.max())) / 20)
mk0 = momentary(BUS["k"], 0.1)   # the rock riff: its peak in the voice-free tail (1042-1058) = the voice's max momentary + ROCK_REL dB
rock = BUS["k"] * 10 ** ((float(mv0.max()) + ROCK_REL - float(mk0[int(F(1042) / 0.1):int(F(1058) / 0.1)].max())) / 20)
rumb = RUM * 10 ** ((RUM_T - integrated(RUM[:, ns(F(322)):ns(F(396))])) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"] + BUS["q"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
rk = carve(rock * 10 ** ((-7.0 * duck) / 20), 6.0)
ru_ = rumb * 10 ** ((-2.0 * duck) / 20)[None, :]
m, s, a, hm, rk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"] + BUS["q"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(rk, BUS["k"])
m = m + rk
raw = v + crop(hp(ext(m + s + hm + a), 25)) + ru_
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a), ("rumble", ru_)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 100, "HOOK"), (100, 197, "TRY IT"), (204, 304, "PAUSE"), (309, 397, "RUMBLE"), (397, 548, "HALL"), (548, 690, "LAB"),
                     (690, 769, "CANAL"), (769, 815, "TURN"), (815, 921, "SQUEEZE"), (924, 999, "LET GO"), (999, 1060, "MEME"), (1060, 1147, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
so = short_term(mix[:, ns(F(204)):ns(F(304))], 0.1)
print("PAUSE 204-304 short-term min/median/max", round(float(so.min()), 1), round(float(np.median(so)), 1), round(float(so.max()), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); mk = momentary(rk * g_, 0.1)
for lab_, a_, b_ in (("BRRRM 313", 313, 325), ("DING 578", 578, 590), ("EARDRUM 746", 746, 756), ("CLUNKS 771", 771, 785), ("BWAAMM 888", 888, 900),
                     ("ALARM 1126", 1126, 1140)):
    print(lab_, "hit momentary", round(float(mh[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1), "| voice", round(float(mv[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1))
print("ROCK under voice 999-1040", round(float(mk[int(F(999) / 0.1):int(F(1040) / 0.1)].max()), 1), "| tail 1042-1060", round(float(mk[int(F(1042) / 0.1):int(F(1059) / 0.1)].max()), 1),
      "| voice", round(float(mv[int(F(999) / 0.1):int(F(1040) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
