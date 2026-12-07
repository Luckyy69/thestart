# Sound for "Trapdoor Throat" (SwallowShort), Bean Stories: 34.6667 s (1040 frames @ 30 fps), 48 kHz stereo, N = 1664000.
# Adapted from hum-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# The gulps, breaths, "hmph", "haaah" are synth (damped sines, filtered noise, a glottal-ish saw through a nasal resonance), never a
# voice and never a recorded swallow. All melodies are original.
# Cues keyed off /home/user/lookmatch/SWALLOW_BRIEF.md (AUDIO) + story.ts (GLUG_P 13, LAMP_P 16) + ../voice/words.json.
# THE CONCEPT: A LEVEL-CROSSING MARCH. (1) THE CROSSING BELL: an own 2-tone "ding-ding", a tone per lamp flip every 8 frames
# (= lampAt); (2) an own bouncy oom-pah / pizzicato picnic march in F (beat = 16 frames = the lamp period, "pah" on the 8-frame
# offbeat) that turns into a music-box lullaby after THE TURN.
# Hard cuts (277, 568, 660, 884, 954) = per-section buffers with 4 ms ramps; 100 is seamless; the push whoosh 260-280 and the milk
# gulp 648-663 ride ungated ACROSS 277 / 660.
# THE LOOP: the glug cycle (period 13, 1040 = 80 x 13) and the bell (period 16, 1040 = 65 x 16) are pure functions of the global
# frame; the last section's tail wraps onto the start (the bell's frame-0 ding IS the tail's 1040 ding); the picnic bed is circular;
# every ducker / limiter runs circularly; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, reson, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, widen, limiter)
from instruments import (m2f, glock, pluck, pad, brass, celesta, musicbox, sub_bass, snare)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1040
DUR = TOTAL / FPS; N = 1664000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 34.6667) < 1e-3 and TOTAL * SR // FPS == N == 1664000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261207 + 77)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 277, 568, 660, 884, 954, 1040]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a")  # music, sfx (room), sfx dry, the hits (SLAM + PEAK), ambience
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
POST = []  # ungated (across a cut): (kind, stereo, t)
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
def H(x, t, g=1.0, p=0.0, name=None):
    if t * FPS >= 953.5: return  # the peak vamp is CUT DEAD at 954 (nothing of it starts in FOLLOW)
    put("h", x, t, g, p, ("HIT: " + name) if name else None)
def A(x, t, g=1.0, p=0.0, name=None): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False)
def X(kind, x, t, g=1.0, p=0.0, name=None):  # ungated across a cut
    x = nrm(np.asarray(x, float)); x = pan(x, p) if x.ndim == 1 else x
    POST.append((kind, x * g, t))
    if name: EV.append((t, name))
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]

# ============================ KIT (own synthesis) ============================
def glunk(r, f0=180.0, f1=90.0, d=0.08, k=1.0, click=1.0, bub=1.0, stop=None):
    """THE GULP 'glunk': a low resonant pitched drop (a damped driven sine f0 -> f1 over d through a ~300-600 Hz band + some direct
    low) + a soft wet click (10 ms filtered noise) + a tiny bubble blip (600 -> 1200 Hz chirp, 25 ms). k scales pitch (baby = 2)."""
    L = d + 0.12; n = ns(L); t = np.arange(n) / SR
    f = k * (f1 + (f0 - f1) * np.exp(-t / (d * 0.45)))
    ph = phase(f)
    env = (1 - np.exp(-t / 0.003)) * np.exp(-t / (d * 0.55))
    src = np.tanh(2.2 * np.sin(ph)) * env
    body = 1.3 * bp(src, 300 * k ** 0.7, 600 * k ** 0.7, 2) + 0.55 * lp(src, 260 * k)
    body = reson(body, 420 * k ** 0.7, 3) * 0.4 + body
    nc = ns(0.01); cl = np.zeros(n)
    cl[:nc] = bp(r.standard_normal(nc), 900 * k ** 0.5, 3500 * k ** 0.5, 1) * np.exp(-np.arange(nc) / SR / 0.0025)
    nb = ns(0.025); tb = np.arange(nb) / SR; bl = np.zeros(n); o = ns(d * 0.7)
    bl[o:o + nb] = np.sin(phase(np.geomspace(600 * k, 1200 * k, nb))) * np.sin(np.pi * tb / 0.025) ** 2
    y = nrm(body) + 0.35 * click * nrm(cl) + 0.18 * bub * bl
    if stop is not None:  # stops halfway (the stuck swallow): a 6 ms ramp to nothing
        m = ns(stop); y[m:] = 0; y[max(0, m - ns(0.006)):m] *= np.linspace(1, 0, min(m, ns(0.006)))
    return fades(y, 0.0005, 0.03)
def big_gulp(r):
    """THE BIG SWALLOW: a deeper, longer GULP (150 ms, a bigger drop) + a 'thoomp'"""
    y = add(nrm(glunk(r, 160, 55, 0.15, 1.0, 1.0, 1.2)), 0.7 * nrm(thump(r, 110, 42, 1.0, 0.35, 0.09)))
    return fades(np.tanh(1.3 * nrm(y)), 0.0005, 0.05)
def nervous_gulp(r):
    """a small cartoon 'gulp' pitch drop (a tone dropping 520 -> 210) + a glunk"""
    tl = tt(0.16); tn = np.sin(phase(np.geomspace(520, 210, len(tl)))) * np.sin(np.pi * tl / 0.16) ** 0.8
    return fades(add(0.5 * lp(tn, 2500), at(nrm(glunk(r, 200, 100, 0.07)), 0.08)), 0.002, 0.03)
def suck(r, k=2.0):
    """the baby's tiny suck: a teat 'squeak' + a high quick glunk"""
    sq = G.squeak(r, 1500, 1900, 0.06, 1.0, 37)
    return fades(add(0.4 * nrm(sq), at(nrm(glunk(r, 190, 95, 0.05, k, 0.6, 0.8)), 0.03)), 0.002, 0.02)
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06, dec=None, cut=None):
    """a synth breath: filtered noise, the band sweeping lo -> hi (inhale) or hi -> lo (exhale); cut = stops dead (s)"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * (np.exp(-t / dec) if dec else np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5)
    y = nrm(z) * env
    if cut is not None:
        m = ns(cut); y[m:] = 0; y[max(0, m - ns(0.004)):m] *= np.linspace(1, 0, min(m, ns(0.004)))
    return fades(y, 0.003, 0.02)
def hk(r):
    """the breath stopping dead: a tiny glottal 'hk' (a noisy click through two resonances)"""
    n = ns(0.06); t = np.arange(n) / SR
    y = bp(r.standard_normal(n), 600, 3000, 1) * np.exp(-t / 0.012) * (1 - np.exp(-t / 0.001))
    y = peq(peq(y, 800, 10, 3), 1600, 8, 3) + 0.4 * np.sin(phase(np.full(n, 240.0))) * np.exp(-t / 0.01)
    return fades(nrm(y), 0.0005, 0.015)
def pah(r):
    """'PAH': a lip-pop click + a breathy synth puff falling"""
    return fades(add(0.5 * nrm(hp(r.standard_normal(ns(0.012)), 1500) * np.exp(-tt(0.012) / 0.0015)), nrm(breath(r, 0.42, 400, 2600, False, 0.006, 0.15))), 0.0005, 0.05)
def nasal_tone(f0, amp, r):
    """a synth glottal saw through a nasal resonance (not a voice): for the jealous 'hmph'"""
    n = len(f0); ph = phase(f0); src = np.zeros(n)
    for k in range(1, 30): src += np.sin(k * ph + 0.25 * k) / k ** 1.15
    y = peq(peq(src, 270, 14, 1.8), 1000, -22, 1.3); y = lp(y, 2500, 2)
    return nrm(y) * amp
def hmph(r):
    d = 0.32; n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.06, d], [190, 210, 150])
    tone = nasal_tone(f0, np.interp(t, [0, 0.015, 0.1, d], [0, 1, 0.7, 0]), r)
    puff = breath(r, 0.25, 600, 3500, False, 0.004, 0.06)
    return fades(add(0.9 * tone, 0.6 * nrm(puff)), 0.002, 0.04)
def bell_tone(r, hi=True, d=0.9):
    """THE CROSSING BELL (own, generic): one of two bell tones (two partial sets), struck by a tiny hammer click"""
    f = 1245.0 if hi else 1047.0
    y = modal(d, [(f, 1.0, 0.35), (f * 2.42, 0.35, 0.14), (f * 3.97, 0.12, 0.06), (f * 0.5, 0.18, 0.4)], r)
    y = add(y, 0.25 * hp(r.standard_normal(ns(0.004)), 3000))
    return fades(nrm(y), 0.0003, 0.08)
def bonk(r, f=230):
    y = add(nrm(G.knock(r, 1.0)), 0.9 * nrm(G.bloop(f * 2.2, f, 0.18, 1.0, 0.05, 0.3)), 0.5 * nrm(modal(0.3, [(f * 3.1, 1.0, 0.06), (f * 5.3, 0.5, 0.03)], r)))
    return fades(np.tanh(1.3 * nrm(y)), 0.0004, 0.05)
def chalk_tok(r):
    return fades(add(nrm(G.woodblock(r, 620, 1.0, 0.12)), 0.25 * nrm(bp(r.standard_normal(ns(0.06)), 2000, 8000, 1) * np.exp(-tt(0.06) / 0.015))), 0.0005, 0.02)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 * (1 - 0.1 * i))
    return sh
def ratchet(r, d=0.17, rate=60):
    y = np.zeros(ns(d + 0.06)); tm = 0.0
    while tm < d: G._place_mono(y, G.timer_tick(r, float(r.uniform(0.5, 1.0))), tm); tm += 1 / rate
    return fades(y, 0.001, 0.02)
def squonk(r, f=260):
    y = add(nrm(G.squeak(r, f * 1.4, f, 0.11, 1.0, 19)), 0.7 * nrm(G.bloop(f * 0.6, f * 0.4, 0.12, 1.0, 0.04, 0.3)))
    return fades(lp(y, 3500), 0.002, 0.03)
def wheee_slide(r, d, pts):
    """a 'wheee' slide (a synth slide-whistle, NOT a voice)"""
    return fades(nrm(lp(G.slide_whistle(r, pts, d), 5000)), 0.01, 0.05)
def sloop(r, d):
    """the blob sliding down: a slow wet descending gurgle"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, d], [420, 160]) * (1 + 0.06 * smooth_noise(n, r, 4))
    tone = np.sin(phase(f)) * (0.5 + 0.5 * smooth_noise(n, r, 3) ** 2)
    wet = fit(G.bubbles(d, r, 18, 250, 900, (0.01, 0.03), rise=(2, 6)), n)
    env = np.clip(t / 0.15, 0, 1) * np.clip((d - t) / 0.2, 0, 1)
    return fades((0.5 * lp(tone, 900) + nrm(wet)) * env, 0.01, 0.05)
def creak_up(r, d=0.2): return G.creak(d, r, 70, 120, G.WOOD, [(0, 0), (0.3, 1), (1, 0)], 0.15, 0.03)
def trap_slam(r):
    """THE SLAM: a heavy wooden 'KA-THUNK' (two wood hits 25 ms apart) + a short low boom + a rattling hinge + dust hiss"""
    d = 1.6; n = ns(d); t = np.arange(n) / SR
    ka = add(nrm(G.knock(r, 1.0)), 0.7 * nrm(G.woodblock(r, 380, 1.0, 0.2)), 0.6 * nrm(bp(r.standard_normal(ns(0.05)), 800, 6000, 1) * np.exp(-tt(0.05) / 0.008)))
    th = add(nrm(thump(r, 150, 48, 1.0, 0.5, 0.11)), 0.6 * nrm(G.knock(r, 1.0)), 0.5 * nrm(G.woodblock(r, 240, 1.0, 0.25)))
    boom = np.sin(phase(np.geomspace(75, 34, n))) * np.exp(-t / 0.35) * (1 - np.exp(-t / 0.006))
    rat = G.rattle(0.55, r, 55, np.exp(-np.linspace(0, 5, ns(0.55))), heavy=True)
    dust = bp(colored(n, r, 0.3), 2500, 9000, 1) * np.clip((t - 0.03) / 0.05, 0, 1) * np.exp(-t / 0.45)
    y = np.zeros(n)
    G._place_mono(y, 0.8 * nrm(ka), 0.0); G._place_mono(y, 1.0 * nrm(th), 0.025)
    y += 0.9 * boom; G._place_mono(y, 0.22 * nrm(rat), 0.06); y += 0.12 * nrm(dust)
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.2)
def fwump(r):
    """the curtain FLING: a heavy cloth 'FWUMP' (a low cloth whoosh + a soft thud) + curtain rings rattling along a rod"""
    d = 0.9; n = ns(d); t = np.arange(n) / SR
    wh = G.whoosh(0.5, r, 0.16, 180, 1400, 0.9, 0.12, 0.25)
    cloth = bp(colored(n, r, 0.5), 300, 5000, 1) * np.exp(-((t - 0.12) / 0.09) ** 2) * (0.7 + 0.3 * smooth_noise(n, r, 30))
    th = thump(r, 120, 55, 1.0, 0.4, 0.09)
    rings = G.rattle(0.45, r, 45, np.interp(np.linspace(0, 1, ns(0.45)), [0, 0.1, 1], [0.3, 1, 0]), heavy=False)
    y = add(nrm(wh), 0.7 * nrm(cloth), at(0.8 * nrm(th), 0.1), at(0.28 * nrm(rings), 0.05))
    return fades(nrm(y), 0.003, 0.08)
def shimmer(d, r, rise=0.4):
    """THE SUN POURING IN: a warm rising choir-like pad swell (own synth: detuned pads + glassy tremolo partials), F major"""
    p = pad([m2f(m) for m in (53, 57, 60, 65, 69)], d, 0.8, r, rise, 0.7, 2400, 9)
    n = p.shape[1]; T = np.arange(n) / SR
    gl = sum(np.sin(TAU * m2f(m) * T + r.uniform(0, TAU)) for m in (81, 84, 89)) * (0.6 + 0.4 * np.sin(TAU * 7 * T)) * 0.15
    gl = gl * np.clip(T / rise, 0, 1) ** 2 * np.exp(-np.maximum(T - rise, 0) / 0.8)
    return p + np.stack([gl, np.roll(gl, 200)])
def gurgle_rise(r, d):
    """the milk pour: a bubbly rising gurgle"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    w = fit(G.bubbles(d, r, 30 + 90 * u, 300, 1400, (0.006, 0.02), rise=(5, 14)), n)
    wb = fit(G.bubbles(d, r, 10 + 30 * u, 700, 2600, (0.004, 0.012), rise=(8, 20)), n)
    flow = bp(colored(n, r, 0.8), 300, 2500, 1) * (0.3 + 0.7 * u)
    return fades((nrm(w) + 0.5 * nrm(wb) + 0.15 * nrm(flow)) * np.clip(t / 0.1, 0, 1), 0.01, 0.08)
def quack(r):
    """a tiny synth 'quack' (a buzzy nasal tone, falling)"""
    d = 0.14; n = ns(d); t = np.arange(n) / SR
    ph = phase(np.interp(t, [0, d], [620, 480]))
    y = peq(bp(np.tanh(3 * np.sin(ph)) + 0.4 * np.sin(2 * ph), 500, 3500, 1), 1300, 9, 2)
    return fades(nrm(y) * np.sin(np.pi * t / d) ** 0.4, 0.002, 0.02)
def buzz(r, d=0.14):
    """the spinner pops to X: a 'bzzt' (a 110 Hz square buzz, band-limited)"""
    t = tt(d); y = np.sign(np.sin(phase(np.full(len(t), 110.0)))) * (0.8 + 0.2 * np.sin(TAU * 31 * t))
    return fades(nrm(bp(y, 300, 3500, 2)), 0.002, 0.02)
def buffer_blip(r, f):
    t = tt(0.07); y = np.sin(phase(np.full(len(t), f))) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002))
    return fades(lp(y, 2000), 0.001, 0.015)
def strain_whine(r, d):
    """a rising comic strain whine (a thin bowed-ish tone creeping up, tremble growing)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 1], [520, 860]) * (1 + (0.004 + 0.02 * u) * np.sin(TAU * 9 * t)) * (1 + 0.003 * smooth_noise(n, r, 12))
    ph = phase(f); y = np.sin(ph) + 0.3 * np.sin(2 * ph + 0.5) + 0.12 * np.sin(3 * ph)
    return fades(bp(y, 400, 3000, 1) * u ** 1.3, 0.05, 0.03)

# ============================ MUSIC (own march, F major, beat = 16 frames, bar = 64 frames; global grid from frame 0) ============
CH = {"F": (41, [65, 69, 72]), "Bb": (46, [65, 70, 74]), "C7": (36, [64, 67, 70])}
PROG = ["F", "Bb", "F", "C7"]
TUNE = [(0, 72, 16), (16, 69, 8), (24, 72, 8), (32, 77, 16), (48, 76, 8), (56, 74, 8),
        (64, 74, 16), (80, 70, 8), (88, 74, 8), (96, 72, 24), (120, 70, 8),
        (128, 69, 8), (136, 70, 8), (144, 72, 16), (160, 69, 8), (168, 65, 8), (176, 67, 8), (184, 69, 8),
        (192, 67, 16), (208, 64, 8), (216, 67, 8), (224, 65, 32)]  # own 4-bar picnic tune
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def march(f0, f1, vol=1.0, fade=None, tune=True, rail=False):
    """the oom-pah picnic march: tuba oom on the beats (root / fifth), pizz 'pah' chords on the offbeats, woodblock tick-tock,
    glock + pizz tune. rail: the 'railway' variation (woodblock eighths 'chuff' + hat, the tune on a soft muted horn)"""
    for fr_ in range(int(np.ceil(f0 / 8)) * 8, f1, 8):
        k = fr_ // 64; bm, ch = CH[PROG[k % 4]]; b = (fr_ % 64) // 8; v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        if b % 2 == 0:
            m = bm + (0 if b in (0, 4) else 7)
            M(pan(brass(m2f(m), 0.2, 0.7, r_(), "tuba", rel=0.08), -0.15), F(fr_), 0.20 * v)
            M(pan(G.woodblock(r_(), 1250 if b in (0, 4) else 950, 1.0, 0.08), 0.45), F(fr_), 0.05 * v)
        else:
            for j, mm in enumerate(ch): M(pan(pluck(m2f(mm), 0.6, r_(), 0.3, 0.45, 0.2), 0.3 - 0.15 * j), F(fr_) + 0.004 * j, 0.055 * v)
        if rail:
            M(pan(G.hat(r_(), 1.0, 0.05, 0.01), 0.5), F(fr_ + 4), 0.02 * v)
            M(pan(G.woodblock(r_(), 2100, 1.0, 0.05), -0.4), F(fr_ + 4), 0.018 * v)
    if tune:
        for c in range(int(f0 // 256) - 1, int(f1 // 256) + 1):
            for o, m, dl in TUNE:
                fr_ = 256 * c + o
                if f0 - 0.01 <= fr_ < f1:
                    v = lvl(fr_, vol, fade)
                    if v <= 0.01: continue
                    if rail: M(pan(brass(m2f(m), F(dl) * 0.8, 0.5, r_(), "soft", rel=0.06), 0.15), F(fr_), 0.06 * v)
                    else:
                        M(pan(glock(m2f(m + 12), 0.55, r_(), 0.8), 0.15), F(fr_), 0.07 * v)
                        M(pan(pluck(m2f(m), 0.7, r_(), 0.5, 0.6, 0.2), -0.1), F(fr_) + 0.003, 0.07 * v)
def lullaby(f0, f1, vol=1.0, fade=None, glk=False):
    """THE LULLABY: the march tune on a music box + celesta (quarters only), soft pad chords per bar, a soft pizz bass on 1"""
    for fb in range(int(np.floor(f0 / 64)) * 64, f1, 64):
        k = fb // 64; bm, ch = CH[PROG[k % 4]]
        a = max(fb, f0); b_ = min(fb + 64, f1)
        if b_ - a < 6: continue
        p = pad([m2f(m - 12) for m in ch] + [m2f(bm + 12)], F(b_ - a) + 0.1, 0.5, r_(), 0.25, 0.5, 1100, 6)
        M(p, F(a), 0.05 * lvl(a, vol, fade))
        if f0 <= fb < f1: M(pan(pluck(m2f(bm), 0.6, r_(), 0.9, 0.3, 0.25), -0.2), F(fb), 0.10 * lvl(fb, vol, fade))
    for c in range(int(f0 // 256) - 1, int(f1 // 256) + 1):
        for o, m, dl in TUNE:
            fr_ = 256 * c + o
            if f0 - 0.01 <= fr_ < f1 and (o % 16 == 0 or dl >= 16):
                v = lvl(fr_, vol, fade)
                M(pan(musicbox(m2f(m + 12), 0.5, r_(), 1.4), 0.2), F(fr_), 0.06 * v)
                M(pan(celesta(m2f(m), 0.45, r_(), 1.2), -0.2), F(fr_) + 0.004, 0.035 * v)
                if glk: M(pan(glock(m2f(m + 24), 0.3, r_(), 0.6), 0.4), F(fr_) + 0.006, 0.02 * v)

march(52, 122, 0.8, fade=([52, 64, 100, 112, 122], [0.15, 0.7, 0.8, 0.35, 0.0]))
ev(F(52), "MUSIC: the oom-pah picnic march enters low (52: tuba oom + pizz pah + woodblock tick-tock + glock/pizz tune), drops out by 122")
ev(F(126), "PAUSE 1 (126-156): NO music, NO sfx except the squirrel nom-gulp (140): room tone + faint breeze + far birds")
ev(F(184), "PAUSE 2 (184-214): NO music: room tone + the soft buffering tick-loop only")
march(256, 268, 0.75, fade=([256, 262, 268], [0.9, 0.8, 0.0]), tune=False)
M(pan(glock(m2f(84), 0.6, r_(), 0.8), 0.1), F(256), 0.06, 0, "the march returns briefly (256-266: oom-pah + a glock 'ta!')")
march(360, 455, 0.75, fade=([360, 372, 440, 455], [0.4, 0.8, 0.9, 0.9]), rail=True)
ev(F(360), "MUSIC: the march's 'railway' variation (360-455: woodblock chuff eighths + hat, the tune on a soft muted horn) ... CUT DEAD by THE SLAM (455)")
M(shimmer(F(592) - F(571), r_(), 0.45), F(572), 0.10, 0, "THE SUN POURING IN: a warm rising choir-like pad shimmer (own synth, 572-586, ringing out)")
lullaby(580, 660, 1.4, fade=([580, 592, 660], [0.3, 1.0, 1.0]))
ev(F(580), "MUSIC: the music-box LULLABY version of the march (celesta + music box + soft pads) under 'the weird part' (580-660)")
lullaby(660, 884, 1.5, fade=([660, 820, 884], [1.0, 1.0, 0.9]), glk=True)
ev(F(660), "MUSIC: the lullaby river (660-884: music box + celesta + glock sprinkles, soft pads)")
march(954, 1030, 0.85, fade=([954, 1000, 1020, 1030], [1.0, 0.9, 0.45, 0.0]))
ev(F(954), "MUSIC: FOLLOW: the march's warm reprise (954-1030), thinning so the bell + glugs carry into frame 0")

# ============================ THE PEAK (884-954): own smug bass + funk-guitar-style synth vamp, 2 bars at 100 bpm ============
P0 = F(886); SX = 0.075  # a 16th
BASS = [(0, 40, 3), (3, 52, 1), (4, 40, 2), (7, 43, 1), (8, 45, 2), (10, 45, 1), (11, 47, 1), (12, 43, 2), (14, 38, 1), (15, 39, 1)]
BASS2 = BASS[:8] + [(12, 47, 1), (13, 45, 1), (14, 43, 1), (15, 39, 1)]
GTR = [2, 6, 10, 13, 14]
def chop(r, ch, d=0.07):
    y = np.zeros(ns(d + 0.05))
    for j, m in enumerate(ch): G._place_mono(y, pluck(m2f(m), 0.9, r, d + 0.04, 0.9, 0.11), 0.003 * j)
    y = fades(y[:ns(d + 0.04)], 0.001, 0.02); return peq(bp(y, 400, 5000, 1), 1400, 8, 1.5)
for bar, pat in enumerate((BASS, BASS2)):
    b0 = P0 + bar * 16 * SX
    for s_, m, l in pat:
        H(pan(add(nrm(sub_bass(m2f(m), l * SX * 0.85, 0.9, 0.03)), 0.4 * nrm(pluck(m2f(m), 0.8, r_(), l * SX + 0.05, 0.6, 0.2))), -0.05), b0 + s_ * SX, 0.55,
          0, "the smug little bass vamp (own, 2 bars in E, 886-954)" if (bar, s_) == (0, 0) else None)
    for s_ in GTR:
        H(chop(r_(), [56, 62, 66, 71]), b0 + s_ * SX, 0.30, 0.35, "the funk-guitar-style synth chops (offbeat 16ths)" if (bar, s_) == (0, 2) else None)
    for s_ in (0, 8): H(pan(G.bassdrum(r_(), 1.0), 0), b0 + s_ * SX, 0.5)
    for s_ in (4, 12): H(pan(snare(0.6, r_(), 0.2), 0.05), b0 + s_ * SX, 0.22)
    for s_ in (0, 4, 8, 12):
        H(pan(suck(r_()), -0.3), b0 + (s_ + 2) * SX, 0.22, 0, "the baby's sucks + nose puffs IN RHYTHM" if (bar, s_) == (0, 0) else None)
        H(pan(breath(r_(), 0.12, 1200, 4000, False, 0.006, 0.04), -0.3), b0 + (s_ + 3) * SX, 0.10)
H(widen(nrm(thump(r_(), 140, 42, 1.0, 0.4, 0.1)), r_(), 9, 0.3), F(884), 0.75, 0, "HARD CUT THE PEAK (884): everything cuts dead -> a punchy low 'bwomp' on the flash")
H(widen(nrm(G.shing(r_())), r_(), 9, 0.5), F(888), 0.55, 0, "a cool sunglasses 'SHING' glint (888-896)")
H(pan(G.boing(r_(), 190, 0.6), 0.2), F(906), 0.6, 0, "a 'boing' on the flex bump (906)")
H(pan(G.slide_whistle(r_(), [(0, 1900), (0.04, 1950), (0.2, 520)], 0.22), 0.1), F(926), 0.45, 0, "a slide whistle DOWN on the shades slide (926-932); CUT DEAD at 954")

# ============================ THE GLUG CYCLE + THE CROSSING BELL (pure functions of the global frame: THE LOOP) ============
def glug_at(fr_, g=1.0, p=0.1):
    """one glunk of the happy glug cycle (period 13: frames 6.5 + 13k)"""
    S(glunk(r_(), 185, 95, 0.075), F(fr_), 0.20 * g, p)
for fr_ in [6.5 + 13 * k for k in range(80)]:
    if fr_ < 28 or 1030 <= fr_ < 1040: glug_at(fr_)
ev(0.0, "THE GLUG CYCLE on from frame 0 (glunks every 13 frames at 6.5 + 13k: 6.5, 19.5 ... 1036.5; already sounding = THE LOOP's landing)")
def ding_at(fr_, g=1.0, p=-0.15):
    """the crossing bell: a tone per lamp flip (every 8 frames); hi tone on the even flips (lampAt)"""
    S(bell_tone(r_(), (int(round(fr_)) // 8) % 2 == 0), F(fr_), 0.13 * g, p)
for fr_ in (8, 16, 24): ding_at(fr_, 1.0 - 0.1 * (fr_ // 8))
ev(0.0, "THE CROSSING BELL 'ding-ding' (own 2-tone, a tone per lamp flip: 0 = the loop tail's ding, 8, 16, 24)")
for fr_ in range(416, 540, 8): ding_at(fr_, 0.85 + 0.15 * (fr_ > 455), 0.2)
ev(F(416), "THE CROSSING BELL ding-ding in the throat (410-540, a tone every 8 frames); stops at 540")
for fr_, g in ((1024, 0.45), (1032, 0.8), (1040, 1.0)): ding_at(fr_, g)
ev(F(1024), "THE LOOP: the bell ding-ding (1024 soft, 1032, 1040 == frame 0) + the glug cycle (1036.5 -> 6.5, 19.5)")

# ============================ SFX ============================
# A THE HOOK (0-100)
S(bonk(r_(), 260), F(18), 0.16, 0.25, "the air bean's BONK (18: a soft rubbery bonk) ...")
S(sparkle([96, 100, 103, 108], 0.04, 0.0, 0.15, 0.5, 0.6), F(19), 0.05, 0.2, "... + stars tinkle (19)")
D(big_gulp(r_()), F(28), 0.40, 0.05, "THE BIG SWALLOW (28: a deep 150 ms GULP + 'thoomp')")
S(bell_tone(r_(), True, 0.8), F(33), 0.10, -0.3, "the barrier lifts: 'ding' (33) ...")
S(ratchet(r_(), 0.16), F(33), 0.06, -0.3, "... + a ratchet (33-38)")
S(G.whoosh(F(45) - F(37), r_(), F(41) - F(37), 300, 2600, 0.8, 0.07, 0.3), F(37), 0.10, 0.3, "the air rush 'fwoosh' into the nose (37-44)")
D(breath(r_(), 0.42, 500, 2600, True, 0.04, None), F(40), 0.24, 0.0, "BEAN's 'HAAH' gasp (40-52: a synth inhale, filtered noise sweeping up)")
S(G.boing(r_(), 520, 0.25), F(46), 0.07, -0.3, "the crossing folds away: a springy 'thwip' (46)")
S(G.whoosh(F(64) - F(44), r_(), F(54) - F(44), 250, 1500, 0.8, 0.12, 0.1), F(44), 0.06, -0.2, "the glide whoosh (44-64)")
S(add(nrm(G.boink(r_(), 440, 1.0)), 0.6 * nrm(pluck(m2f(84), 0.8, r_(), 0.35, 0.7, 0.12))), F(72), 0.10, 0.2, "the point 'you!' pluck (72)")
# B TRY IT (100-277)
S(chalk_tok(r_()), F(102), 0.11, 0.35, "the slate 'tok' (102)")
S(G.bubbles(0.25, r_(), 60, 500, 1500, (0.005, 0.015), rise=(6, 14)), F(104), 0.06, 0.1, "the sip: a tiny slurp-bubble (104)")
S(glunk(r_(), 180, 90, 0.09, 1.0, 1.0, 0.0, stop=0.045), F(108), 0.18, 0.05, "THE STUCK SWALLOW (108): one glunk that stops halfway")
n_ = ns(F(250) - F(110)); T_ = 110 + np.arange(n_) / SR * FPS
hold = lp(np.sin(phase(110 * (1 + 0.003 * smooth_noise(n_, r_(), 2)))) + 0.2 * np.sin(phase(np.full(n_, 220.0))), 400)
hold *= np.interp(T_, [110, 118, 126, 130, 154, 160, 182, 188, 212, 220, 246, 250], [0, 1, 1, 0.12, 0.12, 1, 1, 0.12, 0.12, 1, 1, 0])
S(fades(hold, 0.02, 0.02), F(110), 0.035, 0, "... a held low tense hum-tone under the hold (110 Hz filtered sine, very quiet; lower still in the pauses)")
S(add(nrm(G.chomp(r_())), at(0.7 * nrm(glunk(r_(), 380, 200, 0.04, 1.0, 0.5)), 0.12)), F(140), 0.02, -0.45, "PAUSE 1: the squirrel's tiny nom-gulp (140)")
S(G.boing(r_(), 330, 0.4), F(160), 0.09, -0.3, "the crossing pops out: 'sproing' (160)")
fi = breath(r_(), 0.6, 450, 2200, True, 0.08, None, cut=F(172) - F(160))
D(add(fi, at(0.6 * nrm(hk(r_())), F(172) - F(160))), F(160), 0.20, 0, "the failed inhale (160-172) that STOPS dead with a little 'hk' (172)")
S(bell_tone(r_(), True, 0.6), F(166), 0.10, -0.3, "the barrier drops 'ding-ding' (166, 170)")
S(bell_tone(r_(), False, 0.6), F(170), 0.10, -0.3)
S(bonk(r_(), 240), F(172), 0.14, -0.2, "BONK (172) ...")
S(G.boink(r_(), 520), F(172) + 0.03, 0.08, 0.2, "... + the eyes pop 'boink' (172)")
for k, fr_ in enumerate(range(186, 214, 10)):
    S(add(buffer_blip(r_(), 1320), at(0.8 * buffer_blip(r_(), 990), 0.09)), F(fr_), 0.016, 0.15,
      "PAUSE 2: the soft 'buffering' tick-loop (a gentle 2-note filtered blip every 10 frames, 186-206)" if k == 0 else None)
S(strain_whine(r_(), F(246) - F(214)), F(214), 0.045, 0.1, "a rising comic strain whine (214-246: only grows, low)")
S(buzz(r_()), F(250), 0.07, 0.25, "the spinner pops to X: 'bzzt' (250)")
D(pah(r_()), F(250), 0.20, 0, "'PAH' (250) ...")
D(glunk(r_(), 175, 85, 0.1), F(252), 0.26, 0.05, "... + THE FINAL GULP (252), released")
S(bell_tone(r_(), True, 0.7), F(256), 0.08, -0.3, "the barrier lifts 'ding' (256) ...")
S(G.whoosh(F(265) - F(256), r_(), F(260) - F(256), 300, 2400, 0.8, 0.06, 0.3), F(256), 0.07, 0.3, "... the air rushes in (256-264)")
S(nervous_gulp(r_()), F(266), 0.16, 0.0, "THE NERVOUS GULP (266: a small cartoon 'gulp' pitch drop)")
X("s", G.whoosh(F(281) - F(260), r_(), F(276) - F(260), 220, 2400, 0.8, 0.06, 0.3), F(260), 0.10, 0, "the push whoosh (260-280) carried ACROSS the match cut 277 (ungated)")
X("s", glunk(r_(), 170, 85, 0.08), F(278), 0.15, 0, "the gulp 'glunk' lands across the cut (278-282)")
# C THE THROAT (277-568)
S(G.bloop(220, 700, 0.2, 1.0, 0.07, 0.25), F(277), 0.20, 0, "HARD CUT 277 (match): the blob 'bloop'")
tp_ = np.zeros((2, ns(F(455) - F(280)))); tm = 0.0; k = 0; rr = r_()
while tm < F(454) - F(280):
    place(tp_, pan(G.tick(rr, 2400 + 500 * (k % 2), 0.0018, 1.0), 0.3 * (1 if k % 2 else -1)), tm, float(rr.uniform(0.6, 1.0))); tm += F(4); k += 1
S(tp_, F(280), 0.05, 0, "the air beans' marching 'tip-tip' feet (280-455, stop dead at the slam)")
S(G.woodblock(r_(), 900, 1.0, 0.12), F(301), 0.10, -0.3, "the AIR sign pops: woodblock 'tok' (301)")
S(G.woodblock(r_(), 760, 1.0, 0.12), F(324), 0.10, 0.3, "the FOOD sign pops: woodblock 'tok' (324)")
S(wheee_slide(r_(), F(350) - F(328), [(0, 700), (0.25, 1500), (0.5, 1100), (0.73, 600)]), F(328), 0.05, 0.3, "the crumb's 'wheee' slide (328-350: a synth slide whistle)")
S(G.ding(r_(), 1760, 1.0, 0.8), F(360), 0.06, 0.2, "the crossbuck pop 'dink' (360)")
S(sloop(r_(), F(452) - F(388)), F(388), 0.06, 0.2, "the blob slides down 'sloop' (388-452)")
S(creak_up(r_(), F(450) - F(444)), F(444), 0.10, -0.1, "the trapdoor creaks up (444-450)")
H(widen(trap_slam(r_()), r_(), 11, 0.5), F(455), 1.7, 0, "THE SLAM (455): heavy wooden 'KA-THUNK' + low boom + rattling hinge + dust hiss (the loudest hit; the music cut dead)")
tm = F(457); k = 0; rr = r_()
while tm < F(500):
    u = (tm - F(457)) / (F(500) - F(457))
    S(squonk(rr, 230 + 140 * float(rr.uniform())), tm, 0.03 + 0.04 * u, float(rr.uniform(-0.6, 0.6)), "the air-bean pile-up: 'squonk's rising in density (457-500: only grows)" if k == 0 else None)
    tm += 0.3 - 0.22 * u; k += 1
S(wheee_slide(r_(), F(490) - F(462), [(0, 900), (0.3, 1700), (0.7, 1500), (0.93, 700)]), F(462), 0.05, -0.3, "the blob's 'wheee' over the trapdoor (462-490)")
S(add(G.bloop(500, 140, 0.22, 1.0, 0.08, 0.3), 0.4 * G.bubbles(0.3, r_(), 40, 300, 900, (0.01, 0.025), rise=(2, 5))), F(490), 0.13, -0.3, "a 'gloop' down the food pipe (490)")
S(G.swish(r_(), 0.16), F(503), 0.08, 0.3, "the STOP sign 'whip' up (503)")
for j, fr_ in enumerate((514, 522, 529, 535)):
    S(G.squeak(r_(), 2500 + 150 * j, 2900 + 200 * j, 0.09 + 0.02 * j, 1.0, 53), F(fr_), 0.020 + 0.006 * j, 0.15, "HELD BREATH (510-540): a tense near-silence + a tiny high strain squeak" if j == 0 else None)
S(creak_up(r_(), 0.2), F(540), 0.09, -0.1, "the trapdoor 'creak-thunk' open (540-548) ...")
S(add(nrm(G.knock(r_(), 1.0)), 0.6 * nrm(thump(r_(), 140, 60, 1.0, 0.25, 0.05))), F(547), 0.13, -0.1, "... '-thunk' (547)")
S(G.whoosh(F(566) - F(546), r_(), F(549) - F(546), 300, 2800, 0.9, 0.25, 0.3), F(546), 0.12, 0, "the relief WHOOSH (546) ...")
D(breath(r_(), 0.8, 500, 2400, False, 0.05, 0.35), F(547), 0.18, 0, "... + 'haaah' (547: a synth exhale)")
# D THE TURN (568-660)
S(bp(G.flap(r_(), 0.12, 1.0, 500, 4000), 300, 6000, 1), F(568), 0.06, -0.3, "HARD CUT THE TURN (568): a dim hush; the curtain grab rustle")
D(fwump(r_()), F(571), 0.40, -0.1, "THE FLING (571): a heavy cloth 'FWUMP' + curtain rings rattle = the audible cause of the light change")
for k, fr_ in enumerate(range(606, 660, 10)):
    S(suck(r_()), F(fr_), 0.08, 0.3, "the baby's tiny sucks + teat squeaks (606-656, every 10 frames)" if k == 0 else None)
for k, fr_ in enumerate(range(612, 660, 15)):
    S(breath(r_(), 0.14, 1200, 4000, False, 0.006, 0.05), F(fr_), 0.035, 0.3, "the baby's soft nose puffs (every 15 frames)" if k == 0 else None)
S(hmph(r_()), F(630), 0.08, -0.35, "BEAN's jealous 'hmph' (630: synth nasal tone + puff, not a voice)")
X("s", add(glunk(r_(), 300, 150, 0.08, 1.0), at(0.5 * nrm(G.bubbles(0.35, r_(), 30, 500, 1500, (0.006, 0.02))), 0.08)), F(648), 0.10, 0.2,
  "the milk gulp (648) carried ACROSS the cut 660 (ungated) ...")
# E THE BABY THROAT (660-884)
S(G.drip(r_(), 1100), F(660), 0.12, 0, "HARD CUT 660 (match): ... landing as the milk 'plink' drop")
S(G.whirr(F(700) - F(684), r_(), 80, 320), F(684), 0.07, 0.2, "the rock RISES: an elevator 'whirr' (684-700) ...")
S(G.ding(r_(), 1568, 1.0, 1.0), F(696), 0.08, 0.2, "... + a 'ding' (696)")
S(gurgle_rise(r_(), F(745) - F(719)), F(719), 0.07, -0.1, "the milk pour: a bubbly rising gurgle (719-745)")
S(G.duck_squeak(r_()), F(770), 0.06, 0.35, "the duck squeak (770) ...")
S(quack(r_()), F(774), 0.06, 0.35, "... + a tiny synth quack (774)")
tp2 = np.zeros((2, ns(F(884) - F(790)))); tm = 0.0; k = 0; rr = r_()
while tm < F(882) - F(790):
    place(tp2, pan(G.tick(rr, 2600 + 400 * (k % 2), 0.0016, 1.0), 0.25 * (1 if k % 2 else -1)), tm, float(rr.uniform(0.6, 1.0))); tm += F(4); k += 1
S(fades(tp2, 0.05, 0.004), F(790), 0.035, 0, "the air beans' 'tip-tip' through the rock (790-884)")
gd = np.zeros((2, ns(2.2)))
for j, m in enumerate((77, 81, 84)): place(gd, pan(G.ding(r_(), m2f(m), 1.0, 2.0), -0.2 + 0.2 * j), 0.012 * j, 1.0)
S(gd, F(826), 0.08, 0, "the green lamps 'dong' (826: a happy major bell chord F-A-C)")
for k, fr_ in enumerate(range(830, 884, 20)):
    S(breath(r_(), 0.14, 1200, 4000, False, 0.006, 0.05), F(fr_), 0.03, -0.2, "the baby's nose puffs (830-870, every 20 frames)" if k == 0 else None)
# F FOLLOW + THE LOOP (954-1040)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.5 * nrm(G.tick(r_(), 4000, 0.002, 1.0))), F(956), 0.16, 0.1, "HARD CUT FOLLOW (954): the FOLLOW sign 'bloop' (956) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(958), 0.08, 0.2, "... + sparkle (958-966)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(1000), 0.08, 0.35, "the wink 'ting' (1000)")
S(G.whoosh(F(1019) - F(1010), r_(), F(1014) - F(1010), 900, 250, 0.8, 0.1, 0.2), F(1010), 0.08, 0, "the sign whoosh down (1010-1018)")
S(G.clink(r_(), 2600), F(1018), 0.09, 0.3, "the glass clink (1018)")

# ============================ AMBIENCE ============================
def circ(x, L):
    """make a (2, N + L) bed circular: its last L samples crossfade into its head (equal power)"""
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
XL = ns(1.0); dlen = DUR + 1.0; nB = N + XL
r = r_()
pic = G.breeze(dlen, r, 0.7, 0.15, 800)[:, :nB]; pic = pic / (np.abs(pic).max() + 1e-9)
grass = np.stack([bp(colored(nB, r, 0.3), 2500, 9000, 1) * (0.5 + 0.5 * smooth_noise(nB, r, 0.4)) for _ in range(2)]); grass /= np.abs(grass).max() + 1e-9
lark = fit(G.bird_chirps(dlen, r, 0.5, "sparrow"), nB); far = fit(G.bird_chirps(dlen, r, 0.25, "blackbird"), nB)
pic = pic * 0.8 + grass * 0.12 + pan(lp(nrm(lark), 7000), 0.45) * 0.3 + pan(nrm(far), -0.55) * 0.2
pic = circ(pic, XL)
TT = np.arange(N) / SR
calm = np.interp(TT, [0, F(120), F(128), F(154), F(160), F(180), F(186), F(212), F(220), DUR],
                 [1.0, 1.0, 0.36, 0.36, 0.8, 0.8, 0.36, 0.36, 1.0, 1.0])
pic = pic * calm[None, :]
A(pic[:, :ns(F(277))], 0.0, 1.0, 0, "the picnic: skylarks, a light breeze, grass rustle; ONE CIRCULAR bed (0-277 + 954-1040 = THE LOOP); dipped to a soft room tone + far birds in both pauses")
A(pic[:, ns(F(954)):], F(954), 1.0, 0, "the picnic bed again (954-1040, continuous into frame 0)")
d_ = F(568) - F(277); n_ = ns(d_)
thr = np.stack([lp(colored(n_, r, 1.4), 300) for _ in range(2)]) * (0.8 + 0.2 * smooth_noise(n_, r, 0.25))[None, :]
thr = thr / (np.abs(thr).max() + 1e-9) + 0.25 * widen(nrm(fit(G.bubbles(d_, r, 1.2, 200, 700, (0.01, 0.03), rise=(1, 3)), n_)), r, 9, 0.8)[:, :n_]
A(thr * 0.8, F(277), 1.0, 0, "THE THROAT: a cosy wet 'inside' room tone (soft low rumble + rare wet blips, no heartbeat) (277-568)")
d_ = F(660) - F(568); n_ = ns(d_)
hush = np.stack([lp(colored(n_, r, 1.0), 1200) for _ in range(2)]); hush = hush / (np.abs(hush).max() + 1e-9) * 0.25
ck = np.zeros((2, n_)); fr_ = 568; k = 0
while fr_ < 660: place(ck, pan(G.clock_tick(r, k % 2 == 1, 1.0), 0.45), F(fr_) - F(568), 0.5); fr_ += 15; k += 1
for fr_, m in ((590, 96), (612, 93), (628, 100), (646, 96)): place(ck, pan(celesta(m2f(m), 0.3, r, 1.5), -0.4), F(fr_) - F(568), 0.18)
A(hush + ck, F(568), 1.0, 0, "THE NURSERY: a dim hush + a ticking clock (every 15 frames) + the mobile's soft chimes (568-660)")
d_ = F(884) - F(660); n_ = ns(d_)
riv = G.water_bed(d_, r, 0.8, 0.5); riv = riv / (np.abs(riv).max() + 1e-9)
A(riv * 0.9, F(660), 1.0, 0, "THE BABY THROAT: a gentle babbling river (filtered noise + bubble blips) (660-884)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.16), "s": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.12),
      "d": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.06), "h": (make_ir(0.8, 17, pre=0.015, hf=0.85), 0.08)}
THROAT_IR = make_ir(0.6, 53, pre=0.008, hf=0.45)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i in (1, 3) and k in ("s", "d"): b = b + 0.12 * convolve_st(b, THROAT_IR)[:, :b.shape[1]]  # "inside" the throat
    if i == 1 and k == "m":  # THE SLAM cuts the music dead (455, 4 ms)
        g0 = ns(F(455) - F(277)); b[:, g0:] = 0; b[:, g0 - kk:g0] *= np.linspace(1, 0, kk)[None, :]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 1040 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for k, x, t in POST: place(BUS[k], x, t, 1.0)
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp){' (the push whoosh + glunk carry across)' if fr_ == 277 else ' (the milk gulp carries across)' if fr_ == 660 else ''}")
ev(F(1040) - 0.001, "THE LOOP 1039 -> 0: no fade; the bell + glug tails wrap onto frame 0; the picnic bed is circular")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")  # circular (THE LOOP)
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
def win_lufs(x, target, a, b): l = integrated(x[:, ns(F(a)):ns(F(b))]); return x * 10 ** ((target - l) / 20)
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -10.5)); AMB_T = float(os.environ.get("AMB_T", -32.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
def regate(y, x):
    """the STFT carve smears a few ms past a dead cut: re-gate wherever the uncarved bus is exactly silent (1 ms soft edge)"""
    on = ndimage.maximum_filter1d((np.abs(x).max(0) > 1e-9).astype(float), ns(0.002), mode="wrap")
    return y * ndimage.uniform_filter1d(on, ns(0.001), mode="wrap")[None, :] * (np.abs(x).max(0) > 0).any()
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-7.5 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(win_lufs(BUS["h"], HIT_T, 884, 954) * 10 ** ((-1.5 * duck) / 20), 3.0)
m, s, a, hm = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"])
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.5, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous (sample N-1 flows into 0)
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 100, "HOOK"), (100, 126, "TRY"), (126, 156, "PAUSE1"), (156, 184, "FAIL"), (184, 214, "PAUSE2"), (214, 277, "PAH"),
                     (277, 455, "THROAT"), (455, 500, "SLAM+PILE"), (510, 540, "HOLD"), (568, 660, "TURN"), (660, 884, "BABY"), (884, 954, "PEAK"), (954, 1040, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:9s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
st_ = short_term(mix, 0.1)
for a_, b_, lab_ in [(126, 156, "PAUSE1"), (184, 214, "PAUSE2")]:
    mo = momentary(mix[:, ns(F(a_)):ns(F(b_))], 0.1)
    print(lab_, "momentary (400 ms) max inside", round(float(mo.max()), 1), "median", round(float(np.median(mo)), 1), "| integrated", round(integrated(mix[:, ns(F(a_)):ns(F(b_))]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
print("SLAM momentary", round(float(mh[int(F(453) / 0.1):int(F(462) / 0.1)].max()), 1), "| PEAK hit momentary max", round(float(mh[int(F(884) / 0.1):int(F(950) / 0.1)].max()), 1),
      "vs voice momentary max (884-954)", round(float(mv[int(F(884) / 0.1):int(F(950) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
