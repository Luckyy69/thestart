# Sound for "Name Gone" (NameShort), Bean Stories: 23.1667 s (695 frames @ 30 fps), 48 kHz stereo, N = 1112000.
# Adapted from buzz-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real dial-up / modem recording, no real queue-system chime, no OS / app notification sound). No sfx_gen voice functions are used
# (the party murmur is formant-band-filtered NOISE, no words). Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/NAME_BRIEF.md (AUDIO) + src/videos/name/story.ts (BEAT, CUTS, DING_F, PAUSE, nameBubbleAt, doorAt,
# trayAt, spotAt, memeAt, sayAt, savedAt, endAt) + ../voice/words.json.
# THE BED: an original light, playful, awkward-social groove at 82.9 BPM, exactly 32 beats per loop (beat b at round(b * N / 32)),
#   rendered CIRCULAR: ukulele-like synth strums + a hesitant pizzicato motif + upright-bass plucks + brushed kit + a soft Rhodes
#   (C | A7 | Dm | G7 | C | A7 | F | G7). Yard -> "backstage" (low-passed + music-box) -> the pause (clock tick only) -> the spot (A-minor
#   drone + a single bass note) -> THE MEME (bed out; THE BUFFERING GAG) -> yard -> the triumphant lift (shot 4) -> warm yard, G7 landing
#   ON frame 0's C downbeat + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, reson)
from instruments import (m2f, glock, pluck, pad, brass, chip, fm_bell, sub_bass, cello, musicbox, timpani, brush)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 695
DUR = TOTAL / FPS; N = 1112000
assert TOTAL * SR // FPS == N == 1112000 and abs(DUR - 695 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261214 + 695)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 173, 469, 541, 572, 695]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, the frame-0 hit, ambience, stingers / gags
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
def pan_move(x, p):
    """constant-power pan with a per-sample pan curve p (-1..1)"""
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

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
def fff(r):
    """the handshake pump: a soft cloth 'fff' (sleeve brush) + a tiny palm pat"""
    y = fit(nrm(rustle(r, 0.16, 900, 3800)), ns(0.18)) + 0.35 * fit(nrm(thump(r, 220, 120, 1.0, 0.08, 0.015)), ns(0.18))
    return fades(nrm(y), 0.003, 0.03)
def clack(r, f=1250):
    """a hinged flap 'clack'"""
    y = fit(nrm(G.woodblock(r, f, 1.0, 0.06)), ns(0.12)) + 0.6 * fit(hp(r.standard_normal(ns(0.012)), 2500) * np.exp(-tt(0.012) / 0.002), ns(0.12))
    y += 0.5 * fit(at(nrm(G.woodblock(r, f * 0.72, 1.0, 0.05)), 0.028), ns(0.12))
    return fades(nrm(y), 0.0003, 0.02)
def ratchet(r, times, f=2100):
    y = np.zeros(ns(times[-1] + 0.08))
    for k, t0 in enumerate(times):
        c = add(nrm(tik(r, f * (1 + 0.04 * (k % 3)), 1.0)), 0.6 * nrm(G.woodblock(r, 700 + 10 * k, 1.0, 0.03)))
        G._place_mono(y, c * (0.6 + 0.4 * k / len(times)), t0)
    return fades(nrm(y), 0.0003, 0.02)
def lamp_hum(n, r):
    t = np.arange(n) / SR
    y = sum(np.sin(TAU * 100 * k * t + k) / k ** 1.2 for k in range(1, 14))
    return lp(y, 2200) * (0.85 + 0.15 * np.sin(TAU * 3.1 * t))
def blup(r, f0=260, f1=620):
    """a round bubble 'blup' (pop-in)"""
    return fades(add(nrm(G.bloop(f0, f1, 0.2, 1.0, 0.05, 0.2)), 0.25 * nrm(hp(r.standard_normal(ns(0.01)), 3000) * np.exp(-tt(0.01) / 0.0015))), 0.001, 0.03)
def pip(r, f=1900):
    return fades(G.blip(f, f * 1.35, 0.07, 1.0, 0.0, 0.15), 0.002, 0.02)
def whoosh_past(r, d=1.0, p0=-0.9, p1=1.0):
    """THE WHOOSH-PAST: a quick airy whoosh panning L -> R past the ear with a Doppler-ish band drop, fading off right"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    pk = 0.3
    fc = lambda T: np.interp(T, [0, pk * d * 0.8, pk * d * 1.3, d], [1400, 3600, 1100, 700])
    z = band(n, r, fc, 0.55, 0.3)
    env = np.where(u < pk, (u / pk) ** 2, np.exp(-(u - pk) / 0.22))
    tone = np.sin(phase(np.interp(t, [0, pk * d, d], [980, 900, 560]))) * env ** 1.5 * 0.18   # the airy 'wheee-oo' pitch drop
    y = nrm(z) * env + tone
    p = np.interp(u, [0, pk, 0.55, 1], [p0, 0.0, 0.75, p1])
    return fades(pan_move(nrm(y), p), 0.004, 0.05)
def muffle_blips(r, n_=4, base=420, gap=0.11):
    """tiny muffled 'mm-mm' synth blips (non-verbal mouthing / muttering)"""
    y = np.zeros(ns(gap * n_ + 0.25))
    for j in range(n_):
        f = base * float(r.choice([1.0, 1.12, 0.94, 1.19])); d = gap * 0.85
        b = G.blip(f, f * float(r.uniform(0.9, 1.05)), d, 1.0, 0.02, 0.5)
        G._place_mono(y, b * (0.7 + 0.3 * (j % 2)), j * gap)
    return fades(lp(lp(y, 900), 900), 0.004, 0.03)
def tak(r):
    """a soft typewriter 'tak'"""
    y = fit(nrm(G.woodblock(r, 1900, 1.0, 0.05)), ns(0.08)) + 0.7 * fit(nrm(tik(r, 3300)), ns(0.08))
    y += 0.3 * fit(at(nrm(G.woodblock(r, 1200, 1.0, 0.04)), 0.018), ns(0.08))
    return fades(nrm(y), 0.0003, 0.02)
def fwoomp(r):
    """a hollow 'fwoomp' (the bubble entering the ear)"""
    y = fit(nrm(G.bloop(520, 140, 0.28, 1.0, 0.08, 0.3)), ns(0.35)) + 0.5 * fit(nrm(reson(r.standard_normal(ns(0.3)) * np.exp(-tt(0.3) / 0.05), 300, 6)), ns(0.35))
    y += 0.4 * fit(nrm(breath(r, 0.3, 2000, 500, False, 0.02)), ns(0.35))
    return fades(nrm(lp(y, 3500)), 0.002, 0.05)
def bonk(r):
    """the hollow wooden door 'BONK' (+ a glassy porthole 'tink' a hair later)"""
    y = fit(nrm(G.knock(r, 1.0)), ns(0.45))
    y += 0.8 * fit(nrm(G.bloop(330, 210, 0.22, 1.0, 0.08, 0.4)), ns(0.45))
    y += 0.5 * fit(nrm(reson(r.standard_normal(ns(0.3)) * np.exp(-tt(0.3) / 0.01), 240, 9)), ns(0.45))
    y = nrm(y); y += 0.45 * fit(at(nrm(G.clink(r, 3900, 0.3, 0.6)), 0.006), len(y))
    return fades(np.tanh(1.3 * nrm(y)), 0.0003, 0.05)
def zzip(r, d=0.12, f0=1800, f1=5200, rough=True):
    """tape 'zzip' / 'zzrt': a fast swept, gritty noise burst"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.4, 0.2)
    if rough: z *= 0.55 + 0.45 * np.sign(np.sin(TAU * 140 * t))
    return fades(nrm(z) * np.sin(np.pi * t / d) ** 0.5, 0.002, 0.02)
def plop(r):
    """a soft paper 'plop' into the tray"""
    y = fit(nrm(G.flap(r, 0.12, 1.0, 500, 3500)), ns(0.2)) + 0.6 * fit(nrm(thump(r, 200, 110, 1.0, 0.1, 0.02)), ns(0.2))
    return fades(nrm(y), 0.0005, 0.03)
def whap(r):
    """the cue-card 'WHAP' toward the lens"""
    y = fit(nrm(G.flap(r, 0.15, 1.0, 400, 6000)), ns(0.22)) + 0.7 * fit(nrm(thump(r, 300, 140, 1.0, 0.1, 0.02)), ns(0.22))
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.03)
def step(r, f=650):
    y = fit(nrm(G.woodblock(r, f, 1.0, 0.05)), ns(0.06)) * 0.6 + 0.5 * fit(nrm(lp(r.standard_normal(ns(0.03)), 1500) * np.exp(-tt(0.03) / 0.006)), ns(0.06))
    return fades(nrm(y), 0.0003, 0.015)
def bingbong(r, m1=79, m2=88):
    """the ORIGINAL 'NOW SERVING' chime: a rising major-sixth two-note FM bell (G5 -> E6), not any real queue system"""
    y = np.zeros(ns(1.6))
    for o, m in ((0.0, m1), (0.2, m2)):
        x = add(nrm(fm_bell(m2f(m), 1.3, 0.7, 2.0, 1.6, 0.06, 0.5, r)), 0.4 * nrm(glock(m2f(m), 0.6, r, 1.0)))
        G._place_mono(y, x * (0.85 if o == 0 else 1.0), o)
    return fades(nrm(y), 0.0005, 0.1)
def dialup(r, d):
    """THE BUFFERING GAG (ORIGINAL; not a modem recording): stepped single-tone 'dial' beeps -> an FSK-like two-tone warble + hiss
       -> a rising 'handshake' screech, cut dead at the end (the PING follows)"""
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    # A: 3 stepped single tones (no DTMF pairs) 0-0.22 s
    for j, f in enumerate((880, 1320, 990)):
        L = ns(0.06); tl = np.arange(L) / SR
        b = (np.sin(TAU * f * tl) + 0.2 * np.sin(TAU * 2 * f * tl)) * np.clip(tl / 0.004, 0, 1) * np.clip((0.06 - tl) / 0.006, 0, 1)
        G._place_mono(y, b * 0.7, 0.075 * j)
    # B: FSK warble 0.25 s -> 0.66 d
    a0, a1 = ns(0.25), ns(0.66 * d)
    seg = a1 - a0; fs = np.zeros(seg); k = 0
    while k < seg:
        L = int(r.uniform(0.008, 0.026) * SR); fs[k:k + L] = float(r.choice([1270, 2070, 1650, 2400])); k += L
    fs = ndimage.uniform_filter1d(fs, ns(0.003))
    ph = phase(fs); w = np.sin(ph) + 0.33 * np.sin(3 * ph) + 0.15 * np.sin(5 * ph)
    w *= 0.75 + 0.25 * np.sin(TAU * 11 * np.arange(seg) / SR)
    we = np.interp(np.arange(seg), [0, ns(0.02), seg - ns(0.03), seg], [0, 1, 1, 0.6])
    y[a0:a1] += lp(w, 5000) * we * 0.55
    # C: the rising handshake screech 0.6 d -> d
    c0 = ns(0.6 * d); m_ = n - c0; tc = np.arange(m_) / SR; u = tc / tc[-1]
    fc = np.geomspace(900, 2700, m_) * (1 + 0.06 * np.sin(TAU * 31 * tc))
    sc = np.sin(phase(fc)) + 0.4 * np.sin(phase(fc * 1.51)) + 0.25 * np.sin(2 * phase(fc))
    gate = 0.6 + 0.4 * (np.sin(TAU * 13 * tc) > 0)
    gate = ndimage.uniform_filter1d(gate, ns(0.004))
    y[c0:] += lp(sc, 6000) * gate * (0.25 + 0.75 * u ** 1.3) * 0.6
    # hiss bed
    hs = bp(r.standard_normal(n), 1200, 7000, 1) * np.interp(t, [0, 0.22, 0.3, 0.6 * d, d], [0, 0, 0.12, 0.16, 0.3])
    y += hs
    return fades(nrm(y), 0.003, 0.012)
def loading_ticks(r, t0, t1, step_s=2 / FPS):
    """a looping 8-step 'loading' tick, one per spinner dot (step 0 accented)"""
    y = np.zeros(ns(t1 - t0 + 0.06)); k = 0
    while k * step_s < t1 - t0 - 0.01:
        s_ = k % 8; f = 3100 - 70 * s_
        G._place_mono(y, tik(r, f, 1.0 if s_ == 0 else 0.55), k * step_s); k += 1
    return fades(y, 0.0005, 0.01)
def brass_stab(r, ms, d=0.18, scoop=-12):
    y = np.zeros(ns(d + 0.3))
    for m in ms:
        G._place_mono(y, brass(m2f(m), d, 0.85, r, "horn", scoop=scoop), 0.0)
    return fades(nrm(y), 0.001, 0.05)

# ============================ THE FRAME-0 HIT ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a comic 'record-scratch-freeze' stab (a short synthesized pitch-dip zip) + a bright plucked '?'
       ping; peak < 40 ms"""
    y = np.zeros((2, ns(0.7)))
    place(y, pan(nrm(thump(r, 175, 46, 1.0, 0.32, 0.07)), 0), 0.0, 1.0)
    n = ns(0.16); t = np.arange(n) / SR
    zf = np.interp(t, [0, 0.03, 0.09, 0.16], [1400, 520, 760, 260])       # the freeze 'zip': dip, catch, drop
    z = (np.sin(phase(zf)) + 0.5 * np.sin(2 * phase(zf)) + 0.3 * np.sin(3 * phase(zf))) * np.interp(t, [0, 0.004, 0.11, 0.16], [0, 1, 0.7, 0])
    z = z + 0.35 * bp(r.standard_normal(n), 1500, 6000, 1) * np.interp(t, [0, 0.01, 0.16], [1, 0.4, 0])
    place(y, pan(nrm(z), -0.1), 0.002, 0.55)
    q = add(pluck(m2f(84), 0.9, r, 0.6, 0.85, 0.12), 0.6 * nrm(glock(m2f(91), 0.7, r, 0.6)))   # the '?' ping (C6 + G6)
    place(y, pan(nrm(q), 0.15), 0.004, 0.5)
    place(y, pan(hp(r.standard_normal(ns(0.03)), 5000) * np.exp(-tt(0.03) / 0.004), 0), 0.0, 0.35)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)

# ============================ THE BED (ORIGINAL; 32 beats per loop, 4 per bar) ============================
# per bar: (bass root midi, uke voicing (re-entrant, ukulele-like), Rhodes voicing)
CH = {"C": (36, (67, 60, 64, 72), (52, 55, 60, 64)), "A7": (33, (67, 61, 64, 69), (52, 55, 57, 61)),
      "Dm": (38, (69, 62, 65, 74), (53, 57, 60, 62)), "G7": (31, (67, 62, 65, 71), (53, 55, 59, 62)),
      "F": (41, (69, 60, 65, 72), (53, 57, 60, 64))}
PROG = ["C", "A7", "Dm", "G7", "C", "A7", "F", "G7"]
# the hesitant pizzicato motif (beat offset in bar, midi): ORIGINAL
MOT = {0: [(0.5, 76), (1.0, 79), (1.75, 77), (2.5, 76), (3.0, 72)],
       1: [(0.5, 73), (1.0, 76), (1.5, 79), (2.5, 77), (3.25, 76)],
       2: [(0.5, 74), (1.0, 77), (1.75, 81), (2.5, 79), (3.0, 77)],
       3: [(0.5, 74), (1.25, 71), (2.0, 74), (2.75, 77), (3.5, 79)],
       6: [(0.5, 77), (1.0, 81), (1.75, 84), (2.5, 81), (3.0, 77)],
       7: [(0.5, 79), (1.0, 77), (1.5, 74), (2.25, 71), (3.0, 74), (3.5, 67)]}
MOT[4], MOT[5] = MOT[0], MOT[1]
STRUM = [(0.0, 1, 0.9), (1.0, 1, 0.55), (1.5, -1, 0.45), (2.5, -1, 0.5), (3.0, 1, 0.7), (3.5, -1, 0.45)]   # (offset, dir, vel)
BEAT_SEC = N / NB / SR
def cadd(buf, x, i0):
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
def bed_var(b):
    fr = bf(b)
    if fr < 172.5: return "yard"
    if fr < 346: return "head"
    if 519 <= fr < 539 or fr >= 572: return "yard"
    return None
def uke(r, ms, d, vel):
    y = np.zeros(ns(0.6))
    for j, m in enumerate(ms):
        x = pluck(m2f(m), vel * (1 - 0.08 * j), r, 0.5, 0.85, 0.3)
        G._place_mono(y, x, 0.011 * j)
    y = peq(hp(y, 220), 2400, 3, 1.2)
    return fades(y, 0.0005, 0.04)
def render_bed(want):
    buf = np.zeros((2, N))
    for bar in range(8):
        root, uk, rh = CH[PROG[bar]]
        for o in np.arange(0, 4, 0.25):
            b = 4 * bar + o
            if bed_var(b) != want: continue
            for so, dr, vel in STRUM:
                if abs(so - o) < 1e-6:
                    ms = list(uk) if dr > 0 else list(uk)[::-1]
                    cadd(buf, pan(uke(r_(), ms, 0.5, vel), 0.3) * 0.085, bs(b))
            if o in (0.0, 2.0):   # upright-bass pluck (root / fifth) + soft kick
                m = root + (7 if o == 2.0 else 0)
                cadd(buf, pan(G.ubass(m2f(m + 12 if m < 36 else m), 0.85, r_(), 0.8), -0.05) * 0.30, bs(b))
                cadd(buf, pan(nrm(thump(r_(), 110, 46, 1.0, 0.25, 0.05)), 0) * 0.20, bs(b))
            if o == 3.5 and bar % 2 == 1:    # a bass pickup
                cadd(buf, pan(G.ubass(m2f(root + 10 if root < 36 else root - 2), 0.6, r_(), 0.4), -0.05) * 0.18, bs(b))
            if o in (1.0, 3.0):    # brushed snare swish
                cadd(buf, pan(fades(brush(0.9, r_(), 0.28, True), 0.003, 0.03), 0.2) * 0.13, bs(b) - ns(0.06))
                cadd(buf, pan(brush(0.9, r_(), 0.25), 0.2) * 0.10, bs(b))
            if o % 0.5 == 0:
                cadd(buf, pan(nrm(G.hat(r_(), 1.0, 0.04, 0.008)), 0.35) * (0.018 if o % 1 else 0.03), bs(b))
            if o == 0.0:    # soft Rhodes
                y = sum(fm_bell(m2f(m), 1.4, 0.45, 1.0, 1.0, 0.25, 0.8, r_()) for m in rh)
                y = lp(y, 2600) * (1 + 0.15 * np.sin(TAU * 4.5 * tt(1.4)))
                cadd(buf, pan(y, -0.25) * 0.05, bs(b))
            for fo, m in MOT[bar]:
                if abs(fo - o) < 1e-6:
                    y = pluck(m2f(m), 0.75, r_(), 0.45, 0.45, 0.14)
                    cadd(buf, pan(y, -0.3) * 0.15, bs(b))
            if want == "head" and o % 1 == 0:  # music-box ticks on the beat (backstage)
                mb = musicbox(m2f(uk[3] + 12 - (0 if int(b) % 2 else 5)), 0.6, r_(), 0.9)
                cadd(buf, pan(mb, 0.4 if int(b) % 2 else -0.4) * 0.05, bs(b))
    return buf
BED_YD = render_bed("yard"); BED_HD = render_bed("head")
BED_HD = np.stack([peq(lp(c, 1100), 700, 4, 1.0) for c in BED_HD]) * 1.35
tN = np.arange(N) / SR; FR = tN * FPS
# bed level automation (drops on key hits; the 'here's why' / 'hi I'm Sam' dips; the SAM! drop)
gM = np.interp(FR, [0, 72, 76, 90, 96, 310, 314, 330, 336, 524, 530, 541, 553, 556, 572, 586, 590, 600, 695],
               [1, 1, 0.55, 0.55, 1, 1, 0.45, 0.45, 1, 1, 0.4, 0.6, 0.6, 0.6, 0.85, 0.85, 1, 1, 1])
BED = BED_YD * gM[None, :] + BED_HD * gM[None, :]
ev(0, f"MUSIC: THE BED (original playful awkward-social groove, C major, {BPM:.1f} BPM, 32 beats / loop: ukulele-like synth strums + hesitant pizzicato motif + upright-bass plucks + brushed kit + soft Rhodes) ON its downbeat at frame 0, circular")
ev(F(173), "MUSIC: HARD CUT 173: the same groove 'backstage' (low-passed 1.1 kHz) + music-box ticks on the beat")
ev(F(346), "MUSIC: THE PAUSE 348-391: the bed thins out to the room tone + a soft clock tick on the beat")
ev(F(519), "MUSIC: the yard bed back 519-539 (under 'Say it back'), out on 'SAM!' 532 -> riser")
ev(F(572), "MUSIC: HARD CUT 572: the yard bed back (warm major), G7 bar 607-695 landing ON frame 0's C downbeat (THE LOOP)")

# THE PAUSE clock ticks (beats 16, 17)
SP = np.zeros((2, N))
for b in (16, 17):
    for o in (0.0, 0.5):
        cadd(SP, pan(fades(G.clock_tick(r_(), o > 0, 1.0), 0.0005, 0.02), -0.2) * (0.05 if o == 0 else 0.035), bs(b + o))
ev(F(bf(16)), "MUSIC: 348-390: a soft clock-like 'tick-tock' on the beat (beats 16-17)")
# THE SPOT (391-469): A-minor drone + a single bass note per bar, dramatic swell
tr = cello(m2f(45), F(469 - 392) + 0.05, 0.7, r_(), att=0.9, rel=0.1, vib=3.0, bright=0.6)
cadd(SP, pan(fades(tr, 0.05, 0.05), -0.15) * 0.12, ns(F(392)))
tr = cello(m2f(52), F(469 - 396) + 0.05, 0.6, r_(), att=1.2, rel=0.1, vib=3.0, bright=0.5)
cadd(SP, pan(fades(tr, 0.05, 0.05), 0.15) * 0.07, ns(F(396)))
sw = pad([m2f(m) for m in (57, 60, 64, 69)], F(469 - 392), 0.55, r_(), att=1.1, rel=0.6, warm=1400, detune=7)
sw = sw * np.interp(np.arange(sw.shape[1]) / SR, [0, 0.9, 1.6, 10], [0.2, 1.0, 0.45, 0.4])[None, :]
cadd(SP, fades(sw, 0.05, 0.05) * 0.09, ns(F(392)))
for b in (18, 20):
    cadd(SP, pan(G.ubass(m2f(33 + 12), 0.9, r_(), 1.6), 0) * 0.28, bs(b))
ev(F(392), "MUSIC: 'Now' 391: THE TURN: a dramatic minor swell (A-minor pad + low cello drone) then a thin drone + a single low A bass note per bar (391-469)")
# THE LIFT (shot 4, 541-572): a rising pizz run + uke tremolo into the stamp
LIFT = np.zeros((2, N))
run = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84]
st16 = BEAT_SEC / 4 * 0.8
for j, m in enumerate(run):
    cadd(LIFT, pan(pluck(m2f(m), 0.6 + 0.3 * j / len(run), r_(), 0.4, 0.55, 0.14), -0.3 + 0.04 * j) * 0.16, ns(F(542)) + int(j * st16 * SR))
for j in range(10):
    cadd(LIFT, pan(uke(r_(), [67, 60, 64, 72] if j % 2 == 0 else [72, 64, 60, 67], 0.4, 0.5 + 0.04 * j), 0.3) * 0.06, ns(F(542)) + int(j * st16 * 1.5 * SR))
lp_ = pad([m2f(m) for m in (60, 64, 67, 72, 76)], F(572 - 556), 0.6, r_(), att=0.05, rel=0.4, warm=2600, detune=6)
cadd(LIFT, fades(lp_, 0.005, 0.1) * 0.10, ns(F(556)))
cadd(LIFT, pan(G.ubass(m2f(48), 1.0, r_(), 1.0), 0) * 0.3, ns(F(556)))
ev(F(542), "MUSIC: shot 4 541-572: a short triumphant lift (rising C-major pizz run + uke tremolo) into a held C-major chord ON the stamp 556")
MUS = BED + SP + LIFT
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0)

# other score cues
M(pad([m2f(m) for m in (60, 64, 67, 72, 76)], F(592 - 572), 0.5, r_(), att=0.25, rel=0.5, warm=2200, detune=8), F(572) + 0.004, 0.07, 0, "572-590: the warm resolve: a C-major pad swell under 'Nice to meet you, Sam'")
for j, (o, m) in enumerate(((0.0, 84), (0.18, 79), (0.36, 76), (0.56, 72))):
    M(pan(glock(m2f(m), 0.5, r_(), 1.2), 0.2) * 0.06, F(574) + o, 1.0, 0, "... + a soft descending glock 'aww' (574)" if j == 0 else None)

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(695)
def murmur(n, r, talkers=7):
    """a distant garden-party murmur: formant-BAND-filtered noise talkers with syllable-rate envelopes (no voices, no words)"""
    out = np.zeros((2, n)); t = np.arange(n) / SR
    for k in range(talkers):
        f1 = 500 * np.exp(0.25 * smooth_noise(n, r, 3.5)); f2 = 1500 * np.exp(0.3 * smooth_noise(n, r, 3.0))
        z = colored(n, r, 0.8)
        y = shape(z, lambda T, Fq: (np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t[::480], f1[::480])[None, :]) / 0.35) ** 2)
                                    + 0.6 * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t[::480], f2[::480])[None, :]) / 0.3) ** 2)), 1024, 256)[:n]
        syl = np.clip(smooth_noise(n, r, 4.5) + 0.2, 0, None) ** 1.5
        phrase = np.clip(smooth_noise(n, r, 0.4) + 0.4, 0, 1)
        y = nrm(y) * syl * phrase
        out += pan(y, -0.85 + 1.7 * k / (talkers - 1)) * float(r.uniform(0.6, 1.0))
    out = np.stack([lp(c, 2200) for c in out])
    return norm2(out)
mur = murmur(nB, ra)
clinks = np.zeros((2, nB)); tm = 0.6
while tm < nB / SR - 0.3:
    c = G.clink(ra, float(ra.uniform(2600, 4800)), 0.25, 0.7)
    if ra.uniform() < 0.4: c = add(c, at(G.clink(ra, float(ra.uniform(2600, 4800)), 0.2, 0.6), 0.05))
    place(clinks, pan(fades(c, 0.0003, 0.02), float(ra.uniform(-0.8, 0.8))), tm, float(ra.uniform(0.3, 1.0)))
    tm += float(ra.uniform(1.2, 3.2))
birds = fit(G.bird_chirps(nB / SR, ra, 0.12, "sparrow"), nB)
sizz = G.crackle(ra, nB / SR, 110, (2500, 9000), None, 1.0)[:nB]
sizz = fit(sizz, nB) + 0.25 * bp(colored(nB, ra, 0.2), 3000, 10000, 1) * (0.7 + 0.3 * smooth_noise(nB, ra, 1.5))
rt = norm2(G.room_tone(nB / SR, ra))
party = 0.55 * mur + 0.10 * norm2(clinks) + 0.04 * pan(lp(nrm(birds), 6000), -0.55) + 0.10 * pan(nrm(sizz), 0.55) + 0.25 * rt
party = circ(party, XL)
inside = circ(0.6 * rt + 0.5 * norm2(np.stack([lp(lp(c, 420), 420) for c in mur])), XL)   # the muffled earmuff room
humL = lamp_hum(N, ra)
YARD = [(0, 173), (469, 541), (572, 695)]
gy = np.zeros(N); gi = np.zeros(N)
for a_, b_ in YARD: gy[ns(F(a_)):ns(F(b_))] = 1
gi = 1 - gy
spot_hum = np.interp(FR, [0, 391.5, 392.5, 394, 469, 695], [0, 0, 1.0, 0.75, 0.75, 0])
amb = party * gy[None, :] + 0.9 * inside * gi[None, :] + 0.10 * pan(humL * spot_hum, 0.5)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the garden party (shots 1/3/5, CIRCULAR 694 -> 0): a synthesized murmur (formant-band noise, no voices), glass clinks, a far bird, the GRILL SIZZLE (screen-right)")
ev(F(173), "AMB: inside the head (shots 2/4): muffled earmuff room tone + the party heavily low-passed")
ev(F(392), "AMB: the spotlight's low electrical hum 392-469")

# ============================ SFX ============================
# 1 THE HOOK (0-172)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + 'record-scratch-freeze' pitch-dip zip + bright plucked '?' ping (C6/G6) (peak < 40 ms), ON the bed downbeat")
for j, fr_ in enumerate((2, 12)):
    S(fff(r_()), F(fr_), 0.05, -0.2, "the handshake pump: two soft cloth 'fff' (2, 12)" if j == 0 else None)
D(pip(r_(), 2100), F(9), 0.035, 0.1, "the '?' pops off: a tiny 'pip' (9)")
D(blup(r_()), F(16), 0.10, -0.4, "'names' 16: the 'SAM' bubble pop: a round 'blup' ...")
S(whoosh_past(r_(), F(30)), F(16.5), 0.16, 0, "... + THE WHOOSH-PAST 16-46: a stereo whoosh panning L -> R past BEAN's ear (Doppler-ish band + pitch drop), fading off screen-right")
S(G.whoosh(F(20), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(50), 0.03, 0, "glide 50-70: soft whoosh")
S(rustle(r_(), 0.3), F(56), 0.04, -0.15, "release 56-64: a cloth rustle")
for j, fr_ in enumerate((75, 78.5, 82, 85.5)):
    D(pluck(m2f(88 if j % 2 == 0 else 86), 0.6, r_(), 0.25, 0.7, 0.12), F(fr_), 0.05, 0.3 * (-1) ** j, "'why' 75: a tense pizzicato 'tick-tick' for the darting eyes (75-86)" if j == 0 else None)
D(G.gulp(r_(), 1.0), F(88), 0.09, 0, "... + a cartoon GULP (88)")
S(G.whoosh(F(24), r_(), F(11), 300, 1500, 0.9, 0.22, 0.15), F(100), 0.03, 0, "glide 100-124: soft whoosh")
S(rustle(r_(), 0.5, 1500, 5000), F(126), 0.03, -0.4, "Sam's wave 126-146: a sleeve rustle")
for j, fr_ in enumerate((131, 142, 148)):
    D(tak(r_()), F(fr_), 0.06, -0.3 + 0.15 * j, "'hi' 130 / 'I'm' 141 / 'Sam' 147: three soft typewriter 'tak's as 'HI, I'M SAM!' types on" if j == 0 else None)
for j, fr_ in enumerate((150, 160)):
    S(muffle_blips(r_(), 2, 380, 0.13), F(fr_), 0.03, 0.1, "BEAN mouthing 'bean... bean...': tiny muffled 'mm-mm' synth blips (150, 160)" if j == 0 else None)
dr = breath(r_(), F(20), 2600, 700, False, 0.15)
S(pan_move(dr, np.linspace(-0.5, 0.2, len(dr))), F(152), 0.05, 0, "THE DRIFT INTO THE EAR 152-172: a slow airy whoosh, shrinking ...")
D(fwoomp(r_()), F(168.5), 0.09, 0.15, "... + a hollow 'fwoomp' as it enters the ear (172)")
# 2 THE REHEARSAL ROOM (173-468)
S(whoosh_past(r_(), F(24), -0.1, 0.5)[:, ::-1].copy(), F(173.2), 0.06, 0, "173-197: the bubble rushing down the ear hall: a whoosh APPROACHING (reversed swell) ...")
D(bonk(r_()), F(197), 0.20, 0.45, "'listening' 197: THE DOOR BONK: a hollow wooden 'BONK' + a glassy porthole 'tink' ...")
S(sparkle([91, 96], 0.09, 0.3, 0.2, 0.6, 0.8, lambda f, r: glock(f, 0.6, r, 0.7)), F(199), 0.05, 0, "... + two cartoon 'twinkle' stars ...")
S(G.rattle(0.3, r_(), 60, np.exp(-np.linspace(0, 4, ns(0.3))), heavy=True), F(198), 0.05, 0.45, "... + the door-shudder rattle")
D(clack(r_(), 950), F(206), 0.09, 0.5, "206: the mail-slot FLAP 'clack' ...")
D(plop(r_()), F(208), 0.08, 0.45, "... + a soft paper 'plop' into the tray (208) ...")
D(zzip(r_(), 0.1), F(211.5), 0.04, 0.45, "... + a tiny tape 'zzip' (sealed, 211)")
for j, fr_ in enumerate((222, 236, 262, 276)):
    S(muffle_blips(r_(), 3, 330, 0.12), F(fr_), 0.022, -0.3, "the worker's rehearsal 215-300: muffled 'I'm Bean!' synth blips through his earmuffs (no voice)" if j == 0 else None)
D(whap(r_()), F(245), 0.10, 0.1, "'own name' 245: the cue-card 'WHAP' punched toward the lens ...")
D(G.boing(r_(), 330, 0.6), F(250), 0.05, 0.15, "... + an eager bouncy 'boing' (his toes, 250)")
for j, fr_ in enumerate(range(284, 300, 3)):
    D(step(r_(), 600 + 60 * (j % 2)), F(fr_), 0.03, 0.2 - 0.12 * j, "the trot 284-300: little patter footsteps" if j == 0 else None)
S(ratchet(r_(), list(np.cumsum([0] + [0.045] * 5)), 1900), F(303), 0.05, -0.4, "the ticket-dispenser PULL 303-306: a ratchet 'zzrk' ...")
D(add(nrm(zzip(r_(), 0.09, 3000, 1500, False)), 0.4 * nrm(G.flap(r_(), 0.08, 1.0, 1500, 6000))), F(306.5), 0.04, -0.4, "... + the paper ticket tear (306)")
K(G.ding(r_(), m2f(91), 1.0, 1.0), F(314), 0.40, -0.25, "'next' 314: THE TICKET-DISPENSER DING (bright bell) ...")
D(ratchet(r_(), [0, 0.03, 0.06, 0.09, 0.13, 0.17], 1500), F(315), 0.08, -0.25, "... + the 'NOW SERVING' display flip-clatter (315-320)")
K(bingbong(r_()), F(326), 0.55, -0.25, "'line' 326: THE 'NOW SERVING' CHIME as 'YOU' lands: an ORIGINAL rising 2-note 'bing-bong' (G5 -> E6)")
D(G.gulp(r_(), 1.15), F(333), 0.08, 0, "... + a comic gulp (333)")
for j, fr_ in enumerate((336, 339, 342, 345, 352, 356, 360)):
    D(G.woodblock(r_(), 900 + 120 * (j % 3), 1.0, 0.05), F(fr_), 0.03, 0.2 * (-1) ** j, "336-360: jittery woodblock ticks (the ticket jitter)" if j == 0 else None)
for j, fr_ in enumerate((366, 377)):
    S(muffle_blips(r_(), 3, 300, 0.13), F(fr_), 0.02, 0.3, "THE PAUSE: the worker still muttering (muffled blips 366, 377)" if j == 0 else None)
S(G.rev_cymbal(r_(), 0.5), F(391) - 0.5, 0.035, 0, "a faint reverse swell 376-391 into THE TURN")
D(add(nrm(G.switch_click(r_())), 0.6 * nrm(thump(r_(), 220, 90, 1.0, 0.12, 0.03))), F(391), 0.12, 0.35, "'Now' 391: THE TURN: a heavy work-lamp CLICK-OFF ...")
ka = np.zeros(ns(0.9))
G._place_mono(ka, nrm(G.switch_click(r_())) * 0.6, 0.0)
G._place_mono(ka, nrm(add(nrm(G.clank(r_(), 240)), 1.2 * nrm(thump(r_(), 120, 38, 1.0, 0.6, 0.12)))), 0.05)
H(fades(np.tanh(1.5 * nrm(ka)), 0.0003, 0.08), F(392), 0.5, 0.3, "... + the SPOTLIGHT 'KA-CHUNK' thunk as it bangs on (392-394) (+ hum on amb, swell on music)")
M(pan(timpani(m2f(33), 0.8, r_(), 2.2), 0) * 0.20, F(392.5), 1.0, 0, "... + a low timpani boom under the swell")
S(G.sparkler(F(469 - 400), r_(), 0.6), F(400), 0.03, 0.4, "dust motes 400-469: a soft glassy shimmer")
D(poof(r_()), F(451), 0.06, 0.45, "'name' 450: a tiny dust 'puff'")
# 3 THE MEME + SAY IT BACK (469-540)
du_ = dialup(r_(), F(499.5 - 469)); du_ = nrm(du_) * np.interp(np.arange(len(du_)) / SR * FPS, [0, 3, 7, 21, 23, 30.5], [0.6, 0.6, 0.5, 0.5, 1.0, 1.0])
K(du_, F(469) + 0.003, 1.0, 0.05, "469-499 THE MEME 'THE BUFFERING STARE': THE DIAL-UP / BUFFERING GAG: an ORIGINAL synthesized 'connecting' warble (stepped single-tone beeps -> FSK-like two-tone chirp + hiss -> rising 'handshake' screech, peaking in the 492-499 voice gap), NOT a modem recording")
K(loading_ticks(r_(), F(469), F(499.5)), F(469) + 0.003, 0.30, -0.25, "... + under it a looping 8-step 'loading' tick (one per spinner dot, every 2 frames)")
D(G.boing(r_(), 520, 0.4), F(480), 0.06, 0.1, "'heard' 480: the antenna hair SPROING (a short spring 'boing')")
K(add(nrm(G.ding(r_(), m2f(96), 1.0, 1.0)), 0.5 * nrm(tik(r_(), 4200))), F(500), 0.45, 0, "500: the PING (a bright 'ding!' + a tiny check 'tik') ...")
D(G.blip(900, 1300, 0.06, 1.0), F(503), 0.04, 0, "... + a blink 'blip' (503)")
D(add(nrm(glock(m2f(100), 0.8, r_(), 1.0)), 0.4 * nrm(fm_bell(m2f(88), 1.0, 0.6, 3.0, 1.5, 0.05, 0.4, r_()))), F(507), 0.06, 0.2, "'The fix?' 506: a bright idea 'ting'")
S(G.whoosh(F(16), r_(), F(7), 300, 1500, 0.9, 0.2, 0.15), F(503), 0.03, 0, "the glide 500-520: soft whoosh")
K(add(brass_stab(r_(), [67, 71, 74, 79], 0.2), 0.5 * fit(nrm(glock(m2f(91), 0.8, r_(), 0.9)), ns(0.5))), F(532), 0.55, 0.05, "'Say' 532: the 'SAM!' shout sting: a bright brass-like G-major stab + glock ...")
D(blup(r_(), 300, 760), F(532), 0.09, -0.35, "... + the 'SAM!' bubble pop")
S(riser(r_(), F(9), 600, 5000), F(532), 0.05, 0, "... + a quick riser into 541")
# 4 SAVED (541-571)
bang = add(nrm(G.knock(r_(), 1.0)), 0.9 * nrm(thump(r_(), 150, 55, 1.0, 0.3, 0.06)), 0.5 * nrm(G.rattle(0.2, r_(), 80, None, True)))
K(fades(np.tanh(1.6 * nrm(bang)), 0.0003, 0.05), F(541) + 0.003, 0.55, 0.4, "541: THE DOOR BURST: a wooden 'BANG' ...")
S(G.whoosh(0.6, r_(), 0.1, 300, 2200, 0.9, 0.2, 0.3), F(541) + 0.003, 0.08, 0.3, "... + a gust whoosh")
for j, fr_ in enumerate((542, 546)):
    D(G.bloop(420 - 40 * j, 220, 0.14, 1.0, 0.04, 0.3), F(fr_), 0.06, (-0.3, 0.3)[j], "earmuffs pop off: two 'pomp's (542, 546)" if j == 0 else None)
D(G.slide_whistle(r_(), [(0, 700), (0.16, 1700)], 0.17), F(543), 0.04, 0, "the bubble LEAP 543-548: a rising 'fwip'")
D(zzip(r_(), 0.12, 4500, 1600), F(548), 0.07, 0, "548: the tape RIP 'zzrt' ...")
S(G.crackle(r_(), 0.2, 160, (2000, 7000)), F(548.5), 0.04, 0, "... + a paper crinkle")
D(G.slide_whistle(r_(), [(0, 1900), (0.16, 600)], 0.17), F(550), 0.045, -0.2, "the dive into the drawer 550-555: a falling whistle")
st_ = add(nrm(G.stamp(r_())), 0.7 * nrm(G.slam(r_())))
K(fades(np.tanh(1.3 * nrm(st_)), 0.0003, 0.05), F(556), 0.95, 0, "'SAVED' 556: THE STAMP: a heavy rubber-stamp 'THUNK' + the drawer slam (+ the C-major chord, the KICK)")
for j, (o, m, dl) in enumerate(((0, 79, 0.08), (0.09, 84, 0.3))):
    S(chip(m2f(m), dl, 0.6, 0.25, 0.002, 0.04, vib=5.0), F(559) + o, 0.04, 0.2, "the worker's cheer: a tiny 'ta-da' (559)" if j == 0 else None)
# 5 THE MEETING + FOLLOW + THE LOOP (572-694)
for j, fr_ in enumerate((576, 586, 597)):
    S(fff(r_()), F(fr_), 0.045, -0.2, "the warm handshake: cloth pumps (576, 586, 597)" if j == 0 else None)
S(add(nrm(G.sparkler(0.6, r_(), 1.0)), fit(0.6 * nrm(glock(m2f(96), 0.7, r_(), 0.8)), ns(0.6))), F(590), 0.05, -0.15, "'Sam' 590: a sparkle 'shimmer-ting' on the clasp")
for j, (o, m, dl) in enumerate(((0, 72, 0.1), (0.12, 76, 0.1), (0.24, 79, 0.45))):
    K(pan(add(nrm(brass(m2f(m - 12), dl, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.15), F(607) + o, 0.36, 0,
      "'follow' 607: a bright proud 'ta-ta-DAA' sting (brass + glock, C major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(607), 0.06, 0.4, "... + the FOLLOW sign 'bloop'")
D(tink(r_(), 4800), F(646), 0.06, -0.2, "wink 646: a 'tink'")
for j, fr_ in enumerate((652, 656)):
    S(poof(r_()), F(fr_), 0.06, (0.45, 0.3)[j], "THE POOF 652-660: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(26), r_(), F(12), 250, 1400, 0.9, 0.25, 0.15), F(653), 0.035, 0, "the glide back 652-678: a soft whoosh")
for j, fr_ in enumerate((668, 676)):
    S(fff(r_()), F(fr_), 0.045, -0.2, "the re-clasp 668-680: cloth 'fff'" if j == 0 else None)
S(riser(r_(), F(13), 400, 5000), F(682), 0.05, 0, "the panic 682-695: a tense rising riser building INTO frame 0's HIT (THE LOOP)")
D(pip(r_(), 1900), F(687), 0.035, 0.1, "... + the '?' pop-in 'pip' (687)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
      "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.07)}
HEAD_IR = (make_ir(0.5, 23, pre=0.004, hf=0.5), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = HEAD_IR if (CUTS[i] in (173, 541) and k in "sdk") else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 694 -> 0: no fade; bed (circular, G7 -> C on the grid), party amb (circular) and the panic riser land on frame 0's HIT + downbeat")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
STING_REL = float(os.environ.get("STING_REL", 3.5))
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
hit = rel(BUS["h"], HIT_REL); sting = rel(BUS["k"], STING_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.5 * duck) / 20), 4.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
s = s + mk   # stem_sfx = room/dry sfx + stingers / gags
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
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 173, "HOOK"), (173, 348, "REHEARSE"), (348, 391, "PAUSE"), (391, 469, "SPOT"), (469, 541, "MEME+SAY"), (541, 572, "SAVED"), (572, 695, "MEET")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("WHOOSH 16", 16, 40), ("BONK 197", 197, 205), ("DING 314", 314, 322), ("CHIME 326", 326, 336), ("TURN 391", 391, 399),
                     ("DIALUP 469", 469, 492), ("DIALUP gap", 492, 500), ("SAM 532", 532, 540), ("STAMP 556", 556, 562)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
