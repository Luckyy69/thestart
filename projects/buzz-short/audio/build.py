# Sound for "Phantom Buzz" (BuzzShort), Bean Stories: 23.2333 s (697 frames @ 30 fps), 48 kHz stereo, N = 1115200.
# Adapted from earworm-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real ringtone / vibration recording / OS notification sound). No sfx_gen voice functions are used. Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/BUZZ_BRIEF.md (AUDIO) + src/videos/buzz/story.ts (BEAT, CUTS, BUZZ_HITS, QUEUE_HIT, TWITCH_F,
# rattleEnv, memeAt, endAt, turnAt) + ../voice/words.json.
# THE PHANTOM RATTLE (the motif): a generic synthesized vibrate "bzz-bzz" (two pulses on story rattleEnv: 0-7 / 10-17, gone by 20 frames):
#   a ~162 Hz detuned pulse-wave motor with a 36 Hz flutter + a band-passed plastic rattle gated at the flutter rate. Same motif every
#   time, coloured only by site. Placed SAMPLE-EXACT at round(f * 1600) for every BUZZ_HITS / QUEUE_HIT frame; 693 wraps across the seam.
# THE BED: an original lo-fi pizzicato + muted e-piano groove at 82.6 BPM, exactly 32 beats per loop (beat b at round(b * N / 32)),
#   rendered CIRCULAR. Street (F major) -> "inside the head" (filtered + monitor bleeps) -> dusk (D minor from 392) -> THE MEME vamp
#   (551-605, its own tense pizz + tremolo cue) -> dusk -> major (C7 -> F) landing ON frame 0's downbeat + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, reson)
from instruments import (m2f, glock, pluck, pad, brass, chip, fm_bell, sub_bass, cello)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 697
DUR = TOTAL / FPS; N = 1115200
assert TOTAL * SR // FPS == N == 1115200 and abs(DUR - 697 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
def fr2b(fr): return fr * NB / TOTAL
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261214 + 697)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 218, 372, 522, 697]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "r", "h", "a", "k")  # music, sfx (room), sfx dry, THE RATTLES, the frame-0 hit, ambience, stingers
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
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("STING: " + name) if name else None)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def band(n, r, fc, width=0.8, slope=0.4):
    """noise through a moving gaussian band (fc: T -> Hz)"""
    return shape(colored(n, r, slope), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / width) ** 2), 512, 128)[:n]

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0, inst=None):
    inst = inst or (lambda f, r: glock(f, 0.5, r, 0.6))
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms):
        x = inst(m2f(m), r_()); x = x[:sh.shape[1] - ns(gap * i)]
        place(sh, pan(x, p0 + dp * i), gap * i, g0 * (1 - 0.08 * i))
    return fades(sh, 0.0005, 0.05)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def tink(r, f=4400):
    return fades(G.clink(r, f, 0.15), 0.0003, 0.02)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def rustle(r, d=0.3, lo=1200, hi=4500):
    """cloth rustle: band noise with a grainy, irregular envelope"""
    n = ns(d); t = np.arange(n) / SR
    env = np.clip(smooth_noise(n, r, 30) * 0.7 + 0.5, 0, 1.4) * np.sin(np.pi * t / d) ** 0.7
    return fades(nrm(bp(r.standard_normal(n), lo, hi, 2)) * env, 0.004, 0.03)
def pat(r, big=1.0):
    """a flat palm slapping a shirt pocket: a soft cloth-thick 'pat'"""
    y = fit(nrm(thump(r, 260, 120, 1.0, 0.09, 0.018)), ns(0.14))
    y += 0.8 * fit(lp(r.standard_normal(ns(0.03)), 2400) * np.exp(-tt(0.03) / 0.006), ns(0.14))
    y += 0.25 * fit(rustle(r, 0.12, 1500, 5000), ns(0.14))
    return fades(np.tanh(big * nrm(y)), 0.0004, 0.03)
def bwomp(r, m=43):
    a = G.mute_tpt(m2f(m + 3), 0.16, 0.8, r, fall=-0.4); b = G.mute_tpt(m2f(m), 0.34, 0.8, r, fall=-1.6)
    return fades(add(a, at(b, 0.17)), 0.003, 0.05)
def clack(r):
    """a flip-board flap 'clack'"""
    y = fit(nrm(G.woodblock(r, 1250, 1.0, 0.06)), ns(0.12)) + 0.6 * fit(hp(r.standard_normal(ns(0.012)), 2500) * np.exp(-tt(0.012) / 0.002), ns(0.12))
    y += 0.5 * fit(at(nrm(G.woodblock(r, 900, 1.0, 0.05)), 0.028), ns(0.12))
    return fades(nrm(y), 0.0003, 0.02)
def whoomph(r, d=0.9, rev=False):
    """a deep cartoon air 'WHOOMPH' (low thump + a dark, swelling whoosh)"""
    y = fit(nrm(thump(r, 95, 32, 1.0, 0.7, 0.22)), ns(d))
    w = G.whoosh(d, r, 0.18, 120, 900, 0.9, 0.5, 0.1)
    y += 0.9 * fit(nrm(lp(w, 1400)), ns(d))
    y = nrm(y)
    if rev: y = y[::-1].copy()
    return fades(y, 0.004, 0.06)
def ratchet(r, times, f=2100):
    """mechanical clicks at given times (s): a pawl over a toothed wheel"""
    y = np.zeros(ns(times[-1] + 0.08))
    for k, t0 in enumerate(times):
        c = add(nrm(tik(r, f * (1 + 0.04 * (k % 3)), 1.0)), 0.6 * nrm(G.woodblock(r, 700 + 10 * k, 1.0, 0.03)))
        G._place_mono(y, c * (0.6 + 0.4 * k / len(times)), t0)
    return fades(nrm(y), 0.0003, 0.02)
def alarm_wah(r, d, rate=3.0):
    """the 'NEW MESSAGE?' lamp alarm: a soft two-tone 'wah-wah' (saw through a sweeping low-pass) on the lamp's 3 Hz flash"""
    n = ns(d); t = np.arange(n) / SR
    ph = (t * rate) % 1.0
    f = ndimage.uniform_filter1d(np.where(ph < 0.5, 520.0, 440.0), ns(0.008))
    y = sum(np.sin(k * phase(f)) / k for k in range(1, 18))
    cut = 500 + 2400 * np.sin(np.pi * np.clip((ph % 0.5) / 0.5, 0, 1)) ** 1.5
    y = shape(y, lambda T, Fq: 1.0 / np.sqrt(1 + (np.maximum(Fq[:, None], 1) / np.interp(T, t[::64], cut[::64])[None, :]) ** 4), 1024, 128)[:n]
    return fades(nrm(y), 0.02, 0.05)
def coo(r, f0=380, smug=False):
    """a soft synthesized pigeon 'croo-oo' (sine + throat warble, low-passed; not a recording)"""
    d = 0.55 if smug else 0.42; n = ns(d); t = np.arange(n) / SR
    f = f0 * np.interp(t, [0, 0.08, 0.22, d], [0.92, 1.05, 0.97, 0.88 if not smug else 1.0])
    y = np.sin(phase(f)) + 0.3 * np.sin(2 * phase(f)) + 0.1 * np.sin(3 * phase(f))
    y *= 0.6 + 0.4 * np.sin(TAU * 26 * t) ** 2
    env = np.interp(t, [0, 0.03, 0.14, 0.2, 0.26, d], [0, 1, 0.8, 0.35, 0.8, 0])
    return fades(lp(y * env, 1500), 0.004, 0.03)
def chime(r, m):
    """a phantom 'message-like' blip: a short soft FM plink (ORIGINAL random pentatonic; not any device tone)"""
    return fades(add(nrm(fm_bell(m2f(m), 0.7, 0.6, 3.0, 1.4, 0.05, 0.22, r)), 0.35 * nrm(glock(m2f(m + 12), 0.4, r, 0.4))), 0.0005, 0.04)
def pweee(r):
    """the worker's pleading synth 'pweee' (a soft rising-then-sagging slide whistle, no voice)"""
    return G.slide_whistle(r, [(0, 820), (0.22, 1350), (0.42, 1220), (0.55, 1050)], 0.6)
def lamp_hum(n, r):
    t = np.arange(n) / SR
    y = sum(np.sin(TAU * 100 * k * t + k) / k ** 1.2 for k in range(1, 14))
    return lp(y, 2200) * (0.85 + 0.15 * np.sin(TAU * 3.1 * t))

# ============================ THE PHANTOM RATTLE (the motif) ============================
SITE_P = {"pocket": 0.0, "arm": -0.38, "chest": 0.32, "burger": 0.25, "board": -0.2, "button": 0.0}
def rattle(r, site="pocket", det=1.0):
    """generic synthesized phone-vibrate 'bzz-bzz' on story rattleEnv (frames 0-7 / 10-17, fade 17-20); mono"""
    d = 20 / FPS + 0.02; n = ns(d); t = np.arange(n) / SR; fr = t * FPS
    env = np.interp(fr, [0, 0.25, 6.6, 7.4, 9.6, 10.25, 16.6, 20.0], [0, 1, 1, 0.1, 0.1, 1, 0.95, 0])
    t1 = np.where(fr < 10, t, t - F(10))
    f0 = 162.0 * det * (1 - 0.14 * np.exp(-np.maximum(t1, 0) / 0.022))         # motor spin-up at each pulse
    out = np.zeros(n)
    for fd, a in ((1.0, 0.65), (1.023, 0.45)):
        ph = phase(f0 * fd); duty = 0.3
        out += a * sum(np.sin(np.pi * k * duty) / k * np.cos(k * ph) for k in range(1, 38))
    motor = out * (0.6 + 0.4 * np.sin(TAU * 36 * det * t))
    gate = np.clip((np.sin(TAU * 36 * det * t + 0.6) - 0.35) / 0.65, 0, 1) ** 2
    rat = bp(r.standard_normal(n), 1300, 6500, 2) * gate
    rat = peq(peq(rat, 2300, 5, 3), 4100, 3, 3)
    y = 0.75 * nrm(motor) + 0.42 * nrm(rat)
    y = peq(peq(hp(y, 130), 3000, 4, 1), 240, 3, 1.5)
    y = np.tanh(1.6 * nrm(y)) * env
    if site == "pocket":
        y = lp(lp(y, 2500), 3200)
    elif site == "burger":
        y = lp(y, 1700); y = nrm(y + 0.8 * reson(y, 320, 5))
        bun = nrm(thump(r, 210, 90, 1.0, 0.12, 0.035)); y[:min(n, len(bun))] += 0.7 * bun[:n]
    elif site in ("board", "button"):
        y = peq(peq(bp(y, 280, 3200, 2), 750, 7, 3), 1600, 4, 3)
        y = y + 0.18 * convolve_st(st(y), make_ir(0.18, 5, pre=0.002, hf=0.5))[0, :n]
    return fades(nrm(y), 0.0005, 0.006)
def RT(f, site, g=1.0, p=None, det=1.0, name=None, x=None):
    """place a rattle SAMPLE-EXACT at round(f * 1600)"""
    x = rattle(r_(), site, det) if x is None else x
    put("r", x, f / FPS, g, SITE_P.get(site, 0.0) if p is None else p, ("RATTLE: " + name) if name else None)
def swarm(r):
    """'happens' 490: 7 overlapping detuned rattles panned wide, staggered (ends by the 522 cut)"""
    offs = [0, 1.5, 3, 5, 7, 9, 11.5]; dets = [1.0, 0.95, 1.06, 0.93, 1.08, 0.97, 1.04]; ps = [0, -0.85, 0.8, -0.5, 0.55, -0.25, 0.3]
    sites = ["pocket", "arm", "chest", "arm", "chest", "pocket", "chest"]
    y = np.zeros((2, ns(F(32))))
    for o, dt, p_, s_ in zip(offs, dets, ps, sites):
        place(y, pan(rattle(r, s_, dt), p_), F(o), 0.55)
    return y / np.abs(y).max()

# ============================ THE FRAME-0 HIT ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a bright comic 'boing-stab' (springy pluck chord + a short electric zap); peak < 40 ms"""
    y = np.zeros((2, ns(0.6)))
    place(y, pan(nrm(thump(r, 180, 46, 1.0, 0.32, 0.07)), 0), 0.0, 1.0)
    cl = np.zeros(ns(0.6))
    for m in (65, 72, 77, 81):
        G._place_mono(cl, pluck(m2f(m), 0.9, r, 0.5, 0.8, 0.12), 0.0)
    cl += 0.55 * fit(nrm(G.boing(r, 300, 0.5)), len(cl))
    cl += 0.45 * fit(nrm(hp(G.zap(r, 0.12), 900)), len(cl))
    cl += 0.5 * hp(r.standard_normal(len(cl)), 5000) * np.exp(-tt(0.6) / 0.004)
    place(y, pan(nrm(cl), -0.05), 0.0, 0.62)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)

# ============================ THE BED (ORIGINAL; 32 beats per loop, 4 per bar) ============================
# chords per bar: (bass root midi, e-piano voicing): F | Dm | Bb | C | F | Dm | Bb | C7 ; dusk bars 4-7: Dm | Bb | Gm | Bb (C7 on beats 30-31)
MAJ = {0: (41, (57, 60, 64, 65)), 1: (38, (57, 60, 62, 65)), 2: (46, (58, 62, 65, 69)), 3: (36, (58, 60, 64, 67)),
       4: (41, (57, 60, 64, 65)), 5: (38, (57, 60, 62, 65)), 6: (46, (58, 62, 65, 69)), 7: (36, (58, 60, 64, 67))}
MIN = {4: (38, (57, 62, 64, 65)), 5: (46, (58, 62, 65, 69)), 6: (43, (58, 62, 65, 67)), 7: (46, (58, 62, 65, 70))}
def chord(b, var):
    bar = int(b // 4) % 8
    if var == "dusk" and bar in MIN and not (bar == 7 and b % 4 >= 2): return MIN[bar]
    return MAJ[bar]
# nervous pizz figures (beat offset in bar, chord-tone index, semitone nudge): A (even bars) / B (odd bars)
FIG = {0: [(0.0, 3, 0), (0.75, 1, 0), (1.5, 3, 0), (2.0, 2, 12), (2.5, 3, -1), (3.25, 3, 0)],
       1: [(0.0, 2, 12), (0.5, 3, 0), (1.0, 1, 0), (1.75, 0, 0), (2.5, 1, 0), (3.0, 3, 0), (3.5, 3, 1)]}
BEAT_SEC = N / NB / SR
def cadd(buf, x, i0):
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
def bed_var(b):
    fr = bf(b)
    if 217 <= fr < 372: return "head"
    if 392 <= fr < 551 or 605 <= fr < 653: return "dusk"
    if 551 <= fr < 605: return None
    return "street"
def render_bed(want):
    buf = np.zeros((2, N))
    for bar in range(8):
        for o in np.arange(0, 4, 0.25):
            b = 4 * bar + o
            var = bed_var(b)
            if var != want: continue
            root, vo = chord(b, var); dark = var == "dusk"
            if o in (0.0, 2.5):  # muted e-piano chord (lo-fi push on the 'and' of 3) + sub
                y = sum(fm_bell(m2f(m), 1.3, 0.5, 1.0, 1.1, 0.2, 0.7 if o == 0 else 0.45, r_()) for m in vo)
                y = lp(y, 1500 if dark else 2400) * (1 + 0.15 * np.sin(TAU * 4.5 * tt(1.3)))
                cadd(buf, pan(y, -0.15) * (0.11 if o == 0 else 0.07), bs(b))
                cadd(buf, pan(sub_bass(m2f(root - 12 if root > 40 else root), BEAT_SEC * (1.6 if o == 0 else 1.2), 0.8), 0) * 0.34, bs(b))
            if o in (0.0, 2.0):
                cadd(buf, pan(nrm(thump(r_(), 115, 46, 1.0, 0.28, 0.06)), 0) * 0.30, bs(b))
            if o == 2.75 and bar % 2 == 1:
                cadd(buf, pan(nrm(thump(r_(), 105, 46, 1.0, 0.2, 0.04)), 0) * 0.13, bs(b))
            if o in (1.0, 3.0):
                rr_ = r_()
                rim = add(nrm(G.woodblock(rr_, 1750, 1.0, 0.05)), 0.4 * nrm(hp(rr_.standard_normal(ns(0.02)), 3000) * np.exp(-tt(0.02) / 0.003)))
                cadd(buf, pan(rim, 0.2) * (0.11 if not dark else 0.08), bs(b))
            if o % 0.5 == 0:
                cadd(buf, pan(nrm(G.hat(r_(), 1.0, 0.05, 0.01)), 0.35) * (0.025 if o % 1 else 0.04), bs(b))
            for fo, idx, nudge in FIG[bar % 2]:
                if abs(fo - o) < 1e-6:
                    m = vo[idx] + 12 + nudge - (12 if dark else 0)
                    y = pluck(m2f(m), 0.8, r_(), 0.42, 0.55, 0.14)
                    cadd(buf, pan(y, 0.25 if idx % 2 else -0.3) * (0.17 if not dark else 0.15), bs(b))
            if var == "head" and o % 1 == 0:  # monitor bleeps on the beat (2 fixed pitches: non-melodic)
                bl = chip(m2f(96 if int(b) % 3 else 91), 0.05, 0.5, 0.5, 0.002, 0.01)
                cadd(buf, pan(bl, 0.45 if int(b) % 2 else -0.45) * 0.035, bs(b) + ns(0.004))
            if dark and o == 0.0:  # a soft minor pad under dusk
                pd = pad([m2f(m) for m in vo], BEAT_SEC * 4, 0.4, r_(), att=0.5, rel=0.8, warm=900, detune=8)
                cadd(buf, pd * 0.05, bs(b))
    return buf
BED_ST = render_bed("street"); BED_DU = render_bed("dusk"); BED_HD = render_bed("head")
BED_HD = np.stack([peq(lp(c, 1100), 700, 4, 1.0) for c in BED_HD])
tN = np.arange(N) / SR; FR = tN * FPS
# bed level automation (drops on key hits; the 'right?' drop; the pause)
gM = np.interp(FR, [0, 84, 88, 100, 104, 328, 330, 340, 346, 372, 386, 387, 392, 396, 488, 490, 498, 504, 697],
               [1, 1, 0.3, 0.3, 1, 1, 0.25, 0.25, 0.85, 0.85, 0.85, 0.3, 0.3, 1, 1, 0.35, 0.35, 1, 1])
BED = (BED_ST + BED_DU) * gM[None, :]; BED_HD = BED_HD * gM[None, :] * 1.3
ev(0, f"MUSIC: THE BED (original lo-fi pizzicato + muted e-piano, F major, {BPM:.1f} BPM, 32 beats / loop; soft kick + rim + shaker) ON its downbeat at frame 0, circular")
ev(F(86), "MUSIC: 'right?' 86: the bed drops for a beat (86-102)")
ev(F(217.8), "MUSIC: HARD CUT 218: the same groove 'inside the head' (low-passed 1.1 kHz) + monitor bleeps on the beat (2 fixed pitches)")
ev(F(330), "MUSIC: 'buzz' 330: the bed drops out under THE SLAM, back (filtered) for the pause 346-372")
ev(F(387), "MUSIC: 'Now' 387: the bed dips under the WHOOMPH, then goes MINOR / darker (D minor from beat 18 = 392; darker e-piano, low pizz, minor pad)")
ev(F(490), "MUSIC: 'happens' 490: the bed drops under THE SWARM")
ev(F(551), "MUSIC: 551-605: the bed OUT; THE MEME cue instead")
ev(F(610), "MUSIC: the bed back (dusk voicing) from 610; major again (C7 -> F) from 653, landing ON frame 0's downbeat (THE LOOP)")

# THE MEME cue "THE BURGER CALL" (551-605): tense pizz ostinato in D minor (16ths) + low-string tremolo; silent beat 568-574
MEME = np.zeros((2, N))
OST = [50, 50, 51, 50, 49, 50, 53, 52]
st16 = BEAT_SEC / 4; k = 0; t0 = F(551)
while t0 + k * st16 < F(604):
    tk = t0 + k * st16; fk = tk * FPS
    if not (567 <= fk < 574):
        m = OST[k % 8] + (12 if (k // 16) % 2 and k % 8 in (6, 7) else 0)
        y = pluck(m2f(m), 0.75 if k % 4 == 0 else 0.5, r_(), 0.3, 0.45, 0.12)
        cadd(MEME, pan(y, 0.25 * np.sin(k * 0.7)) * 0.2, ns(tk))
    k += 1
for (a_, b_) in ((551, 567), (574, 605)):
    for mm, g_ in ((38, 0.10), (45, 0.06)):
        tr = cello(m2f(mm), F(b_ - a_) - 0.1, 0.7, r_(), att=0.12, rel=0.08, vib=6.0, trem=12.0, bright=0.8)
        cadd(MEME, pan(fades(tr, 0.03, 0.06), -0.2 if mm == 38 else 0.2) * g_, ns(F(a_)))
MEME *= np.interp(FR, [0, 586, 589, 600, 605, 697], [1, 1, 0.4, 0.4, 0.8, 0.8])[None, :]
ev(F(551), "MUSIC: THE MEME 'THE BURGER CALL' 551-605: a tense pizzicato ostinato (D minor, 16ths) + low-string tremolo 'paranoid' vamp (NOT the bed)")
ev(F(567), "MUSIC: 567-574: a dead-silent beat before 'texts' 572")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    src = BED_HD if i == 1 else BED + MEME
    place(B[(i, "m")], src[:, a_:b_], 0.0, 1.0)

# other score cues
M(pad([m2f(m) for m in (77, 81, 84, 88)], 1.6, 0.5, r_(), att=0.5, rel=0.9, warm=3000, detune=9), F(247), 0.05, 0, "'message' 247: a hopeful high pad swell (the dark lamp)")
M(pad([m2f(m) for m in (86, 93)], F(522 - 405) - 0.4, 0.4, r_(), att=1.2, rel=0.3, warm=6000, detune=4), F(405), 0.02, 0.1, "the phone glow 405-522: a faint cold sine pad")
for j, (o, m, dl) in enumerate(((0, 77, 0.12), (0.13, 81, 0.12), (0.26, 84, 0.12), (0.39, 89, 0.55))):
    K(pan(add(nrm(brass(m2f(m - 12), dl, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m), 0.7, r_(), 0.8))), 0.1), F(606) + o, 0.42, 0,
      "'follow' 606: a bright proud 'ta-ta-ta-DAA' sting (brass + glock, F major; NOT the rattle)" if j == 0 else None)

# ============================ BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(697)
rt = norm2(G.room_tone(nB / SR, ra))
hush = norm2(np.stack([lp(colored(nB, ra, 0.9), 700), lp(colored(nB, ra, 0.9), 700)]))
birds = fit(G.bird_chirps(nB / SR, ra, 0.08, "sparrow"), nB)
tB = np.arange(nB) / SR
idle = lp(sum(np.sin(TAU * 31 * k * tB + k) / k for k in range(1, 8)) * (0.8 + 0.2 * np.sin(TAU * 7.5 * tB)), 260)
street = circ(0.45 * rt + 0.35 * hush + 0.04 * pan(lp(nrm(birds), 5000), 0.55) + 0.05 * pan(nrm(idle), -0.4), XL)
ctrl = circ(norm2(G.control_hum(nB / SR, ra)), XL)
humL = lamp_hum(N, ra)
g_st = np.interp(FR, [0, 217.9, 218, 371.9, 372, 387, 405, 522, 526, 600, 610, 697], [1, 1, 0, 0, 1, 1, 0.8, 0.8, 0.55, 0.55, 0.85, 1])
g_ct = np.interp(FR, [0, 217.9, 218, 371.9, 372, 697], [0, 0, 1, 1, 0, 0])
lampg = np.interp(FR, [0, 393, 394, 395.5, 396.5, 397.5, 399, 400, 402, 404, 668, 669, 670.5, 671.5, 672.5, 676, 677, 697],
                  [0, 0, 0.7, 0.0, 0.7, 0.0, 0.0, 0.8, 0.2, 1, 1, 0, 0.6, 0, 0.5, 0.5, 0, 0])
amb = street * g_st[None, :] + 0.7 * ctrl * g_ct[None, :] + 0.12 * pan(humL * lampg, 0.45)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the street bed: soft traffic hush, a far bird, a distant bus idle (CIRCULAR 696 -> 0)")
ev(F(218), "AMB: the control room: a hum of machinery")
ev(F(372), "AMB: the street again (thinner in the meme 526-606)")
ev(F(402), "AMB: the streetlamp's warm hum 402-668 (flicker on 393-402, off 668-676)")

# ============================ SFX + THE RATTLES ============================
# 1 THE HOOK + THE QUEUE (0-217)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + boing-stab (springy pluck F chord + a short zap) (peak < 40 ms), ON the bed downbeat, over the wrapped 693 pocket rattle")
D(pat(r_(), 1.6), 0.0, 0.16, 0.0, "the chest-pocket SLAP at the hook (frame 0)")
S(rustle(r_(), 0.4), F(8), 0.05, -0.2, "the phone draw 8-20: a cloth rustle")
D(bwomp(r_(), 41), F(34), 0.12, 0.0, "'buzz' 34: a comic deflating 'bwomp' ...")
D(lp(add(nrm(glock(m2f(88), 0.5, r_(), 0.6)), 0.5 * nrm(G.bloop(900, 700, 0.12, 1.0, 0.04, 0.1))), 3500), F(35), 0.06, -0.2, "... + a hollow empty-screen 'plink' (nothing came)")
S(rustle(r_(), 0.45), F(50), 0.05, -0.2, "the stow 50-62: rustle")
RT(74, "pocket", 1.0, name="'felt' 74: THE RATTLE (pocket, muffled through cloth)")
D(pat(r_()), F(75), 0.14, 0.0, "... + a palm SLAP 'pat' (75)")
D(tik(r_(), 2200), F(86), 0.06, 0.15, "'right?' 86: a dry deadpan 'tik'")
S(G.whoosh(F(26), r_(), F(12), 250, 1400, 0.9, 0.25, 0.2), F(98), 0.04, 0, "the pull-back 98-124: a soft whoosh")
for j, fr_ in enumerate((118, 124, 133, 150)):
    S(G.stroll_step(r_(), 0.6), F(fr_), 0.02, -0.5 + 0.2 * j, "the queue reveal: soft shoe shuffles (118-150)" if j == 0 else None)
D(clack(r_()), F(127.5), 0.10, 0.45, "'nine' 128: the board flip-clack ...")
D(G.ding(r_(), m2f(91), 1.0, 1.2), F(128), 0.10, 0.45, "... + a bright 'ding' as '9/10' pops")
D(clack(r_()), F(141.5), 0.09, 0.45, "'ten' 142: a second clack")
QH = [158, 161, 164, 167, 170, 173, 177, 180, 184]
QD = [1.02, 0.97, 1.05, 0.96, 1.04, 0.98, 1.06, 0.95, 1.03]
for i, (fr_, dt) in enumerate(zip(QH, QD)):
    p_ = -0.08 - 0.8 * i / 8; g_ = 0.62 * (1 - 0.055 * i)
    x = lp(rattle(r_(), "pocket", dt), 3200 - 150 * i)
    x = x + 0.06 * i * convolve_st(st(x), make_ir(0.5, 61 + i, pre=0.01, hf=0.5))[0, :len(x)]
    RT(fr_, "pocket", g_, p_, x=fades(x, 0.0005, 0.006), name=("THE QUEUE WAVE 158-184: 9 detuned rattles (+-2-6 %), panned near-centre -> far-left, quieter + wetter down the line: " + ", ".join(map(str, QH))) if i == 0 else None)
    S(pat(r_(), 0.9), F(fr_ + 2), 0.08 * (1 - 0.05 * i), p_, "... + a soft palm 'pat' each (h + 2)" if i == 0 else None)
D(G.page(r_(), 1.0), F(186.5), 0.12, -0.75, "'buzzes' 184: the READER's crisp PAGE TURN (in the rattle gap)")
D(G.blip(700, 900, 0.09, 1.0), F(190), 0.04, -0.75, "190: a tiny smug 'hm' synth blip")
for j, fr_ in enumerate((192, 196, 200, 205)):
    S(rustle(r_(), 0.3), F(fr_), 0.035, -0.6 + 0.3 * j, "192-216: phones out (rustles) ..." if j == 0 else None)
ch_ = np.zeros(ns(0.7))
for m in (43, 47, 50): G._place_mono(ch_, bwomp(r_(), m), 0.0)
S(ch_, F(200), 0.07, -0.2, "... + a collective deflated 'bwomp' chord (200)")
S(riser(r_(), F(16), 400, 3000), F(202), 0.04, 0, "... + a whoosh into the cut (202-218)")
# 2 THE CONTROL ROOM (218-371)
for j, b in enumerate([b for b in np.arange(0, NB, 0.5) if 220 <= bf(b) < 246]):
    D(G.woodblock(r_(), 420 + 40 * (j % 3), 1.0, 0.05), F(bf(b)) + 0.003, 0.05, -0.35, "the worker's finger-drumming on the console (wooden taps on the 8ths, 220-246)" if j == 0 else None)
S(pweee(r_()), F(250), 0.06, -0.25, "'message' 247: the beg: a tiny pleading synth 'pweee' (no voice)")
D(G.plip(r_()), F(280), 0.05, -0.3, "a sweat drip 'plip' (280)")
RT(312, "board", 0.42, name="'twitch' 312: a small boxy board rattle ...")
D(add(nrm(fm_bell(3500, 1.0, 0.8, 2.76, 1.2, 0.02, 0.35, r_())), 0.3 * nrm(tink(r_(), 4200))), F(312), 0.14, -0.3, "... + THE TINK: the tiny bright bell (~3.5 kHz) ...")
S(G.sparks(0.22, r_(), 120, 1.0), F(312), 0.05, -0.3, "... + a small electric spark crackle")
D(G.zing(r_(), 0.12, 2400, 1500), F(313), 0.05, -0.1, "the head whip 313: a quick 'zip'")
S(add(nrm(ratchet(r_(), list(np.cumsum([0] + [0.05] * 5)), 1800)), 0.6 * nrm(fit(G.slide_whistle(r_(), [(0, 500), (0.3, 1600)], 0.3), ns(0.33)))), F(318), 0.07, 0.1, "the wind-up 318-327: a rising ratchet + slide-whistle up")
clonk = np.zeros(ns(0.8))
G._place_mono(clonk, nrm(G.switch_click(r_())), 0.0)
G._place_mono(clonk, nrm(add(nrm(G.clank(r_(), 300)), 1.0 * nrm(thump(r_(), 140, 40, 1.0, 0.4, 0.09)))), 0.004)
K(fades(np.tanh(1.5 * nrm(clonk)), 0.0003, 0.05), F(330), 0.85, 0.0, "'buzz' 330: THE BIG BUZZ BUTTON SLAM: a heavy chunky arcade-button 'CLONK' + low thump ...")
RT(330, "button", 1.0, name="... + the big boxy 'board' RATTLE")
S(G.rumble(0.5, r_(), False), F(330), 0.10, 0, "... + the room jolt (330)")
S(alarm_wah(r_(), F(41.5)), F(330), 0.12, 0.25, "... + the alarm 'wah-wah' on the lamp's 3 Hz flash (330-372; ducked under the voice tail, up in the pause)")
for j, (o, m, dl) in enumerate(((0, 77, 0.08), (0.09, 74, 0.08), (0.18, 79, 0.08), (0.27, 84, 0.4))):
    S(chip(m2f(m), dl, 0.6, 0.25, 0.002, 0.03, vib=6.0), F(346) + o, 0.07, -0.2, "the worker's cheer 346: a little 'ta-da' synth fanfare" if j == 0 else None)
# 3 THE TURN (372-521)
for j, b in enumerate([b for b in range(NB) if 372 <= bf(b) < 387]):
    D(tik(r_(), 3200, 0.5), F(bf(b)) + 0.003, 0.03, -0.2, "372-386: BEAN's thumb-scroll 'flicks' on the beat" if j == 0 else None)
S(G.breeze(1.0, r_()), F(374), 0.05, 0, "a distant wind as the cloud drifts in (374-405)")
H(whoomph(r_(), 1.0), F(386.6), 0.9, 0, "'Now' 387: THE TURN: a deep cartoon 'WHOOMPH' (the cloud swallows the sun) ...")
S(sparkle([86, 89, 93, 98, 101], 0.07, 0.3, -0.15, 0.5, 1.4, lambda f, r: lp(glock(f, 0.5, r, 1.0), 4500)), F(389), 0.05, 0, "... + a cool shimmer as the street drops into dusk")
for j, fr_ in enumerate((393, 396.5)):
    D(G.bzzzt(r_(), 0.06), F(fr_), 0.06, 0.45, "the STREETLAMP flicker 393-402: an electric 'bzt-bzt' ..." if j == 0 else None)
D(tink(r_(), 3600), F(400), 0.05, 0.45, "... + 'tink' (400) and a warm hum once on (amb)")
S(ratchet(r_(), list(np.cumsum([0] + list(np.geomspace(0.11, 0.022, 17)))), 2000), F(436), 0.10, 0.4, "the GAUGE needle 436-456: a rising mechanical RATCHET (clicks speeding up) ...")
S(G.creak(0.6, r_(), 70, 160, G.WOOD, [(0, 0), (0.5, 1), (1, 0.6)], rough=0.2, noise=0.02, scale=1.3), F(440), 0.04, 0.4, "... + a strained creak")
clang = add(nrm(G.clank(r_(), 560)), 0.7 * nrm(fm_bell(m2f(70), 1.2, 0.8, 2.76, 3.0, 0.05, 0.4, r_())), 0.6 * nrm(thump(r_(), 160, 60, 1.0, 0.3, 0.06)))
K(fades(np.tanh(1.3 * nrm(clang)), 0.0003, 0.05), F(456), 0.95, 0.4, "'phone' 456: the needle SLAMS into the red: a hard 'CLANG' ...")
for j, fr_ in enumerate((468, 473)):
    D(chip(m2f(93), 0.09, 0.5, 0.5, 0.002, 0.01), F(fr_), 0.05, 0.4, "... + a warning beep-beep (468, 473)" if j == 0 else None)
RT(476, "pocket", 0.75, name="476: the phantoms MULTIPLY: pocket rattle")
D(tink(r_(), 5200), F(481), 0.05, -0.35, "481: the twitch tink on his arm ...")
RT(481, "arm", 0.75, name="... + arm rattle (left)")
RT(487, "chest", 0.8, name="487: chest rattle (right)")
put("r", swarm(r_()), F(490), 1.0, 0, "RATTLE: 'happens' 490: THE SWARM: 7 overlapping detuned rattles (+-3-8 %) panned wide, staggered 0-11.5 frames")
K(nrm(thump(r_(), 120, 38, 1.0, 0.35, 0.08)), F(490), 0.55, 0, "... + a camera-kick thud")
for j, fr_ in enumerate((477, 482, 488, 492)):
    S(rustle(r_(), 0.12, 1800, 6000), F(fr_), 0.03, 0.2 * (-1) ** j, "his jitters: tiny cloth flicks (477-492)" if j == 0 else None)
S(riser(r_(), F(14), 500, 5000), F(508), 0.035, 0, "a swell into the cut (508-522)")
# 4 THE PEAK + FOLLOW + THE LOOP (522-696)
CR = rng(526); PENT = [65, 67, 69, 72, 74, 77, 79, 81, 84]
ct = []; fr_ = 526.0
while fr_ < 640:
    ct.append(fr_)
    gap = (7.0 - 3.5 * (fr_ - 526) / 20) if fr_ < 546 else 3.4 if fr_ < 605 else 5.5
    fr_ += gap * float(CR.uniform(0.75, 1.25))
for j, cf in enumerate(ct):
    m = PENT[int(CR.integers(len(PENT)))] + (12 if CR.uniform() < 0.3 else 0)
    p_ = 0.85 * np.sin(TAU * (cf - 526) / 26.0)
    g_ = 0.11 * (0.55 + 0.45 * min(1, (cf - 526) / 20)) * (1 - np.clip((cf - 605) / 38, 0, 0.9))
    S(chime(r_(), m), F(cf), g_, p_, ("PHANTOM CHIME SWIRLS 526-640: original random-pentatonic FM plinks circling the stereo field (auto-pan), denser to 546, thinning from 605 (" + str(len(ct)) + " blips)") if j == 0 else None)
dt_ = [f for f in range(543, 606, 4) if not (566 <= f < 580)][::2]
for j, fr_ in enumerate(dt_):
    D(tik(r_(), 3400, 0.6), F(fr_), 0.025, 0.25 * (-1) ** j, ("the pupil darts: tiny 'tik's (" + ", ".join(map(str, dt_)) + ")") if j == 0 else None)
RT(551, "burger", 1.0, name="'hallucinating' 551: THE BURGER RATTLE (squishy + a bun 'thup')")
S(G.swish(r_(), 0.3), F(556), 0.05, 0.25, "the lift to his ear 556-566: a little swish")
K(fades(nrm(fm_bell(m2f(60), 0.25, 0.8, 1.0, 0.6, 0.05, 0.12, r_())), 0.001, 0.05), F(574.5), 0.30, 0.2, "'texts' 572: (after the silent beat) a tiny deadpan 'boop' under 'hello?'")
gag = np.zeros((2, ns(1.4)))
for o, m, dl in ((0.0, 50, 0.16), (0.2, 49, 0.16), (0.42, 38, 0.6)):
    place(gag, pan(add(nrm(G.mute_tpt(m2f(m + 12), dl, 0.8, r_(), fall=-1.2 if m == 38 else 0)), 0.8 * nrm(pluck(m2f(m), 0.9, r_(), 0.5, 0.5, 0.15))), 0.1), o, 1.0)
place(gag, pan(nrm(fm_bell(m2f(84), 0.3, 0.6, 1.0, 0.4, 0.05, 0.1, r_())), 0.3), 0.75, 0.35)
K(fades(gag / np.abs(gag).max(), 0.0005, 0.08), F(588), 0.75, 0, "588: THE BURGER 'ANSWER' GAG STING in the gap after 'texts': 'dun-dun... DUMMM' (muted horn + pizz, falling) + a hang-up 'boop'")
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(606), 0.06, 0.3, "the FOLLOW sign 'bloop' (606) ...")
S(sparkle([89, 93, 96, 101], 0.045, 0.1, 0.15, 0.6), F(608), 0.035, 0.3, "... + sparkle (608-614)")
for j, (fr_, f0) in enumerate(((620, 400), (641, 370))):
    S(coo(r_(), f0), F(fr_), 0.035, 0.55, "pigeon coos (synth; 620, 641)" if j == 0 else None)
D(tink(r_(), 4800), F(647), 0.06, -0.2, "a wink 'tink' (647)")
for j, fr_ in enumerate((652, 654, 656.5, 659, 662, 665)):
    S(G.flap(r_(), 0.1, 1.0, 600, 4000), F(fr_), 0.06 * (1 - 0.1 * j), 0.3 + 0.1 * j, "the pigeon steal 652-670: a flurry of wing flaps (panned off right) ..." if j == 0 else None)
S(coo(r_(), 420, True), F(668), 0.05, 0.85, "... + a smug coo (668)")
for j, fr_ in enumerate((656, 659.5)):
    S(poof(r_()), F(fr_), 0.06, (0.4, 0.2)[j], "THE POOF: two soft 'pff' puffs (656, 659.5)" if j == 0 else None)
S(whoomph(r_(), 0.8, rev=True), F(662), 0.08, 0, "the cloud slides off 662-686: a reverse 'whoomph' ...")
S(sparkle([77, 81, 84, 89, 93], 0.09, -0.3, 0.15, 0.5, 1.3), F(676), 0.04, 0, "... + a warm golden shimmer (676)")
for j, fr_ in enumerate((668, 671)):
    D(G.bzzzt(r_(), 0.05), F(fr_), 0.04, 0.45, "the lamp click-off 668-676: a flicker 'bzt' ..." if j == 0 else None)
D(G.switch_click(r_()), F(676), 0.05, 0.45, "... + click (676)")
D(tink(r_(), 5200), F(688), 0.04, -0.35, "the twitch TINK 688 (tiny)")
RT(693, "pocket", 1.0, name="693: THE POCKET RATTLE crossing the seam (its tail = frames 0-16; frame 0 = d 4)")
S(riser(r_(), F(14), 400, 5000), F(683), 0.04, 0, "a quick riser 683-697 building into frame 0's HIT (THE LOOP)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "r": (make_ir(0.3, 53, pre=0.004, hf=0.5), 0.03),
      "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06), "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.08)}
HEAD_IR = (make_ir(0.5, 23, pre=0.004, hf=0.5), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = HEAD_IR if (CUTS[i] == 218 and k in "sdk") else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 696 -> 0: no fade; bed (circular, on the grid), street amb, 693 rattle and riser land on frame 0's HIT + downbeat")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.5)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.0)); AMB_T = float(os.environ.get("AMB_T", -34.0))
STING_REL = float(os.environ.get("STING_REL", -1.0)); RAT_REL = float(os.environ.get("RAT_REL", -0.5))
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
def rel(x, db): return x * 10 ** ((float(mv0.max()) + db - float(momentary(x, 0.1).max())) / 20)
hit = rel(BUS["h"], HIT_REL); sting = rel(BUS["k"], STING_REL); rat = rel(BUS["r"], RAT_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
rr = carve(rat * 10 ** ((-3.0 * duck) / 20), 4.0)
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.0 * duck) / 20), 4.0)
m, s, rr, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(rr, BUS["r"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
s = s + rr + mk   # stem_sfx = room/dry sfx + THE RATTLES + stingers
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
for nm, x in stems + [("rattles", rr)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 218, "HOOK+QUEUE"), (218, 372, "CTRL"), (344, 387, "PAUSE"), (372, 522, "TURN"), (522, 606, "MEME"), (606, 697, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("RATTLE 74", 74, 82), ("QUEUE 158", 158, 186), ("SLAM 330", 330, 338), ("WHOOMPH 387", 386, 394), ("CLANG 456", 456, 462), ("SWARM 490", 490, 500), ("BURGER 551", 551, 560), ("GAG 588", 588, 604)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
