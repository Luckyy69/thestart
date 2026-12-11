# Sound for "Mirror Eyes" (MirrorShort), Bean Stories: 35.8667 s (1076 frames @ 30 fps), 48 kHz stereo, N = 1721600.
# Adapted from float-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / hup / hm / hehe / sigh / oof / whoa / babble ...) are used: the giggle is a pitched synth blip run, the
# snort a nasal noise blat, the panting a filtered air puff, the "huh?" a bassoon, the "oh" a bloop. Melodies are original (F major).
# Cues keyed off /home/user/lookmatch/MIRROR_BRIEF.md (AUDIO) + src/videos/mirror/story.ts (BEAT, SACC, CLOCK_TICKS, CUTS) + ../voice/words.json.
# THE CONCEPT: "AN OLD FILM REEL / AN EDITING ROOM".
#   (1) THE GAP: on every shot-1 saccade the music + room tone dip -12 dB for the 3 gap frames (a tape drop-out with a tiny pitch wobble)
#       + a crisp "tik" splice click; you HEAR the cut you can't see.
#   (2) THE ZIP: a springy boing per zip in shot 2, alternating pitch and pan.
#   (3) An own playful film-reel theme in F major (pizz bass + chords, a soft 8th projector-clatter shaker, celesta, a clarinet lead; eighth =
#       8 frames, bar = 64, 8 bars = 512). Hook origin 0; FOLLOW origin 1076 - 512 so its bar 0 lands on 1076 == frame 0 (THE LOOP).
# Hard cuts = per-section buffers with 4 ms ramps. THE PAUSE (592-643) = booth hum + panting + knuckle crack + lever creak only.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, bassoon, brass, sub_bass, timpani, brush, musicbox, vibes, cello)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1076
DUR = TOTAL / FPS; N = 1721600
assert N == ns(DUR) and SR == 48000 and abs(DUR - 35.8667) < 1e-3 and TOTAL * SR // FPS == N == 1721600
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261211 + 7)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 353, 457, 888, 930, 984, 1076]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, hits, ambience, meme sting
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
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0, inst=None):
    inst = inst or (lambda f, r: glock(f, 0.5, r, 0.6))
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms):
        x = inst(m2f(m), r_()); x = x[:sh.shape[1] - ns(gap * i)]
        place(sh, pan(x, p0 + dp * i), gap * i, g0 * (1 - 0.08 * i))
    return fades(sh, 0.0005, 0.05)
def squint_creak(r, d=0.35, r0=40, r1=90, scale=1.0):
    """the suspicious squint: a squeaky rubbery creak"""
    x = G.creak(d, r, r0, r1, G.RUBBER, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.2, noise=0.02, scale=scale)
    return fades(nrm(x), 0.008, 0.04)
def thup(r):
    d = 0.3; t = tt(d)
    y = np.sin(phase(np.geomspace(180, 70, len(t)))) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.003))
    y += 0.4 * lp(r.standard_normal(len(t)), 400) * np.exp(-t / 0.02)
    return fades(lp(y, 900), 0.001, 0.05)
def hop_boing(r, f0=230):
    return fades(add(nrm(G.boing(r, f0, 0.5)) * 0.8, 0.5 * nrm(fwip(r, 0.14))), 0.0008, 0.06)
def tik(r, f=2600, g=1.0):
    """THE GAP's crisp splice 'tik' (a tiny bright click + a short ring)"""
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def zip_boing(r, f0=520, up=True):
    """THE ZIP: a short springy rising-falling bendy pluck"""
    d = 0.28; n = ns(d); t = np.arange(n) / SR; u = t / d
    cents = (700 if up else 500) * np.sin(np.pi * np.clip(u * 1.6, 0, 1)) * (1 if up else -1) + 60 * np.sin(TAU * 22 * t) * np.exp(-t / 0.1)
    ph = phase(f0 * 2 ** (cents / 1200))
    y = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)) * np.exp(-t / 0.08) * (1 - np.exp(-t / 0.002))
    y = y + 0.25 * fit(nrm(fwip(r, 0.08)), n)
    return fades(y, 0.0008, 0.03)
def snort(r):
    """the friend's SNORT: a nasal noise blat (resonant buzz ~95 Hz), no voice"""
    d = 0.22; n = ns(d); t = np.arange(n) / SR
    buzz = np.sign(np.sin(phase(95.0 * (1 + 0.05 * smooth_noise(n, r, 30)))))
    z = lp(buzz, 1200) * 0.5 + bp(r.standard_normal(n), 300, 2500, 1)
    z = peq(peq(z, 600, 10, 3), 1500, 6, 3)
    return fades(nrm(z) * np.interp(t, [0, 0.02, 0.12, d], [0, 1, 0.6, 0]), 0.002, 0.03)
def giggle(r, k=6, f0=880, rate=8.5, drop=0.06):
    """a synth giggle: a run of short bouncy pitched blips stepping down (a muted toy-trumpet tone), no voice"""
    y = np.zeros(ns(k / rate + 0.3))
    for j in range(k):
        d = 0.075 + 0.01 * r.random(); n = ns(d); t = np.arange(n) / SR
        f = f0 * (1 - drop) ** j * (1 + 0.08 * np.exp(-t / 0.02)) * (1 + 0.02 * np.sin(TAU * 30 * t))
        ph = phase(f); x = sum(np.sin(h * ph) / h ** 1.2 for h in range(1, 7))
        x = lp(x, 3500) * np.sin(np.pi * t / d) ** 0.7
        G._place_mono(y, x * (1 - 0.07 * j), j / rate * r.uniform(0.92, 1.08))
    return fades(y, 0.002, 0.04)
def wheeze(r, k=6, rate=4.5):
    """the laughing wheeze: rising squeaky air puffs (filtered noise + a squeak), no voice"""
    y = np.zeros(ns(k / rate + 0.5))
    for j in range(k):
        x = add(nrm(breath(r, 0.18, 1500, 3500, True, 0.02)), 0.4 * nrm(G.squeak(r, 1300 - 40 * j, 1800 - 40 * j, 0.14, 1.0, 35)))
        G._place_mono(y, x * (1 - 0.06 * j), j / rate)
    return fades(y, 0.002, 0.05)
def bwomp(r, ms=(46, 41), d=0.55):
    y = np.zeros(ns(d + 0.5)); L = d / len(ms)
    for j, m in enumerate(ms): G._place_mono(y, bassoon(m2f(m), L * (0.9 if j < len(ms) - 1 else 1.4), 0.8, r), L * j)
    return fades(y, 0.003, 0.06)
def huh(r, m0=46, m1=53, d=0.45):
    """a bassoon 'huh?' question: a rising scoop"""
    x = bassoon(m2f(m0), d, 0.8, r); y = bassoon(m2f(m1), d * 0.5, 0.8, r)
    return fades(add(x[:ns(d * 0.55)] * np.linspace(1, 0.6, ns(d * 0.55)), at(y, d * 0.45)), 0.004, 0.05)
def steam_whistle(r, d=0.35, f=2300):
    """a kettle-whistle ear-steam puff: a breathy whistle tone + hiss"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fq = f * (1 + 0.04 * u) * (1 + 0.01 * np.sin(TAU * 9 * t))
    y = np.sin(phase(fq)) * 0.6 + nrm(bp(colored(n, r, 0.2), 2500, 9000, 1))
    return fades(y * np.interp(u, [0, 0.15, 0.6, 1], [0, 1, 0.8, 0]), 0.004, 0.03)
def foot_tap(r):
    return fades(add(nrm(thump(r, 160, 90, 1.0, 0.15, 0.03)), 0.4 * nrm(G.tick(r, 1800, 0.003, 1.0))), 0.0005, 0.03)
def grab(r):
    return fades(add(nrm(G.whoosh(0.18, r, 0.08, 600, 2200, 0.8, 0.04, 0.4)), 0.5 * nrm(G.flap(r, 0.1, 1.0, 400, 3000))), 0.002, 0.03)
def switch_off(r):
    """OFF: a big switch CLUNK + the iris shutter 'shk' (dry metallic snap) + the light 'fwmp' down"""
    y = np.zeros(ns(0.7))
    G._place_mono(y, 1.0 * nrm(thump(r, 140, 55, 1.0, 0.35, 0.06)), 0.0)
    G._place_mono(y, 0.7 * nrm(G.clank(r, 380, 1.0)), 0.0)
    G._place_mono(y, 0.6 * nrm(G.switch_click(r)), 0.0)
    sh = nrm(hp(r.standard_normal(ns(0.07)), 2500) * np.exp(-tt(0.07) / 0.015)) + 0.4 * nrm(fit(G.clink(r, 4200, 0.07), ns(0.07)))
    G._place_mono(y, 0.55 * nrm(sh), 0.012)
    G._place_mono(y, 0.35 * nrm(breath(r, 0.22, 1200, 300, False, 0.01)), 0.02)
    return fades(np.tanh(1.3 * nrm(y)), 0.0004, 0.08)
def switch_on(r):
    """ON: a light 'click' + the iris open 'shhp'"""
    y = np.zeros(ns(0.4))
    G._place_mono(y, 0.8 * nrm(G.switch_click(r)), 0.0)
    G._place_mono(y, 0.5 * nrm(G.whoosh(0.12, r, 0.03, 2500, 7000, 0.7, 0.04, 0.6)), 0.01)
    return fades(y, 0.0004, 0.05)
def ratchet(r, d=0.3, rate=38, accel=1.0):
    y = np.zeros(ns(d + 0.08)); tm = 0.0
    while tm < d:
        G._place_mono(y, G.timer_tick(r, 0.5 + 0.5 * tm / d), tm); tm += 1 / (rate * (1 + (accel - 1) * tm / d)) * r.uniform(0.85, 1.15)
    return fades(y, 0.001, 0.03)
def knuckle_crack(r):
    y = np.zeros(ns(0.35))
    for j in range(4): G._place_mono(y, nrm(G.crackle(r, 0.04, 400, (900, 5000), [(0, 1), (1, 0)], 1.0)) * (1 - 0.15 * j), 0.05 * j + 0.01 * r.random())
    return fades(y, 0.0005, 0.04)
def clack(r):
    """THE TURN: the projector lever CLACK (a heavy metal latch)"""
    y = np.zeros(ns(0.8))
    G._place_mono(y, nrm(thump(r, 120, 45, 1.0, 0.5, 0.1)), 0.0)
    G._place_mono(y, 0.8 * nrm(G.clank(r, 300, 1.0)), 0.0)
    G._place_mono(y, 0.6 * nrm(G.clank(r, 620, 1.0)), 0.03)
    G._place_mono(y, 0.4 * nrm(G.knock(r, 1.0)), 0.0)
    return fades(np.tanh(1.4 * nrm(y)), 0.0004, 0.1)
def whoomph(r, d=0.9):
    """the projector lamp bursting on: a soft low 'whoomph' + a filament zing"""
    n = ns(d); t = np.arange(n) / SR
    z = shape(colored(n, r, 1.0), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [150, 900])[None, :]) / 1.0) ** 2), 512, 128)[:n]
    y = nrm(z) * np.interp(t, [0, 0.06, 0.3, d], [0, 1, 0.5, 0]) + 0.5 * np.sin(phase(np.geomspace(60, 110, n))) * np.exp(-t / 0.3)
    y = y + 0.12 * np.sin(TAU * 2400 * t) * np.interp(t, [0, 0.1, d], [0, 1, 0])
    return fades(y, 0.004, 0.1)
def film_rattle(dur, r, rate=24.0):
    """the projector: a steady rattling film-gate clatter (24 fps claw) + a fan whirr"""
    n = ns(dur); y = np.zeros(n + ns(0.05)); k = 0
    while k / rate < dur:
        c = hp(r.standard_normal(ns(0.02)), 1800) * np.exp(-tt(0.02) / 0.003) * (1.0 if k % 2 == 0 else 0.6) * r.uniform(0.8, 1.1)
        G._place_mono(y, fades(c, 0.0003, 0.003), k / rate); k += 1
    t = np.arange(n) / SR
    fan = lp(colored(n, r, 0.8), 1500) * 0.4 + 0.15 * np.sin(TAU * 140 * t)
    return y[:n] + 0.6 * nrm(fan)
def footsteps(r, frames, g0=1.0):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.4))
    for j, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, 0.4)) * g0 * (0.85 + 0.15 * (j % 2)), F(fr_ - frames[0]))
    return fades(y, 0.002, 0.05)
def snip(r):
    """a sharp scissors SNIP: two blades scraping + a metallic shut"""
    y = np.zeros(ns(0.25))
    G._place_mono(y, 0.5 * nrm(G.whoosh(0.05, r, 0.03, 3000, 8000, 0.6, 0.01, 0.8)), 0.0)
    G._place_mono(y, nrm(G.clink(r, 3800, 0.12)), 0.045)
    G._place_mono(y, 0.6 * nrm(G.clink(r, 5600, 0.08)), 0.048)
    return fades(y, 0.0004, 0.04)
def tape_rip(r, d=0.28):
    """a splice-TAPE rip: a dense crackle with a rising band"""
    n = ns(d); t = np.arange(n) / SR
    c = fit(G.crackle(r, d, 900, (1500, 9000), [(0, 0.4), (0.3, 1), (1, 0.2)], 1.0), n)
    z = shape(r.standard_normal(n), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [1500, 5000])[None, :]) / 0.6) ** 2), 512, 128)[:n]
    return fades(nrm(c) + 0.6 * nrm(z) * np.interp(t, [0, 0.03, d * 0.8, d], [0, 1, 0.7, 0]), 0.002, 0.03)
def stretched_tick(r, d=1.55):
    """THE FIRST TICK: a normal tick transient then a long held, wobbly, sagging 'tiiiiiick' + a rubbery creak, the 'ck' at the end"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    y = np.zeros(n + ns(0.3)); G._place_mono(y, 1.2 * nrm(G.clock_tick(r, False, 1.0)), 0.0)
    fq = 2100 * 2 ** (-0.6 * u ** 1.3) * (1 + (0.01 + 0.05 * u) * np.sin(TAU * (5 + 2 * u) * t))
    ph = phase(fq); ring = (np.sin(ph) + 0.3 * np.sin(2.76 * ph)) * np.interp(u, [0, 0.03, 0.7, 1], [0, 0.6, 0.45, 0])
    rub = nrm(fit(G.creak(d, r, 12, 5, G.RUBBER, [(0, 0), (0.15, 0.8), (0.8, 0.6), (1, 0)], rough=0.3, noise=0.02, scale=0.5), n))
    wob = np.sin(phase(380 * 2 ** (-0.5 * u) * (1 + 0.06 * np.sin(TAU * 6 * t)))) * np.interp(u, [0, 0.1, 0.8, 1], [0, 0.5, 0.4, 0])
    y[:n] += ring + 0.35 * rub + wob
    G._place_mono(y, 0.9 * nrm(G.clock_tick(r, True, 1.0)), d - 0.02)
    return fades(y, 0.0005, 0.06)
def splice_tk(r):
    """the film-splice 'tk' (a sharp dry click + a tiny tape thump)"""
    return fades(add(nrm(tik(r, 1700)), 0.6 * nrm(fit(thump(r, 300, 120, 1.0, 0.06, 0.01), ns(0.06)))), 0.0003, 0.02)
def gargle(r, d=0.6):
    """a gargle 'glglgl': low rolling bubbles amplitude-modulated at 14 Hz (water, not a voice)"""
    n = ns(d); t = np.arange(n) / SR
    b = nrm(fit(G.bubbles(d, r, 60, 180, 700, (0.01, 0.03), None, rise=(2, 5)), n))
    tone = lp(np.sign(np.sin(phase(np.full(n, 140.0)))), 500) * 0.3
    return fades((b + tone) * (0.55 + 0.45 * np.sin(TAU * 14 * t)) * np.interp(t, [0, 0.05, d - 0.1, d], [0, 1, 1, 0]), 0.004, 0.04)
def scrub(r, d, rate=4.0):
    """the toothbrush scrub: bristly noise strokes at 4 Hz"""
    n = ns(d); t = np.arange(n) / SR
    z = bp(r.standard_normal(n), 2500, 9000, 2) * (0.5 + 0.5 * np.sin(TAU * rate * t) ** 2) ** 2
    z = z + 0.4 * bp(r.standard_normal(n), 400, 1500, 1) * np.abs(np.sin(TAU * rate * 0.5 * t))
    return fades(z, 0.02, 0.02)
def clapper(r):
    """the 'CUT!' clapperboard: a hinged wooden SLAP (two boards) + a small slate rattle"""
    y = np.zeros(ns(0.8))
    G._place_mono(y, 0.35 * nrm(G.woodblock(r, 900, 1.0, 0.12)), 0.0)
    G._place_mono(y, nrm(hp(r.standard_normal(ns(0.04)), 700) * np.exp(-tt(0.04) / 0.006)), 0.018)
    G._place_mono(y, 1.0 * nrm(G.knock(r, 1.0)), 0.018)
    G._place_mono(y, 0.8 * nrm(thump(r, 200, 70, 1.0, 0.3, 0.05)), 0.018)
    G._place_mono(y, 0.3 * nrm(G.rattle(0.12, r, 60)), 0.03)
    return fades(np.tanh(1.6 * nrm(y)), 0.0003, 0.1)
def tape_stop_noise(r, d=0.3):
    """a short motor wind-down growl for the tape-stops"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    ph = phase(180 * (1 - 0.85 * u ** 0.7)); y = sum(np.sin(k * ph) / k for k in range(1, 8))
    return fades(lp(y, 1200) * (1 - u), 0.003, 0.03)
def flutter(r, d=0.7):
    """a paper / film-scrap flutter falling: soft flaps slowing"""
    y = np.zeros(ns(d + 0.2)); tm = 0.0
    while tm < d:
        G._place_mono(y, nrm(G.flap(r, 0.06, 1.0, 1500, 7000)) * (1 - 0.6 * tm / d), tm); tm += 0.045 + 0.05 * tm / d
    return fades(y, 0.002, 0.05)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def glass_shimmer(r, d=0.6):
    y = np.zeros(ns(d + 1.2))
    for j, m in enumerate((84, 88, 91, 96, 100)): G._place_mono(y, glock(m2f(m), 0.5, r, 1.0) + 0.5 * fit(celesta(m2f(m - 12), 0.4, r, 1.0), ns(1.0)), d * j / 5)
    return fades(y, 0.002, 0.2)
def clarinet(f, dur, vel=0.7, r=None, rel=0.06):
    """clarinet-ish lead: odd harmonics (hollow), soft breathy attack, gentle vibrato"""
    r = r or rng(0); n = ns(dur + rel); t = np.arange(n) / SR
    env = np.clip(t / 0.03, 0, 1) * np.clip((dur + rel - t) / rel, 0, 1) * (1 - 0.15 * np.clip((t - 0.05) / 0.3, 0, 1))
    cents = -8 * np.exp(-t / 0.03) + 6 * np.clip((t - 0.2) / 0.2, 0, 1) * np.sin(TAU * 5.2 * t)
    ph = phase(f * 2 ** (cents / 1200))
    y = sum((1.0 / h) * np.sin(h * ph) for h in (1, 3, 5, 7, 9, 11) if h * f < 9000) + 0.12 * np.sin(2 * ph)
    y = lp(y, 2600) + 0.02 * bp(r.standard_normal(n), 1500, 5000, 1)
    return fades(y / (np.abs(y).max() + 1e-9) * env * vel, 0.003, 0.02)
def hum_tone(f, dur, vel=0.6, r=None):
    """a soft hummed-tune synth (an ocarina-like sine: no voice)"""
    n = ns(dur + 0.05); t = np.arange(n) / SR
    ph = phase(f * (1 + 0.006 * np.sin(TAU * 5 * t)))
    y = lp(np.sin(ph) + 0.2 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph), 1200)
    env = np.clip(t / 0.04, 0, 1) * np.clip((dur + 0.05 - t) / 0.05, 0, 1)
    return fades(y * env * vel, 0.004, 0.02)
def shaker(r, acc=1.0):
    t = tt(0.05); return fades(bp(r.standard_normal(len(t)), 4000, 11000, 1) * np.exp(-t / 0.012) * acc, 0.001, 0.01)
def chord(fn, ms, n):
    return sum(fit(fn(m), n) for m in ms)

# ============================ MUSIC (own; F major; eighth = 8 frames, bar = 64, 8 bars = 512) ============================
CHD = {"F": (41, [65, 69, 72]), "Dm": (38, [62, 65, 69]), "Bb": (46, [62, 65, 70]), "C7": (36, [64, 67, 70]),
       "D7": (38, [62, 66, 72]), "Gm": (43, [62, 67, 70])}
PROG = ["F", "Dm", "Bb", "C7", "F", "D7", "Gm", "C7"]
# the playful film-reel theme (own): (eighth offset, midi, length in eighths); 64 eighths = 512 frames; bar 7 = the pickup into bar 0
THEME = [(0, 72, 1), (1, 69, 1), (2, 65, 1), (3, 69, 1), (4, 72, 2), (7, 71, 1),
         (8, 72, 1), (9, 74, 1), (10, 77, 2), (12, 76, 1), (13, 74, 1), (14, 69, 2),
         (16, 70, 1), (17, 74, 1), (18, 77, 1), (19, 74, 1), (20, 70, 2), (22, 69, 1), (23, 68, 1),
         (24, 67, 1), (25, 72, 1), (26, 76, 1), (27, 79, 1), (28, 76, 2), (30, 70, 1), (31, 71, 1),
         (32, 72, 1), (34, 77, 1), (35, 76, 1), (36, 77, 1), (37, 81, 2), (39, 80, 1),
         (40, 81, 1), (41, 78, 1), (42, 74, 1), (43, 72, 1), (44, 78, 2), (46, 74, 1), (47, 72, 1),
         (48, 70, 1), (49, 74, 1), (50, 79, 2), (52, 77, 1), (53, 74, 1), (54, 70, 1), (55, 67, 1),
         (56, 72, 2), (58, 70, 1), (59, 67, 1), (60, 64, 1), (61, 67, 1), (62, 70, 1), (63, 71, 1)]
EF, BAR, PHR = 8, 64, 512
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, style="bath"):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; t = F(fr_)
        if style in ("bath", "bright", "follow"):
            if e in (0, 4): M(pan(pluck(m2f(bm + (0 if e == 0 else 7) + 12), 0.85, r_(), 0.35, 0.35, 0.2), -0.2), t, 0.14 * v)
            if e in (2, 6):
                for c in ch: M(pan(pluck(m2f(c), 0.5, r_(), 0.18, 0.55 if style == "bright" else 0.5, 0.15), 0.25), t, 0.035 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(30), 0.5), 0), t, 0.04 * v)
            M(pan(shaker(r_(), 1.0 if e % 2 == 0 else 0.55), 0.35), t, 0.03 * v)   # the soft projector-clatter 8ths
            if style == "bright" and e % 2 == 1: M(pan(pluck(m2f(ch[e % 3] + 12), 0.5, r_(), 0.15, 0.7, 0.15), -0.1), t, 0.04 * v)
        elif style == "tiptoe":
            if e == 0: M(pan(pluck(m2f(bm + 12), 0.8, r_(), 0.4, 0.3, 0.2), -0.2), t, 0.13 * v)
            if e == 4: M(pan(pluck(m2f(bm + 19), 0.6, r_(), 0.3, 0.3, 0.2), -0.2), t, 0.09 * v)
            if e % 2 == 0: M(pan(shaker(r_(), 0.6), 0.35), t, 0.02 * v)
        elif style == "booth":
            m = bm + 12 + (0, 12, 7, 12)[e % 4]
            M(pan(pluck(m2f(m), 0.75 if e % 2 == 0 else 0.5, r_(), 0.2, 0.45, 0.2), -0.2), t, 0.11 * v)
            M(pan(G.clock_tick(r_(), tock=(e % 2 == 1), g=1.0), 0.45), t, 0.016 * v)
            if e == 3: M(pan(G.woodblock(r_(), 1250, 1.0), -0.4), t, 0.025 * v)
            if e == 6: M(pan(G.blip(1400, 1900, 0.06, 1.0), 0.5), t, 0.012 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(30), 0.5), 0), t, 0.04 * v)
        elif style == "warm":
            if e == 0: M(pan(pluck(m2f(bm + 12), 0.7, r_(), 0.6, 0.3, 0.2), -0.2), t, 0.11 * v)
            if e == 4: M(pan(pluck(m2f(bm + 19), 0.6, r_(), 0.5, 0.3, 0.2), -0.2), t, 0.08 * v)
            if e == 0 and bar % 2 == 0: M(pad([m2f(c) for c in ch] + [m2f(bm + 12)], F(124), 0.6, r_(), att=0.5, rel=0.4, warm=1000, detune=6), t, 0.035 * v)
            if e % 2 == 0: M(pan(shaker(r_(), 0.5), 0.35), t, 0.015 * v)
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                if style == "booth":
                    if o % 2 == 0: M(pan(glock(m2f(m + 12), 0.55, r_(), 0.9), 0.25), F(fr_), 0.03 * v)
                elif style == "tiptoe":
                    if o % 4 == 0 or dl >= 2: M(pan(celesta(m2f(m + 12), 0.5, r_(), 1.0), 0.25), F(fr_), 0.04 * v)
                elif style == "warm":
                    if dl >= 2 or o % 4 == 0: M(pan(vibes(m2f(m), 0.6, r_(), 1.4), 0.2), F(fr_), 0.07 * v)
                else:
                    M(pan(clarinet(m2f(m - 12), F(EF * dl) * (0.6 if dl == 1 else 0.85), 0.8, r_()), 0.12), F(fr_), 0.075 * v)
                    if dl >= 2: M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.3), F(fr_), 0.03 * v)
                    if style == "bright" and o % 2 == 0: M(pan(glock(m2f(m + 12), 0.5, r_(), 0.7), 0.3), F(fr_), 0.022 * v)
                    if style == "follow" and dl == 1 and o % 4 == 0: M(pan(celesta(m2f(m + 12), 0.4, r_(), 0.7), 0.3), F(fr_), 0.02 * v)

# 1 THE HOOK + THE MIRROR TEST (0-352)
theme(0, 138, 1.0, style="bath")
ev(0, "MUSIC: the playful film-reel theme (own, F major: pizz bass + chords, projector-clatter shaker 8ths, clarinet lead, celesta), bar 0 at 0")
theme(138, 312, 0.85, fade=([138, 266, 312], [0.8, 0.8, 1.0]), origin=0, style="tiptoe")
ev(F(138), "MUSIC: the concentrating tiptoe variant (sparse pizz + celesta), 138-312; THE GAP drop-outs on every saccade")
for j, fr_ in enumerate(range(267, 312, 4)):
    M(pan(pluck(m2f(53 + j), 0.6 + 0.02 * j, r_(), 0.2, 0.5, 0.15), 0.1), F(fr_), 0.05 + 0.003 * j,
      name="rising strain pizzicato (267-310), a semitone a step" if j == 0 else None)
M(pad([m2f(m) for m in (53, 59, 64)], F(312 - 267), 1.0, r_(), att=1.2, rel=0.05, warm=800, detune=12), F(267), 0.03)
# 2 THE FRIEND (353-456)
theme(353, 457, 1.0, origin=353 - 4 * BAR, style="bright")
ev(F(353), "MUSIC: THE FRIEND: the theme brighter (glock doubling, chirpy offbeat pizz)")
# 3 THE BOOTH (457-591)
theme(457, 554, 1.0, origin=457, style="booth")
ev(F(457), "MUSIC: THE BOOTH: the busier clicky booth variant (pizz octaves, tick-tock, woodblock, console blips, glock theme)")
tm_, j = 554.0, 0
while tm_ < 588:
    m = (65, 69, 72, 77)[j % 4] + 12 * (j // 8 % 2)
    M(pan(pluck(m2f(m - 12), 0.8, r_(), 0.15, 0.6, 0.15), -0.2 + 0.1 * (j % 4)), F(tm_), 0.10, name="THE FRENZY: a frantic accelerating pizz arpeggio (554-588), stops dead on the last OFF" if j == 0 else None)
    if j % 2 == 0: M(pan(sub_bass(m2f(41 + (0, 5, 7, 5)[j // 2 % 4]), F(6), 0.6), 0), F(tm_), 0.035)
    tm_ += max(2.2, 4.5 - 0.11 * j); j += 1
ev(F(592), "THE PAUSE 592-643: NO music; booth hum (low) + synth panting + knuckle crack (628) + lever creak (636-642)")
# THE TURN (644): the warm pad bloom + reprise
M(pad([m2f(m) for m in (41, 53, 60, 65, 69, 76)], F(700 - 644), 1.0, r_(), att=0.35, rel=1.2, warm=1300, detune=8), F(644), 0.09, 0,
  "THE TURN (644): a warm pad blooms (Fmaj9) under 'Now the weird part'")
for j, m in enumerate((72, 77, 81, 84)): M(pan(celesta(m2f(m), 0.5, r_(), 1.4), 0.3), F(652 + 4 * j), 0.035)
theme(676, 888, 0.9, fade=([676, 690, 797, 888], [0.0, 0.9, 0.9, 0.7]), origin=676 - 2 * BAR, style="warm")
ev(F(676), "MUSIC: the warm glowing reprise (vibes theme, soft pizz, pad), 676-888")
M(pan(cello(m2f(36), F(40), 0.7, r_(), att=0.12, rel=0.3, vib=6.0), 0), F(704), 0.12, 0, "an ominous low cello note under 'gap' (704-744)")
M(pan(add(pluck(m2f(72), 0.7, r_(), 0.4, 0.6), at(pluck(m2f(77), 0.8, r_(), 0.6, 0.6), 0.09)), 0.2), F(776), 0.07, 0, "a satisfied 'ta-da' pluck (776)")
# 4 LIFE (888-929): the blissful brushing ditty, tape-stopped + jump-cut at 902 and 914 (own; eighth = 5 frames, 16 eighths = 80 frames)
DIT = [(0, 77, 1), (1, 81, 1), (2, 84, 2), (4, 82, 1), (5, 81, 1), (6, 79, 2), (8, 77, 1), (9, 79, 1), (10, 81, 1), (11, 77, 1), (12, 76, 2), (14, 72, 2)]
DBASS = [(0, 41), (4, 46), (8, 41), (12, 36)]
def ditty_buf(f0, f1, box=False, hum=True):
    """the ditty as one continuous stereo buffer from global frame f0 to f1 (origin 888)"""
    buf = np.zeros((2, ns(F(f1 - f0)) + ns(1.5))); rr = rng(888 if not box else 930)
    for c in range(int((f0 - 888) // 80) - 1, int((f1 - 888) // 80) + 2):
        for o, m, dl in DIT:
            fr_ = 888 + 80 * c + 5 * o
            if f0 - 5 <= fr_ < f1:
                if box:
                    place(buf, pan(musicbox(m2f(m + 12), 0.6, rr, 1.2), 0.25), F(fr_ - f0), 0.08)
                else:
                    place(buf, pan(pluck(m2f(m), 0.7, rr, 0.4, 0.6, 0.15), 0.2), F(fr_ - f0), 0.09)
                    if hum: place(buf, pan(hum_tone(m2f(m - 12), F(5 * dl) * 0.9, 0.8, rr), -0.1), F(fr_ - f0), 0.05)
        if not box:
            for o, bm in DBASS:
                fr_ = 888 + 80 * c + 5 * o
                if f0 - 5 <= fr_ < f1: place(buf, pan(pluck(m2f(bm + 12), 0.8, rr, 0.4, 0.3, 0.2), -0.2), F(fr_ - f0), 0.12)
            for o in range(0, 16, 2):
                fr_ = 888 + 80 * c + 5 * o
                if f0 - 5 <= fr_ < f1: place(buf, pan(glock(m2f(96), 0.3, rr, 0.3), 0.4), F(fr_ - f0), 0.01)
    return buf
def tape_stop(x, i0, i1):
    """tape-stop: from sample i0 the read speed falls 1 -> 0 at i1 (pitch + speed sag), silent after i1"""
    y = x.copy(); L = i1 - i0; u = np.arange(L) / L
    pos = i0 + np.cumsum(1 - u ** 0.6)
    for c in range(2): y[c, i0:i1] = np.interp(pos, np.arange(x.shape[1]), x[c]) * (1 - u ** 3)
    y[:, i1:] = 0; return y
def gate(x):
    k = ns(0.003); x = x.copy(); x[:, :k] *= np.linspace(0, 1, k)[None, :]; x[:, -k:] *= np.linspace(1, 0, k)[None, :]; return x
LIFE_SEG = [(888, 902, 888), (902, 914, 910), (914, 930, 926)]   # (from, to, the ditty's play position at "from": jumps ahead = the music's jump-cut)
for a_, b_, src in LIFE_SEG:
    db = ditty_buf(src, src + (b_ - a_) + 1)
    L = ns(F(b_ - a_))
    seg = tape_stop(db[:, :L + ns(0.3)], L - ns(F(5)), L)[:, :L] if b_ < 930 else db[:, :L]
    M(gate(seg), F(a_), 1.0)
ev(F(888), "MUSIC: LIFE: a blissful brushing ditty (pizz + bass + a hummed tune as a soft ocarina synth, own)")
ev(F(897), "MUSIC: a comedic TAPE-STOP into each jump-cut (897-902, 909-914); the ditty jumps ahead at 902 / 914 (the music's own jump-cut)")
# 5 THE MEME (930-983): music stops dead; a horror string cluster swells under a still-tinkling happy music-box loop
box = ditty_buf(930, 984, box=True); Lb = ns(F(972 - 930))
K(gate(tape_stop(box[:, :Lb + ns(0.3)], Lb - ns(F(6)), Lb)[:, :Lb]), F(930), 1.0, name="a still-happy music-box loop (the ditty) tinkling on (930-972), TAPE-STOPPED into the clapper")
for j, m in enumerate((47, 48, 53, 54, 59)):
    K(pan(cello(m2f(m), F(972 - 932), 0.7, r_(), att=0.9, rel=0.08, vib=9.0, trem=0.25), -0.4 + 0.2 * j), F(932), 0.03,
      name="a horror string cluster swells under it (932-972)" if j == 0 else None)
K(pan(chord(lambda m: brass(m2f(m), 0.5, 1.0, r_(), "tuba", scoop=-10), (29, 36, 41), ns(1.0)), 0), F(946), 0.12, name="the stare 'DUN' sting (946, low brass + timpani + cello sfz)")
K(pan(timpani(m2f(29), 1.0, r_(), 1.6), 0), F(946), 0.25)
K(pan(cello(m2f(41), 0.6, 1.0, r_(), att=0.01, rel=0.2, accent=1.0), 0), F(946), 0.12)
K(pan(chord(lambda m: brass(m2f(m), 0.35, 1.0, r_(), "stab", scoop=-30, fall=-3), (53, 56, 59, 62), ns(0.8)), 0), F(972), 0.10,
  name="after 'cut.': a comedic 'CUT!' sting: the clapper + a falling brass blat (972)")
# 6 FOLLOW + THE LOOP (984-1075)
theme(984, 1076, 1.0, fade=([984, 988, 1076], [0.6, 1.0, 1.0]), origin=TOTAL - PHR, style="follow")
ev(F(984), "MUSIC: FOLLOW: the theme's warm reprise (bars 7-8, origin 564): the pickup bar 1012-1076 lands on 1076 == frame 0 = bar 0 (THE LOOP)")

# ============================ CIRCULAR BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
FRB = np.arange(nB) / SR * FPS
FR = FRB[:N]
ra = rng(1076)
room = norm2(G.room_tone(nB / SR, ra)[:, :nB])
tile = norm2(np.stack([peq(peq(lp(colored(nB, ra, 1.0), 2500), 420, 6, 4), 1100, 4, 4) for _ in range(2)]))  # a tiled-room resonance
steam = norm2(np.stack([bp(colored(nB, ra, 0.0), 3000, 12000, 1) for _ in range(2)])) * (0.6 + 0.4 * smooth_noise(nB, ra, 0.3))[None, :]
tB = np.arange(nB) / SR
bulb = st(np.sin(TAU * 120 * tB) + 0.3 * np.sin(TAU * 240 * tB + 0.4) + 0.1 * np.sin(TAU * 360 * tB))
brd = fit(G.bird_chirps(nB / SR, ra, 0.12, "sparrow"), nB)
drips = np.zeros(nB); tm = 0.7
while tm < nB / SR - 0.8:
    G._place_mono(drips, nrm(G.drip(ra, ra.uniform(800, 1200))) * ra.uniform(0.6, 1.0), tm); tm += ra.uniform(2.2, 3.6)
bath = circ(0.7 * room + 0.25 * tile + 0.06 * steam + 0.035 * bulb + 0.07 * pan(lp(hp(nrm(brd), 1500), 6000), 0.6)
            + 0.30 * pan(lp(drips, 6000), -0.35), XL)
tN = np.arange(N) / SR
booth = norm2(G.control_hum(DUR + 0.2, ra)[:, :N]) * 0.5 + 0.5 * norm2(np.stack([peq(lp(colored(N, ra, 1.2), 500), 100, 8, 2) for _ in range(2)]))
air = norm2(G.breeze(DUR + 0.2, ra, 0.6, 0.1, 700)[:, :N])
mph = phase(np.full(N, 50.0) * (1 + 0.003 * np.sin(TAU * 0.25 * tN)))
mot = st(norm2(lp(sum(np.sin(k * mph + k) / k for k in range(1, 8)), 400)))
proj = np.zeros((2, N)); i0 = ns(F(644)); i1 = ns(F(888))
fr_r = film_rattle(F(888 - 644), ra)
ramp_ = np.interp(np.arange(i1 - i0) / SR, [0, 0.5, 1.2], [0.3, 0.8, 1.0])
proj[:, i0:i1] = st(fr_r[:i1 - i0] * ramp_) * np.array([[0.8], [1.0]])
inbath = np.interp(FR, [0, 456.9, 457, 887.9, 888], [1, 1, 0, 0, 1])
inbooth = 1 - inbath
pause_lv = np.interp(FR, [457, 590, 594, 640, 646, 888], [1, 1, 0.45, 0.45, 1, 1])
amb = (bath * inbath[None, :] + (0.9 * booth + 0.15 * air + 0.45 * mot) * (inbooth * pause_lv)[None, :] + 0.35 * proj)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the bathroom bed: tiled room tone, a faint slow drip (seeded, sparse), steam hiss, the bulbs' warm 120 Hz hum, distant birds (CIRCULAR 1075 -> 0)")
ev(F(457), "AMB: THE BOOTH: warm machine-room hum + console blips + the porthole's faint air + a low motor hum; hum drops for THE PAUSE (592-643)")
ev(F(644), "AMB: the projector: a steady film-gate clatter (24 fps claw) + fan whirr, 644-888")

# ============================ SFX ============================
# 1 THE HOOK (0-137)
S(squint_creak(r_(), F(12), 45, 95), F(0), 0.06, 0.1, "the suspicious squint 'creak' (0-10; continues the loop's creak)")
S(squint_creak(r_(), 0.22, 70, 140, 0.8), F(34), 0.05, 0.1, "the squint tightens on 'eyes' (34): a tighter squeak-creak")
S(G.sniff(r_(), 1.0), F(41), 0.04, 0, "a sniff (41; filtered noise)")
S(pluck(m2f(84), 0.8, r_(), 0.4, 0.6), F(63), 0.06, 0.25, "'Try it': a cheeky pluck on the point (63)")
S(fades(G.clink(r_(), 4400, 0.15), 0.0003, 0.02), F(73), 0.05, 0.3, "the wink 'tink' (73)")
S(fwip(r_(), 0.1, False), F(86), 0.03, 0, "the crouch 'fwip' (86)")
S(hop_boing(r_(), 250), F(89), 0.07, 0, "the hop BACK: a cartoon 'boing-hop' (89) ...")
S(thup(r_()), F(104), 0.08, 0, "... + the land 'thup' (104)")
for j, fr_ in enumerate((96, 102)):
    S(G.squeak(r_(), 1300 + 200 * j, 1700 + 200 * j, 0.18, 1.0, 40), F(fr_), 0.035, 0.15, "the steam-wipe SQUEAK-squeak on the glass (96, 102)" if j == 0 else None)
S(fades(G.whoosh(0.4, r_(), 0.2, 900, 2600, 0.8, 0.1, 0.8), 0.01, 0.05), F(96), 0.012, 0.15)
SACC1 = [147, 198, 226, 236, 272, 280, 288, 296, 304, 317]
ws = [w["s"] * FPS for w in words]
gap_depth = {}
for k, fr_ in enumerate(SACC1):
    onset_in = any(fr_ - 0.5 <= s_ < fr_ + 3.5 for s_ in ws)
    gap_depth[fr_] = -6.0 if onset_in else -12.0
    D(tik(r_(), 2600 if k % 2 == 0 else 2900), F(fr_), 0.035 if onset_in else 0.05, 0.25 if k % 2 == 0 else -0.25,
      "THE GAP: a crisp 'tik' splice click on every eye snap (147, 198, 226, 236, 272, 280, 288, 296, 304, 317)" if k == 0 else None)
ev(F(147), "THE GAP: music + room tone dip for the 3 gap frames (-12 dB, -6 where a word starts inside) with a tiny pitch wobble, then snap back")
S(huh(r_(), 46, 51, 0.5), F(207), 0.06, -0.15, "the 'huh?' bassoon question (207, no voice)")
S(bwomp(r_(), (46, 40), F(16)), F(319), 0.08, -0.1, "'can't' (317): a deflated trombone-ish 'bwomp' (own bassoon synth)")
for j, fr_ in enumerate((323, 337)): S(steam_whistle(r_(), 0.3, 2200 + 250 * j), F(fr_), 0.03, -0.4 + 0.8 * j, "two kettle-whistle ear-steam puffs (323, 337)" if j == 0 else None)
for j, fr_ in enumerate(range(328, 352, 8)): S(foot_tap(r_()), F(fr_), 0.04, 0.1, "annoyed foot taps (328-344)" if j == 0 else None)
# 2 THE FRIEND (353-456)
S(G.squeak(r_(), 700, 1100, 0.22, 1.0, 28), F(357), 0.03, -0.5, "the friend's curious 'hm?' peek squeak (357, a rubbery squeak)")
S(G.bloop(500, 800, 0.16, 1.0, 0.06, 0.2), F(368), 0.025, -0.5)
for j, fr_ in enumerate((388, 398, 408, 418, 428, 436, 444, 450)):
    S(zip_boing(r_(), 560 if j % 2 == 0 else 470, j % 2 == 0), F(fr_), 0.06, 0.3 if j % 2 == 0 else -0.3,
      "THE ZIP: a springy 'boing' per eye zip, alternating pitch L/R (388, 398, 408, 418, 428, 436, 444, 450)" if j == 0 else None)
    D(tik(r_(), 3400, 0.6), F(fr_), 0.02, 0.3 if j % 2 == 0 else -0.3)
S(snort(r_()), F(412), 0.07, -0.5, "the friend's SNORT (412: a nasal noise blat, no voice)")
S(giggle(r_(), 6, 900), F(426), 0.04, -0.5, "a synth giggle (426-440: bouncy toy-trumpet blips stepping down, no voice) ...")
S(wheeze(r_(), 5, 4.5), F(442), 0.035, -0.5, "... into a laughing wheeze (442-456: squeaky air puffs)")
S(giggle(r_(), 5, 1000, 9.5), F(446), 0.03, -0.5)
# 3 THE BOOTH (457-887)
S(grab(r_()), F(474), 0.05, -0.2, "the operator's grab (474: a cloth 'fwup', no voice)")
S(G.creak(0.4, r_(), 60, 30, G.CHAIN, scale=0.8), F(480), 0.025, -0.15, "the lever strain (480-490)")
S(G.whoosh(F(7), r_(), F(5), 300, 1800, 0.8, 0.02, 0.4), F(488), 0.05, -0.1, "the wind-up whoosh (488-495)")
OFFS = [497, 511, 519, 556, 566, 576, 586]; ONS = [503, 515, 523, 560, 570, 580]
for j, fr_ in enumerate(OFFS):
    (H if j == 0 else S)(switch_off(r_()), F(fr_), 0.30 if j == 0 else 0.13, -0.15,
                         "'off' (497): a big chunky switch CLUNK + the iris shutter 'shk' + the light 'fwmp' down" if j == 0 else
                         ("OFF clunk-shk on every OFF (511, 519; frenzy 556, 566, 576, 586)" if j == 1 else None))
for j, fr_ in enumerate(ONS):
    S(switch_on(r_()), F(fr_), 0.06, -0.1, "ON: a 'click' + the iris open 'shhp' (503, 515, 523; frenzy 560, 570, 580)" if j == 0 else None)
S(ratchet(r_(), F(588 - 552), 14, 2.6), F(552), 0.035, 0.3, "THE FRENZY: a fast accelerating tick frenzy (552-588) ...")
for j, fr_ in enumerate((562, 572, 581)): S(G.flap(r_(), 0.06, 1.0, 2000, 8000), F(fr_), 0.02, 0.4 - 0.4 * j, "... + sweat 'flicks' (562, 572, 581)" if j == 0 else None)
S(fwip(r_(), 0.2, False), F(594), 0.025, -0.2, "the operator collapses over the console (594): a soft slump 'fwip' + thup")
S(thup(r_()), F(600), 0.035, -0.2)
for j, fr_ in enumerate(range(606, 642, 15)): S(breath(r_(), 0.22, 900, 1800, j % 2 == 0, 0.02), F(fr_), 0.016, -0.2, "his soft synth panting, 2 puffs per second (606-640)" if j == 0 else None)
S(knuckle_crack(r_()), F(628), 0.05, 0.3, "the editor's knuckle crack (628)")
S(G.creak(F(6), r_(), 25, 45, G.CHAIN, scale=0.6), F(636), 0.025, 0.3, "a tiny lever creak as he reaches (636-642)")
H(clack(r_()), F(644), 0.32, 0.3, "THE TURN (644): the projector lever CLACK ...")
S(whoomph(r_()), F(644.5), 0.12, 0.2, "... + the lamp 'whoomph' ...")
S(G.whirr(0.9, r_(), 50, 260), F(645), 0.04, 0.3, "... + the reels spin up (645-672)")
S(G.bloop(320, 620, 0.18, 1.0, 0.06, 0.2), F(648), 0.03, -0.3, "the operator's stunned 'oh' (648, a soft bloop)")
S(glass_shimmer(r_(), 0.5), F(652), 0.03, 0, "the next frame 'paints' on: a soft glassy shimmer (652-668)")
S(footsteps(r_(), [662, 670, 678, 686]), F(662), 0.04, 0.2, "the editor's footsteps (662-690)")
S(G.woodblock(r_(), 900, 1.0, 0.15), F(700), 0.05, 0.1, "the tap 'tok' on the black frame (700)")
S(snip(r_()), F(736), 0.08, 0.1, "the scissors SNIP-snip (736, 742) ...")
S(snip(r_()), F(742), 0.06, 0.1)
S(G.page(r_(), 1.0), F(750), 0.04, 0.1, "the slide 'shff' (750-768) ...")
S(G.whoosh(F(16), r_(), F(8), 1500, 4000, 0.7, 0.05, 0.6), F(752), 0.012, 0.1)
S(flutter(r_(), 0.35), F(744), 0.02, -0.1, "the frame's flutter + the bin 'plink' (760)")
S(fades(G.clink(r_(), 2600, 0.2), 0.0003, 0.02), F(760), 0.04, -0.3)
S(tape_rip(r_()), F(764), 0.06, 0.1, "the splice TAPE rip (764) + the press 'thup' (772)")
S(thup(r_()), F(772), 0.06, 0.1)
for k, fr_ in enumerate([460 + 30 * i for i in range(12)] + [862, 882]):
    D(G.clock_tick(rng(7000 + k % 2), tock=k % 2 == 1, g=1.0), F(fr_), 0.016 if fr_ < 797 else 0.03, -0.35,
      "the wall clock's steady soft TICK every 30 frames (460-790), then 862, 882" if k == 0 else None)
S(stretched_tick(r_(), F(861 - 816)), F(816), 0.05, -0.35, "THE FIRST TICK (816): a stretched, slowed 'tiiiiiick' (816-861): pitch sagging, wobbly rubbery tone")
S(huh(r_(), 50, 55, 0.6), F(842), 0.035, 0.2, "the operator's 'huh?' (842, a bassoon scoop, no voice)")
# 4 LIFE (888-929)
S(scrub(r_(), F(902 - 888)), F(888), 0.035, 0, "the toothbrush scrub at 4 Hz (888-901) ...")
S(scrub(r_(), F(930 - 914)), F(914), 0.02, 0)
H(splice_tk(r_()), F(902), 0.30, 0, "902 JUMP-CUT: a film-splice 'tk' ...")
S(tape_stop_noise(r_(), F(5)), F(897), 0.025, 0, "... (after a 5-frame tape-stop growl) ...")
S(G.duck_squeak(r_()), F(903), 0.05, 0.2, "... + a rubber-duck SQUEAK (903)")
H(splice_tk(r_()), F(914), 0.30, 0, "914 JUMP-CUT: 'tk' ...")
S(tape_stop_noise(r_(), F(5)), F(909), 0.025, 0)
S(gargle(r_(), 0.5), F(914.5), 0.05, 0, "... + a gargle 'glglgl' (914-929)")
# 5 THE MEME (930-983)
S(scrub(r_(), F(972 - 930)), F(930), 0.02, 0.1, "the brushing scrub continues under the horror (930-972)")
S(snip(r_()), F(961), 0.07, 0, "'cut' (961): a sharp scissors SNIP ...")
S(flutter(r_(), 0.7), F(963), 0.025, 0.2, "... + a tiny paper flutter for the falling scrap (963-983)")
H(clapper(r_()), F(972), 0.45, 0, "the 'CUT!' clapper SLAP (972, after the word): the music box tape-stops into it")
S(tape_stop_noise(r_(), F(6)), F(966), 0.03, 0)
# 6 FOLLOW + THE LOOP (984-1075)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(985), 0.05, 0.3, "the FOLLOW sign 'bloop' (985) ...")
S(sparkle([89, 93, 96, 101], 0.045, 0.1, 0.15, 0.6), F(988), 0.022, 0.3, "... + sparkle (988-996)")
S(fades(G.clink(r_(), 4800, 0.15), 0.0003, 0.02), F(1014), 0.04, 0.3, "the eye-flick 'tink' (1014)")
S(poof(r_()), F(1040), 0.06, 0.3, "the sign POOF (1040-1046: a soft 'pff' puff)")
S(footsteps(r_(), [1047, 1054, 1061]), F(1047), 0.035, 0, "footsteps up to the glass (1047-1061)")
S(squint_creak(r_(), F(14) + 0.35, 25, 45, 0.8), F(1062), 0.05, 0.1, "THE LOOP: the suspicious squint creak building (1062 -> over the seam into frame 0's creak)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07),
      "k": (make_ir(1.4, 71, pre=0.015, hf=0.7), 0.14)}
BOOTH_IR = (make_ir(1.1, 13, pre=0.015, hf=0.6), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = BOOTH_IR if (k in "sh" and CUTS[i] == 457) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 1075 -> 0: no fade; bath bed circular; the theme's pickup + the squint creak wrap onto frame 0")
# the music's own hard stop on the last OFF (588) for THE PAUSE (a 4 ms gate; the pad blooms again at 644)
gm = np.interp(FR, [0, 588, 588.12, 643.9, 644], [1, 1, 0, 0, 1])
BUS["m"] = BUS["m"] * gm[None, :]
# THE GAP: tape drop-outs (music + ambience) on every shot-1 saccade: -12 dB for 3 frames, 4 ms edges, + a tiny pitch wobble on the music
gdb = np.zeros(N); wob = np.zeros(N)
for fr_, dpt in gap_depth.items():
    a_, b_ = ns(F(fr_)), ns(F(fr_ + 3)); e = ns(0.004)
    seg = np.ones(b_ - a_ + 2 * e); seg[:e] = np.linspace(0, 1, e); seg[-e:] = np.linspace(1, 0, e)
    gdb[a_ - e:b_ + e] = np.minimum(gdb[a_ - e:b_ + e], dpt * seg)
    u = np.linspace(0, 1, b_ - a_ + ns(0.06)); wob[a_:a_ + len(u)] += 0.0012 * np.sin(np.pi * u) ** 2  # up to 1.2 ms of extra delay
gg = 10 ** (gdb / 20)
idx = np.arange(N) - wob * SR
for c in range(2): BUS["m"][c] = np.interp(idx, np.arange(N), BUS["m"][c])
BUS["m"] *= gg[None, :]; BUS["a"] *= gg[None, :]

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -23.5)); SFX_T = float(os.environ.get("SFX_T", -23.5))
HIT_REL = float(os.environ.get("HIT_REL", -3.0)); AMB_T = float(os.environ.get("AMB_T", -34.0))
MEME_REL = float(os.environ.get("MEME_REL", -0.5))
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
mh0 = momentary(BUS["h"], 0.1)
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0.max())) / 20)
mk0 = momentary(BUS["k"], 0.1)   # the meme sting: its peak = the voice's max momentary + MEME_REL dB
meme = BUS["k"] * 10 ** ((float(mv0.max()) + MEME_REL - float(mk0[int(F(930) / 0.1):int(F(984) / 0.1)].max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(meme * 10 ** ((-3.0 * duck) / 20), 5.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
m = m + mk
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 138, "HOOK"), (138, 353, "TEST"), (353, 457, "FRIEND"), (457, 592, "SWITCH"), (594, 642, "PAUSE"), (644, 797, "TURN"),
                     (797, 888, "CLOCK"), (888, 930, "LIFE"), (930, 984, "MEME"), (984, 1076, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); mkm = momentary(mk * g_, 0.1)
for lab_, a_, b_ in (("OFF 497", 497, 503), ("CLACK 644", 644, 652), ("TK 902", 902, 906), ("TK 914", 914, 918), ("CLAPPER 972", 972, 980)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1))
    print(lab_, "hit momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for lab_, a_, b_ in (("MEME 930-945", 930, 945), ("DUN 946-956", 946, 956), ("CUT 961-971", 961, 971), ("STING 972-984", 972, 984)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1))
    print(lab_, "meme momentary", round(float(mkm[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
