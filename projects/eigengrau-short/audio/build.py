# Sound for "Own Grey" (EigengrauShort), Bean Stories: 38.9333 s (1168 frames @ 30 fps), 48 kHz stereo, N = 1868800.
# Adapted from swallow-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions are used (vox / babble / eek / hm / hurrah ...): the "crowd murmur" is a synth noise pad, the squint is a
# rubber squeak. All melodies are original. No real alarm / siren / notification tones (the siren is an own cartoon slide-whistle wee-woo).
# Cues keyed off /home/user/lookmatch/EIGEN_BRIEF.md (AUDIO) + story.ts (FIZZ_P 16, CUTS) + ../voice/words.json.
# THE CONCEPT: A COSY BEDTIME MYSTERY -> A DISCO OF LIGHT.
#   (1) THE FIZZ: a warm filtered pink-noise hiss + tiny seeded "pips" (period 16 frames; 1168 = 73 x 16, seeded per period = THE LOOP).
#   (2) An own tiptoeing pizzicato + celesta "bedtime mystery" theme in D minor (quarter = 16 frames, bar = 64 frames, global grid),
#       a funk-lite groove at Brain HQ ("LIGHT!"), a golden D-major version after THE TURN, the mystery reprise at FOLLOW.
# Hard cuts (48, 86, 744, 983, 1081) = per-section buffers with 4 ms ramps; the portal (212-250) and 870 are continuous.
# THE LOOP: the fizz bed + pips + the bedroom bed are circular pure functions of the global frame; the last section's tail wraps
# onto the start; every ducker / limiter runs circularly; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, pluck, pad, brass, celesta, sub_bass, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1168
DUR = TOTAL / FPS; N = 1868800
assert N == ns(DUR) and SR == 48000 and abs(DUR - 38.9333) < 1e-3 and TOTAL * SR // FPS == N == 1868800
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261207 + 91)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 48, 86, 744, 983, 1081, 1168]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a")  # music, sfx (room), sfx dry, the hits (POP, LIGHT!, PEAK), ambience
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
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def pan_sweep(m, p0, p1):
    p = np.linspace(p0, p1, len(m)); return np.stack([m * np.cos((p + 1) * np.pi / 4), m * np.sin((p + 1) * np.pi / 4)])

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06, dec=None):
    """a soft filtered-noise air puff (band sweeping lo -> hi or hi -> lo); not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * (np.exp(-t / dec) if dec else np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5)
    return fades(nrm(z) * env, 0.003, 0.02)
def pat(r):
    """a soft palm 'pat': a skin slap (band noise, 8 ms) + a tiny low thump"""
    n = ns(0.12); t = np.arange(n) / SR
    sl = bp(r.standard_normal(n), 700, 3500, 2) * np.exp(-t / 0.008) * (1 - np.exp(-t / 0.0006))
    return fades(add(nrm(sl), 0.6 * nrm(thump(r, 180, 90, 1.0, 0.1, 0.03))), 0.0004, 0.03)
def chalk_tok(r):
    return fades(add(nrm(G.woodblock(r, 620, 1.0, 0.12)), 0.25 * nrm(bp(r.standard_normal(ns(0.06)), 2000, 8000, 1) * np.exp(-tt(0.06) / 0.015))), 0.0005, 0.02)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 * (1 - 0.1 * i))
    return sh
def fwip(r, d=0.12, up=True):
    """a quick card slide 'fwip' (a short band-swept whoosh)"""
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def pip(r, f, d=0.045):
    t = tt(d); y = np.sin(phase(f * (1 + 0.04 * np.exp(-t / 0.006)))) * np.exp(-t / (d * 0.3)) * (1 - np.exp(-t / 0.0015))
    return fades(y, 0.0005, 0.008)
def squelch(r, d=0.22, f0=500, f1=1300):
    """a wet roller 'squish': a fluttering wet formant sweep through band noise + tiny bubbles"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fc = f0 * (f1 / f0) ** u
    z = shape(colored(n, r, 0.6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.35) ** 2), 512, 128)[:n]
    z = z * (0.6 + 0.4 * np.sin(TAU * 38 * t) ** 2)
    y = nrm(z) * np.sin(np.pi * u) ** 0.7 + 0.25 * nrm(fit(G.bubbles(d, r, 40, 400, 1200, (0.004, 0.012), rise=(4, 10)), n))
    return fades(y, 0.003, 0.03)
def fwump(r):
    """the curtain YANK: a heavy cloth 'FWUMP' (a low cloth whoosh + a soft thud) + curtain rings rattling along a rod"""
    d = 1.0; n = ns(d); t = np.arange(n) / SR
    wh = G.whoosh(0.6, r, 0.14, 150, 1800, 0.9, 0.15, 0.3)
    cloth = bp(colored(n, r, 0.5), 250, 5000, 1) * np.exp(-((t - 0.12) / 0.1) ** 2) * (0.7 + 0.3 * smooth_noise(n, r, 30))
    th = thump(r, 120, 50, 1.0, 0.45, 0.1)
    rings = G.rattle(0.5, r, 50, np.interp(np.linspace(0, 1, ns(0.5)), [0, 0.1, 1], [0.3, 1, 0]), heavy=False)
    y = add(nrm(wh), 0.7 * nrm(cloth), at(0.8 * nrm(th), 0.1), at(0.3 * nrm(rings), 0.04))
    return fades(nrm(y), 0.003, 0.08)
def big_whoosh(r, d=0.8, pk=0.22):
    """a big wide curtain WHOOSH (two decorrelated whoosh layers, sweeping R -> L)"""
    a_ = nrm(G.whoosh(d, r, pk, 160, 3200, 1.0, 0.2, 0.35)); b_ = nrm(G.whoosh(d, r, pk * 1.1, 220, 4200, 1.0, 0.2, 0.45))
    n = max(len(a_), len(b_)); a_, b_ = fit(a_, n), fit(b_, n)
    return fades(pan_sweep(a_, 0.7, -0.7) + 0.5 * pan_sweep(b_, -0.3, 0.3), 0.01, 0.05)
def sun_swell(d, r, rise=0.45):
    """THE SUN BLASTING IN: a bright rising choir-like pad swell (own synth: detuned pads + glassy tremolo partials), D major"""
    p = pad([m2f(m) for m in (50, 57, 62, 66, 69, 74)], d, 0.85, r, rise, 0.9, 2800, 10)
    n = p.shape[1]; T = np.arange(n) / SR
    gl = sum(np.sin(TAU * m2f(m) * T + r.uniform(0, TAU)) for m in (81, 86, 90, 93)) * (0.6 + 0.4 * np.sin(TAU * 7 * T)) * 0.14
    gl = gl * np.clip(T / rise, 0, 1) ** 2 * np.exp(-np.maximum(T - rise, 0) / 0.9)
    air = bp(colored(n, r, 0.3), 3000, 11000, 1) * np.clip(T / rise, 0, 1) ** 2 * np.exp(-np.maximum(T - rise, 0) / 0.5) * 0.05
    return p + np.stack([gl + air, np.roll(gl, 220) + air[::-1]])
def warm_wobble(d, r):
    """the heat shimmer: a warm wobbly 'wooo' (a detuned sine stack with a slow wide vibrato, swelling) + a soft air shimmer"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = m2f(62) * (1 + 0.025 * np.sin(TAU * 5.5 * t) * u + 0.003 * smooth_noise(n, r, 3))
    y = sum(np.sin(phase(f * k * (1 + dt))) / k ** 1.4 for k, dt in ((1, 0), (1, 0.004), (2, -0.003), (3, 0.002)))
    y = lp(y, 1800) * np.sin(np.pi * u) ** 0.8
    sh = bp(colored(n, r, 0.3), 2500, 9000, 1) * (0.5 + 0.5 * np.sin(TAU * 11 * t)) * np.sin(np.pi * u) * 0.08
    return fades(np.stack([y + sh, np.roll(y, 150) - sh]), 0.03, 0.06)
def rise_whistle(r, d, f0=700, f1=1900):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d) * (1 + 0.01 * np.sin(TAU * 6 * t))
    y = np.sin(phase(f)) + 0.06 * np.sin(2 * phase(f)); return fades(y * np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.05, 0, 1), 0.003, 0.02)
def bright_pop(r):
    """THE POP: a crisp bright cork-pop (click + cork drop + bubble burst) + a crystalline 'ting' spark (two high glassy partial sets)"""
    y = nrm(G.big_pop(r))[:ns(0.6)]
    ting = add(glock(m2f(98), 0.9, r, 1.2), at(0.7 * glock(m2f(105), 0.8, r, 1.1), 0.035), 0.4 * modal(1.0, [(m2f(98) * 2.76, 0.6, 0.25), (m2f(105) * 2.0, 0.4, 0.35)], r))
    crack = hp(r.standard_normal(ns(0.006)), 3000, 2) * np.exp(-tt(0.006) / 0.001)
    return fades(add(0.9 * fades(y, 0.0003, 0.08), 0.65 * nrm(ting), 0.5 * crack), 0.0003, 0.1)
def zip_up(r, d):
    """THE RIDE: the spark's 'zzzzhoooom' up the cable: a buzzy electric tone sweeping up + a comet whoosh, doppler-bent near the end"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 180 * (2600 / 180) ** (u ** 1.4) * (1 - 0.08 * np.clip((u - 0.85) / 0.15, 0, 1))
    ph = phase(f); y = sum(np.sin(k * ph) / k for k in range(1, 9))
    y = y * (0.7 + 0.3 * np.sin(phase(np.full(n, 62.0))) ** 2)  # the 'zzz' buzz
    y = bp(y, 150, 7000, 1)
    wh = fit(G.whoosh(d, r, d * 0.85, 400, 5000, 0.9, 0.1, 0.4), n)
    env = np.clip(u / 0.1, 0, 1) ** 1.2 * np.clip((1 - u) / 0.04, 0, 1)
    return fades(pan_sweep((0.6 * nrm(y) + 0.5 * nrm(wh)) * env, -0.7, 0.6), 0.01, 0.02)
def siren(r, d, rate=8):
    """an own cartoon two-tone 'wee-woo' (a slide-whistle tone gliding between two notes, wobbly): never a real siren tone"""
    n = ns(d); t = np.arange(n) / SR
    tgt = np.where(np.floor(t * FPS / rate) % 2 == 0, m2f(83), m2f(78))
    f = lp(tgt, 18, 1) * (1 + 0.015 * np.sin(TAU * 7 * t))
    ph = phase(f); y = np.sin(ph) + 0.1 * np.sin(3 * ph + 0.2) + 0.12 * np.sin(2 * ph)
    env = np.clip(t / 0.05, 0, 1) * np.clip((d - t) / 0.2, 0, 1)
    return fades(lp(y, 4500) * env, 0.01, 0.04)
def light_sting(r):
    """the comedic 'LIGHT!' sting: a bright brass stab chord (D major, own voicing) with a fall-off + cymbal splash + a springy boing"""
    y = np.zeros(ns(1.4))
    for j, m in enumerate((62, 66, 69, 74, 78)):
        G._place_mono(y, brass(m2f(m), 0.32, 0.95, r, "stab", rel=0.12, fall=-1.5 if j == 4 else 0), 0.004 * j)
    y = add(nrm(y), 0.35 * nrm(cymbal(0.8, r, 1.2, 1.2)), 0.4 * nrm(G.boing(r, 220, 0.5)))
    return fades(nrm(y), 0.001, 0.15)
def roller(r, d):
    """the paint roller 'squish-squish' (a squelch every 8 frames)"""
    y = np.zeros(ns(d + 0.4)); tm = 0.0; k = 0
    while tm < d - 0.1: G._place_mono(y, squelch(r, 0.2, 420 + 80 * (k % 2), 1100 + 200 * (k % 2)) * (0.8 + 0.2 * (k % 2)), tm); tm += F(8); k += 1
    return fades(y, 0.01, 0.05)
def can_pop(r):
    """the paint-can lid pop: a small tinny cork 'pok' + a metal lid ring"""
    t = tt(0.25); cork = np.sin(phase(np.geomspace(900, 300, len(t)))) * np.exp(-t / 0.03) * (1 - np.exp(-t / 0.0005))
    ring = modal(0.5, [(2350, 0.4, 0.12), (3720, 0.25, 0.08), (5100, 0.12, 0.05)], r)
    return fades(add(nrm(cork), 0.35 * nrm(ring), 0.4 * nrm(hp(r.standard_normal(ns(0.004)), 2500))), 0.0003, 0.05)
def slap(r):
    """THE EIGENGRAU LABEL SLAP: a big wet 'SPLAT-thwack' (the splat + a flat slap crack + a low thump)"""
    crack = bp(r.standard_normal(ns(0.03)), 900, 6000, 2) * np.exp(-tt(0.03) / 0.006)
    return fades(np.tanh(1.3 * nrm(add(nrm(G.splat(r)), 0.7 * nrm(crack), 0.6 * nrm(thump(r, 140, 55, 1.0, 0.3, 0.07))))), 0.0003, 0.08)
def schwack(r):
    """BLACKER!: a chalky 'SCHWACK' stamp (rubber stamp thunk + a chalk-dust burst)"""
    dust = bp(colored(ns(0.3), r, 0.3), 2500, 10000, 1) * np.exp(-tt(0.3) / 0.07)
    return fades(np.tanh(1.2 * nrm(add(nrm(G.stamp(r)), 0.45 * nrm(dust), 0.5 * nrm(G.knock(r, 1.0))))), 0.0003, 0.05)
def gliss_up(r, d):
    """the realise: a rising 'uh...' string glissando (detuned bowed-saw voices sliding up a sixth)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    out = np.zeros(n)
    for m0, det in ((57, 0.0), (62, 0.004), (66, -0.003)):
        f = m2f(m0) * 2 ** (9 * u ** 1.3 / 12) * (1 + det + 0.004 * np.sin(TAU * 5.5 * t))
        ph = phase(f); out += sum(np.sin(k * ph) / k for k in range(1, 12))
    return fades(lp(out, 2400) * np.clip(u / 0.15, 0, 1) * (0.4 + 0.6 * u), 0.02, 0.006)
def uhoh_whine(r, d):
    """a rising cartoon 'uh-oh' whine under the tremble (a thin wobbling tone creeping up, tremble growing)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 1], [440, 980]) * (1 + (0.005 + 0.03 * u) * np.sin(TAU * 11 * t))
    ph = phase(f); y = np.sin(ph) + 0.3 * np.sin(2 * ph + 0.5) + 0.1 * np.sin(3 * ph)
    return fades(bp(y, 300, 4000, 1) * (0.3 + 0.7 * u ** 1.2), 0.02, 0.01)
def kaboom(r):
    """THE MIND-BLOWN STING (1000): a big soft cartoon boom + a bottle-cork 'PWOOSH' lid pop + a cosmic shimmer sweep up"""
    d = 2.6; n = ns(d); t = np.arange(n) / SR
    boom = fit(nrm(G.big_boom(r)), n)
    lid = fit(nrm(G.big_pop(r)), n)
    pw = fit(nrm(G.whoosh(0.7, r, 0.05, 3500, 500, 1.1, 0.25, 0.6)), n)
    f = 600 * (6000 / 600) ** np.clip(t / 1.2, 0, 1)
    sw = sum(np.sin(phase(f * k * (1 + 0.003 * k))) for k in (1, 1.5, 2.01)) * np.clip(t / 0.15, 0, 1) * np.exp(-t / 0.6) * 0.25
    return fades(np.tanh(1.4 * nrm(0.95 * boom + 0.95 * lid + 0.45 * pw + sw)), 0.0003, 0.3)
def flash_whomp(r):
    """the hard-cut flash at 983: a short punchy low 'whomp' + a bright air flick"""
    return fades(add(nrm(thump(r, 150, 45, 1.0, 0.35, 0.08)), 0.35 * nrm(G.whoosh(0.25, r, 0.02, 4000, 800, 1.0, 0.1, 0.6))), 0.0004, 0.06)
def portal_swirl(r, d):
    """THE PORTAL 'whoomp' swirl INTO the eye: rising filtered noise with a circling pan + a rising low sine, landing soft"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fc = 200 * (2200 / 200) ** (u ** 1.5)
    z = shape(colored(n, r, 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.6) ** 2), 1024, 256)[:n]
    z = nrm(z) * (0.75 + 0.25 * np.sin(TAU * (2 + 6 * u) * t))
    lo = np.sin(phase(110 * 2 ** (2 * u ** 1.5))) * 0.5
    env = np.clip(u / 0.2, 0, 1) ** 1.5 * np.interp(u, [0, 0.8, 1], [1, 1, 0.15])
    m = (z + lo) * env; p = np.sin(TAU * (0.5 + 1.5 * u) * t) * 0.6
    return fades(np.stack([m * np.cos((p + 1) * np.pi / 4), m * np.sin((p + 1) * np.pi / 4)]), 0.02, 0.06)
def mitt_run(r, n_=9, gap=F(2.4)):
    """the mitt WAVE: a rippling run of little 'pop-pop-pop' mitt claps down the row (L -> R)"""
    y = np.zeros((2, ns(gap * n_ + 0.3)))
    for k in range(n_):
        c = add(nrm(pat(r)), 0.4 * nrm(G.bloop(500 + 30 * k, 900 + 40 * k, 0.06, 1.0, 0.02, 0.2)))
        place(y, pan(c, -0.8 + 1.6 * k / (n_ - 1)), gap * k, 0.8 + 0.2 * np.sin(k))
    return y
def cosmic_pad(d, r):
    """THE BLACK HOLE: a slow phasing 'cosmic' chord (Bb / Dm add9 colours, own) with a sweeping comb"""
    p = pad([m2f(m) for m in (46, 57, 62, 64, 69, 76)], d, 0.7, r, 0.5, 0.4, 2200, 12)
    n = p.shape[1]; T = np.arange(n) / SR
    lfo = 0.5 + 0.5 * np.sin(TAU * 0.35 * T)
    dl = (40 + 160 * lfo).astype(int); idx = np.clip(np.arange(n) - dl, 0, n - 1)
    return 0.6 * p + 0.4 * p[:, idx]
def blink_plink(r):
    return fades(add(nrm(G.bloop(900, 1500, 0.08, 1.0, 0.03, 0.1)), 0.4 * nrm(glock(m2f(93), 0.5, r, 0.4))), 0.0005, 0.03)
def angel_swell(d, r):
    """'next to light': a bright angelic shimmer swell (high detuned pad + glassy tremolo partials), D major"""
    p = pad([m2f(m) for m in (74, 78, 81, 86)], d, 0.6, r, d * 0.5, 0.8, 5000, 9)
    n = p.shape[1]; T = np.arange(n) / SR
    gl = sum(np.sin(TAU * m2f(m) * T + r.uniform(0, TAU)) for m in (93, 98, 102)) * (0.5 + 0.5 * np.sin(TAU * 9 * T)) * 0.08 * np.clip(T / (d * 0.5), 0, 1)
    return p + np.stack([gl, np.roll(gl, 300)]) * np.exp(-np.maximum(T - d, 0) / 0.5)[None, :]
def hourglass_tick(r):
    t = tt(0.03); y = bp(r.standard_normal(len(t)), 3000, 9000, 1) * np.exp(-t / 0.003) + 0.3 * np.sin(phase(np.full(len(t), 3800.0))) * np.exp(-t / 0.004)
    return fades(y, 0.0003, 0.008)
def footsteps(r, frames, scuff=0.3):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.5))
    for k, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, scuff)) * (0.85 + 0.15 * (k % 2)), F(fr_ - frames[0]))
    return fades(lp(y, 5000), 0.002, 0.05)
def tiny_q(r):
    """the hero's nervous 'hm?': a synth rising question blip (not a voice)"""
    t = tt(0.22); f = np.interp(t, [0, 0.12, 0.22], [330, 320, 520]); y = np.sin(phase(f)) + 0.2 * np.sin(2 * phase(f))
    return fades(lp(y, 2000) * np.sin(np.pi * t / 0.22) ** 0.5, 0.005, 0.02)

# ============================ MUSIC (own; D minor; quarter = 16 frames, bar = 64 frames; global grid from frame 0) ============
CH = {"Dm": (38, [62, 65, 69]), "Bb": (34, [62, 65, 70]), "Gm": (43, [62, 67, 70]), "A7": (33, [61, 64, 67]),
      "D": (38, [62, 66, 69]), "G": (43, [62, 67, 71]), "Em": (40, [64, 67, 71])}
PROG = ["Dm", "Bb", "Gm", "A7"]; GPROG = ["D", "G", "Em", "A7"]
TUNE = [(0, 62, 8), (8, 65, 8), (16, 69, 8), (24, 68, 4), (28, 69, 4), (40, 65, 8), (48, 62, 16),
        (64, 62, 8), (72, 65, 8), (80, 70, 8), (88, 69, 8), (96, 67, 16), (112, 65, 8), (120, 62, 8),
        (128, 67, 8), (136, 70, 8), (144, 74, 8), (152, 73, 4), (156, 74, 4), (168, 70, 8), (176, 67, 16),
        (192, 69, 8), (200, 73, 8), (208, 76, 8), (216, 73, 8), (224, 69, 8), (232, 67, 8), (240, 64, 8), (248, 61, 8)]  # own 4-bar tiptoe theme
GOLD = {65: 66, 70: 71, 77: 78}
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def mystery(f0, f1, vol=1.0, fade=None, tune=True):
    """the tiptoeing bedtime mystery: staccato pizz bass on the 8ths (root / fifth / octave tiptoe), soft celesta + pizz tune"""
    for fr_ in range(int(np.ceil(f0 / 8)) * 8, f1, 8):
        k = fr_ // 64; bm, ch = CH[PROG[k % 4]]; b = (fr_ % 64) // 8; v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        m = bm + 12 + (0, 7, 12, 7, 0, 7, 12, 10)[b]
        M(pan(pluck(m2f(m), 0.55 if b % 2 else 0.7, r_(), 0.22, 0.35, 0.2), -0.2), F(fr_), 0.09 * v)
        if b in (2, 6):
            for j, mm in enumerate(ch): M(pan(pluck(m2f(mm), 0.4, r_(), 0.18, 0.5, 0.2), 0.3 - 0.15 * j), F(fr_) + 0.004 * j, 0.03 * v)
    if tune:
        for c in range(int(f0 // 256) - 1, int(f1 // 256) + 1):
            for o, m, dl in TUNE:
                fr_ = 256 * c + o
                if f0 - 0.01 <= fr_ < f1:
                    v = lvl(fr_, vol, fade)
                    if v <= 0.01: continue
                    M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.2), F(fr_), 0.06 * v)
                    M(pan(pluck(m2f(m), 0.6, r_(), 0.35, 0.55, 0.2), -0.05), F(fr_) + 0.003, 0.05 * v)
def golden(f0, f1, vol=1.0, fade=None):
    """THE GOLDEN version (D major): warm synth pads per bar, a soft sub on 1 + 3, soft brass chords on 2 + 4, the theme on glock + horn"""
    for fb in range(int(np.floor(f0 / 64)) * 64, f1, 64):
        k = fb // 64; bm, ch = CH[GPROG[k % 4]]
        a = max(fb, f0); b_ = min(fb + 64, f1)
        if b_ - a < 6: continue
        M(pad([m2f(m - 12) for m in ch] + [m2f(bm + 12)], F(b_ - a) + 0.1, 0.55, r_(), 0.2, 0.5, 1600, 7), F(a), 0.05 * lvl(a, vol, fade))
        for o in (0, 32):
            if a <= fb + o < b_:
                M(pan(sub_bass(m2f(bm), F(14), 0.7, 0.08), -0.1), F(fb + o), 0.13 * lvl(fb + o, vol, fade))
                M(pan(pluck(m2f(bm + 12), 0.6, r_(), 0.4, 0.4, 0.2), -0.2), F(fb + o), 0.05 * lvl(fb + o, vol, fade))
        for o in (16, 48):
            if a <= fb + o < b_:
                for j, mm in enumerate(ch): M(pan(brass(m2f(mm), F(10), 0.45, r_(), "soft", rel=0.1), 0.3 - 0.2 * j), F(fb + o) + 0.005 * j, 0.025 * lvl(fb + o, vol, fade))
    for c in range(int(f0 // 256) - 1, int(f1 // 256) + 1):
        for o, m, dl in TUNE:
            fr_ = 256 * c + o; m = GOLD.get(m, m)
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                M(pan(glock(m2f(m + 12), 0.55, r_(), 0.9), 0.25), F(fr_), 0.055 * v)
                if dl >= 8: M(pan(brass(m2f(m), F(dl) * 0.8, 0.5, r_(), "horn", rel=0.08), -0.15), F(fr_) + 0.004, 0.035 * v)
def groove(f0, f1, vol=1.0, fade=None):
    """Brain HQ's funk-lite groove (own, D mixolydian vamp): synth bass 16ths, clavinet-ish pluck chops, claps on 2 + 4, kick, soft hat"""
    BASS = [(0, 38, 2), (3, 50, 1), (4, 38, 1), (6, 41, 1), (7, 43, 2), (10, 45, 1), (11, 48, 1), (12, 50, 1), (14, 48, 1), (15, 45, 1)]
    for fb in range(int(np.floor(f0 / 64)) * 64, f1, 64):
        for s_, m, l in BASS:
            fr_ = fb + 4 * s_
            if not (f0 <= fr_ < f1): continue
            M(pan(add(nrm(sub_bass(m2f(m), l * F(4) * 0.85, 0.9, 0.03)), 0.4 * nrm(pluck(m2f(m), 0.8, r_(), l * F(4) + 0.05, 0.6, 0.2))), -0.05), F(fr_), 0.16 * lvl(fr_, vol, fade))
        for s_ in (2, 6, 10, 13):
            fr_ = fb + 4 * s_
            if not (f0 <= fr_ < f1): continue
            y = np.zeros(ns(0.15))
            for j, mm in enumerate((62, 66, 69, 72)): G._place_mono(y, pluck(m2f(mm), 0.9, r_(), 0.1, 0.9, 0.11), 0.003 * j)
            M(pan(peq(bp(fades(y, 0.001, 0.02), 400, 5000, 1), 1400, 8, 1.5), 0.35), F(fr_), 0.07 * lvl(fr_, vol, fade))
        for s_ in (0, 8, 10):
            fr_ = fb + 4 * s_
            if f0 <= fr_ < f1: M(pan(G.bassdrum(r_(), 1.0), 0), F(fr_), 0.11 * lvl(fr_, vol, fade))
        for s_ in (4, 12):
            fr_ = fb + 4 * s_
            if f0 <= fr_ < f1:
                cl = add(*(at(nrm(bp(r_().standard_normal(ns(0.05)), 900, 5000, 2) * np.exp(-tt(0.05) / 0.01)), 0.008 * j) for j in range(3)))
                M(pan(fades(cl, 0.0003, 0.01), -0.25), F(fr_), 0.09 * lvl(fr_, vol, fade))
        for s_ in range(0, 16, 2):
            fr_ = fb + 4 * s_
            if f0 <= fr_ < f1: M(pan(G.hat(r_(), 1.0, 0.05, 0.01), 0.5), F(fr_), 0.03 * lvl(fr_, vol, fade))

mystery(0, 156, 1.3, fade=([0, 6, 40, 86, 140, 154, 156], [0.25, 0.4, 0.6, 0.75, 0.6, 0.1, 0.0]))
ev(0.0, "MUSIC: the tiptoe pizz + celesta bedtime-mystery theme (D minor, own) very low from frame 0, swelling gently; out by 156")
ev(F(160), "THE PAUSE (160-197): NO music, NO swells: the fizz bed + a soft held tone + the hourglass ticks only")
M(pan(add(pluck(m2f(69), 0.7, r_(), 0.4, 0.5, 0.2), at(pluck(m2f(62), 0.8, r_(), 0.6, 0.5, 0.2), F(8))), 0.1), F(212), 0.12, 0, "the smug little 'da-dum' (212-220)")
mystery(244, 528, 1.25, fade=([244, 270, 330, 500, 520, 528], [0.2, 0.75, 0.85, 0.85, 0.3, 0.0]))
ev(F(244), "MUSIC: the mystery theme continues in the eye (244-528, hushed); STOPS for the POP (528-548)")
groove(598, 744, 1.0, fade=([598, 612, 700, 725, 744], [0.6, 1.0, 1.0, 0.45, 0.4]))
ev(F(598), "MUSIC: Brain HQ's funk-lite groove (own synth bass + clav chops + claps, 598-744; a quiet vamp 725-744)")
golden(758, 966, 1.0, fade=([758, 776, 940, 966], [0.3, 0.9, 1.0, 0.7]))
ev(F(758), "MUSIC: the warmer, sunnier GOLDEN version (D major pads + glock + soft horn) under 'the weird part' (758-966)")
M(cosmic_pad(F(1081) - F(1006) + 0.1, r_()), F(1006), 0.10, 0, "the swirling cosmic phasing pad under the black hole (1006-1081, CUT DEAD at 1081)")
mystery(1088, 1152, 0.7, fade=([1088, 1100, 1152], [0.5, 0.7, 0.6]), tune=False)
for o, m in ((0, 67), (8, 70), (16, 74), (24, 73), (32, 69), (40, 67), (48, 64), (56, 61)):
    M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.2), F(1088 + o), 0.05); M(pan(pluck(m2f(m), 0.6, r_(), 0.35, 0.55, 0.2), -0.05), F(1088 + o) + 0.003, 0.04)
M(pan(celesta(m2f(74), 0.45, r_(), 1.6), 0.2), F(1152), 0.045); M(pad([m2f(m) for m in (50, 57, 62, 65)], F(16) + 0.2, 0.4, r_(), 0.05, 0.6, 1000, 6), F(1152), 0.035)
ev(F(1088), "MUSIC: FOLLOW: the mystery's warm reprise (1088-1152) cadencing A7 -> Dm at 1152, ringing over THE LOOP into frame 0's theme (bar 0)")

# ============================ THE FIZZ (circular pure function of the global frame: THE LOOP) ============================
FIZZ_P = 16; assert TOTAL % FIZZ_P == 0
XL = ns(1.0); nB = N + XL
def circ(x, L):
    """make a (2, N + L) bed circular: its last L samples crossfade into its head (equal power)"""
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
rf = rng(4242)
hiss = np.stack([bp(colored(nB, rf, 1.0), 900, 7500, 2) for _ in range(2)])
cr = np.stack([hp((rf.random(nB) < 300 / SR) * rf.standard_normal(nB), 4000, 2) for _ in range(2)])
fz = hiss / (np.abs(hiss).max() + 1e-9) * (0.85 + 0.15 * smooth_noise(nB, rf, 6))[None, :] + 0.25 * cr / (np.abs(cr).max() + 1e-9)
fz = circ(fz, XL)
for k in range(TOTAL // FIZZ_P):  # the 'tsss-pip' sparkles, seeded per period (frame 1168 == frame 0)
    rp = rng(9000 + k)
    for j in range(int(rp.integers(1, 4))):
        t0 = F(FIZZ_P * k + rp.uniform(1, 15)); x = pan(pip(rp, rp.uniform(2000, 5000)), rp.uniform(-0.7, 0.7)) * rp.uniform(0.25, 0.6) * 4
        idx = (ns(t0) + np.arange(x.shape[1])) % N; np.add.at(fz[0], idx, x[0]); np.add.at(fz[1], idx, x[1])
FR = np.arange(N) / SR * FPS
FZK = [(0, 0.5), (47.9, 0.5), (48, 1.0), (85.9, 1.0), (86, 0.3), (150, 0.3), (160, 0.13), (197, 0.13), (210, 0.3), (240, 0.45), (340, 0.45),
       (365, 0.15), (540, 0.15), (548, 0.0), (640, 0.0), (650, 0.5), (700, 0.5), (712, 0.0), (1140, 0.0), (1156, 0.5), (1168, 0.5)]
fz = fz * np.interp(FR, [a_ for a_, _ in FZK], [b_ for _, b_ in FZK])[None, :]
i48, i86 = ns(F(48)), ns(F(86))
fz[:, i48:i86] = widen(fz[0, i48:i86] + fz[1, i48:i86], rng(5), 13, 0.9) * 0.6
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    A(fz[:, a_:b_], F(CUTS[i]), 0.55, 0, "THE FIZZ: warm filtered pink hiss + seeded 'tsss-pip' sparkles (period 16 frames, circular; frame 0 = the loop tail)" if i == 0 else None)
ev(F(48), "the lids: THE FIZZ louder + wide (48-86)")
ev(F(650), "the grey paint: THE FIZZ returns under the roller (650-700)")
ev(F(1156), "THE LOOP: THE FIZZ from 1156 (identical, phase-continuous with frame 0)")

# ============================ SFX ============================
# 1 THE HOOK (0-48)
S(G.squeak(r_(), 1400, 1900, 0.18, 1.0, 37), F(10), 0.05, 0.15, "the palm squish 'squeak' (10-16)")
S(G.whoosh(F(49) - F(30), r_(), F(46) - F(30), 250, 2600, 0.8, 0.03, 0.3), F(30), 0.12, 0, "the push whoosh onto his palms (30-48), rising into the cut")
# 2 THE LIDS (48-86)
D(breath(r_(), 0.9, 600, 1500, False, 0.15, None), F(48), 0.06, 0, "HARD CUT 48 the lids: a soft hush")
S(fwip(r_(), 0.25), F(50), 0.10, -0.2, "the chip slides in 'fwip' (50-58) ...")
S(chalk_tok(r_()), F(58), 0.07, -0.1, "... + a tiny 'tok' settle (58)")
pp = np.zeros((2, ns(1.6))); rr = r_()
for k in range(7): place(pp, pan(pip(rr, float(rr.uniform(2500, 5000))), float(rr.uniform(-0.8, 0.8))), F(3 * k) + float(rr.uniform(0, 0.03)), 0.6)
S(pp, F(66), 0.05, 0, "faint sparkle 'pips' (66-86)")
# 3 TRY IT (86-236)
S(add(nrm(G.boink(r_(), 440, 1.0)), 0.6 * nrm(pluck(m2f(81), 0.8, r_(), 0.35, 0.7, 0.12))), F(86), 0.11, 0.2, "HARD CUT 86: the point 'you!' pluck ...")
S(G.whoosh(0.15, r_(), 0.05, 400, 2800, 0.8, 0.04, 0.3), F(86), 0.07, 0.2, "... + a whoosh (86-90)")
S(chalk_tok(r_()), F(103), 0.10, 0.35, "the slate 'tok' chalk-thunk (103)")
S(G.creak(0.2, r_(), 60, 140, G.RUBBER, [(0, 0), (0.3, 1), (1, 0)], 0.15, 0.03), F(121), 0.05, 0.0, "eyes shut 'squeeze' (121)")
S(pat(r_()), F(151), 0.14, 0.0, "the palms 'pat' (151)")
S(G.clink(r_(), 2600), F(158), 0.04, 0.4, "THE PAUSE: the hourglass flip 'clink' (158)")
n_ = ns(F(199) - F(154)); T_ = 154 + np.arange(n_) / SR * FPS
hold = sum(np.sin(phase(np.full(n_, m2f(m)) * (1 + 0.002 * smooth_noise(n_, r_(), 1.5)))) / (1 + j) for j, m in enumerate((50, 57, 62)))
hold = lp(hold, 700) * np.interp(T_, [154, 164, 190, 199], [0, 1, 1, 0])
M(np.stack([hold, np.roll(hold, 300)]), F(154), 0.006, 0, "THE PAUSE: a soft held tone (D + A + D, very quiet, 154-199)")
for k, fr_ in enumerate(range(162, 194, 8)):
    S(hourglass_tick(r_()), F(fr_), 0.012, 0.4, "THE PAUSE: a tiny hourglass sand 'tick' every 8 frames (162-186)" if k == 0 else None)
S(G.creak(0.25, r_(), 50, 90, G.RUBBER, [(0, 0), (0.5, 1), (1, 0)], 0.1, 0.02), F(176), 0.010, -0.1, "the peek: a whisper finger 'creak' (176)")
S(G.ding(r_(), 2093, 1.0, 1.0), F(194), 0.015, 0.4, "the hourglass runs out: tiny 'ding' (194)")
S(fwip(r_(), 0.18, False), F(195), 0.05, 0.3, "the slate shrinks out 'fwip' (195)")
S(add(nrm(G.stamp(r_())), at(0.3 * nrm(G.powder_puff(r_())), 0.02)), F(205), 0.20, 0.1, "the GREY STAMP (205): a chunky rubber-stamp 'THUNK' + dust puff")
S(portal_swirl(r_(), F(244) - F(212)), F(212), 0.12, 0, "THE PORTAL: the rising 'whoomp' swirl INTO the eye (212-244), landing soft in the stadium (continuous, no gate)")
# 4 THE EYE STADIUM (236-548)
tw = np.zeros((2, ns(F(332) - F(284)))); rr = r_(); tm = 0.0
while tm < F(326) - F(284):
    place(tw, pan(pip(rr, float(rr.uniform(3000, 6000)), 0.06), float(rr.uniform(-0.9, 0.9))), tm, float(rr.uniform(0.4, 1.0)))
    tm += float(rr.uniform(0.08, 0.25))
S(tw, F(284), 0.04, 0, "sparse 'pip' twinkles in the dark (284-330) ...")
S(widen(G.sparkler(F(328) - F(304), r_(), 1.0), r_(), 9, 0.8), F(304), 0.05, 0, "... swelling into a sparkly starfield shimmer on 'own light' (304-328)")
S(G.whoosh(F(354) - F(330), r_(), F(342) - F(330), 250, 1800, 0.9, 0.12, 0.3), F(330), 0.08, -0.2, "the glide whoosh (330-352)")
S(mitt_run(r_()), F(380), 0.10, 0, "'light catchers': the mitt WAVE, a rippling 'pop-pop-pop' run of tiny mitt claps (380-402)")
S(warm_wobble(F(462) - F(438), r_()), F(438), 0.09, 0, "'body heat': the warm wobbly heat-shimmer 'wooo' swell (438-462)")
S(G.boing(r_(), 260, 0.5), F(447), 0.06, 0.3, "the thermometer 'boing' (447) ...")
S(rise_whistle(r_(), F(462) - F(447)), F(447), 0.035, 0.3, "... + a rising whistle as the line climbs (447-462)")
S(tiny_q(r_()), F(458), 0.04, -0.3, "the hero's nervous 'hm?' (a synth question blip, 458)")
S(G.swish(r_(), 0.12), F(464), 0.08, -0.2, "THE BACKFLIP: 'fwip-fwip' spin (464, 470) ...")
S(G.swish(r_(), 0.12), F(470), 0.08, 0.2)
S(G.boink(r_(), 300, 1.0), F(476), 0.12, 0.0, "... + a cartoon landing 'boink' (476)")
S(G.slide_whistle(r_(), [(0, 1320), (0.18, 1320), (0.2, 1175), (0.38, 1175), (0.4, 1480), (0.6, 1480), (0.62, 1320), (0.85, 1320)], 0.86), F(490), 0.03, 0.3,
  "an innocent synth whistle (490-516, own 4 notes, pure tone)")
S(G.creak(F(534) - F(528), r_(), 70, 150, G.RUBBER, [(0, 0), (0.4, 1), (1, 0.3)], 0.2, 0.03), F(528), 0.06, 0, "the squeeze 'creak' (528-534)")
H(bright_pop(r_()), F(535), 0.9, 0, "POP! (535): a crisp bright cork-pop + crystalline 'ting' spark (the music stops 528-548; clearly audible)")
# 5 THE RIDE + BRAIN HQ (548-744)
S(zip_up(r_(), F(590) - F(548)), F(548), 0.14, 0, "THE RIDE: the spark's 'zzzzhoooom' ZIP up the cable (548-590), rising + doppler, panning L -> R")
S(add(pip(r_(), 1760, 0.08), at(pip(r_(), 2350, 0.08), 0.07)), F(588), 0.07, 0.2, "the monitor blip 'bip-bip' (588)")
H(light_sting(r_()), F(594), 1.05, 0, "'LIGHT!' (594): the big comedic sting: brass stab chord + cymbal splash + boing")
S(G.boing(r_(), 170, 0.7), F(594), 0.10, -0.2, "the brain bean's jump 'boing' (594)")
S(siren(r_(), F(624) - F(594)), F(594), 0.07, 0.25, "the own two-tone cartoon 'wee-woo' alarm (594-624: a slide-whistle siren, never a real one)")
S(footsteps(r_(), [612, 618, 624, 630]), F(612), 0.06, -0.3, "the scientist's footsteps (612-630)")
S(G.clank(r_(), 520, 1.0), F(642), 0.08, -0.2, "the can set down 'clunk' (642) ...")
S(can_pop(r_()), F(646), 0.09, -0.15, "... the paint-can lid 'pok' (646)")
S(roller(r_(), F(700) - F(650)), F(650), 0.07, 0.1, "the roller 'squish-squish' (650-700)")
S(slap(r_()), F(665), 0.22, 0, "EIGENGRAU (665): the label SLAP, a big wet 'SPLAT-thwack'")
S(sparkle([93, 98, 102], 0.05, -0.1, 0.15, 0.6), F(706), 0.06, 0.2, "'= OWN GREY' sparkle 'ding' (706)")
S(G.switch_click(r_()), F(712), 0.05, 0.3, "the thumbs-up 'click' (712)")
# 6 THE TURN (744-983)
n_ = ns(F(760) - F(744)); tl_ = np.arange(n_) / SR
S(np.sin(TAU * m2f(86) * tl_) * np.interp(tl_, [0, 0.03, 0.3, F(16)], [0, 1, 0.5, 0]), F(744), 0.012, 0.1, "HARD CUT THE TURN (744): a dim hush, the slit's thin tone")
D(fwump(r_()), F(745), 0.30, -0.1, "THE YANK (745-750): a heavy cloth 'FWUMP' + curtain rings rattle ...")
S(big_whoosh(r_(), 0.8, 0.22), F(745), 0.16, 0, "... + the big curtain WHOOSH")
M(sun_swell(F(766) - F(747), r_()), F(747), 0.12, 0, "THE SUN BLASTING IN: a bright rising choir-like pad + warm whoosh-shimmer (own synth, 747-766)")
S(G.squeak(r_(), 1800, 2400, 0.12, 1.0, 45), F(752), 0.04, 0.2, "the squint 'eek' (752, a rubber squeak, not a voice)")
S(footsteps(r_(), [774, 781, 788, 795], 0.2), F(774), 0.04, 0.0, "the walk into the beam (soft footsteps 774-795)")
S(sparkle([86, 90, 93, 98], 0.06, -0.3, 0.2, 0.5, 1.2), F(838), 0.04, 0, "'you need light': a warm shimmer as he spreads his palms (838-850)")
S(G.swish(r_(), 0.3), F(862), 0.06, 0.2, "the tee lift 'swish' (862-872) [870 seamless, no gate]")
S(G.clink(r_(), 1900), F(880), 0.06, 0.3, "a hanger 'clack' (880)")
S(G.woodblock(r_(), 900, 1.0, 0.12), F(902), 0.06, -0.3, "'SHIRT IN SUN' tag 'tok' (902)")
S(schwack(r_()), F(917), 0.18, 0, "BLACKER! (917): a chalky 'SCHWACK' stamp ...")
by = np.zeros(ns(0.7))
for j, m in enumerate((69, 74, 78)): G._place_mono(by, brass(m2f(m), 0.15, 0.85, r_(), "stab", rel=0.1), 0.004 * j)
for j, m in enumerate((71, 76, 79)): G._place_mono(by, brass(m2f(m), 0.22, 0.9, r_(), "stab", rel=0.15), 0.12 + 0.004 * j)
S(fades(by, 0.002, 0.08), F(919), 0.06, 0.1, "... + a tiny brass 'ta-daa' sting")
S(G.woodblock(r_(), 760, 1.0, 0.12), F(934), 0.06, 0.3, "'TOTAL DARKNESS' tag 'tok' (934)")
S(gliss_up(r_(), F(983) - F(964)), F(964), 0.06, 0, "the realise: a rising 'uh...' string glissando (964-983) into the cut")
# 7 THE PEAK (983-1081)
H(flash_whomp(r_()), F(983), 0.75, 0, "HARD CUT THE PEAK (983): everything cuts dead -> a punchy 'whomp' on the flash")
H(uhoh_whine(r_(), F(999) - F(983)), F(983), 0.16, 0.1, "a rising 'uh-oh' whine under the tremble (983-999)")
H(kaboom(r_()), F(999), 1.0, 0, "THE MIND-BLOWN STING (999): KA-BOOM + the cork 'PWOOSH' lid pop + cosmic shimmer sweep (the loudest hit)")
S(blink_plink(r_()), F(1029), 0.07, 0.2, "the deadpan blink 'plink' (1029)")
M(angel_swell(F(1060) - F(1041), r_()), F(1041), 0.09, 0, "'next to light': the bright angelic shimmer swell as the ring BLAZES (1041-1060)")
# 8 FOLLOW + THE LOOP (1081-1168)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.5 * nrm(G.tick(r_(), 4000, 0.002, 1.0))), F(1083), 0.12, 0.1, "HARD CUT FOLLOW: the FOLLOW sign 'bloop' (1083) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(1086), 0.05, 0.2, "... + sparkle (1086-1093)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(1126), 0.06, 0.35, "the wink 'ting' (1126)")
S(G.whoosh(F(1147) - F(1136), r_(), F(1141) - F(1136), 1000, 250, 0.8, 0.1, 0.2), F(1136), 0.07, 0, "the sign 'swoosh' down (1136-1146)")
S(breath(r_(), 0.3, 800, 2500, True, 0.05, None), F(1146), 0.04, 0, "the palms rise 'whff' (1146-1155)")
S(pat(r_()), F(1157), 0.14, 0, "THE LOOP: the palms 'pat' (1157) -> the fizz from 1156 = frame 0's sound")

# ============================ AMBIENCE ============================
r = r_()
TT = np.arange(N) / SR
dlen = DUR + 1.0
room = G.room_tone(dlen, r, 0.9)[:, :nB]; room = room / (np.abs(room).max() + 1e-9)
far = fit(G.bird_chirps(dlen, r, 0.12, "blackbird"), nB)
lamp = np.sin(phase(np.full(nB, 100.0))) * 0.6 + 0.3 * np.sin(phase(np.full(nB, 200.0)))
bed = circ(room * 0.8 + pan(lp(nrm(far), 6000), -0.6) * 0.12 + lamp[None, :] * 0.025, XL)
calm = np.interp(TT * FPS, [0, 150, 160, 197, 205, 214, 244, 1168], [1.0, 1.0, 0.35, 0.35, 1.0, 1.0, 0.0, 0.0])
A((bed * calm[None, :])[:, :ns(F(48))], 0.0, 1.0, 0, "the dusk bedroom: soft room tone + a far evening bird + the lamp's tiny hum (CIRCULAR bed: 0-48 + 86-244 + 1081-1168)")
A((bed * calm[None, :])[:, ns(F(86)):ns(F(244))], F(86), 1.0, 0, "the dusk bedroom again (86-244), dipped in THE PAUSE, fading out through the portal")
A(bed[:, ns(F(1081)):], F(1081), 1.0, 0, "the dusk bedroom again (1081-1168, continuous into frame 0)")
d_ = F(744) - F(86); n_ = ns(d_); T2 = 86 + np.arange(n_) / SR * FPS
pdn = pad([m2f(m) for m in (38, 45, 50, 57)], d_, 0.5, r, 1.0, 1.0, 380, 9)[:, :n_]
mur = np.zeros((2, n_))
for j in range(6):  # the tiny-bean murmur: band-noise grains with slow random swells (synth, formant-free, never voices)
    z = bp(colored(n_, r, 0.8), 250 + 90 * j, 700 + 120 * j, 2) * np.clip(0.4 + smooth_noise(n_, r, 2.5 + 0.4 * j), 0, None)
    p_ = -0.8 + 1.6 * j / 5; mur[0] += z * np.cos((p_ + 1) * np.pi / 4); mur[1] += z * np.sin((p_ + 1) * np.pi / 4)
mur = mur / (np.abs(mur).max() + 1e-9)
air = np.stack([lp(colored(n_, r, 1.2), 500) for _ in range(2)]); air /= np.abs(air).max() + 1e-9
stad = 0.55 * pdn / (np.abs(pdn).max() + 1e-9) + 0.35 * mur + 0.6 * air
stad = stad + 0.25 * convolve_st(stad, make_ir(2.2, 61, pre=0.03, hf=0.5))[:, :n_]
stad = stad * np.interp(T2, [86, 214, 244, 540, 560, 744], [0, 0, 1, 1, 0, 0])[None, :]
nq = ns(F(744) - F(560)); hq = G.control_hum(F(744) - F(560) + 0.1, r)[:, :nq]; hq = hq / (np.abs(hq).max() + 1e-9)
hq = lp(hq, 5000) * np.interp(np.arange(nq) / SR, [0, 0.8, F(184)], [0, 1, 1])[None, :]
place(stad, hq * 0.6, F(560) - F(86))
A(stad, F(86), 1.0, 0, "the retina stadium: a big dark hushed air + a low wide pad + a gentle synth murmur of tiny beans (214-548), then Brain HQ's cosy hum + console blips (560-744)")
d_ = F(983) - F(744); n_ = ns(d_)
sun = G.room_tone(d_ + 0.1, r, 1.2)[:, :n_]; sun = sun / (np.abs(sun).max() + 1e-9)
bd = fit(G.bird_chirps(d_, r, 0.35, "sparrow"), n_)
sun = sun * 0.7 + pan(lp(nrm(bd), 7000), 0.5) * 0.25 + np.stack([bp(colored(n_, r, 0.3), 2500, 8000, 1) for _ in range(2)]) * 0.015
sun = sun * np.interp(np.arange(n_) / SR * FPS + 744, [744, 747, 763, 983], [0.4, 0.4, 1.0, 1.0])[None, :]
A(sun, F(744), 1.0, 0, "the sunny bedroom: warm airy room + morning sparrows beyond the glass (744-983; dim until the yank, sunny from 763)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.16), "s": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.12),
      "d": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.06), "h": (make_ir(0.8, 17, pre=0.015, hf=0.85), 0.10)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i == 2 and k == "m":  # the music stops for the POP (528-548): a 30 ms fade at 528, silent to 548
        g0 = ns(F(528) - F(86)); g1 = ns(F(548) - F(86)); fd = ns(0.03)
        b[:, g0:g0 + fd] *= np.linspace(1, 0, fd)[None, :]; b[:, g0 + fd:g1] = 0; b[:, g1:g1 + fd] *= np.linspace(0, 1, fd)[None, :]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 1168 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(1168) - 0.001, "THE LOOP 1167 -> 0: no fade; the fizz + bedroom bed are circular; the Dm cadence + pat tails wrap onto frame 0")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -22.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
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
    on = ndimage.maximum_filter1d((np.abs(x).max(0) > 1e-9).astype(float), ns(0.002), mode="wrap")
    return y * ndimage.uniform_filter1d(on, ns(0.001), mode="wrap")[None, :]
# the hits: scaled so THE PEAK sting's max momentary = the voice's max momentary + HIT_REL dB (clearly audible over the voice)
mv0 = momentary(v, 0.1); mh0 = momentary(BUS["h"], 0.1)
pk = slice(int(F(996) / 0.1), int(F(1012) / 0.1))
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0[pk].max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-1.0 * duck) / 20), 2.0)
m, s, a, hm = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"])
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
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
for a_, b_, lab_ in [(0, 48, "HOOK"), (48, 86, "LIDS"), (86, 160, "TRY"), (160, 197, "PAUSE"), (197, 244, "STAMP+PORTAL"), (244, 528, "EYE"),
                     (528, 548, "POP"), (548, 594, "RIDE"), (594, 744, "HQ"), (744, 870, "TURN"), (870, 983, "SHIRT"), (983, 1081, "PEAK"), (1081, 1168, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mo = momentary(mix[:, ns(F(162)):ns(F(196))], 0.1)
print("PAUSE 162-196 momentary max", round(float(mo.max()), 1), "median", round(float(np.median(mo)), 1), "| integrated", round(integrated(mix[:, ns(F(162)):ns(F(196))]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
for lab_, a_, b_ in (("POP 535", 533, 545), ("LIGHT 594", 592, 604), ("FLASH 983", 983, 990), ("KA-BOOM 1000", 996, 1012)):
    print(lab_, "hit momentary", round(float(mh[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1), "| voice momentary", round(float(mv[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
