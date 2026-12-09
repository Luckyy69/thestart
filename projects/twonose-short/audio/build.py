# Sound for "Two Noses" (TwoNoseShort), Bean Stories: 36.2667 s (1088 frames @ 30 fps), 48 kHz stereo, N = 1740800.
# Adapted from ruler-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions are used (vox / babble / hm / whoa ...): the "hmm" blips are bassoon / clarinet synth tones.
# All melodies are original. No real camera-shutter recordings, no real sirens, no jingles, no OS sounds.
# Cues keyed off /home/user/lookmatch/TWONOSE_BRIEF.md (AUDIO) + story.ts (BEAT, CUTS, RUB_P 16, TIMER sweep 284-354, FLASHES 873/898)
# + ../voice/words.json.
# THE CONCEPT: A CHEEKY MAGIC TRICK.
#   (1) THE HONK / BOING: rubbery squeeze-horn honks + springy boings for the noses; the meme siren = two honk pitches alternating.
#   (2) An own cheeky tiptoe theme in G major (staccato clarinet + pizzicato oom-pah + off-beat pizz chords; quarter = 16 frames,
#       bar = 64 frames, grid origin frame 0: 1088 = 17 bars, so THE LOOP is a bar line). BRAIN HQ = a ticking map-room groove on the
#       same grid; THE TURN = an own D-dorian lyre motif + a flute-like pad; FOLLOW = the theme's last two bars on an origin of 576
#       (= 9 bars), whose next downbeat is 1088 == frame 0 (the theme's bar 0).
# Hard cuts (70, 423, 702, 828, 873, 925, 999) = per-section buffers with 4 ms ramps.
# THE LOOP: the beds are circular pure functions of the global time; the last section's tail wraps onto the start; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, bassoon, cello, theremin, cymbal, _env)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1088
DUR = TOTAL / FPS; N = 1740800
assert N == ns(DUR) and SR == 48000 and abs(DUR - 36.2667) < 1e-3 and TOTAL * SR // FPS == N == 1740800
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261209 + 2)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 70, 423, 702, 828, 873, 925, 999, 1088]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a")  # music, sfx (room), sfx dry, the hits (clearly audible), ambience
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

# ============================ KIT (own synthesis) ============================
# ============================ KIT (own synthesis) ============================
TAPE = [(1850, 30, 1.0), (3300, 36, 0.7), (5200, 40, 0.45), (7600, 45, 0.25)]
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff (band sweeping lo -> hi or hi -> lo); not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def pat(r):
    n = ns(0.12); t = np.arange(n) / SR
    sl = bp(r.standard_normal(n), 700, 3500, 2) * np.exp(-t / 0.008) * (1 - np.exp(-t / 0.0006))
    return fades(add(nrm(sl), 0.6 * nrm(thump(r, 180, 90, 1.0, 0.1, 0.03))), 0.0004, 0.03)
def tok(r, f=620):
    return fades(add(nrm(G.woodblock(r, f, 1.0, 0.12)), 0.25 * nrm(bp(r.standard_normal(ns(0.06)), 2000, 8000, 1) * np.exp(-tt(0.06) / 0.015))), 0.0005, 0.02)
def fwip(r, d=0.12, up=True):
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def pip(r, f, d=0.045):
    t = tt(d); y = np.sin(phase(f * (1 + 0.04 * np.exp(-t / 0.006)))) * np.exp(-t / (d * 0.3)) * (1 - np.exp(-t / 0.0015))
    return fades(y, 0.0005, 0.008)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 * (1 - 0.1 * i))
    return sh
def marimba(f, vel=0.7, r=None, dur=0.7):
    """an own marimba-ish bar: fundamental + the tuned 4th / 10th partials, short woody mallet"""
    r = r or rng(0); t = tt(dur); k = (440 / f) ** 0.3
    y = modal(dur, [(f, 1.0, 0.32 * k), (f * 3.99, 0.28 * vel, 0.05), (f * 9.9, 0.08 * vel, 0.012)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0012)), 0.0005, 0.04)
def ratchet(r, d, rate0, rate1, f=1.0):
    """a tape-measure ratchet: a metallic tick train (stick-slip) at a gliding rate"""
    x = G.stick_slip(d, np.linspace(rate0, rate1, 64), r, 0.06)
    y = G.resbank(x, [(a * f, q, g) for a, q, g in TAPE])
    return fades(nrm(y), 0.002, 0.02)
def sunset_swell(d, r):
    """THE SUNSET: a warm descending synth swell 'whooom' (a pad sliding down a major third + a falling filtered air)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    out = np.zeros((2, n))
    for j, m in enumerate((46, 53, 58, 62, 65, 69)):
        f = m2f(m + 4) * 2 ** (-4 * np.clip(u / 0.7, 0, 1) ** 1.3 / 12) * (1 + 0.004 * (j - 2.5) / 2.5)
        ph = phase(f); y = sum(np.sin(k * ph + j) / k ** 1.3 for k in range(1, 7))
        p_ = -0.6 + 1.2 * j / 5; out[0] += y * np.cos((p_ + 1) * np.pi / 4); out[1] += y * np.sin((p_ + 1) * np.pi / 4)
    out = np.stack([lp(c, 1400) for c in out])
    wh = fit(nrm(G.whoosh(d, r, d * 0.25, 2500, 300, 1.0, d * 0.5, 0.15)), n)
    env = np.clip(u / 0.25, 0, 1) ** 1.5 * np.interp(u, [0, 0.4, 1], [1, 1, 0]) ** 1.2
    return fades((out / (np.abs(out).max() + 1e-9) + 0.35 * wh[None, :]) * env[None, :], 0.02, 0.05)
def held(f0, f1, ms, r, amp_pts):
    """the try-it pause: a soft held tone (very quiet)"""
    n_ = ns(F(f1) - F(f0)); T_ = f0 + np.arange(n_) / SR * FPS
    h = sum(np.sin(phase(np.full(n_, m2f(m)) * (1 + 0.002 * smooth_noise(n_, r, 1.5)))) / (1 + j) for j, m in enumerate(ms))
    h = lp(h, 800) * np.interp(T_, [p[0] for p in amp_pts], [p[1] for p in amp_pts])
    return np.stack([h, np.roll(h, 300)])
def soft_tick(r, f=3600):
    t = tt(0.03); y = bp(r.standard_normal(len(t)), f * 0.8, f * 2.5, 1) * np.exp(-t / 0.003) + 0.3 * np.sin(phase(np.full(len(t), f))) * np.exp(-t / 0.004)
    return fades(y, 0.0003, 0.008)


# ---------------- new for Two Noses (own synthesis)
def clarinet(f, dur, vel=0.7, r=None, rel=0.045):
    """an own clarinet-ish reed: additive, odd harmonics strong (closed pipe), soft breath, a light late vibrato"""
    r = r or rng(0); n = ns(dur + rel); t = np.arange(n) / SR
    env = np.clip(t / 0.018, 0, 1) ** 1.5 * np.clip((dur + rel - t) / rel, 0, 1) * (1 + 0.25 * np.exp(-t / 0.05))
    cents = 7 * np.sin(TAU * 5.3 * t) * np.clip((t - 0.14) / 0.15, 0, 1) + 2.5 * smooth_noise(n, r, 3.0) - 10 * np.exp(-t / 0.015)
    ph = phase(f * 2 ** (cents / 1200)); K = int(max(1, min(30, 7500 / f))); cut = 1400 + 1800 * vel
    y = np.zeros(n)
    for k in range(1, K + 1):
        a = (1.0 / k if k % 2 else 0.12 / k) / (1 + (k * f / cut) ** 2)
        y += a * np.sin(k * ph + r.uniform(0, TAU))
    y /= np.abs(y).max() + 1e-9
    y += bp(r.standard_normal(n), 1500, 5000, 1) * 0.025
    return fades(y * env * vel, 0.002, 0.015)
def lyre(f, vel=0.7, r=None, dur=2.2):
    """an ancient lyre-like pluck: the harp + a gut-string body thump + a little sympathetic shimmer"""
    r = r or rng(0); y = G.harp(f, vel, r, dur); t = tt(len(y) / SR)
    y = y + 0.18 * np.sin(TAU * f * 2.003 * t) * np.exp(-t / 0.6) * vel + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.006) * 0.05
    return fades(y, 0.0005, 0.1)
def flute_pad(ms, d, r, vel=0.5):
    """a soft flute-like pad (breathy sines with a slow swell), stereo"""
    n = ns(d); t = np.arange(n) / SR; out = np.zeros((2, n))
    for j, m in enumerate(ms):
        f = m2f(m) * (1 + 0.0025 * smooth_noise(n, r, 0.8))
        y = np.sin(phase(f)) + 0.18 * np.sin(2 * phase(f) + 0.5) + 0.05 * np.sin(3 * phase(f))
        y += bp(r.standard_normal(n), m2f(m) * 1.5, m2f(m) * 5, 1) * 0.03
        place(out, pan(y, -0.5 + j / max(1, len(ms) - 1)), 0.0, 1.0 / len(ms))
    env = np.clip(t / 0.8, 0, 1) ** 1.5 * np.clip((d - t) / 0.6, 0, 1)
    return fades(out * env[None, :] * vel, 0.01, 0.05)
def rub_fff(r, d=0.16, g=1.0):
    """a soft skin-rub 'fff' (band noise, a sine-shaped swell): not a voice"""
    t = tt(d); y = bp(colored(len(t), r, 0.3), 1800, 6500, 1) * np.sin(np.pi * t / d) ** 1.4
    return fades(nrm(y) * g, 0.004, 0.02)
def rub_squeak(r, f=1300, d=0.09):
    """a gentle fingertip-on-nose rub squeak (small, soft, rubbery) with its skin 'fff'"""
    return fades(add(0.7 * nrm(G.squeak(r, f, f * 1.18, d, 1.0, 38)), 0.5 * fit(rub_fff(r, d * 1.3), ns(d * 1.3))), 0.004, 0.02)
def shimmy(r, d=0.28, rate=14):
    """a shimmy rattle: a shaker-ish band-noise tremolo"""
    n = ns(d); t = np.arange(n) / SR
    y = bp(r.standard_normal(n), 3000, 10000, 2) * (0.5 + 0.5 * np.sin(TAU * rate * t)) ** 3 * np.sin(np.pi * t / d) ** 0.7
    return fades(y, 0.003, 0.02)
def elastic_snap(r):
    """the clown nose's elastic: a quick 'thwip' + a sharp rubbery snap with a low twang"""
    d = 0.35; t = tt(d)
    tw = np.tanh(2.5 * np.sin(phase(np.geomspace(330, 170, len(t))))) * np.exp(-t / 0.07) * (1 - np.exp(-t / 0.0008))
    cr = hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002)
    wh = fit(nrm(G.whoosh(0.09, r, 0.07, 700, 4000, 0.7, 0.01, 0.3)), ns(0.09))
    return fades(add(0.45 * wh, at(add(0.9 * nrm(cr), 0.8 * nrm(tw)), 0.07)), 0.002, 0.05)
def nose_honk(r, f=430, d=0.22):
    """THE HONK: a pitched rubbery squeeze-horn blat (honk) + a slightly detuned twin + a rubber squeak"""
    y = add(nrm(G.honk(r, f, d)), 0.55 * nrm(G.honk(r, f * 1.012, d)), 0.18 * fit(nrm(G.squeak(r, 1400, 1700, 0.06, 1.0, 40)), ns(d)))
    return fades(y, 0.002, 0.03)
def ghost_boop(r):
    """the ghost nose: an airy magical double 'boop' with a shimmer"""
    b1 = G.bloop(380, 760, 0.18, 1.0, 0.07, 0.1); b2 = G.bloop(500, 1000, 0.2, 1.0, 0.08, 0.1)
    return fades(add(nrm(b1), at(0.85 * nrm(b2), 0.13), at(0.25 * nrm(G.sparkler(0.6, r)), 0.05)), 0.002, 0.08)
def big_boing2(r):
    """THE BIG COMEDIC DOUBLE 'BOING-BOING' (two springy boings a fifth apart + a fat rubbery thump under each)"""
    def one(f0):
        return add(nrm(G.boing(r, f0, 0.75)), 0.45 * fit(nrm(thump(r, f0 * 1.3, f0 * 0.5, 1.0, 0.2, 0.05)), ns(0.2)))
    return fades(np.tanh(1.3 * add(one(150), at(0.95 * one(225), F(4.5)))), 0.0005, 0.12)
def shutter_flash(r, whine=True):
    """THE PHOTO-BOOTH CAMERA: a mechanical 'ka-CHIK' (two clacky modal transients) + a flash 'POP' + a rising flash whine"""
    def clk(f, g):
        d = 0.06; t = tt(d)
        y = modal(d, [(f, 1.0, 0.006), (f * 1.63, 0.6, 0.004), (f * 2.4, 0.35, 0.003)], r) + hp(r.standard_normal(len(t)), 2000) * np.exp(-t / 0.0015) * 0.8
        return fades(y * g * (1 - np.exp(-t / 0.0003)), 0.0002, 0.01)
    t = tt(0.25)
    pop = bp(r.standard_normal(len(t)), 900, 9000, 1) * np.exp(-t / 0.012) + 0.8 * np.sin(phase(np.geomspace(260, 70, len(t)))) * np.exp(-t / 0.05)
    y = add(nrm(clk(1900, 1.0)) * 0.8, at(nrm(clk(2700, 1.0)), 0.055), at(0.9 * nrm(pop), 0.06))
    if whine:
        tw = tt(0.7); wn = np.sin(phase(np.geomspace(2200, 7800, len(tw)))) * np.clip(tw / 0.05, 0, 1) * np.clip((0.7 - tw) / 0.3, 0, 1)
        y = add(y, at(0.07 * wn, 0.09))
    return fades(np.tanh(2.5 * nrm(y)) / np.tanh(2.5), 0.0003, 0.05)  # saturated: punchy, less peaky
def siren_honks(r, f0, f1, d):
    """THE SIREN NOSES: two honk pitches alternating every 6 frames ('wee-woo'), dry"""
    y = np.zeros(ns(d + 0.3)); k = 0; tm = 0.0
    while tm < d - 0.05:
        G._place_mono(y, nrm(nose_honk(r, f0 if k % 2 == 0 else f1, 0.17)), tm); k += 1; tm += F(6)
    return y
def deadpan_sting(r):
    """the deadpan comedic sting (own): a dry low muted-brass 'bwap ... bwomp' (a flat 9th down to the root) + a tiny bass-drum thud"""
    a = add(nrm(G.mute_tpt(m2f(55), 0.12, 0.9, r)), 0.6 * nrm(bassoon(m2f(43), 0.12, 0.9, r)))
    b = add(nrm(G.mute_tpt(m2f(50), 0.42, 0.9, r, fall=-1.0)), 0.7 * nrm(bassoon(m2f(38), 0.42, 0.9, r)))
    return fades(add(nrm(a) * 0.8, at(nrm(b), F(7)), at(0.6 * fit(nrm(thump(r, 110, 50, 1.0, 0.25, 0.05)), ns(0.25)), F(7))), 0.002, 0.08)
def stamp_thunk(r, big=1.0):
    """a chunky rubber STAMP 'THUNK' on paper on a wooden desk"""
    y = add(nrm(G.stamp(r)), 0.7 * nrm(G.knock(r, 1.0)), 0.7 * big * fit(nrm(thump(r, 130, 45, 1.0, 0.35, 0.09)), ns(0.35)))
    return fades(np.tanh(1.3 * nrm(y)), 0.0003, 0.06)
def map_power(r, d):
    """the finger map POWERS ON: a rising electric hum (mains buzz climbing to pitch) + a relay clunk at the end"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 60 * 2 ** (np.clip(u, 0, 1) ** 0.6) ; ph = phase(f)
    y = sum(np.sin(k * ph) / k for k in range(1, 9)) * np.clip(u / 0.3, 0, 1) * (0.6 + 0.4 * u)
    y = bp(y, 60, 3000, 1) + 0.08 * bp(r.standard_normal(n), 2000, 7000, 1) * u
    return fades(add(nrm(y), at(0.9 * nrm(add(G.knock(r, 1.0), 0.6 * G.clank(r, 900, 1.0)[:ns(0.25)])), d - 0.02)), 0.02, 0.05)
def tube_pfft(r):
    """the pneumatic tube 'PFFT-thunk'"""
    t = tt(0.3); air = hp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.06) * np.clip(t / 0.004, 0, 1)
    return fades(add(nrm(air), at(0.8 * nrm(G.knock(r, 1.0)), 0.16), at(0.5 * fit(nrm(thump(r, 160, 70, 1.0, 0.2, 0.04)), ns(0.2)), 0.16)), 0.001, 0.04)
def crumple(r, d):
    """paper CRUMPLE: dense crackle bursts in a papery band + soft rustle swells"""
    n = ns(d); t = np.arange(n) / SR
    c = G.crackle(r, d, 220, (1200, 7000), [(0, 0.3), (0.2, 1), (0.6, 0.8), (1, 0.4)], 1.0)
    ru = bp(colored(n, r, 0.4), 1500, 8000, 1) * (0.5 + 0.5 * smooth_noise(n, r, 10)) * np.sin(np.pi * t / d)
    return fades(add(nrm(c), 0.35 * nrm(ru)), 0.004, 0.03)
def scroll_unroll(r, d):
    """the scroll unroll 'frrrrp': a decelerating papery flutter"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    rate = 34 - 22 * u
    y = bp(r.standard_normal(n), 900, 6000, 1) * (0.5 + 0.5 * np.sin(phase(rate))) ** 4 * np.interp(u, [0, 0.1, 0.8, 1], [0, 1, 0.8, 0])
    return fades(add(nrm(y), at(0.4 * nrm(G.flap(r, 0.12, 1.0, 600, 4000)), d - 0.08)), 0.004, 0.03)
def torch_whoomp(r):
    """the TORCH ignition 'WHOOMP' (a low rising air burst + a soft thud) + a burst of crackle"""
    w = G.whoosh(0.6, r, 0.12, 120, 900, 1.0, 0.35, 0.3)
    return fades(add(nrm(w), 0.6 * fit(nrm(thump(r, 90, 45, 1.0, 0.4, 0.12)), ns(0.4)), 0.35 * nrm(G.crackle(r, 0.6, 70, (1500, 7000)))), 0.004, 0.1)
def hmm_blip(r, ms, d, inst="bassoon"):
    """a puzzled 'hmm?' woodwind blip (a synth woodwind sliding, never a voice)"""
    y = np.zeros(ns(d + 0.3)); tm = 0.0; L = d / len(ms)
    for m in ms:
        x = bassoon(m2f(m), L * 0.9, 0.8, r) if inst == "bassoon" else clarinet(m2f(m), L * 0.9, 0.6, r)
        G._place_mono(y, x, tm); tm += L
    return fades(y, 0.003, 0.05)
def rattle_marble(r, d):
    """the marble roll: a small rolling rumble + tiny clicks, bouncing back"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    y = bp(r.standard_normal(n), 300, 2500, 1) * (0.6 + 0.4 * np.sin(TAU * 18 * t)) * np.interp(u, [0, 0.05, 0.45, 0.5, 0.55, 0.95, 1], [0, 1, 1, 0.2, 1, 0.6, 0])
    return fades(add(nrm(y) * 0.6, at(0.6 * nrm(G.woodblock(r, 1800, 1.0, 0.08)), d * 0.48)), 0.005, 0.03)
def rustle(r, d=0.35):
    n = ns(d); t = np.arange(n) / SR
    return fades(bp(colored(n, r, 0.3), 800, 6000, 1) * (0.4 + 0.6 * smooth_noise(n, r, 14) ** 2) * np.sin(np.pi * t / d), 0.004, 0.03)
def harp_gliss(r, ms, gap=0.03):
    y = np.zeros((2, ns(1.4 + gap * len(ms))))
    for j, m in enumerate(ms): place(y, pan(G.harp(m2f(m), 0.6, r, 1.2), -0.3 + 0.6 * j / len(ms)), gap * j, 0.8)
    return y
def pizz_chord(ms, r, vel=0.8, dur=0.6, spread=0.012):
    y = np.zeros((2, ns(dur + spread * len(ms) + 0.1)))
    for j, m in enumerate(ms): place(y, pan(pluck(m2f(m), vel, r, dur, 0.6, 0.15), 0.3 - 0.6 * j / max(1, len(ms) - 1)), spread * j)
    return y
def tada(r, big=1.0):
    """a smug pizz + clarinet 'ta-DA' (D -> G major), own"""
    y = np.zeros((2, ns(1.4)))
    place(y, pizz_chord([62, 66, 69], r, 0.7, 0.3), 0.0, 0.6)
    place(y, pizz_chord([55, 62, 67, 71, 74], r, 0.9, 0.9), F(5), 1.0)
    place(y, pan(clarinet(m2f(74), 0.08, 0.8, r), 0.1), 0.0, 0.35 * big)
    place(y, pan(clarinet(m2f(79), 0.5, 0.8, r), 0.1), F(5), 0.4 * big)
    place(y, pan(glock(m2f(91), 0.6, r, 0.9), 0.3), F(5), 0.15)
    return y

# ============================ MUSIC (own; G major; quarter = 16 frames, bar = 64, grid origin 0; 1088 = 17 bars) ============
CH = {"G": (43, [62, 67, 71]), "D7": (38, [60, 66, 69]), "C": (36, [60, 64, 67]), "Am": (45, [60, 64, 69]),
      "Em": (40, [59, 64, 67]), "B7": (35, [59, 63, 66])}
PROG = ["G", "D7", "G", "C", "C", "G", "Am", "D7"]
# the cheeky tiptoe theme (own): (eighth offset, midi, length in eighths); 8 bars = 64 eighths = 512 frames; bar 7 ends on a pickup into G
THEME = [(0, 67, 1), (1, 71, 1), (2, 74, 2), (5, 73, 1), (6, 74, 1), (7, 76, 1),
         (8, 74, 2), (10, 71, 1), (12, 72, 1), (13, 71, 1), (14, 69, 2),
         (16, 67, 1), (17, 69, 1), (18, 71, 1), (19, 72, 1), (20, 74, 2), (22, 79, 1), (23, 78, 1),
         (24, 76, 3), (28, 74, 1), (29, 72, 1), (30, 71, 2),
         (32, 72, 1), (33, 76, 1), (34, 79, 2), (37, 78, 1), (38, 79, 1), (39, 81, 1),
         (40, 79, 2), (42, 76, 1), (44, 74, 1), (45, 72, 1), (46, 71, 2),
         (48, 69, 1), (49, 71, 1), (50, 72, 1), (51, 73, 1), (52, 74, 2), (54, 66, 1), (55, 67, 1),
         (56, 69, 2), (58, 62, 1), (60, 66, 1), (61, 69, 1), (62, 72, 1), (63, 71, 1)]
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def garden(f0, f1, vol=1.0, fade=None, tune=True, origin=0):
    """the cheeky magic-trick theme: pizz oom-pah bass, pizz chord 'pah's, a tiny woodblock tiptoe on the off-beats,
    the tune on a staccato clarinet (+ a soft celesta double an octave up on the long notes)"""
    for j in range(int(np.ceil((f0 - origin) / 16)), 10 ** 6):
        fr_ = origin + 16 * j
        if fr_ >= f1: break
        bar = j // 4; b = j % 4; bm, ch = CH[PROG[bar % 8]]; v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        m = bm + (0, 7, 12, 7)[b]
        M(pan(pluck(m2f(m), 0.8 if b % 2 == 0 else 0.6, r_(), 0.35, 0.35, 0.2), -0.2), F(fr_), 0.12 * v)
        if b in (1, 3):
            M(pizz_chord(ch, r_(), 0.5, 0.25, 0.006), F(fr_), 0.035 * v)
        if f0 <= fr_ + 8 < f1 and b in (0, 2):
            M(pan(G.woodblock(r_(), 1500 if b else 1250, 1.0, 0.08), 0.4), F(fr_ + 8), 0.014 * v)
    if tune:
        for c in range(int((f0 - origin) // 512) - 1, int((f1 - origin) // 512) + 2):
            for o, m, dl in THEME:
                fr_ = origin + 512 * c + 8 * o
                if f0 - 0.01 <= fr_ < f1:
                    v = lvl(fr_, vol, fade)
                    if v <= 0.01: continue
                    L = F(8 * dl) * (0.5 if dl == 1 else 0.85)
                    M(pan(clarinet(m2f(m - 12 if m > 76 else m), L, 0.65, r_()), 0.12), F(fr_), 0.075 * v)
                    if dl >= 2: M(pan(celesta(m2f(m + 12), 0.4, r_(), 0.8), 0.3), F(fr_), 0.03 * v)
HQPROG = ["Em", "C", "Am", "B7"]
HQMOT = [(0, 76), (1, 79), (2, 83), (3, 81), (6, 79), (8, 78), (9, 76), (10, 75), (12, 76)]  # own little 'map' motif (eighths, 2 bars)
def hq(f0, f1, vol=1.0, fade=None, motif=True):
    """BRAIN HQ: the ticking map-room groove: a walking pizz bass on eighths, a soft clock tick-tock on the quarters, a little
    typewriter-ish key-click rhythm on the sixteenths, a sparse celesta 'map' motif every 2 bars"""
    TYPE = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0]
    for j in range(int(np.ceil(f0 / 4)), 10 ** 6):
        fr_ = 4 * j
        if fr_ >= f1: break
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = fr_ // 64; s16 = j % 16; bm, ch = CH[HQPROG[bar % 4]]
        if s16 % 2 == 0:
            e = s16 // 2; m = bm + 12 + (0, 0, 12, 0, 7, 0, 10, 7)[e]
            if e not in (1, 5): M(pan(pluck(m2f(m), 0.75, r_(), 0.3, 0.4, 0.2), -0.25), F(fr_), 0.10 * v)
        if s16 % 4 == 0:
            M(pan(G.clock_tick(r_(), tock=(s16 % 8 == 4), g=1.0), 0.35), F(fr_), 0.02 * v)
        if TYPE[s16]:
            M(pan(G.tick(r_(), 3800, 0.0025, 1.0), -0.45 + 0.05 * (s16 % 5)), F(fr_), 0.012 * v)
        if s16 == 4 and bar % 2 == 0:
            M(pizz_chord(ch, r_(), 0.45, 0.2, 0.004), F(fr_), 0.03 * v)
    if motif:
        for c in range(f0 // 128 - 1, f1 // 128 + 2):
            for o, m in HQMOT:
                fr_ = 128 * c + 8 * o
                if f0 <= fr_ < f1 and lvl(fr_, vol, fade) > 0.01:
                    M(pan(celesta(m2f(m), 0.5, r_(), 0.9), 0.3), F(fr_), 0.035 * lvl(fr_, vol, fade))

garden(0, 70, 1.0)
ev(0, "MUSIC: the cheeky magic-trick theme (own, G major: staccato clarinet + pizz oom-pah + woodblock tiptoe), already sounding at 0 (bar 0)")
garden(70, 272, 1.0, fade=([70, 200, 262, 272], [0.9, 0.75, 0.15, 0.0]))
ev(F(70), "MUSIC: the theme carries on under the cross insert + the rub, thinning out by 272")
M(held(272, 362, (55, 62, 67), r_(), [(272, 0), (286, 1), (350, 1), (362, 0)]), F(272), 0.003, 0,
  "THE PAUSE (275-361): NO melody; only a soft held tone (G + D + G, very quiet)")
garden(386, 423, 1.0, fade=([386, 400, 423], [0.2, 0.6, 0.6]))
ev(F(386), "MUSIC: the theme peeks back in, cheeky, after 'Two noses' (386-423)")
hq(423, 702, 1.0, fade=([423, 437, 447, 650, 655, 660, 700], [0.35, 0.35, 0.9, 0.9, 0.5, 0.85, 0.85]))
ev(F(423), "MUSIC: BRAIN HQ: the ticking map-room groove (E minor walking pizz, clock tick-tock, typewriter clicks, celesta map motif)")
# THE TURN: the stoa: a hush, the sunset swell (below), then the own D-dorian lyre motif + a flute-like pad
LYRE = [(0, 62, 2), (2, 69, 2), (4, 67, 1), (5, 65, 1), (6, 64, 1), (7, 65, 1), (8, 62, 2), (10, 60, 1), (11, 62, 3)]
M(harp_gliss(r_(), [50, 57, 62, 64, 69, 74], 0.05), F(736), 0.05, 0, "THE STOA: an ancient lyre-like (synth) motif, own, D dorian (736-828) ...")
for o, m, dl in LYRE:
    M(pan(lyre(m2f(m), 0.75, r_(), 1.6 + 0.3 * dl), -0.15), F(744 + 8 * o), 0.10)
    if o in (0, 8): M(pan(lyre(m2f(m - 12), 0.6, r_(), 2.0), 0.2), F(744 + 8 * o), 0.05)
M(flute_pad([50, 57, 62, 64], F(828 - 738) + 0.3, r_(), 1.0), F(738), 0.05, 0, "... over a soft flute-like pad (Dsus9, 738-828)")
M(flute_pad([43, 55, 62, 66, 69], F(873 - 828) + 0.3, r_(), 1.0), F(828), 0.04, 0, "KNOW IT: the afterglow pad (Gmaj9, soft)")
hq(925, 999, 1.0, fade=([925, 930, 970, 975, 980, 999], [0.8, 0.8, 0.8, 0.45, 0.8, 0.8]))
ev(F(925), "MUSIC: BRAIN HQ again: the groove back (925-999)")
garden(999, 1088, 1.0, fade=([999, 1004, 1088], [0.5, 0.9, 1.0]), origin=576)
ev(F(999), "MUSIC: FOLLOW: the theme's last two bars (origin 576): its pickup lands on 1088 == frame 0 = the theme's bar 0 (THE LOOP)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
def norm2(x): return x / (np.abs(x).max() + 1e-9)
ra = rng(1088)
tn = np.arange(nB) / SR
bz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 700)[:, :nB])
brd = fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB); brd2 = fit(G.bird_chirps(nB / SR, ra, 0.12, "blackbird"), nB)
ins = bp(colored(nB, ra, 0.5), 4800, 7500, 2) * (0.6 + 0.4 * np.sin(TAU * 0.13 * tn))
gold = circ(0.5 * bz + pan(lp(nrm(brd), 7000), 0.5) * 0.16 + pan(lp(nrm(brd2), 6000), -0.5) * 0.10
            + np.stack([ins, np.roll(ins, 480)]) / (np.abs(ins).max() + 1e-9) * 0.05, XL)
t1 = np.arange(N) / SR
room = norm2(np.stack([lp(colored(N, ra, 1.4), 300) for _ in range(2)]))
hum = np.sin(TAU * 60 * t1) + 0.5 * np.sin(TAU * 120 * t1 + 0.3) + 0.25 * np.sin(TAU * 180 * t1 + 1.1) + 0.1 * np.sin(TAU * 240 * t1)
hum = hum * (0.85 + 0.15 * smooth_noise(N, ra, 0.5))
pf = np.zeros((2, N)); rr = rng(55)
for fr_ in (470, 560, 640, 690, 990):  # distant pneumatic "pfft"s
    place(pf, pan(lp(nrm(tube_pfft(rr)), 2500), rr.uniform(-0.8, 0.8)), F(fr_), 0.25)
hqamb = 0.55 * room + 0.12 * pan(hum, 0.25) + pf
dusk = norm2(G.breeze(DUR + 0.1, ra, 1.0, 0.1, 500)[:, :N])
cic_n = bp(colored(N, ra, 0.2), 5200, 8500, 2) * (0.5 + 0.5 * np.sin(TAU * 42 * t1)) ** 2 * (0.6 + 0.4 * np.sin(TAU * 0.4 * t1) ** 2)
cic = norm2(np.stack([cic_n, np.roll(cic_n, 700)]))
crk = norm2(np.stack([G.crickets(DUR + 0.1, ra, 3)[:N], G.crickets(DUR + 0.1, ra, 3)[:N]]))
sea = norm2(np.stack([lp(colored(N, ra, 1.0), 900) for _ in range(2)])) * (0.55 + 0.45 * np.sin(TAU * t1 / 7.0) ** 2)[None, :]
tc = np.zeros(N)
G._place_mono(tc, G.crackle(rng(9), F(1088 - 722), 22, (1500, 7000)), F(722))
torch = np.stack([tc, np.roll(tc, 200)]) * 0.5 + np.stack([lp(colored(N, ra, 1.0), 400)] * 2) * 0.02 * (t1 > F(722))[None, :]
booth = norm2(np.stack([lp(colored(N, ra, 1.6), 220) for _ in range(2)]))
FR = np.arange(N) / SR * FPS
gk = np.interp(FR, [0, 266, 282, 342, 356, 423, 424, 998, 999], [1, 1, .35, .35, 1, 1, 0, 0, 1])
hk = np.interp(FR, [0, 422, 423, 701, 702, 924, 925, 998, 999], [0, 0, 1, 1, 0, 0, 1, 1, 0])
sk = np.interp(FR, [0, 701, 702, 827, 828], [0, 0, 1, 1, 0])
ck = np.interp(FR, [0, 701, 702, 720, 745, 827, 828, 872, 873], [0, 0, 1, 1, 0.1, 0.1, 0, 0, 0])   # cicadas -> fade after the sunset
kk_ = np.interp(FR, [0, 701, 702, 725, 755, 827, 828, 872, 873], [0, 0, 0, 0, 1, 1, 1.2, 1.2, 0])   # crickets fade in; KNOW IT
nk = np.interp(FR, [0, 827, 828, 872, 873], [0, 0, 1, 1, 0])
bk = np.interp(FR, [0, 872, 873, 924, 925], [0, 0, 1, 1, 0])
amb = (gold * gk[None, :] + hqamb * hk[None, :] + (0.5 * dusk + 0.10 * cic * ck[None, :] + 0.08 * sea + 0.35 * torch) * sk[None, :]
       + 0.10 * crk * kk_[None, :] + 0.45 * dusk * nk[None, :] + 0.25 * booth * bk[None, :])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    A(amb[:, a_:b_], F(CUTS[i]), 1.0, 0, "the golden garden bed: breeze + sparrows + a far blackbird + summer insects (CIRCULAR: 1087 -> 0), dipped in THE PAUSE" if i == 0 else None)
ev(F(423), "AMB: BRAIN HQ: a cosy room tone + the map's warm electric hum + distant pneumatic 'pfft's (423-702, 925-999)")
ev(F(702), "AMB: THE STOA: an evening breeze, cicadas -> crickets after the sunset, a far sea wash, the torch crackle from 722")
ev(F(828), "AMB: KNOW IT: dusk breeze + crickets")
ev(F(873), "AMB: THE BOOTH: a dead, close room")
ev(F(999), "AMB: FOLLOW: the golden garden bed again (= frame 0's bed, phase-continuous)")

# ============================ SFX ============================
# 1 THE HOOK (0-70); frame 0's ta-da shimmer is the FOLLOW tail wrapping (1074 ->)
S(shimmy(r_()), F(13), 0.05, 0.1, "the jazz-hands shimmy rattle (13)")
S(add(nrm(G.boing(r_(), 230, 0.5)), at(0.8 * nrm(G.boing(r_(), 290, 0.45)), F(6))), F(20), 0.09, 0.0, "the two noses' double-boing (20-32)")
S(elastic_snap(r_()), F(43), 0.08, 0.3, "the clown nose SNATCH: elastic 'thwip' ...")
S(nose_honk(r_(), 430), F(45), 0.11, 0.3, "... + HONK (45)")
S(add(nrm(G.bloop(420, 900, 0.15, 1.0, 0.05, 0.2)), 0.5 * fit(nrm(pluck(m2f(79), 0.8, r_(), 0.3)), ns(0.15))), F(50), 0.06, -0.1, "the point 'boop' pluck (50)")
# 2 THE TRY (70-423)
S(breath(r_(), F(80) - F(70), 400, 1600, True, 0.1), F(70), 0.06, 0.1, "HARD CUT 70: the hand rises 'whff' (70-80)")
S(pluck(m2f(81), 0.8, r_(), 0.4, 0.7, 0.15), F(96), 0.05, 0.2, "the pizz 'plink' on 'middle' (96) ...")
for k, fr_ in enumerate((98, 101, 104)): S(G.nyik(r_(), 1600 + 120 * k, k % 2 == 0), F(fr_), 0.03, 0.2, "... + finger wiggle squeaks (98-104)" if k == 0 else None)
S(G.squeak(r_(), 700, 1300, F(124) - F(114), 1.0, 25), F(114), 0.035, 0.1, "the cross: a stretchy 'nnnyik' (114-124) ...")
S(add(nrm(G.squeak(r_(), 1500, 2300, 0.13, 1.0, 55)), 0.4 * fit(nrm(G.squeak(r_(), 2100, 1700, 0.08, 1.0, 60)), ns(0.13))), F(126), 0.075, 0.1,
  "... + the finger-TWIST SQUEAK (126)")
S(G.whoosh(F(160) - F(142), r_(), F(150) - F(142), 600, 2000, 0.8, 0.08, 0.2), F(142), 0.04, 0, "the pull-back whoosh (142-160)")
S(add(nrm(G.tick(r_(), 2600, 0.003, 1.0)), 0.6 * nrm(pip(r_(), 1800, 0.04))), F(161), 0.03, -0.2, "eyes shut: a tiny 'blink' ...")
S(G.ding(r_(), m2f(91), 1.0, 1.4), F(163), 0.05, -0.25, "... + a smug 'DING' (163) ...")
S(harp_gliss(r_(), [79, 83, 86, 91], 0.035), F(166), 0.035, 0, "... + a smug little harp gliss (166)")
S(G.whoosh(F(206) - F(188), r_(), F(198) - F(188), 500, 1600, 0.8, 0.06, 0.2), F(188), 0.03, 0, "the glide-in whoosh (188-206)")
S(breath(r_(), F(212) - F(196), 500, 1800, True, 0.08), F(196), 0.04, 0.1, "the hand up to the nose 'whff' (196-212)")
RUB0, RUB_P = 213, 16
k = 0
for fr_ in range(RUB0 + 4, 421, 8):  # one squeak / 'fff' per rub stroke (2 per RUB_P cycle)
    in_pause = 275 <= fr_ < 360
    up = (fr_ - RUB0 - 4) % 16 == 0
    g = 0.016 if in_pause else (0.03 if fr_ < 275 else 0.014)
    if in_pause or fr_ < 275 or fr_ >= 396:
        S(rub_squeak(r_(), 1250 if up else 1120, 0.08), F(fr_), g, 0.15,
          "THE RUB: a soft 'fff' + a tiny fingertip squeak on each stroke (RUB_P 16: 217 + 8k)" if k == 0 else
          ("THE PAUSE: gentle rub-rub squeaks continue (soft)" if fr_ == 281 else None))
    k += 1
S(pip(r_(), 2600, 0.05), F(249), 0.03, 0.2, "the tiny 'pip' on the gap ring (249)")
D(tok(r_(), 700), F(278), 0.035, 0.35, "THE PAUSE: the slate 'tok' (278)")
for k, fr_ in enumerate(range(284, 355, 8)):
    D(soft_tick(r_(), 4200), F(fr_), 0.006, 0.45, "THE PAUSE: the stopwatch's tiny 'tik' every 8 frames (284-352)" if k == 0 else None)
D(G.ding(r_(), m2f(96), 1.0, 1.0), F(354), 0.012, 0.45, "THE PAUSE: the lap 'ding' (354), soft")
S(fwip(r_(), 0.16, False), F(351), 0.02, 0.35, "the slate 'fwip' out (351)")
S(ghost_boop(r_()), F(358), 0.06, 0.15, "'Two noses': the GHOST NOSE airy double-boop + shimmer (358-365)")
H(big_boing2(r_()), F(361), 0.54, 0.0, "'Two noses' (361): THE BIG COMEDIC DOUBLE 'BOING-BOING' (the jolt), clearly audible")
S(G.squeak(r_(), 1100, 1700, 0.12, 1.0, 40), F(389), 0.035, 0.3, "'Right?': a one-eye 'squeak' open (389)")
# 3 BRAIN HQ (423-702)
S(map_power(r_(), F(447) - F(437)), F(437), 0.08, -0.2, "HARD CUT 423 BRAIN HQ: the map POWERS ON: a rising electric hum + clunk (437-447)")
for fr_ in (461, 470):
    S(add(nrm(G.woodblock(r_(), 1900, 1.0, 0.06)), 0.5 * nrm(G.tick(r_(), 3000, 0.003, 1.0))), F(fr_), 0.07, -0.1, "the pointer stick TAP 'tok-tok' (461, 470)" if fr_ == 461 else None)
S(G.whoosh(F(512) - F(491), r_(), F(500) - F(491), 400, 1800, 0.8, 0.08, 0.2), F(491), 0.04, 0, "the push whoosh (491-512)")
for fr_, f_, p_ in ((532, 1100, -0.3), (538, 1250, 0.3)):
    S(add(nrm(G.bloop(500, f_, 0.08, 1.0, 0.03, 0.2)), 0.4 * fit(nrm(glock(m2f(88), 0.7, r_(), 0.5)), ns(0.08))), F(fr_), 0.07, p_,
      "the pin pops 'pok!' (532) 'pok!' (538)" if fr_ == 532 else None)
S(add(nrm(thump(r_(), 120, 60, 1.0, 0.3, 0.06)), 0.4 * fit(nrm(G.buzzer(r_(), 0.18, 150)), ns(0.3))), F(548), 0.07, 0, "'NEVER': a firm low 'dunk' + a soft buzzer blip (548)")
S(rattle_marble(r_(), F(584) - F(558)), F(558), 0.035, -0.1, "the marble roll + a little 'nope' bounce back (558-584)")
S(add(nrm(G.ding(r_(), m2f(83), 1.0, 1.3)), nrm(G.ding(r_(), m2f(88), 1.0, 1.3))), F(596), 0.08, 0,
  "'SO': TWO PIN PINGS FIRED AT ONCE: a 'ding-DING' chord (596)")
S(G.scrape(r_(), F(626) - F(604)), F(604), 0.015, 0.2, "the chin scratch (604-626)")
S(hmm_blip(r_(), [45, 48, 43], F(644) - F(628)), F(628), 0.04, 0.2, "the shrug 'hmm' bassoon-ish blip (628-644)")
for k, fr_ in enumerate((641, 645, 649)): S(G.squeak(r_(), 1800 + 200 * k, 2300, 0.08, 1.0, 70), F(fr_), 0.025, 0.25, "marker squeaks (641-652)" if k == 0 else None)
H(stamp_thunk(r_()), F(655), 1.0, 0.1, "'2 NOSES!' (655): a chunky rubber STAMP 'THUNK'")
S(add(*(at(G.blip(m2f(m), m2f(m) * 1.02, 0.06, 1.0), 0.06 * j) for j, m in enumerate((79, 83, 79, 86)))), F(663), 0.025, 0.2, "a smug little trill (663)")
# 4 THE TURN: THE STOA (702-828)
D(breath(r_(), 0.7, 1500, 500, False, 0.1), F(702), 0.02, 0, "HARD CUT THE TURN (702): a hush")
M(sunset_swell(F(738) - F(704), r_()), F(704), 0.12, 0, "THE SUNSET: a warm descending swell as the sun drops behind the ridge (704-738)")
S(sparkle([86, 91, 93, 98], 0.05, 0.2, -0.15, 0.6, 1.0), F(722), 0.02, 0, "a soft shimmer on the last flare (722-732)")
S(torch_whoomp(r_()), F(722), 0.10, 0.35, "the TORCH: a 'WHOOMP' ignition + crackle (722), crackling on (amb)")
S(breath(r_(), 0.4, 600, 1400, True, 0.05), F(742), 0.02, -0.2, "the philosopher's hand up (742) ...")
for k, fr_ in enumerate(range(752, 826, 8)): S(rub_fff(r_(), 0.12), F(fr_), 0.012, -0.2, "... his finger rub 'fff' (750+)" if k == 0 else None)
S(hmm_blip(r_(), [64, 67], 0.3, "clar"), F(760), 0.03, -0.25, "a puzzled 'hmm?' woodwind blip (760)")
S(scroll_unroll(r_(), F(798) - F(786)), F(786), 0.045, 0.3, "the scroll unroll 'frrrrp' (786-798)")
S(hmm_blip(r_(), [57, 55], 0.24), F(812), 0.03, -0.2, "the shrug blip (812)")
# 5 KNOW IT (828-873)
S(add(nrm(G.bloop(330, 1200, 0.18, 1.0, 0.06, 0.2)), 0.4 * nrm(fit(G.tick(r_(), 4000, 0.002, 1.0), ns(0.18)))), F(829), 0.06, 0.35, "HARD CUT 828 KNOW IT: the sign pop 'bloop' (829)")
for k, fr_ in enumerate(range(833, 870, 8)): S(rub_squeak(r_(), 1200, 0.07), F(fr_), 0.012, -0.1, "the rub continues (soft)" if k == 0 else None)
S(pluck(m2f(67), 0.8, r_(), 0.5, 0.5, 0.18), F(856), 0.05, 0.1, "the knowing nod 'mm-hm' pluck (856)")
S(G.slide_whistle(r_(), [(0, 1300), (0.28, 820)], 0.28), F(864), 0.025, 0.1, "a doubtful slide down (864-872)")
# 6 THE MEME (873-925): DEADPAN; CUT DEAD at 925
H(shutter_flash(r_()), F(873), 1.3, 0.0, "HARD CUT 873 THE MEME: photo-booth camera 'ka-CHIK' + flash POP + flash whine (873)")
S(add(nrm(G.tick(r_(), 2200, 0.002, 1.0)), 0.4 * nrm(pip(r_(), 1500, 0.03))), F(887), 0.025, 0, "the slow blink: a tiny dry 'blink' tick (887)")
H(shutter_flash(r_()), F(898), 1.2, 0.0, "'two' (898): the second 'ka-CHIK' + flash POP")
H(siren_honks(r_(), 560, 430, F(924) - F(900)) * np.interp(np.arange(ns(F(24) + 0.3)) / SR, [0, F(9), F(11), 9], [0.45, 0.45, 1, 1]),
  F(900), 0.42, 0, "THE SIREN NOSES: dry honk 'wee-woo' alternating every 6 frames (900-924), soft under 'two', up after it")
S(add(G.blip(700, 1100, 0.08, 1.0), at(G.blip(1100, 700, 0.08, 1.0), F(4))), F(903), 0.03, 0.25, "the eyebrow 'bwip' (902-912)")
H(deadpan_sting(r_()), F(911), 0.85, 0, "the DEADPAN comedic sting: a dry muted-brass 'bwap ... bwomp' (911-918), clearly audible; CUT DEAD at 925")
# 7 BRAIN HQ: TRUST THE MAP (925-999)
S(tube_pfft(r_()), F(927), 0.10, -0.35, "HARD CUT 925: the tube 'PFFT-thunk' (928)")
S(pat(r_()), F(938), 0.08, -0.1, "the catch 'slap' (938)")
S(crumple(r_(), F(951) - F(943)), F(943), 0.06, -0.05, "paper CRUMPLE (943-951)")
S(add(nrm(G.flap(r_(), 0.1, 1.0, 500, 3000)), 0.5 * nrm(G.knock(r_(), 0.6))), F(953), 0.05, 0.05, "desk drop 'pap' (953)")
for fr_ in (955, 961): S(add(nrm(thump(r_(), 140, 90, 1.0, 0.15, 0.03)), 0.4 * nrm(fit(pat(r_()), ns(0.15)))), F(fr_), 0.05, 0.2, "map pats 'bum-bum' (955, 961)" if fr_ == 955 else None)
H(stamp_thunk(r_(), 1.4), F(975), 1.3, 0.0, "'truth' (975): the 'MAP' STAMP: the loudest 'THUNK' ...")
S(tada(r_()), F(977), 0.10, 0, "... + a smug 'ta-da' sting (977)")
for fr_ in (983, 987): S(pat(r_()), F(fr_), 0.035, 0.2, "hand-dust 'pat-pat' (983, 987)" if fr_ == 983 else None)
# 8 FOLLOW + THE LOOP (999-1088)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.4 * nrm(fit(G.tick(r_(), 4000, 0.002, 1.0), ns(0.18)))), F(1001), 0.07, 0.3, "HARD CUT 999 FOLLOW: the sign 'bloop' (1001) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(1004), 0.03, 0.3, "... + sparkle (1004-1011)")
S(add(glock(m2f(98), 0.6, r_(), 0.9), at(glock(m2f(103), 0.5, r_(), 0.9), 0.05)), F(1010), 0.04, -0.3, "the thumbs-up 'ting' (1010)")
S(G.whoosh(F(1066) - F(1056), r_(), F(1060) - F(1056), 1100, 250, 0.8, 0.1, 0.2), F(1056), 0.05, 0.3, "the sign 'swoosh' down (1056-1066)")
S(rustle(r_(), 0.3), F(1060), 0.025, -0.3, "the pocket rustle (1060)")
S(elastic_snap(r_()), F(1070), 0.09, -0.1, "THE LOOP: the elastic SNAP ...")
S(nose_honk(r_(), 430), F(1072), 0.11, -0.05, "... + HONK (1072)")
S(G.boing(r_(), 260, 0.4), F(1075), 0.04, 0, "a tiny 'boing' tail (1075 -> frame 0: the noses)")
S(sparkle([86, 91, 95, 98, 103], 0.035, -0.3, 0.15, 0.6, 1.2), F(1074), 0.05, 0, "the jazz-hands 'ta-da' sparkle shimmer (1074-1083), ringing over the seam = frame 0's sound")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.14), "s": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.10),
      "d": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06)}
STOA_IR = (make_ir(1.8, 71, pre=0.02, hf=0.7), 0.25)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = STOA_IR if (k == "m" and CUTS[i] == 702) else IR.get(k)
    if k == "h" and CUTS[i] == 873: ir_ = None  # the booth: DRY, dead
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 1088 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(1088) - 0.001, "THE LOOP 1087 -> 0: no fade; the garden bed is circular; the theme's pickup + the shimmer/boing tails wrap onto frame 0's bar 0")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.0)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_REL = float(os.environ.get("HIT_REL", 1.5)); AMB_T = float(os.environ.get("AMB_T", -33.0))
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
# the hits: scaled so THE PEAK's max momentary = the voice's max momentary + HIT_REL dB (the sting clearly audible over the voice)
mv0 = momentary(v, 0.1); mh0 = momentary(BUS["h"], 0.1)
pk = slice(int(F(873) / 0.1), int(F(925) / 0.1))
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
for a_, b_, lab_ in [(0, 70, "HOOK"), (70, 275, "TRY"), (282, 342, "PAUSE"), (361, 423, "TWO NOSES"), (423, 702, "BRAIN HQ"),
                     (702, 828, "STOA"), (828, 873, "KNOW IT"), (873, 925, "MEME"), (925, 999, "HQ TRUST"), (999, 1088, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mo = momentary(mix[:, ns(F(282)):ns(F(342))], 0.1)
print("PAUSE 282-342 momentary max", round(float(mo.max()), 1), "median", round(float(np.median(mo)), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
for lab_, a_, b_ in (("BOING 361", 361, 372), ("STAMP 655", 655, 662), ("FLASH 873", 873, 880), ("FLASH 898", 898, 905),
                     ("SIREN 909-924", 909, 924), ("STING 911-925", 911, 925), ("MAP STAMP 975", 975, 982)):
    print(lab_, "hit momentary", round(float(mh[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1), "| voice momentary", round(float(mv[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
