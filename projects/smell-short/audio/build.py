# Sound for "Home Smell" (SmellShort), Bean Stories: 24.9333 s (748 frames @ 30 fps), 48 kHz stereo, N = 1196800.
# Adapted from spare-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / yawn / hm / oof ...) are used: the yawn is a saw through a sweeping band-pass, the sniffs are filtered
# noise + a nasal synth honk, the "mm-mm!" strain a muffled kazoo synth. Melodies are original (F major).
# Cues keyed off /home/user/lookmatch/SMELL_BRIEF.md (AUDIO) + src/videos/smell/story.ts (BEAT, CUTS, cyc 44) + ../voice/words.json.
# THE CONCEPT: "A COSY SITCOM HOME + A RETRO NEWSROOM INSIDE THE NOSE".
#   (1) THE SMELL MOTIF: a lazy, wobbly clarinet-ish synth glide + a soft "waft" whoosh whenever the wisps move.
#   (2) An own bouncy, smug theme in F (eighth = 5.5 frames, bar = 44 = one cyc, 8 bars = 352): oom-pah tuba, brushed snare, Rhodes-ish
#       FM keys, a bassoon lead (muted-trumpet doubling when bright). Variants: the perky HQ bulletin (an own 4-note sting whose 4th note is
#       the brass bell; staccato strings + typewriter ticks) that slows + sags flat; the door bloom; a tense pizzicato in the doorway; the
#       held-breath drone (THE MEME); the warm reprise (FOLLOW, origin 748 - 352 = 396 so bars 6-7 run 660-748 and land on frame 0: THE LOOP).
# Hard cuts = per-section buffers with 4 ms ramps. THE PAUSE (436-478) = snore + low HQ hum, then the dark hall + doorbell + handle creak.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, limiter)
from instruments import (m2f, glock, pluck, pad, bassoon, brass, sub_bass, timpani, brush, vibes, cello, fm_bell, snare, kazoo)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 748
DUR = TOTAL / FPS; N = 1196800
assert N == ns(DUR) and SR == 48000 and abs(DUR - 24.9333) < 1e-3 and TOTAL * SR // FPS == N == 1196800
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261211 + 748)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 253, 460, 595, 660, 748]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "u", "s", "d", "h", "a", "k")  # music (gated), music (ungated: stops/drones), sfx (room), sfx dry, hits, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, sec_t=None):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t if sec_t is None else sec_t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t if sec_t is None else sec_t, name))
def M(x, t, g=1.0, p=0.0, name=None, sec_t=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False, sec_t=sec_t)
def U(x, t, g=1.0, p=0.0, name=None): put("u", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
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
    """a soft filtered-noise air puff; not a voice"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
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
def rubber_creak(r, d=0.35, r0=40, r1=90, scale=1.0):
    x = G.creak(d, r, r0, r1, G.RUBBER, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.2, noise=0.02, scale=scale)
    return fades(nrm(x), 0.008, 0.04)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def tink(r, f=4400):
    return fades(G.clink(r, f, 0.15), 0.0003, 0.02)
def footsteps(r, frames, g0=1.0):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.4))
    for j, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, 0.4)) * g0 * (0.85 + 0.15 * (j % 2)), F(fr_ - frames[0]))
    return fades(y, 0.002, 0.05)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def whoomph(r, d=1.1):
    """the sun flooding in: a soft low 'whoomph' + a warm rising air swell"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [150, 1100]), 1.0, 1.0)
    y = nrm(z) * np.interp(t, [0, 0.12, 0.4, d], [0, 1, 0.6, 0]) + 0.5 * np.sin(phase(np.geomspace(55, 110, n))) * np.interp(t, [0, 0.1, d], [0, 1, 0])
    return fades(y, 0.004, 0.1)
def chord(fn, ms, n):
    return sum(fit(fn(m), n) for m in ms)
def bwoo_bwee(r):
    """the shrug: a comic two-note muted-horn 'bwoo-bwee'"""
    a = G.mute_tpt(m2f(55), 0.2, 0.8, r, fall=-1.5); b = G.mute_tpt(m2f(62), 0.28, 0.8, r)
    return fades(add(a, at(b, 0.2)), 0.003, 0.05)
def hover_tone(r, d=0.25):
    n = ns(d); t = np.arange(n) / SR
    y = np.sin(TAU * 1760 * t) + np.sin(TAU * 1767 * t) + 0.3 * np.sin(TAU * 2640 * t)
    return fades(y * np.interp(t, [0, d * 0.8, d], [0, 1, 0]), 0.01, 0.01)
def autopan(x, rate=1.2, depth=0.8, ph0=0.0):
    t = np.arange(len(x)) / SR; th = (depth * np.sin(TAU * rate * t + ph0) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ---- THE SMELL MOTIF (the signature)
def clar(pts, d, vel=0.8, r=None, wob=4.2, depth=38.0):
    """a lazy, wobbly clarinet-ish synth: odd harmonics, a wide drunk vibrato, pts = [(t, midi)] glides"""
    r = r or rng(1); n = ns(d); t = np.arange(n) / SR
    m = np.interp(t, [p[0] for p in pts], [p[1] for p in pts])
    cents = depth * np.sin(TAU * wob * t + 0.6 * np.sin(TAU * 0.9 * t)) * np.clip(t / 0.12, 0, 1) + 8 * smooth_noise(n, r, 4.0)
    f = m2f(m) * 2 ** (cents / 1200); ph = phase(f)
    y = np.zeros(n)
    for k in range(1, 16):
        if k * f.max() > 7000: break
        y += (1.0 if k % 2 else 0.07) / k ** 1.05 * np.sin(k * ph + 0.3 * k)
    y = lp(y, 3200) + 0.04 * bp(r.standard_normal(n), 1200, 4500, 1)
    env = np.interp(t, [0, 0.06, d - 0.1, d], [0, 1, 0.85, 0])
    return fades(y * env * vel, 0.004, 0.03)
def waft(r, d=0.6, f0=350, f1=1500, wob=3.0):
    """a soft wobbly 'waft': noise through a band that bends and wobbles"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)) * (1 + 0.35 * np.sin(TAU * wob * T)), 0.6, 0.6)
    return fades(nrm(z) * np.sin(np.pi * t / d) ** 1.2, 0.005, 0.03)
def smell_motif(r, m0=62, d=0.7, up=4, g_w=0.6):
    """THE SMELL MOTIF: a wobbly clarinet glide (m0 -> m0+up -> m0-1) + its waft"""
    x = clar([(0, m0 - 2), (0.12, m0), (d * 0.5, m0 + up), (d, m0 - 1)], d, 0.8, r)
    return add(nrm(x), g_w * nrm(waft(r, d, 300, 1400)))
def bwoing_waft(r):
    """the sock wisp BOOP: a wobbly 'bwoing' + a waft + a tiny nose 'boop'"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, 0.8 * nrm(G.boing(r, 220, 0.8)), 0.0)
    G._place_mono(y, 0.5 * nrm(waft(r, 0.6, 400, 1800, 5)), 0.0)
    G._place_mono(y, 0.7 * nrm(G.bloop(520, 900, 0.09, 1.0, 0.03, 0.15)), 0.0)
    return fades(np.tanh(1.2 * nrm(y)), 0.0005, 0.08)
def big_sniff(r, d=0.34, g=1.0):
    """a BIG comic honking sniff (synth): noise through two rising nasal bands + a buzzy nose-whistle honk, fluttering"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    env = np.interp(u, [0, 0.1, 0.75, 1], [0, 1, 0.85, 0])
    flut = 1 + 0.3 * np.sin(TAU * 27 * t)
    z1 = band(n, r, lambda T: np.interp(T / d, [0, 1], [850, 1500]), 0.35, 0.2)
    z2 = band(n, r, lambda T: np.interp(T / d, [0, 1], [2600, 3800]), 0.4, 0.2)
    hk = np.tanh(3 * np.sin(phase(np.interp(u, [0, 1], [430, 620]) * (1 + 0.02 * np.sin(TAU * 13 * t)))))
    hk = bp(hk, 400, 3500, 1)
    y = (nrm(z1) + 0.6 * nrm(z2) + 0.35 * nrm(hk)) * env * flut
    return fades(nrm(y) * g, 0.003, 0.02)
def inhale_long(r, d=0.6):
    """the huge proud INHALE: a long rising 'sniiiff' + the wisps sucked in (a slurpy whoosh)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.interp(T / d, [0, 1], [700, 3200]), 0.45, 0.2)
    y = nrm(z) * np.interp(u, [0, 0.2, 0.85, 1], [0, 0.7, 1, 0])
    y += 0.5 * nrm(fit(G.whoosh(d, r, d * 0.85, 250, 2200, 0.9, 0.05, 0.3), n))
    y += 0.25 * nrm(fit(G.slurp(r, d * 0.6), n)) * np.clip((u - 0.3) * 3, 0, 1)
    return fades(nrm(y), 0.01, 0.03)
def bwomp(r):
    """the dead-stop 'bwomp': a deflated muted-trumpet note falling flat"""
    return fades(nrm(G.mute_tpt(m2f(46), 0.45, 0.9, r, fall=-3.0)), 0.003, 0.06)
def plink(r, m=81):
    """the deadpan 'nothing' plink: a single dry, slightly flat pluck"""
    return fades(pluck(m2f(m) * 2 ** (-0.3 / 12), 0.7, r, 0.35, 0.25, 0.12), 0.0005, 0.05)
def brass_bell(r, f=1397.0, dur=2.6, g=1.0, flat=0.0, dull=0.0):
    """the news desk's brass SMELL BELL: a bright, long modal ring; flat (semitones) + dull (0..1) for the feeble ones"""
    f = f * 2 ** (-flat / 12)
    md = [(f * 0.5, 0.35, dur * 0.8), (f, 1.0, dur), (f * 1.19, 0.4, dur * 0.55), (f * 1.5, 0.35, dur * 0.45),
          (f * 2.0, 0.5, dur * 0.4), (f * 2.74, 0.3 * (1 - dull), dur * 0.25), (f * 3.42, 0.2 * (1 - dull), dur * 0.15)]
    y = modal(dur + 0.2, md, r) + (0.5 - 0.4 * dull) * hp(r.standard_normal(ns(dur + 0.2)), 3000) * np.exp(-tt(dur + 0.2) / 0.002)
    if dull > 0: y = lp(y, 6000 - 4500 * dull)
    return fades(nrm(y) * g, 0.0004, 0.2)
def typewriter(r, g=1.0):
    return fades(nrm(add(nrm(G.tick(r, 2200, 0.003, 1.0)), 0.6 * nrm(G.woodblock(r, 1700, 1.0, 0.04)))) * g, 0.0003, 0.01)
def rooster_chirp(r):
    pts = [(0, 900), (0.06, 1350), (0.1, 1150), (0.17, 1450), (0.23, 1300), (0.31, 1750), (0.46, 1550)]
    return G.slide_whistle(r, pts, 0.5)
def owl_hoot(r):
    return fades(G.owl(r, 430)[:ns(0.6)], 0.01, 0.12)
def yawn_big(r, d=0.75):
    """a big comic YAWN: a saw tone bending up then down through a sweeping band-pass 'formant' (synth, no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.25, 0.6, 1], [230, 360, 330, 170])
    ph = phase(f * (1 + 0.01 * np.sin(TAU * 5 * t))); src = sum(np.sin(k * ph) / k for k in range(1, 24))
    fc = lambda T: np.interp(T / d, [0, 0.3, 0.65, 1], [500, 1200, 900, 350])
    y = shape(src + 0.3 * colored(n, r, 0.3), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.45) ** 2), 1024, 128)[:n]
    return fades(nrm(y) * np.interp(u, [0, 0.15, 0.75, 1], [0, 1, 0.8, 0]), 0.01, 0.05)
def bonk(r):
    """a huge rubbery 'BONK'"""
    y = np.zeros(ns(0.9))
    G._place_mono(y, nrm(thump(r, 170, 48, 1.0, 0.6, 0.12)), 0.0)
    G._place_mono(y, 0.8 * nrm(G.boink(r, 150)), 0.0)
    G._place_mono(y, 0.6 * nrm(hp(r.standard_normal(ns(0.03)), 900) * np.exp(-tt(0.03) / 0.004)), 0.0)
    return fades(np.tanh(1.5 * nrm(y)), 0.0004, 0.1)
def mute_slam(r):
    """THE MUTE SLAM: a big rubbery BONK + a button click + the sock 'flump' + the bell's last ring muffled to a dull thud"""
    y = np.zeros(ns(1.2))
    G._place_mono(y, nrm(bonk(r)), 0.0)
    G._place_mono(y, 0.5 * nrm(G.switch_click(r)), 0.004)
    G._place_mono(y, 0.55 * nrm(G.flump(r)), 0.07)
    th = fit(lp(brass_bell(r, 1397.0, 0.6, 1.0, 0.5, 1.0), 450), ns(0.8)) * np.exp(-tt(0.8)[:ns(0.8)] / 0.12)
    G._place_mono(y, 0.45 * nrm(th), 0.08)
    return fades(np.tanh(1.3 * nrm(y)), 0.0004, 0.1)
def doorbell(r, m1=82, m2=77):
    """an original two-note electric chime (FM, synth): Bb5 -> F5"""
    a = fm_bell(m2f(m1), 1.2, 0.8, ratio=1.0, index=1.6, itau=0.08, tau=0.45, r=r) + 0.4 * np.sin(TAU * m2f(m1) * tt(1.2)) * np.exp(-tt(1.2) / 0.5)
    b = fm_bell(m2f(m2), 1.4, 0.8, ratio=1.0, index=1.6, itau=0.08, tau=0.55, r=r) + 0.4 * np.sin(TAU * m2f(m2) * tt(1.4)) * np.exp(-tt(1.4) / 0.6)
    return fades(add(nrm(a), at(nrm(b), 0.13)), 0.0005, 0.1)
def handle_creak(r, d=0.17):
    return fades(nrm(G.creak(d, r, 35, 70, G.SMALLMETAL, [(0, 0), (0.3, 1), (1, 0.4)], rough=0.2, noise=0.02, scale=1.0)), 0.005, 0.03)
def door_yank(r):
    """THE DOOR YANK: a latch clack + a short hinge creak + the swing whoosh"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, nrm(add(nrm(G.clank(r, 900)), 0.7 * nrm(tik(r, 2400)), 0.6 * nrm(thump(r, 200, 90, 1.0, 0.12, 0.02)))), 0.0)
    G._place_mono(y, 0.35 * nrm(G.creak(0.22, r, 60, 120, G.WOOD, scale=0.8)), 0.03)
    G._place_mono(y, 0.9 * nrm(G.whoosh(0.5, r, 0.15, 200, 1600, 0.9, 0.2, 0.35)), 0.02)
    return fades(np.tanh(1.2 * nrm(y)), 0.0004, 0.08)
def blast(r):
    """THE BLAST: a big comic 'FWOOMPH' gust + a cartoon boing-wobble + the glasses 'tink'"""
    y = np.zeros(ns(1.3))
    G._place_mono(y, nrm(G.whoosh(0.9, r, 0.07, 150, 2600, 1.0, 0.4, 0.6)), 0.0)
    G._place_mono(y, 0.8 * nrm(thump(r, 110, 38, 1.0, 0.5, 0.14)), 0.0)
    G._place_mono(y, 0.55 * nrm(G.boing(r, 120, 0.9)), 0.05)
    G._place_mono(y, 0.35 * nrm(tink(r, 5200)), 0.13)
    return fades(np.tanh(1.2 * nrm(y)), 0.0005, 0.12)
def bwaamp(r):
    """the comedic recoil 'BWAAMP': a low tuba + horn cluster that blats and droops"""
    n = ns(0.9)
    y = chord(lambda m: brass(m2f(m), 0.62, 1.0, r, "tuba", scoop=-40, fall=-3.0), (29, 35, 36), n)
    y += 0.7 * chord(lambda m: brass(m2f(m), 0.6, 1.0, r, "horn", scoop=-40, fall=-3.0), (47, 53), n)
    return fades(np.tanh(1.4 * nrm(y)), 0.002, 0.08)
def wilt(r):
    """the DAISY WILT: a sad descending slide-whistle 'fwee-oo'"""
    return G.slide_whistle(r, [(0, 1750), (0.12, 1850), (0.5, 520), (0.56, 480)], 0.57)
def strings_trem(f0, f1, d, r, rate=13.0):
    """a slow rising string tremolo (saw harmonics through a body band, bowed AM)"""
    n = ns(d); t = np.arange(n) / SR
    y = np.zeros(n)
    for det in (-6, 0, 7):
        ph = phase(np.geomspace(f0, f1, n) * 2 ** (det / 1200))
        y += sum(np.sin(k * ph + 0.4 * k) / k for k in range(1, 14))
    y = peq(bp(y, 180, 5000, 1), 900, 5, 1.0) * (0.55 + 0.45 * np.sin(TAU * rate * t) ** 2)
    return fades(y * np.interp(t, [0, 0.12, d - 0.05, d], [0, 1, 1, 0]), 0.01, 0.02)
def breath_drone(f0, f1, d, r):
    """the HELD-BREATH tension drone, rising in pitch: beating sines + a soft reedy saw"""
    n = ns(d); t = np.arange(n) / SR
    fr = np.geomspace(f0, f1, n); ph = phase(fr); ph2 = phase(fr * 1.006); ph5 = phase(fr * 1.5)
    y = np.sin(ph) + np.sin(ph2) + 0.3 * np.sin(ph5) + 0.25 * lp(sum(np.sin(k * ph) / k for k in range(2, 12)), 1500)
    return fades(y * np.interp(t, [0, 0.4, d], [0, 0.8, 1.0]), 0.02, 0.01)
def inflate(r):
    """THE GREEN PUFFER: the cheeks inflating 'fwoomp' + a rising balloon-inflate squeak"""
    d = 0.75; n = ns(d); t = np.arange(n) / SR
    y = 0.6 * nrm(band(n, r, lambda T: np.interp(T, [0, d], [200, 700]), 0.7, 1.0)) * np.interp(t, [0, 0.08, 0.3, d], [0, 1, 0.4, 0])
    y += 0.6 * np.sin(phase(np.geomspace(90, 190, n))) * np.interp(t, [0, 0.05, 0.4, d], [0, 1, 0.5, 0])
    y += 0.55 * nrm(fit(G.balloon_stretch(0.7, r), n))
    y += 0.9 * nrm(fit(at(G.squeak(r, 600, 1900, 0.55, 1.0, 34), 0.12), n))
    return fades(np.tanh(1.2 * nrm(y)), 0.003, 0.05)
def puff_sting(r):
    """a comedic sting: a dissonant brass stab + timpani + a squealing slide"""
    s = np.zeros((2, ns(1.4)))
    place(s, pan(chord(lambda m: brass(m2f(m), 0.35, 1.0, r, "stab", scoop=-15), (53, 59, 64, 66), ns(0.8)), 0), 0.0, 0.5)
    place(s, pan(timpani(m2f(41), 1.0, r, 1.2), 0), 0.0, 0.8)
    place(s, pan(G.slide_whistle(r, [(0, 1400), (0.25, 2100), (0.5, 2050)], 0.5), 0.3), 0.03, 0.12)
    return fades(s / np.abs(s).max(), 0.001, 0.15)
def pah(r):
    """'PAH!': a huge comic exhale gust + a rubbery deflate 'pfffbbt' (a squeaky balloon-neck flutter; clean)"""
    d = 0.75; n = ns(d); t = np.arange(n) / SR
    y = fit(nrm(G.whoosh(d, r, 0.04, 3000, 400, 1.0, 0.3, 0.6)), n)
    ph = phase(np.interp(t, [0, 0.1, d], [560, 480, 260]))
    bz = bp(np.tanh(2.5 * np.sin(ph)) * (0.5 + 0.5 * np.sin(TAU * 31 * t) ** 2), 300, 3500, 1)
    y = y + 0.55 * nrm(bz) * np.interp(t, [0, 0.06, 0.12, 0.55, d], [0, 0, 1, 0.6, 0])
    y += 0.5 * fit(nrm(thump(r, 140, 60, 1.0, 0.3, 0.05)), n)
    return fades(np.tanh(1.2 * nrm(y)), 0.0008, 0.08)
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a clap/stab transient + a tiny riser tail (peak in the first 40 ms)"""
    y = np.zeros((2, ns(0.6)))
    place(y, pan(nrm(thump(r, 170, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    clap = np.zeros(ns(0.15))
    for j, d_ in enumerate((0.0, 0.007, 0.014)):
        cl = bp(r.standard_normal(ns(0.12)), 900, 5000, 2) * np.exp(-tt(0.12) / (0.006 if j < 2 else 0.03))
        G._place_mono(clap, cl * (0.7 if j < 2 else 1.0), d_)
    place(y, pan(nrm(clap), 0.1), 0.0, 0.55)
    stab = chord(lambda m: brass(m2f(m), 0.12, 1.0, r, "stab", scoop=-8, rel=0.06), (65, 69, 72, 77), ns(0.25))
    stab = fades(stab * np.exp(-tt(0.25) / 0.06), 0.0005, 0.03)
    place(y, pan(nrm(stab), -0.1), 0.0, 0.45)
    place(y, pan(nrm(sparkle([89, 93, 96], 0.03, -0.2, 0.2, 0.7)[0]), 0.2), 0.004, 0.18)
    place(y, pan(nrm(fwip(r, 0.24, True)), 0.0), 0.02, 0.18)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)
def riser(r, d=0.8):
    """the swing back into the host: a rising whoosh, peaking at the seam"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(300, 4000, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)

# ============================ MUSIC (own; F major; eighth = 5.5 frames, bar = 44 = one cyc, 8 bars = 352) ============================
CHD = {"F": (41, [65, 69, 72]), "D7": (38, [66, 69, 72]), "Gm7": (43, [65, 70, 74]), "C7": (36, [64, 67, 70]),
       "Bb": (46, [65, 70, 74]), "G7": (43, [65, 71, 74])}
PROG = ["F", "D7", "Gm7", "C7", "F", "Bb", "G7", "C7"]
# the smug host theme (own): (eighth offset, midi, length in eighths); bar 7 = the pickup into bar 0
THEME = [(0, 72, 2), (2, 69, 1), (3, 65, 1), (4, 69, 1), (5, 72, 1), (6, 74, 1), (7, 73, 1),
         (8, 74, 2), (10, 66, 1), (11, 69, 1), (12, 72, 2), (14, 69, 1), (15, 70, 1),
         (16, 74, 1), (17, 70, 1), (18, 67, 1), (19, 70, 1), (20, 74, 2), (22, 77, 1), (23, 76, 1),
         (24, 76, 1), (25, 74, 1), (26, 72, 1), (27, 70, 1), (28, 67, 2), (30, 69, 1), (31, 70, 1),
         (32, 72, 2), (34, 77, 2), (36, 76, 1), (37, 75, 1), (38, 74, 2),
         (40, 74, 1), (41, 77, 1), (42, 74, 1), (43, 70, 1), (44, 65, 2), (46, 67, 1), (47, 69, 1),
         (48, 71, 2), (50, 74, 1), (51, 77, 1), (52, 79, 2), (54, 77, 1), (55, 74, 1),
         (56, 76, 1), (57, 79, 1), (58, 76, 1), (59, 72, 1), (60, 70, 1), (61, 67, 1), (62, 69, 1), (63, 71, 1)]
EF, BAR, PHR = 5.5, 44, 352
def rhodes(f, vel=0.6, r=None, dur=1.0):
    y = fm_bell(f, dur, vel, ratio=1.0, index=1.3, itau=0.12, tau=0.7, r=r)
    return y + 0.15 * fit(fm_bell(f * 2, dur * 0.5, vel, 7.0, 0.6, 0.02, 0.15), len(y))
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, style="host", lead=True):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0 - 0.01: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; nb = CHD[PROG[(bar + 1) % 8]][0]; t = F(fr_)
        if e in (0, 4, 6):
            m = bm if e == 0 else bm + 7 if e == 4 else nb - 1
            M(pan(brass(m2f(m), F(EF * 1.3), 0.75 if e != 6 else 0.55, r_(), "tuba", scoop=-30), -0.1), t, 0.11 * v)
        if e == 0: M(pan(sub_bass(m2f(bm), F(EF * 1.4), 0.5), 0), t, 0.03 * v)
        if e in (2, 6): M(pan(brush(0.75, r_(), 0.22), -0.3), t, 0.05 * v)
        elif style != "follow": M(pan(brush(0.3, r_(), 0.12), -0.3), t, 0.02 * v)
        if e in (3, 7) or (style == "follow" and e == 0):
            for q, c in enumerate(ch): M(pan(rhodes(m2f(c), 0.5, r_(), 0.5 if style != "follow" else 1.2), 0.3), t + 0.006 * q, 0.022 * v)
        if style == "follow" and e == 0 and bar % 2 == 0:
            M(pad([m2f(c) for c in ch], F(2 * BAR - 4), 0.5, r_(), att=0.4, rel=0.4, warm=1100, detune=6), t, 0.02 * v)
    if not lead: return
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                d_ = F(EF * dl) * (0.6 if dl == 1 else 0.85)
                M(pan(bassoon(m2f(m - 12), d_, 0.8, r_()), 0.1), F(fr_), 0.06 * v)
                if style in ("bright", "follow"): M(pan(G.mute_tpt(m2f(m), d_, 0.6, r_()), -0.15), F(fr_), 0.025 * v)
                if style == "follow" and dl >= 2: M(pan(vibes(m2f(m), 0.6, r_(), 1.2), -0.2), F(fr_), 0.035 * v)
PROG2 = ["F", "C7", "Bb", "C7"]
def bulletin(f0, f1, sag):
    """the perky HQ news bulletin: staccato strings arpeggio + pizz bass + typewriter ticks; slows, flattens and thins as he gets bored"""
    fr_ = f0; k = 0; pat = [0, 1, 2, 1, 0, 2, 1, 2]
    while fr_ < f1:
        s = sag(fr_); bend = -1.3 * s; v = 1 - 0.45 * s
        e = k % 8; bm, ch = CHD[PROG2[(k // 8) % 4]]; t = F(fr_)
        if not (s > 0.45 and e % 2 == 1):
            M(pan(cello(m2f(ch[pat[e]] + 12 + bend), 0.08 * (1 + s), 0.7, r_(), att=0.004, rel=0.04, vib=0, bright=1.3), 0.3), t, 0.15 * v)
        if e in (0, 4): M(pan(pluck(m2f(bm + 12 + bend), 0.8, r_(), 0.4, 0.3, 0.2), -0.2), t, 0.22 * v)
        if e in (2, 6): M(pan(snare(0.3, r_(), 0.15, 1.2, 0.6), -0.1), t, 0.05 * v)
        if s < 0.75: M(pan(typewriter(r_(), 1.0 if e % 2 == 0 else 0.6), 0.45), t + 0.01, 0.04 * (1 - s))
        fr_ += EF * (1 + 0.7 * s); k += 1

# 1 THE HOOK + THE TEST (0-252)
theme(0, 253, 1.0, origin=0, style="host")
ev(0, "MUSIC: the smug host theme (own, F major: oom-pah tuba, brushed snare, Rhodes-ish keys, bassoon lead), bar 0 downbeat ON frame 0 (the loop's landing)")
for j, (fr_, m) in enumerate(((43, 79), (47, 84))):
    M(pan(rhodes(m2f(m), 0.7, r_(), 0.9), 0.25), F(fr_), 0.05, name="BEAN's oblivious beam: a smug two-note keys lick (43, 47)" if j == 0 else None)
M(pad([m2f(m) for m in (53, 60, 65, 69, 72)], F(32), 0.8, r_(), att=0.35, rel=0.5, warm=1200, detune=7), F(80), 0.05, 0, "the bliss sigh 'ahhh' (80-110): a warm pad swell (synth, no vocal)")
U(bwomp(r_()), F(212), 0.10, 0, "'Nothing' 212: DEAD STOP: the music drops out to one flat 'bwomp' (deflated muted trumpet)")
ev(F(223), "MUSIC: the theme back under 'right' (223)")
# 2 THE NOSE HQ (253-459)
for j, (fr_, m) in enumerate(((253, 72), (254.8, 77), (256.6, 76))):
    M(pan(add(brass(m2f(m), 0.09, 0.9, r_(), "stab", scoop=-8), 0.5 * glock(m2f(m + 12), 0.6, r_(), 0.4)), 0.1), F(fr_), 0.06,
      name="HARD CUT 253: the own bulletin sting (C-F-E ... and the bell as the 4th note, 259)" if j == 0 else None)
SAG = lambda fr_: float(np.clip((fr_ - 301) / (394 - 301), 0, 1))
bulletin(266, 419, SAG)
ev(F(266), "MUSIC: the perky bulletin (staccato strings, pizz bass, typewriter ticks, 266-300) ... slows, flattens + thins (301-394)")
U(G.slide_whistle(r_(), [(0, 500), (0.4, 1500), (0.47, 1600)], F(15)), F(401), 0.05, 0.1, "the wind-up: a rising slide-whistle (401-415)")
U(pad([m2f(m) for m in (41, 48, 53, 57)], F(16), 0.5, r_(), att=0.05, rel=0.25, warm=380, detune=10), F(419), 0.06, 0,
  "'mutes' 419: the music cuts to a muffled low-pass hush (419-435), then nothing")
# 3 THE FRONT DOOR (460-594)
M(pad([m2f(m) for m in (41, 53, 60, 65, 67, 69, 76)], F(40), 1.0, r_(), att=0.3, rel=1.0, warm=1500, detune=8), F(479), 0.07, 0, "THE TURN (479): the sun swell (Fadd9 pad) ...")
M(pan(chord(lambda m: brass(m2f(m), 0.7, 0.85, r_(), "horn", scoop=-25), (53, 60, 65, 69), ns(1.0)), 0), F(481), 0.05, 0, "... + the bright 'door open' brass bloom (481)")
M(sparkle([84, 88, 91, 96, 100], 0.05, -0.3, 0.15, 0.7, inst=lambda f, r: glock(f, 0.6, r, 1.2)), F(482), 0.04, 0, "... + a glock shimmer (482)")
theme(486, 520, 1.0, fade=([486, 492, 520], [0.4, 1.0, 1.0]), origin=486, style="bright")
ev(F(486), "MUSIC: the theme kicks back in, bright (muted-trumpet doubling), the welcoming 'ta-da' (486-519)")
for j in range(18):
    fr_ = 520 + 5.5 * j; m = 53 + (j // 2)
    M(pan(pluck(m2f(m + 12), 0.8, r_(), 0.25, 0.3, 0.2), -0.2 + 0.03 * j), F(fr_), 0.07 + 0.001 * j,
      name="a tense rising pizzicato as the friend walks in (520-568), a semitone per step-pair" if j == 0 else None)
M(pan(strings_trem(m2f(41), m2f(46), F(48), r_()), -0.2), F(520), 0.025)
K(bwaamp(r_()), F(569), 0.55, 0.0, "'instantly' 569: the comedic recoil 'BWAAMP' stinger (a low tuba + horn cluster, drooping)")
# 4 THE MEME (595-659)
for j, (fr_, m) in enumerate(((595, 72), (601, 69), (607, 72))):
    M(pan(pluck(m2f(m), 0.6, r_(), 0.3, 0.3, 0.2), -0.2), F(fr_), 0.05, name="THE MEME: sparse pizz under the orbiting ring (595-611)" if j == 0 else None)
U(pan(strings_trem(m2f(57), m2f(63), F(9), r_()), 0.1), F(612), 0.035, 0, "the FREEZE 612: everything stops ... the dawning horror (a slow rising string tremolo, 612-620)")
U(pan(breath_drone(m2f(45), m2f(53), F(38), r_()), 0), F(622), 0.05, 0, "the HELD-BREATH tension drone, rising with the green tide (622-659, never resolves: the hard cut 660)")
U(pan(strings_trem(m2f(64), m2f(71), F(38), r_(), 16), 0.2), F(622), 0.02)
# 5 FOLLOW + THE LOOP (660-747)
theme(660, 748, 1.0, origin=TOTAL - PHR, style="follow")
ev(F(660), "MUSIC: FOLLOW: the warm proud reprise (bars 6-7, origin 396): the pickup bar 704-747 lands on 748 == frame 0 = bar 0 (THE LOOP)")

# ============================ BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
FR = np.arange(N) / SR * FPS
ra = rng(748)
# the living room: soft room tone + a far clock (tick-tock, 22-frame steps = 34 per loop) + a distant bird outside + a radiator tick
rt = norm2(G.room_tone(nB / SR, ra))
birds = fit(G.bird_chirps(nB / SR, ra, 0.18, "blackbird"), nB); spar = fit(G.bird_chirps(nB / SR, ra, 0.25, "sparrow"), nB)
room = circ(0.6 * rt + 0.05 * pan(lp(nrm(birds), 4000), -0.6) + 0.035 * pan(lp(hp(nrm(spar), 2500), 6000), -0.7), XL)
clock = np.zeros(N)
for k in range(34): G._place_mono(clock, lp(G.clock_tick(ra, tock=k % 2 == 1), 5000), F(11 + 22 * k))
rad = np.zeros(N)
for tm in (3.1, 8.4, 9.0, 14.7, 19.9, 22.6): G._place_mono(rad, lp(G.tick(ra, 2600, 0.002, 1.0), 6000) * ra.uniform(0.5, 1), tm)
room = room + 0.05 * pan(clock, 0.45) + 0.03 * pan(nrm(rad), 0.6)
# the nose HQ: a cosy hum + a slow "breathing" air through the nostril windows + a desk-lamp buzz
tN = np.arange(N) / SR
hum = norm2(G.room_tone(DUR, ra, 0.6))
ph60 = phase(np.full(N, 55.0)); lamp = lp(sum(np.sin(k * ph60) / k for k in range(1, 12)), 1500)
br = band(N, ra, lambda T: 650 + 300 * np.sin(TAU * 0.28 * T), 0.9, 0.5) * (0.25 + 0.75 * np.sin(TAU * 0.14 * tN) ** 2)
hq = 0.6 * hum + 0.15 * pan(nrm(br), -0.3) + 0.025 * pan(nrm(lamp), 0.4)
hq_lo = np.stack([lp(hq[c], 350) for c in range(2)])
# the hall (cool, muted) and the doorway (outdoor air + birds pouring in)
hall = 0.6 * norm2(G.room_tone(DUR, ra, 0.5)) + 0.15 * np.stack([lp(x, 500) for x in norm2(G.breeze(DUR, ra, 1.0, 0.1, 500))])
wind = norm2(G.breeze(DUR, ra, 1.0, 0.15, 900))
osp = fit(G.bird_chirps(DUR, ra, 0.6, "sparrow"), N); osg = fit(G.bird_chirps(DUR, ra, 0.35, "blackbird"), N)
outdoor = 0.5 * wind + 0.12 * pan(lp(hp(nrm(osp), 2000), 7000), 0.5) + 0.09 * pan(lp(nrm(osg), 5000), -0.4)
inroom = np.interp(FR, [0, 252.9, 253, 478.9, 479, 490, 594.9, 595, 747.9], [1, 1, 0, 0, 0, 0.5, 0.5, 1, 1])
inhq = np.interp(FR, [252.9, 253, 418.9, 419.5, 459.9, 460], [0, 1, 1, 0, 0, 0])
inhqlo = np.interp(FR, [418.9, 419.5, 459.9, 460], [0, 0.55, 0.55, 0])
inhall = np.interp(FR, [459.9, 460, 479, 495, 594.9, 595], [0, 1, 1, 0.3, 0.3, 0])
inout = np.interp(FR, [478, 479, 492, 594.9, 595, 659.9, 660], [0, 0, 0.8, 0.8, 0.35, 0.35, 0])
amb = room * inroom[None, :] + hq * inhq[None, :] + hq_lo * inhqlo[None, :] + hall * inhall[None, :] + outdoor * inout[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the living room: soft room tone, a far tick-tock clock (34 per loop), a distant bird outside, a radiator tick (CIRCULAR 747 -> 0)")
ev(F(253), "AMB: THE NOSE HQ: a cosy hum + slow 'breathing' air through the nostril windows + a desk-lamp buzz")
ev(F(419), "AMB: the MUTE cuts the room tone: the HQ hum drops to a low muffled hum (419-459)")
ev(F(460), "AMB: THE HALL: a cool muted room tone; outdoor air + birds pour in at THE TURN (479-492)")

# ============================ SFX ============================
# 1 THE HOOK (0-252)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: a tight kick + a clap / brass stab transient + a tiny riser tail (peak < 40 ms)")
for j, fr_ in enumerate((14, 718)):
    S(G.squeak(r_(), 560, 820, 0.16, 1.0, 30), F(fr_), 0.022, 0.15, "the presenting 'ta-da' pump squeaks (cyc-timed: 14, 718 before the loop)" if j == 0 else None)
S(smell_motif(r_(), 62, 0.7, 4, 0.7), F(3), 0.05, -0.3, "THE SMELL MOTIF: the wisps' wobbly clarinet glide + waft (3-24)")
D(bwoing_waft(r_()), F(24.5), 0.24, 0.15, "'smell' 25: the sock wisp BOOP: a wobbly 'bwoing-waft' + a tiny nose 'boop'")
S(inhale_long(r_(), F(17)), F(63), 0.09, 0, "the huge proud INHALE (63-80): a long rising 'sniiiff' + the wisps sucked in (slurpy whoosh)")
S(rubber_creak(r_(), F(16), 25, 55, 0.6), F(84), 0.03, 0.4, "the cat's deadpan head-turn: a tiny comic creak (84-100)")
S(G.whoosh(F(31), r_(), F(18), 300, 1300, 0.8, 0.2, 0.3), F(127), 0.025, 0, "the camera push-in: a soft whoosh (127-158)")
S(tink(r_(), 4600), F(136), 0.05, 0.3, "'try it': the cheeky wink 'tink' (136)")
S(breath(r_(), F(10), 900, 2500, True, 0.05), F(166), 0.04, -0.2, "the shoulder hunch: a fabric 'shff' (166-176)")
for j, fr_ in enumerate((176, 194)):
    D(big_sniff(r_(), 0.34 if j == 0 else 0.3), F(fr_), 0.42 - 0.04 * j, -0.1,
      "THE SLEEVE TEST: TWO BIG SNIFFS (176, 194: honking, comic, nasal synth noise, no voice)" if j == 0 else None)
D(plink(r_()), F(212), 0.08, 0.1, "'Nothing' 212: + a deadpan 'nothing' plink ...")
S(G.cricket(0.5, r_(), 4400, 0.3), F(213), 0.015, 0.5, "... + a lone cricket chirp in the dead air (213-225)")
S(bwoo_bwee(r_()), F(222), 0.06, 0.3, "the smug shrug: a two-note 'bwoo-bwee' (222-236)")
S(smell_motif(r_(), 65, 0.6, 3, 0.6), F(238), 0.035, -0.4, "the wisps still swirl round him: the smell motif (238)")
# 2 THE NOSE HQ (253-459)
S(waft(r_(), 0.5, 300, 1400), F(255), 0.06, -0.6, "the wisp wafts in through the left nostril window (256)")
D(brass_bell(r_(), 1397.0, 2.6, 1.0), F(259), 0.28, 0.2, "'nose' 259: THE BRASS SMELL BELL DING (bright, long ring)")
S(G.boing(r_(), 260, 0.7), F(261), 0.06, -0.1, "+ the reporter's springy jump-up 'boing' (261)")
S(smell_motif(r_(), 64, 0.6, 2, 0.6), F(316), 0.035, -0.5, "the same wisp again (318)")
for j, (fr_, g_, fl, dl, du) in enumerate(((321, 0.13, 0.3, 0.25, 1.4), (352, 0.09, 0.7, 0.5, 0.9), (365, 0.065, 1.1, 0.7, 0.6), (377, 0.045, 1.6, 0.85, 0.4))):
    D(brass_bell(r_(), 1397.0, du, 1.0, fl, dl), F(fr_), g_, 0.2, "the dings feebler + feebler (321, 352, 365, 377: quieter, flatter, shorter)" if j == 0 else None)
for j, fr_ in enumerate((334, 346, 358, 370, 382)):
    S(G.swish(r_(), 0.18), F(fr_), 0.018, (-0.5, 0.5)[j % 2], "the day/night cycle: a quick 'swish' per sun / moon pass (334-382)" if j == 0 else None)
S(owl_hoot(r_()), F(338), 0.012, 0.5, "a tiny owl hoot at night (338, synth)")
S(rooster_chirp(r_()), F(347), 0.010, -0.5, "a rooster-ish slide chirp at dawn (347, synth)")
S(yawn_big(r_(), F(22)), F(362), 0.06, 0.1, "the reporter's big YAWN (362-384: a synth formant sweep, no voice)")
H(mute_slam(r_()), F(418.6), 0.55, 0.1, "'mutes' 419: THE MUTE SLAM: a big rubbery BONK + a click + the sock 'flump' + the bell muffled to a dull thud")
S(G.whoosh(F(9), r_(), F(5), 2500, 700, 0.7, 0.05, 0.4), F(426), 0.025, 0.1, "the mask slide 'shhp' (426-434)")
S(G.snore(r_(), 0.5, 30, 0.4, 1500), F(437), 0.03, 0.1, "THE PAUSE: the reporter's tiny snore (437, 453) over the low HQ hum")
S(G.snore(r_(), 0.2, 30, 0.3, 0), F(453), 0.02, 0.1)
# 3 THE FRONT DOOR (460-594)
for j, (fr_, g_) in enumerate(((463, 0.10), (471, 0.08))):
    S(doorbell(r_()), F(fr_), g_, 0.25, "THE DOORBELL: an original two-note electric chime, Bb5 -> F5 (463, 471)" if j == 0 else None)
S(handle_creak(r_(), F(5)), F(474), 0.05, -0.1, "the handle turning creak (474-478) ...")
S(hover_tone(r_(), F(5)), F(474), 0.008, 0, "... + a held-breath lean (a thin tension tone)")
H(door_yank(r_()), F(478.6), 0.6, -0.1, "THE TURN 479: the door YANK: a latch clack + a hinge creak + the swing whoosh")
S(whoomph(r_()), F(479.5), 0.10, 0, "the sun 'whoomph' (479-499) + outdoor air pours in")
S(sparkle([96, 100, 103, 108], 0.04, -0.2, 0.15, 0.6), F(481), 0.02, 0.2, "the squint: a bright shimmer (481-492)")
S(footsteps(r_(), [526, 533, 540, 547]), F(526), 0.04, 0.2, "the friend's footsteps in (526-547)")
S(add(nrm(waft(r_(), F(24), 200, 1500, 4)), 0.6 * nrm(clar([(0, 55), (0.4, 58), (0.8, 62)], F(24), 0.8, r_(), 3.5, 55))), F(538), 0.06, 0.3,
  "the WALL of wisps rolling at him: a rising wobbly waft swell (538-562)")
for j, fr_ in enumerate((553, 558)):
    S(G.sniff(r_()), F(fr_), 0.035, 0.3, "his hopeful little sniff (553-563)" if j == 0 else None)
H(blast(r_()), F(568.6), 0.32, 0.2, "'instantly' 569: THE BLAST: a big comic 'FWOOMPH' gust + a cartoon boing-wobble + the glasses 'tink'")
S(wilt(r_()), F(571), 0.05, 0.4, "the DAISY WILT (571-588): a sad descending slide-whistle 'fwee-oo' ...")
S(G.plip(r_()), F(588), 0.04, 0.4, "... + a tiny droop 'plip' (588)")
# 4 THE MEME (595-659)
S(autopan(clar([(0, 67), (0.2, 69), (0.4, 66), (0.6, 68)], F(14), 0.7, r_(), 6.0, 45), 2.4), F(595), 0.04, 0, "the wisp ring orbits: a circling warble (595-609, autopanned)")
S(G.swish(r_(), 0.2), F(598), 0.03, -0.3, "the side-step + the ring following (597-607)")
S(G.sniff(r_()), F(604), 0.05, 0, "the shoulder sniff again (604)")
D(tink(r_(), 3100), F(612), 0.06, 0, "THE FREEZE 612: a sharp 'dink' (the music stops)")
K(inflate(r_()), F(621), 0.75, 0.0, "THE GREEN PUFFER 621: the cheeks inflating 'fwoomp' + a rising balloon-inflate squeak")
for j, fr_ in enumerate((632, 638, 644)):
    S(G.plip(r_()), F(fr_), 0.03, (-0.2, 0.2, -0.1)[j], "tear 'plip's (632, 638, 644)" if j == 0 else None)
K(puff_sting(r_()), F(642), 1.0, 0.0, "the comedic sting in the gap after 'too.' (642: a dissonant brass stab + timpani + a squealing slide)")
for j, fr_ in enumerate((646, 647.5, 653, 654.5)):
    S(tik(r_(), 3400), F(fr_), 0.025, 0.3, "the eye twitch 'tik-tik' (646-655)" if j == 0 else None)
S(lp(kazoo([(0, 57), (0.1, 59), (0.16, 57), (0.24, 57), (0.32, 60), (0.42, 58)], 0.46, 0.6, r_()), 900), F(648), 0.03, -0.1,
  "a muffled 'mm-mm!' strain (648-660, a low-passed kazoo synth, no voice)")
# 5 FOLLOW + THE LOOP (660-747)
H(pah(r_()), F(660), 0.42, 0, "'Follow' 660: 'PAH!': a huge comic exhale gust + a rubbery deflate 'pfffbbt' (clean)")
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(665), 0.05, 0.3, "the FOLLOW sign 'bloop' (665) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(668), 0.025, 0.3, "... + sparkle (668-674)")
S(waft(r_(), 1.0, 1200, 400, 2.5), F(690), 0.03, -0.3, "the wisps scatter + drift back: a soft waft (690-720)")
S(tink(r_(), 4800), F(697), 0.05, -0.2, "the wink 'tink' (697)")
for j, fr_ in enumerate((712, 715)):
    S(poof(r_()), F(fr_), 0.05, (0.35, 0.1)[j], "THE LOOP: the POOF: two soft 'pff' puffs (712, 715)" if j == 0 else None)
S(riser(r_(), F(31)), F(717), 0.06, 0, "the swing back into the host: a rising whoosh (717-747) building into frame 0's HIT")
S(smell_motif(r_(), 60, 0.8, 5, 0.5), F(722), 0.03, -0.3, "+ the smell motif returning round him (722-746)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "u": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12),
      "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10), "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.04),
      "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07), "k": (make_ir(1.0, 71, pre=0.012, hf=0.7), 0.10)}
HQ_IR = (make_ir(0.35, 13, pre=0.004, hf=0.5), 0.12)
HALL_IR = (make_ir(0.8, 19, pre=0.01, hf=0.5), 0.12)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = HQ_IR if (k in "sd" and CUTS[i] == 253) else HALL_IR if (k in "sh" and CUTS[i] == 460) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 747 -> 0: no fade; the living-room bed + clock are circular; the FOLLOW pickup bar + the riser land on frame 0's HIT + downbeat")
# the music's own stops: 'Nothing' (212-223), the MUTE (419) through THE PAUSE to THE TURN (479), the BLAST (569-594), the FREEZE (612-659)
gm = np.interp(FR, [0, 211.4, 212.0, 222.6, 223.4, 418.8, 419.2, 478.8, 479, 568.4, 569.0, 594.9, 595, 611.4, 612, 659.9, 660],
               [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1])
BUS["m"] = BUS["m"] * gm[None, :] + BUS["u"]
ev(F(436), "THE PAUSE 436-478: NO music; the reporter's snore + the low HQ hum, then (hard cut 460) the dark hall, doorbell, handle creak")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -23.0)); SFX_T = float(os.environ.get("SFX_T", -23.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -34.0))
STING_REL = float(os.environ.get("STING_REL", -1.0))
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
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(momentary(BUS["h"], 0.1).max())) / 20)
sting = BUS["k"] * 10 ** ((float(mv0.max()) + STING_REL - float(momentary(BUS["k"], 0.1).max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.0 * duck) / 20), 4.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
hm = hm + mk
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
for a_, b_, lab_ in [(0, 253, "HOOK"), (253, 436, "HQ"), (436, 479, "PAUSE"), (479, 595, "DOOR"), (595, 660, "MEME"), (660, 748, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); ms_ = momentary(s * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("MUTE 419", 419, 425), ("YANK 479", 479, 485), ("BLAST 569", 569, 575), ("PUFF 621", 621, 640), ("STING 642", 642, 655), ("PAH 660", 660, 668)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "hit momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for lab_, a_, b_ in (("SNIFFS 176-200", 176, 200), ("BELL 259", 259, 266), ("DOORBELL 463", 463, 478), ("BOOP 25", 25, 32)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx momentary", round(float(ms_[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
