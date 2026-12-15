# Sound for "Someone Staring" (StareShort), Bean Stories: 24.4 s (732 frames @ 30 fps), 48 kHz stereo, N = 1171200.
# Adapted from itch-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real pigeon / crowd / alarm recordings, no human voice for the gasp (a formant-filtered saw WHOOP), no OS / app notification sound).
# No sfx_gen voice functions are used (no vox / babble / hurrah / oof ...). Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/STARE_BRIEF.md (AUDIO) + src/videos/stare/story.ts (BEAT, CUTS, stareAt, dialAt, guardAt, farAt,
# CARD_F, BUTTON_F, barAt, alarmAt, SHAPE_F, memeAt, STAMP_F, guardPopAt, pigeonStateAt, endAt) + ../voice/words.json.
# THE BED: an original sneaky tiptoe "suspicious" comic groove in E minor at 78.69 BPM, EXACTLY 32 beats per loop (beat b at
#   b * 36600 samples), rendered CIRCULAR: tiptoe pizzicato motif + upright-bass plucks + brushed kit + a low woodwind line + vibraphone
#   "glances" over a double-time TENSE SUSPENSE PULSE (muted low pluck on the eighths + heartbeat thump) whose level rises with suspicion
#   (Em | C | Am | B7 | Em | C | F#m7b5 | B7 -> frame 0's Em downbeat). Plaza -> HQ (bleepy arps, ticking hat) -> lab (marimba, brighter)
#   -> THE PAUSE (thin) -> THE TURN (urgent: wee-woo synth on the beat, pulse doubled, tremolo strings) -> plaza (bed OUT for the spin /
#   stare-down: pulse + tremolo only) -> proud FOLLOW -> B7 landing ON frame 0's Em + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, reson, modal)
from instruments import (m2f, glock, pluck, pad, brass, chip, celesta, timpani, brush, bassoon, vibes, cello, snare, snare_roll)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 732
DUR = TOTAL / FPS; N = 1171200
assert TOTAL * SR // FPS == N == 1171200 and abs(DUR - 732 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 36600
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261214 + 732)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 96, 306, 525, 570, 732]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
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
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def swhistle(r, pts, d, wob=0.0, wob_rate=5.0, breath_=0.08):
    """a SLIDE WHISTLE (sine piston whistle + breath hiss; not a voice). pts = [(t, Hz)]"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + wob * np.sin(TAU * wob_rate * t))
    ph = phase(f); y = np.sin(ph) + 0.07 * np.sin(2 * ph + 0.3) + 0.025 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * breath_
    env = np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return fades(y * env, 0.004, 0.03)
def kachunk(r, k=1.0):
    """a heavy mechanical 'ka-CHUNK'"""
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(add(nrm(G.switch_click(r)), 0.6 * nrm(G.woodblock(r, 1100, 1.0, 0.04)))) * 0.45, 0.0)
    G._place_mono(y, nrm(add(nrm(G.clank(r, 300 * k)), 1.3 * nrm(thump(r, 150, 55, 1.0, 0.25, 0.05)), 0.4 * nrm(G.rattle(0.18, r, 70, None, True)))), 0.055)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.05)
def brass_stab(r, ms, d=0.18, scoop=-12, kind="horn"):
    y = np.zeros(ns(d + 0.3))
    for m in ms: G._place_mono(y, brass(m2f(m), d, 0.85, r, kind, scoop=scoop), 0.0)
    return fades(nrm(y), 0.001, 0.05)
def mute(f, d, vel=0.7, r=None, fall=0.0, wah=0.0):
    """a muted-trumpet / trombone-ish synth (horn through a cup-mute formant); wah = 'wah' filter sweep depth"""
    y = G.mute_tpt(f, d, vel, r, fall)
    if wah:
        n = len(y); t = np.arange(n) / SR
        cur = 600 + 1700 * wah * np.clip(t / 0.12, 0, 1) * np.exp(-np.maximum(t - 0.12, 0) / (d * 0.6))
        y = shape(y, lambda T, Fq: 0.2 + np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, cur)[None, :]) / 0.5) ** 2), 1024, 256)[:n]
    return y
def zing_up(r, d=0.22, f0=1800, f1=7200, zig=0.0, g=1.0):
    """NECK-TINGLE ZING: a fast RISING glassy chirp (sine + inharmonic glass partials), optional zigzag FM"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.8)
    if zig: f = f * (1 + zig * np.sign(np.sin(TAU * 38 * t)) * (1 - u))
    f = ndimage.uniform_filter1d(f, ns(0.002))
    ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2.76 * ph + 0.4) + 0.18 * np.sin(5.4 * ph + 1.0)
    y += 0.25 * hp(r.standard_normal(n), 6000) * u
    env = np.clip(t / 0.006, 0, 1) * np.interp(u, [0, 0.7, 1], [0.6, 1.0, 0.0]) ** 1.2
    tail = modal(0.35, [(min(f1, 9000), 0.3, 0.08), (min(f1 * 1.5, 14000), 0.15, 0.05)], r)
    y = add(y * env, at(tail, d * 0.9))
    return fades(y * g, 0.001, 0.04)
def marimba(f, vel=0.7, r=None, dur=0.6):
    t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.16), (f * 3.93, 0.35 * vel, 0.035), (f * 9.2, 0.1 * vel, 0.01)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.003) * 0.15
    return fades(y * vel, 0.0008, 0.05)
def radar_ping(r, f=1320):
    t = tt(0.9)
    one = np.sin(TAU * f * t) * np.exp(-t / 0.13) * (1 - np.exp(-t / 0.002)) + 0.2 * np.sin(TAU * 2 * f * t) * np.exp(-t / 0.05)
    y = one + 0.35 * at(lp(one, 2500), 0.19)[:len(t)] + 0.12 * at(lp(one, 1800), 0.38)[:len(t)]
    return fades(y, 0.001, 0.1)
def wee_woo(f, d=0.17):
    t = tt(d); fq = f * (1 + 0.006 * np.sin(TAU * 6 * t)); ph = phase(fq)
    y = np.sin(ph) + 0.22 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 2600) * np.clip(t / 0.015, 0, 1), 0.004, 0.04)
def bonk(r, f=380, k=1.0):
    """the big alarm / tester button BONK: G.slam palm thump + a rubbery plastic boink"""
    y = add(nrm(G.slam(r)), 0.55 * nrm(G.boink(r, f * k)))
    return fades(np.tanh(1.3 * nrm(y)), 0.0003, 0.05)
def counter_tick(r, m):
    """a mechanical 'tk-tk' counter step + a rising pizzicato note"""
    y = add(nrm(G.clock_tick(r, False)), 0.8 * at(nrm(G.clock_tick(r, True)), 0.035), 0.9 * at(nrm(pluck(m2f(m), 0.75, r, 0.35, 0.5, 0.14)), 0.01))
    return fades(nrm(y), 0.0003, 0.03)
def fwip(r, d=0.2):
    """a crisp paper card flip: a rising airy swish + paper crackle"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(1200, 6500, len(T)), 0.6, 0.2) * np.sin(np.pi * t / d) ** 1.4
    z += 0.3 * fit(G.crackle(r, d, 220, (3000, 9000), [(0, 0.3), (0.6, 1), (1, 0)], 1.0), n)
    return fades(nrm(z), 0.002, 0.02)
def card_slap(r):
    return fades(add(nrm(G.page(r, 1.0)), 0.7 * nrm(G.flap(r, 0.1, 1.0, 500, 5000)), 0.4 * nrm(thump(r, 240, 120, 1.0, 0.08, 0.015))), 0.0003, 0.02)
def gasp_whoop(r, d=0.34):
    """the guard's GASP: a synthesized rising-falling WHOOP (a formant-filtered saw swoop; NOT a voice)"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.07, 0.15, d], [330, 760, 700, 340])
    ph = phase(f); saw = sum(np.sin(k * ph) / k for k in range(1, 24))
    fc1 = np.interp(t, [0, 0.08, d], [650, 1150, 700]); fc2 = fc1 * 2.4
    y = shape(saw, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc1)[None, :]) / 0.35) ** 2)
              + 0.5 * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc2)[None, :]) / 0.3) ** 2), 1024, 128)[:n]
    y += 0.25 * bp(r.standard_normal(n), 1500, 5000, 1) * np.exp(-t / 0.05)
    env = np.clip(t / 0.02, 0, 1) * np.interp(t, [0, 0.1, d], [1, 0.9, 0]) ** 1.3
    return fades(nrm(y) * env, 0.002, 0.03)
def coo(r, base=330):
    """a synthesized PIGEON COO 'oo-roo' (two soft low sine-formant hoots, a rolled 'rr'; tone-based, no samples)"""
    out = np.zeros(ns(0.75))
    for t0, L, f0, f1, a, roll in ((0.0, 0.17, 0.92, 1.0, 0.7, False), (0.24, 0.42, 1.1, 0.88, 1.0, True)):
        m = ns(L); tl = np.arange(m) / SR; u = tl / L
        f = base * np.interp(u, [0, 0.3, 1], [f0, max(f0, f1) * 1.02, f1]) * (1 + 0.008 * np.sin(TAU * 7 * tl))
        ph = phase(f); h = np.sin(ph) + 0.22 * np.sin(2 * ph + 0.5) + 0.06 * np.sin(3 * ph)
        if roll: h *= 1 - 0.55 * np.exp(-tl / 0.09) * (0.5 + 0.5 * np.sin(TAU * 32 * tl))
        h = lp(h, 1100) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.1 * a
        h += 0.05 * lp(r.standard_normal(m), 900) * np.sin(np.pi * u)
        G._place_mono(out, h, t0)
    return fades(out, 0.004, 0.04)
def flutter(r, k=6, gap=0.055):
    y = np.zeros(ns(gap * k + 0.15))
    for j in range(k): G._place_mono(y, nrm(G.flap(r, 0.09, 1.0, 350, 3200)) * (0.6 + 0.4 * np.sin(np.pi * (j + 0.5) / k)), gap * j + r.uniform(0, 0.008))
    return fades(y, 0.002, 0.03)
def plink(r, f): return fades(modal(0.25, [(f, 1.0, 0.05), (f * 2.7, 0.3, 0.02)], r), 0.0005, 0.03)
def hmm_synth(r, d=0.55, f0=210):
    """a tiny squinting 'hmm' SYNTH (filtered triangle glide with a wobble; NOT a voice)"""
    t = tt(d); f = f0 * np.interp(t, [0, 0.15, d], [1.0, 1.08, 0.95]) * (1 + 0.01 * np.sin(TAU * 5.5 * t)); ph = phase(f)
    y = sum(((-1) ** k) * np.sin((2 * k + 1) * ph) / (2 * k + 1) ** 2 for k in range(6))
    y = peq(lp(y, 1200), 350, 6, 1.5) * np.sin(np.pi * t / d) ** 0.6
    return fades(y, 0.01, 0.05)
def motor(fq, r, buzz=0.3):
    ph = phase(fq); y = sum(np.sin(k * ph + 0.5 * k) / k ** 0.9 for k in range(1, 16))
    return bp(y, 200, 6000, 1) * (1 - buzz + buzz * np.abs(np.sin(ph / 6)))
def scribble(r, d=1.4, strokes=9):
    n = ns(d); t = np.arange(n) / SR
    env = np.abs(np.sin(np.pi * strokes * t / d)) ** 1.5 * (smooth_noise(n, r, 3) * 0.3 + 0.7)
    z = band(n, r, lambda T: 2600 + 900 * np.sin(TAU * strokes / d * T), 0.5, 0.1)
    return fades(nrm(z) * env, 0.01, 0.05)
def chord_stab(r, ms, d=0.35):
    t = tt(d + 0.2); y = np.zeros(len(t))
    for m in ms:
        for dt in (-8, 8):
            ph = phase(np.full(len(t), m2f(m) * 2 ** (dt / 1200)))
            y += sum(np.sin(k * ph) / k for k in range(1, 16)) * np.exp(-t / (d * 0.5)) * np.clip(t / 0.01, 0, 1)
    return fades(lp(y, 3500), 0.002, 0.08)

# ============================ THE FRAME-0 HIT ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low kick + a comic 'someone's watching' stab (muted low brass + plucked low strings cluster) + a
       vibraphone glint + a NECK-TINGLE ZING (fast rising glassy chirp); peak < 40 ms"""
    y = np.zeros((2, ns(0.9)))
    place(y, pan(nrm(thump(r, 165, 44, 1.0, 0.34, 0.08)), 0), 0.0, 1.0)
    cl = np.zeros(ns(0.6))
    for j, m in enumerate((40, 47, 52, 55)):
        G._place_mono(cl, pluck(m2f(m), 0.9, r, 0.45, 0.6, 0.12), 0.002 * j)
    G._place_mono(cl, nrm(brass_stab(r, [52, 55, 58], 0.14, -10, "horn")) * 0.8, 0.0)
    place(y, pan(lp(nrm(cl), 3500), -0.05), 0.001, 0.65)
    place(y, pan(nrm(vibes(m2f(83), 0.8, r, 0.9) + 0.6 * vibes(m2f(89), 0.6, r, 0.9)), 0.25), 0.012, 0.25)
    place(y, pan(nrm(zing_up(r, 0.2, 2200, 8200)), -0.35), 0.0, 0.28)
    return fades(y / np.abs(y).max(), 0.0003, 0.12)

# ============================ THE BED (ORIGINAL; 32 beats per loop, 4 per bar, 8 bars) ============================
CH = {"Em": (40, (64, 67, 71)), "C": (36, (64, 67, 72)), "Am": (45, (64, 69, 72)), "B7": (47, (63, 66, 69)), "F#o": (42, (64, 69, 72))}
PROG = ["Em", "C", "Am", "B7", "Em", "C", "F#o", "B7"]
# the tiptoe pizzicato motif (beat offset in bar, midi): ORIGINAL
MOT = {0: [(0.0, 64), (0.5, 67), (1.5, 71), (2.0, 70), (2.5, 71), (3.5, 74)],
       1: [(0.5, 72), (1.0, 71), (1.5, 67), (2.5, 64), (3.0, 67), (3.5, 72)],
       2: [(0.0, 69), (0.5, 72), (1.5, 76), (2.0, 75), (2.5, 76), (3.5, 72)],
       3: [(0.5, 75), (1.0, 78), (1.5, 81), (2.0, 78), (2.75, 75), (3.5, 71)],
       4: [(0.0, 64), (0.5, 67), (1.5, 71), (2.0, 72), (2.5, 74), (3.5, 76)],
       5: [(0.5, 79), (1.0, 76), (1.5, 72), (2.5, 67), (3.0, 72), (3.5, 76)],
       6: [(0.5, 72), (1.0, 69), (1.5, 66), (2.0, 69), (2.5, 72), (3.0, 75)],
       7: [(0.5, 75), (1.0, 71), (1.5, 69), (2.0, 66), (2.5, 63), (3.0, 66), (3.5, 71)]}
LOWLINE = {0: [(0, 52, 1.8), (2, 51, 1.8)], 1: [(0, 48, 3.6)], 2: [(0, 45, 1.8), (2, 48, 1.8)], 3: [(0, 47, 1.8), (2, 51, 1.8)],
           4: [(0, 52, 1.8), (2, 55, 1.8)], 5: [(0, 52, 3.6)], 6: [(0, 54, 1.8), (2, 57, 1.8)], 7: [(0, 59, 1.8), (2, 51, 1.8)]}
GLANCE = {1: 83, 3: 81, 5: 84, 7: 87}      # little vibraphone 'glances' on beat 3.75
BEAT_SEC = N / NB / SR
def cadd(buf, x, i0):
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
def bed_var(b):
    fr = bf(b)
    if fr < 95.5: return "plaza"
    if fr < 305.5: return "hq"
    if fr < 474: return "lab"
    if fr < 524.5: return "pause"
    if fr < 569.5: return "alarm"
    if fr < 638: return None      # the bed DROPS OUT for the spin + stare-down (pulse + tremolo only)
    return "plaza"
def pz(r, m, vel=0.75, short=False):
    return pluck(m2f(m), vel, r, 0.2 if short else 0.36, 0.45, 0.14)
def render_bed(want):
    buf = np.zeros((2, N))
    for bar in range(8):
        root, vo = CH[PROG[bar]]
        for o in np.arange(0, 4, 0.25):
            b = 4 * bar + o
            if bed_var(b) != want: continue
            if want in ("plaza", "hq", "lab"):
                if o in (0.0, 2.0):   # upright-bass pluck (root / fifth) + soft kick
                    m = root + (7 if o == 2.0 else 0)
                    cadd(buf, pan(G.ubass(m2f(m if m >= 36 else m + 12), 0.85, r_(), 0.7), -0.05) * 0.28, bs(b))
                    cadd(buf, pan(nrm(thump(r_(), 105, 44, 1.0, 0.25, 0.05)), 0) * 0.15, bs(b))
                if o == 3.5:          # chromatic bass pickup
                    nxt = CH[PROG[(bar + 1) % 8]][0]
                    cadd(buf, pan(G.ubass(m2f(nxt + 1 if nxt + 1 >= 36 else nxt + 13), 0.6, r_(), 0.35), -0.05) * 0.15, bs(b))
                if o in (1.0, 3.0):   # brushed snare
                    cadd(buf, pan(fades(brush(0.9, r_(), 0.26, True), 0.003, 0.03), 0.2) * 0.09, bs(b) - ns(0.05))
                    cadd(buf, pan(brush(0.9, r_(), 0.22), 0.2) * 0.08, bs(b))
                if want == "hq" or (o % 0.5 == 0):   # ticking hat (16ths in HQ, 8ths otherwise)
                    acc = (o % 1) == 0.5
                    cadd(buf, pan(tik(r_(), 3600 if acc else 3000, 1.0), 0.35 if acc else -0.3) * (0.022 if acc else 0.012), bs(b))
                for fo, m in MOT[bar]:
                    if abs(fo - o) < 1e-6:
                        if want == "lab":   # brighter curious lab: marimba plinks (+ a soft pizz double)
                            cadd(buf, pan(marimba(m2f(m), 0.8, r_()), -0.25) * 0.17, bs(b))
                            cadd(buf, pan(pz(r_(), m, 0.5, True), 0.25) * 0.06, bs(b))
                        else:
                            cadd(buf, pan(pz(r_(), m, 0.8, True), -0.3) * (0.12 if want == "hq" else 0.16), bs(b))
                if want == "plaza":
                    for lo_, m, d in LOWLINE[bar]:   # low clarinet-ish woodwind line (sneaky)
                        if abs(lo_ - o) < 1e-6:
                            cadd(buf, pan(lp(bassoon(m2f(m), d * BEAT_SEC, 0.5, r_()), 1800), 0.2) * 0.05, bs(b))
                if bar in GLANCE and abs(o - 3.75) < 1e-6 and want != "hq":
                    cadd(buf, pan(vibes(m2f(GLANCE[bar]), 0.5, r_(), 1.0), 0.45) * 0.05, bs(b))
                if want == "hq":     # bleepy 'control room' synth arp
                    arp = [vo[0] + 12, vo[1] + 12, vo[2] + 12, vo[1] + 12]
                    m = arp[int(round(o * 4)) % 4]
                    cadd(buf, pan(chip(m2f(m), 0.07, 0.5, 0.25, 0.002, 0.03), 0.45 if int(round(o * 4)) % 2 else -0.45) * 0.04, bs(b))
            elif want == "pause":
                if o % 1 == 0:   # thin: soft marimba chord tones + a bass on 1
                    cadd(buf, pan(marimba(m2f(vo[int(o) % 3] + 12), 0.5, r_()), 0.2) * 0.08, bs(b))
                if o == 0.0:
                    cadd(buf, pan(G.ubass(m2f(root + 12 if root < 36 else root), 0.7, r_(), 0.9), 0) * 0.2, bs(b))
            elif want == "alarm":
                if o % 1 == 0:   # urgent: bass on every beat + kick, the two-note 'wee-woo' synth on the beat
                    cadd(buf, pan(G.ubass(m2f(root if root >= 36 else root + 12), 0.9, r_(), 0.4), -0.05) * 0.30, bs(b))
                    cadd(buf, pan(nrm(thump(r_(), 115, 44, 1.0, 0.25, 0.05)), 0) * 0.2, bs(b))
                    cadd(buf, pan(wee_woo(m2f(83), 0.17), -0.3) * 0.06, bs(b))
                    cadd(buf, pan(wee_woo(m2f(78), 0.2), 0.3) * 0.06, bs(b + 0.5))
                if o in (1.0, 3.0):
                    cadd(buf, pan(snare(0.5, r_(), 0.2, 1.1, 0.6), 0.15) * 0.06, bs(b))
    return buf
BEDS = {k: render_bed(k) for k in ("plaza", "hq", "lab", "pause", "alarm")}
tN = np.arange(N) / SR; FR = tN * FPS
gM = np.interp(FR, [0, 72, 75, 90, 95, 96, 470, 476, 570, 640, 646, 732],
               [1, 1, 0.22, 0.25, 0.55, 1, 1, 0.9, 1, 1, 1.12, 1.0])
BED = sum(BEDS.values()) * gM[None, :]
ev(0, f"MUSIC: THE BED (original sneaky tiptoe groove, E minor, {BPM:.2f} BPM, 32 beats / loop: tiptoe pizzicato + upright bass + brushed kit + low woodwind line + vibraphone glances) ON its downbeat at frame 0, circular")
ev(F(74), "MUSIC: 'now' 74: the bed freezes down (held tremolo on top) until the cut")
ev(F(96), "MUSIC: HARD CUT 96: 'control room' colour: bleepy chip arps + a ticking 16th hat")
ev(F(306), "MUSIC: HARD CUT 306: the curious lab version (marimba plinks + soft pizz double)")
ev(F(475), "MUSIC: THE PAUSE 475-525: thin (soft marimba chord tones + one bass note per bar)")
ev(F(525), "MUSIC: HARD CUT 525: THE TURN urgent version: bass + kick on every beat, the two-note 'wee-woo' synth on the beat, snare backbeat")
ev(F(570), "MUSIC: HARD CUT 570: bed DROPPED to the suspense pulse + a held tremolo for the spin + stare-down; back proud ~640 for FOLLOW; B7 bar lands ON frame 0's Em (THE LOOP)")

# THE TENSE SUSPENSE PULSE (double-time eighths, 157.38 BPM): its level rises with suspicion
PUL = np.zeros((2, N)); PUL2 = np.zeros((2, N))
for bar in range(8):
    root = CH[PROG[bar]][0]
    for o in np.arange(0, 4, 0.25):
        b = 4 * bar + o
        m = root + 12 if root < 40 else root
        if o % 0.5 == 0:
            y = lp(pluck(m2f(m), 0.75 if o % 1 == 0 else 0.55, r_(), 0.16, 0.3, 0.2), 900)
            cadd(PUL, pan(fades(y, 0.0005, 0.03), 0.0) * (0.22 if o % 1 == 0 else 0.15), bs(b))
            if o % 1 == 0:   # heartbeat-like low thump on the beat
                cadd(PUL, pan(nrm(thump(r_(), 75, 40, 1.0, 0.2, 0.05)), 0) * 0.12, bs(b))
        else:                # the doubled 16ths (THE TURN only)
            cadd(PUL2, pan(fades(lp(pluck(m2f(m), 0.5, r_(), 0.12, 0.3, 0.2), 800), 0.0005, 0.03), 0.1) * 0.13, bs(b))
gP = np.interp(FR, [0, 20, 26, 62, 66, 73, 76, 90, 96, 228, 262, 300, 306, 400, 465, 475, 520, 525, 570, 590, 640, 648, 700, 731.99, 732],
               [0.6, 0.6, 0.8, 0.85, 1.0, 1.0, 0.35, 0.5, 0.7, 0.8, 1.05, 1.0, 0.5, 0.6, 1.0, 0.4, 0.55, 1.3, 0.85, 1.0, 1.0, 0.3, 0.3, 0.6, 0.6])
g2 = ((FR >= 525) & (FR < 570)).astype(float)
PULSE = PUL * gP[None, :] + PUL2 * g2[None, :]
ev(0, "MUSIC: THE TENSE SUSPENSE PULSE (muted low pluck on the eighths + heartbeat thump; level rises with suspicion: 0.6 -> 1.0 by 'Right' 66, up into the SNAP 271, up with the lab bar 400-465, doubled to 16ths in THE TURN, held through the stare-down, creeping back 700-731)")

SP = np.zeros((2, N))
def trem_note(m, a, b, g, pn, att=0.3, rel=0.05, swell=None):
    L = ns(F(b - a))
    tr = fit(cello(m2f(m), F(b - a), 0.6, r_(), att=att, rel=rel, vib=6.0, trem=12.0, bright=0.7), L)
    if swell: tr = tr * np.interp(np.arange(L) / SR, swell[0], swell[1])
    cadd(SP, pan(fades(tr, 0.02, 0.03), pn) * g, ns(F(a)))
fz = fit(cello(m2f(71), F(40), 0.4, r_(), att=0.02, rel=0.3, vib=3.0, bright=0.5), ns(F(46)))
cadd(SP, pan(fades(fz * np.interp(tt(F(46)), [0, F(30), F(46)], [1, 0.8, 0]), 0.004, 0.05), 0.2) * 0.06, 0)
ev(0, "MUSIC: 0-40: a held breathy 'frozen' string note (B4, soft) under the hook")
for m, pn in ((64, -0.3), (71, 0.3)): trem_note(m, 74, 95.6, 0.08, pn)
ev(F(74), "MUSIC: 'now' 74-96: a held string tremolo (E + B) as everything freezes")
for m, pn in ((52, -0.3), (59, 0.3), (65, 0.0)): trem_note(m, 525, 569.6, 0.06, pn, att=0.05)
ev(F(525), "MUSIC: THE TURN 525-570: tremolo strings (E + B + F, tense)")
for m, pn in ((64, -0.25), (70, 0.25)): trem_note(m, 588, 640, 0.06, pn, att=0.4, swell=([0, 1.2, 1.73], [0.6, 1.0, 0.0]))
ev(F(588), "MUSIC: the stare-down 588-640: a held thin tremolo (E + Bb)")
MUS = BED + PULSE + SP
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0)

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(732)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
birds = np.stack([fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB), fit(G.bird_chirps(nB / SR, ra, 0.28, "sparrow"), nB)])
lark = fit(G.lark(nB / SR, ra, 0.2), nB)
fount = np.stack([hp(bp(colored(nB, ra, 0.3), 1200, 7000, 1), 900) * np.clip(0.6 + 0.6 * smooth_noise(nB, ra, 22), 0, None) for _ in range(2)])
chat = np.stack([lp(bp(colored(nB, ra, 0.8), 250, 1400, 1) * np.clip(0.6 + 0.5 * smooth_noise(nB, ra, 4.0), 0, None), 1100) for _ in range(2)])
clinks = np.zeros((2, nB)); tm = 1.3
while tm < DUR - 1.5:
    place(clinks, pan(nrm(G.mug_clink(ra) if ra.uniform() < 0.6 else G.clink(ra, float(ra.uniform(2400, 3600)))), float(ra.uniform(-0.8, 0.8))), tm, float(ra.uniform(0.25, 0.55)))
    tm += float(ra.uniform(1.6, 3.4))
plaza = 0.55 * brz + 0.16 * norm2(birds) + 0.05 * pan(nrm(lark), -0.5) + 0.07 * norm2(fount) * np.array([[0.7], [1.0]]) + 0.18 * norm2(chat) + 0.10 * clinks
plaza = circ(plaza, XL)
# NECK-TINGLE shimmer: a high glassy fizz, level = stareAt.tingle (shots 1 / 5; creeps back 700-724)
lv = np.interp(FR, [0, 20, 26, 62, 66, 570, 572, 584, 588, 640, 648, 700, 724, 732], [0.55, 0.55, 0.8, 0.8, 1, 1, 0.85, 0.85, 1, 1, 0.15, 0.15, 0.55, 0.55])
tingle = np.where(lv < 0.04, 0, np.clip(lv * 1.2, 0, 1) * (0.85 + 0.15 * np.sin(TAU * (FR * 64 / TOTAL))))
tn = np.arange(nB) / SR
gl = sum(np.sin(TAU * f * tn + k) * (0.5 + 0.5 * np.sin(TAU * (7 + 3 * k) * tn + k)) for k, f in enumerate((5300, 6950, 8420, 10100)))
fizz = norm2(gl) * 0.5 + 0.7 * norm2(fit(G.crackle(ra, nB / SR, 110, (4000, 11000), None, 1.0), nB))
fizz = circ(np.stack([fizz, np.roll(fizz, ns(0.011))]), XL)
# GAZE HQ: warm small-room hum + a soft desk-clock tick (on the half-beat grid) + the plaza muffled 'through the eyes'
hqa = circ(norm2(G.control_hum(nB / SR, ra)) * 0.6, XL)
ticks = np.zeros((2, N))
for j in range(64): place(ticks, pan(G.clock_tick(ra, j % 2 == 1, 1.0), 0.5), bs(j / 2) / SR, 1.0)
muff = np.stack([lp(plaza[c], 550) for c in range(2)]); muff2 = np.stack([lp(plaza[c], 1100) for c in range(2)])
sv = 1 + 0.08 * np.sin(TAU * 1.1 * tN)
siren = lp(np.sin(phase(520 * sv)) + 0.2 * np.sin(phase(1040 * sv)), 1500)
# THE LAB: a clean airy room tone + a soft fridge / equipment hum
lab = circ(norm2(G.room_tone(nB / SR, ra, 1.4)) * 0.6 + 0.3 * st(norm2(G.fridge_hum(nB / SR, ra))) + 0.08 * np.stack([norm2(hp(colored(nB, ra, 0.2), 3000)) for _ in range(2)]), XL)
gp = ((FR < 96) | (FR >= 570)).astype(float); g2b = ((FR >= 96) & (FR < 306)).astype(float); g3 = ((FR >= 306) & (FR < 525)).astype(float)
g4 = ((FR >= 525) & (FR < 570)).astype(float)
look = np.interp(FR, [96, 130, 150, 205, 228, 306], [0, 0, 1, 1, 0, 0])   # 'looking out' the window (148-230): plaza louder
amb = (plaza * gp + (0.55 * hqa + 0.12 * ticks + 0.35 * muff * (1 - look) + 0.6 * muff2 * look) * g2b
       + lab * g3 + (0.25 * hqa + 0.2 * muff + 0.08 * ticks + 0.10 * st(norm2(siren)) * np.interp(FR, [525, 531, 570], [0, 1, 1])) * g4
       + 0.10 * fizz * (tingle * gp)[None, :])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the plaza at golden hour (shots 1/5, CIRCULAR 731 -> 0): a soft breeze, synthesized bird chirps (sparrow chips + a lark warble), a fountain trickle, a far chatter wash (filtered noise, no words), soft café clinks")
ev(0, "AMB: + the NECK-TINGLE shimmer (high glassy fizz), level = stareAt.tingle (0.55 -> 1 by 66; sinks 640-648; creeps back 700-724)")
ev(F(96), "AMB: GAZE HQ 96-306: warm room hum + a soft desk-clock tick + the plaza muffled 'through the eyes' (louder through the window 148-230)")
ev(F(306), "AMB: THE LAB 306-525: clean airy room tone + soft fridge / equipment hum")
ev(F(525), "AMB: THE TURN 525-570: the room tone drops + a soft siren-hum wobble bed (1.1 Hz, the beacon's rotation)")

# ============================ SFX ============================
# 1 THE PLAZA (0-95)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + a muted-brass / plucked-low-string 'watching' stab + a vibraphone glint + a NECK-TINGLE ZING (peak < 40 ms), ON the bed downbeat")
S(zing_up(r_(), 0.2, 2000, 7600), F(24), 0.16, -0.4, "'staring' 24: a NECK-TINGLE ZING (quick rising glassy chirp) ...")
S(G.crackle(r_(), 0.3, 260, (3000, 10000), [(0, 1), (1, 0)], 1.0), F(24), 0.07, -0.4, "... + a tiny prickle crackle")
S(G.whoosh(F(25), r_(), F(20), 250, 1400, 0.9, 0.1, 0.15), F(40), 0.035, 0, "the push-in 40-65: a soft rising whoosh ...")
for j, b in enumerate(np.arange(7.25, 11.5, 0.5)):
    if bf(b) > 65: break
    D(tik(r_(), 4200, 1.0), F(bf(b)), 0.02, 0.4, "... + added off-beat ticks (the pulse a touch faster in feel)" if j == 0 else None)
zp = add(nrm(zing_up(r_(), 0.26, 900, 7800, zig=0.12)), 0.6 * nrm(fit(G.zap(r_(), 0.2), ns(0.26))))
H(fades(zp, 0.0005, 0.05), F(66), 0.32, -0.3, "'Right' 66: THE ZAP: a big electric-cartoon ZAP-ZING (bright zigzag FM chirp shooting UP + arc buzz) ...")
S(G.boing(r_(), 190, 0.6), F(66) + 0.02, 0.10, 0.1, "... + a comic jolt 'boing'")
for j, fr_ in enumerate((67, 71, 75)):
    D(G.mug_clink(r_()), F(fr_), (0.14, 0.12, 0.08)[j], 0.05, "the MUG RATTLE 66-76: quick porcelain clinks" if j == 0 else None)
S(riser(r_(), F(6), 600, 6000), F(90), 0.06, 0, "90-95: a short riser into the cut")
# 2 GAZE HQ (96-305)
f2 = np.arange(96, 306, 0.25)
wobA = np.interp(f2, [96, 140, 150, 228, 240, 256, 262], [0.3, 0.3, 0.8, 0.8, 0.25, 0.15, 0])
wobble = wobA * np.sin((f2 - 96) / np.where(f2 < 148, 14, 24) * TAU)
swing = np.interp(f2, [228, 240, 262, 270], [0, 0.25, 0.25, 1])
needle = np.where(f2 < 262, swing * 0.4 + wobble, np.where(f2 < 271, np.interp(f2, [262, 270, 271], [0.25, 1.08, 1.0]), 1.0))
vel = np.abs(np.gradient(needle, f2)); vel = ndimage.uniform_filter1d(vel, 6)
ts = F(f2 - 96); n2 = ns(F(272 - 96)); t2 = np.arange(n2) / SR
vs = np.interp(t2, ts, vel); nd = np.interp(t2, ts, needle)
fq = 150 * 2 ** (0.8 * nd) * (1 + 2.6 * vs)
amp = np.clip(vs / 0.12, 0, 1.2) ** 0.8 * (0.4 + 0.6 * np.interp(t2, ts, np.where((f2 >= 262) & (f2 < 271), 1.3, 1.0)))
amp = ndimage.uniform_filter1d(amp, ns(0.01))
wr = fades(motor(fq, r_(), 0.3) * amp, 0.02, 0.01)
S(wr, F(96), 0.11, 0.0, "THE DIAL WHIR 96-271: a wobbly motorised 'whirr-whee' following the needle (dialAt: pitch = needle position + swing speed; rising fast 262-270)")
for j, b in enumerate(np.arange(4.5, 11.6, 2)):
    S(radar_ping(r_(), 1320), F(bf(b)), 0.07, -0.2, "a soft RADAR PING every 2 beats 103-240 (round sine ping + short echo)" if j == 0 else None)
D(add(nrm(G.blip(520, 560, 0.1, 1.0, 0, 0.3)), at(nrm(G.blip(880, 1250, 0.13, 1.0, 0, 0.3)), 0.11)), F(112), 0.10, 0.15, "'guessing' 115: the '?' pop: a quizzical two-note rising 'boop-bip?' synth (settled ON 115)")
S(G.whoosh(F(20), r_(), F(10), 300, 1500, 0.9, 0.2, 0.15), F(130), 0.03, 0, "the glide 130-150: a soft whoosh")
D(hmm_synth(r_(), 0.6, 200), F(160), 0.06, 0.4, "the guard's peer ~160: a tiny squinting 'hmm' synth (filtered triangle glide, NOT a voice)")
gt = add(nrm(glock(m2f(100), 0.9, r_(), 0.6)), 0.5 * nrm(fit(G.sparkler(0.4, r_()), ns(0.4))) * np.exp(-tt(0.4) / 0.12))
D(fades(gt, 0.0005, 0.05), F(188), 0.09, -0.35, "'looking' 189: the SUNGLASS GLINT: a tiny bright 'ting' + sparkle shimmer")
S(G.whoosh(F(23), r_(), F(11), 300, 1500, 0.9, 0.2, 0.15), F(205), 0.03, 0, "the glide 205-228: a soft whoosh")
for j, (fr_, m) in enumerate(((243, 67), (247, 63))):
    D(pz(r_(), m, 0.85), F(fr_), 0.09, 0.3, "'assumes' 241: THE SHRUG 243-252: a two-note 'dunno' pizzicato" if j == 0 else None)
H(bonk(r_(), 340), F(258), 0.36, 0.35, "258: THE BUTTON SLAM: a fat plastic 'BONK' ...")
S(G.boing(r_(), 260, 0.5), F(259), 0.05, 0.35, "... + a spring")
sn = np.zeros(ns(1.6))
G._place_mono(sn, nrm(kachunk(r_(), 1.0)), 0.0)
G._place_mono(sn, nrm(G.ding(r_(), m2f(88), 1.0, 1.3)) * 0.55, 0.055)
G._place_mono(sn, nrm(thump(r_(), 90, 32, 1.0, 0.9, 0.25)) * 0.9, 0.055)
H(fades(sn, 0.0003, 0.15), F(271) - 0.055, 0.62, 0, "271: THE SNAP: a hard mechanical 'KA-CHUNK' + a bright red 'DING' + a low boom (KICK), landing ON 271")
S(gasp_whoop(r_()), F(272), 0.20, 0.35, "the guard's GASP 272-282: a synthesized rising-falling WHOOP (formant-filtered saw swoop, NOT a voice)")
for j, (fr_, f_) in enumerate(((285, 988), (290, 784), (295, 988), (300, 784))):
    D(G.blip(f_, f_, 0.13, 1.0, 0.0, 0.3), F(fr_), 0.045 * (1 - 0.15 * j), 0.1, "285-305: a small alarmed 'bee-boo' sting tail" if j == 0 else None)
# 3 THE LAB (306-524)
for j, (o, m) in enumerate(((0, 76), (0.07, 79), (0.14, 83), (0.21, 88))):
    D(pluck(m2f(m), 0.7, r_(), 0.5, 0.7, 0.14), F(306) + 0.01 + o, 0.07, -0.3, "306-312: the scientist's present: a bright little 'ta-da' pluck run" if j == 0 else None)
for j, c in enumerate((364, 382)):
    S(fwip(r_(), F(6)), F(c - 8), 0.12, -0.3, "CARD FLIPS: a crisp paper 'fwip' 356-362 / 374-380 ..." if j == 0 else None)
    D(card_slap(r_()), F(c), 0.18, -0.3, "... + a small page slap settled ON 364 / 382" if j == 0 else None)
    t_ = tt(1.6); det = (0.3, 0.8)[j]
    vb = vibes(m2f(79 - 2 * j), 0.7, r_(), 1.6) + vibes(m2f(79 - 2 * j + det), 0.6, r_(), 1.6) * np.clip(t_ / 0.05, 0, 1)
    S(fades(vb, 0.002, 0.2), F(c) + 0.01, 0.07, 0.3, "... each new card a 'blurrier' detuned vibraphone note (card 3 smears more)" if j == 0 else None)
S(G.whoosh(F(18), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(386), 0.03, 0, "the glide 386-404: a soft whoosh")
lvl_m = [69, 71, 72, 74, 76, 79]
for j, (fr_, tst) in enumerate([(411, 0), (420, 1), (443, 2), (450, 0), (461, 1)]):
    H(bonk(r_(), (360, 410, 460)[tst]), F(fr_) - 0.01, 0.20, (0.0, 0.3, 0.6)[tst], "BUTTON SLAMS 411 / 420 / 443 / 450 / 461: plastic 'BONK's (pitch per tester) ..." if j == 0 else None)
    D(counter_tick(r_(), lvl_m[j]), F(fr_ + 1), 0.10, -0.1, "... + a COUNTER TICK ('tk-tk' + a rising pizzicato note) on each bar notch" if j == 0 else None)
tb = np.zeros((2, ns(0.8)))
for k_, tst in enumerate((0, 1, 2)): place(tb, pan(bonk(r_(), (360, 410, 460)[tst]), (0.0, 0.3, 0.6)[tst]), 0.008 * k_, 0.7)
H(fades(tb / np.abs(tb).max(), 0.0003, 0.05), F(465) - 0.01, 0.40, 0, "465 ALL THREE: a triple BONK ...")
D(counter_tick(r_(), 83), F(466), 0.10, -0.1)
dd = np.zeros(ns(1.4))
for k_ in range(3): G._place_mono(dd, nrm(G.ding(r_(), m2f(88 + 4 * (k_ == 2)), 1.0, 0.8)) * (0.8 + 0.1 * k_), 0.11 * k_)
for k_, m in enumerate((76, 80, 83, 88)): G._place_mono(dd, chip(m2f(m), 0.07 if k_ < 3 else 0.3, 0.5, 0.25, 0.002, 0.04) * 0.5, 0.36 + 0.06 * k_)
K(fades(dd, 0.0005, 0.1), F(466), 0.40, -0.1, "... + the bar MAXES: a bright arcade 'DING-DING-DING' + a fanfare blip")
K(chord_stab(r_(), [64, 68, 71, 76], 0.4), F(476), 0.22, 0.25, "THE PAUSE 475: the testers' cheer: a bright synth 'yay' chord stab (NOT voices)")
t_ = tt(F(54)); gh = (np.sin(TAU * 240 * t_) + 0.4 * np.sin(TAU * 480.7 * t_)) * (0.8 + 0.2 * np.sin(TAU * 1.25 * t_))
S(fades(lp(gh, 1500) * np.interp(t_, [0, 0.3, F(54)], [0, 1, 0.8]), 0.3, 0.02), F(470), 0.025, 0.2, "the bar's glow hum 470-524 (soft warm pulse)")
S(scribble(r_(), 1.3, 9), F(482), 0.05, -0.4, "the scientist's pen scribble 482-521 (soft filtered noise strokes)")
S(riser(r_(), F(20), 400, 5000), F(505), 0.06, 0, "a riser 505-525 into THE TURN")
# 4 THE TURN (525-569)
kl = np.zeros(ns(0.8))
G._place_mono(kl, nrm(G.switch_click(r_())) * 0.7, 0.0)
G._place_mono(kl, nrm(add(nrm(G.clank(r_(), 240)), 1.2 * nrm(thump(r_(), 120, 40, 1.0, 0.5, 0.1)))), 0.02)
H(fades(np.tanh(1.5 * nrm(kl)), 0.0003, 0.08), F(525) + 0.004, 0.36, 0, "'Now' 525: THE TURN: THE BEACON SWING-ON: a mechanical flip 'klak' ...")
t_ = tt(F(10)); fw = np.geomspace(140, 620, len(t_))
S(fades(motor(fw, r_(), 0.2) * np.interp(t_, [0, F(6), F(10)], [0.3, 1, 0]) + 0.6 * np.sin(phase(fw * 1.5)) * np.interp(t_, [0, F(6), F(10)], [0, 1, 0]), 0.01, 0.03),
  F(525) + 0.01, 0.10, 0, "... + a rising siren-motor whine 525-531 (then the soft siren-hum wobble on amb)")
dun = add(nrm(brass_stab(r_(), [28, 40, 47], 0.5, -15, "tuba")), 0.8 * nrm(timpani(m2f(40), 0.9, r_(), 1.4)), 0.6 * nrm(G.ubass(m2f(40), 1.0, r_(), 1.0)))
K(fades(dun, 0.0005, 0.2), F(525) + 0.01, 0.50, 0, "525: a low 'dun' stab (E tuba stab + timpani + bass)")
for j, (s_, nm, fb) in enumerate([(530, "COAT RACK", 330), (552, "POSTER", 430)]):   # the pigeon gag (541) was cut in the camera pass
    if nm == "COAT RACK":
        S(G.squeak(r_(), 700, 1300, F(6), 1.0, 25), F(s_ - 6), 0.05, -0.3, "530 the COAT RACK slides in: a slide-in squeak ...")
    elif nm == "PIGEON":
        S(flutter(r_(), 6, 0.05), F(s_ - 7), 0.08, -0.4, "541 the PIGEON slides in: a flutter of synth wing flaps ...")
        S(coo(r_(), 340), F(s_ - 3), 0.10, -0.4, "... + a SYNTH COO ('oo-roo' sine-formant hoots, no samples)")
    else:
        S(G.boing(r_(), 230, 0.6), F(s_ - 6), 0.07, 0.3, "552 the POSTER: a 'boing' spring-up ...")
    H(bonk(r_(), fb), F(s_ - 1), 0.30, 0.35, f"... + the alarm-button BONK ({nm}) ...")
    D(kachunk(r_(), 1.1), F(s_) - 0.05, 0.16, 0, "... + the needle SNAP (ka-chunk) ON the shape")
for j, fr_ in enumerate((534, 540, 558, 563)):
    D(plink(r_(), 2400 + 300 * (j % 2)), F(fr_), 0.03, 0.4 - 0.25 * j, "the guard's sweat flicks: tiny plinks" if j == 0 else None)
# 5 THE MEME + FOLLOW + THE LOOP (570-731)
n5 = ns(F(15)); t5 = np.arange(n5) / SR
sw = band(n5, r_(), lambda T: np.interp(T, [0, F(9), F(15)], [300, 3200, 600]), 0.6, 0.3) * np.interp(t5, [0, F(9), F(15)], [0.1, 1, 0.15])
sw = pan_move(fades(nrm(sw), 0.01, 0.03), np.interp(t5, [0, F(15)], [0.5, -0.6]))
S(sw, F(572), 0.20, 0, "THE SPIN 572-586: a big dramatic SPIN WHOOSH (rising-falling filtered noise sweep, panning R -> L) ...")
S(G.creak(F(10), r_(), 150, 300, rough=0.12, noise=0.04), F(573), 0.05, 0.1, "... + a chair creak")
roll = np.zeros(ns(F(15)))
for (tr_, v_) in snare_roll(0.0, F(14), 0.25, 0.95, r_(), 26.0):
    G._place_mono(roll, snare(v_, r_(), 0.12, 1.05, 0.9, buzz=True), max(0.0, tr_))
for k_ in range(14):
    G._place_mono(roll, timpani(m2f(40), 0.2 + 0.05 * k_, r_(), 0.25) * 0.5, k_ * F(1))
M(pan(fades(nrm(roll) * np.interp(tt(F(15)), [0, F(14), F(15)], [0.35, 1, 1])[:len(roll)], 0.005, 0.02), 0.1) * 0.20, F(572), 1.0, 0,
  "572-586: a tense DRUM ROLL (buzz snare + low timpani, crescendo) under the spin")
dst = add(nrm(brass_stab(r_(), [40, 47, 52, 55], 0.35, -12, "tuba")), 0.9 * nrm(thump(r_(), 110, 38, 1.0, 0.6, 0.15)), 0.5 * nrm(timpani(m2f(40), 1.0, r_(), 1.2)))
K(fades(dst, 0.0005, 0.15), F(586), 0.55, 0, "586: the spin lands on a 'DUN!' stab")
wah = np.zeros(ns(1.2))
G._place_mono(wah, nrm(mute(m2f(60), 0.24, 0.8, r_(), fall=-0.4, wah=0.9)) * 0.9, 0.0)
G._place_mono(wah, nrm(mute(m2f(59), 0.7, 0.75, r_(), fall=-3.0, wah=1.0)), 0.27)
G._place_mono(wah, nrm(brass(m2f(47), 0.95, 0.5, r_(), "tuba", scoop=-8, fall=-3.0)) * 0.35, 0.0)
K(fades(wah, 0.002, 0.1), F(588), 0.40, 0.2, "588 THE REVEAL (it's the statue): a DEFLATED trombone-ish synth 'WAH-wah' (sliding detuned muted brass + wah filter, falling) ...")
S(coo(r_(), 360), F(590), 0.13, -0.55, "... + the PIGEON COO on the statue's head (synth, tone-based)")
for j, b in enumerate(np.arange(26, 28.01, 0.5)):
    D(G.clock_tick(r_(), j % 2 == 1, 1.0), F(bf(b)), 0.035, 0.3, "the stare-down 594-640: a slow ticking clock-like pulse (tension, comic)" if j == 0 else None)
stp = add(nrm(G.stamp(r_())), 0.7 * nrm(G.flap(r_(), 0.12, 1.0, 600, 6000)), 0.9 * nrm(thump(r_(), 150, 45, 1.0, 0.35, 0.07)), 0.9 * nrm(thump(r_(), 70, 30, 1.0, 0.8, 0.25)))
H(fades(np.tanh(1.4 * nrm(stp)), 0.0003, 0.08), F(600) - 0.01, 0.50, -0.4, "'WRONG' 601: THE WRONG STAMP: a heavy rubber 'THUNK' + paper slap + KICK, landing 600 (settled ON 601)")
D(G.bloop(500, 1100, 0.07, 1.0, 0.03, 0.2), F(604), 0.06, 0.1, "604 the HATCH 'pop' ...")
S(swhistle(r_(), [(0, 500), (F(5), 1300), (F(6), 1350)], F(6) + 0.05, breath_=0.05), F(605), 0.06, 0.1, "... + the guard rising: a quick synth slide whistle up 605-610")
S(coo(r_(), 345), F(606), 0.08, -0.55, "605: the pigeon coos again")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(611), 0.06, 0.1, "the 'NEVER MISS A STARE' sign 'bloop' (settled 612)")
for j, (o, m) in enumerate(((0, 71), (0.1, 76), (0.2, 79), (0.32, 83))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.09 if j < 3 else 0.35, 0.7, r_(), "horn", scoop=-15)), 0.4 * nrm(glock(m2f(m + 12), 0.6, r_(), 0.6))), 0.1), F(614) + o, 0.20, 0,
      "'miss a stare' 614-623: a proud mini fanfare (brass + glock, original E-major arpeggio)" if j == 0 else None)
S(coo(r_(), 330), F(625), 0.08, -0.55, "625: the pigeon coos")
S(swhistle(r_(), [(0, 1300), (F(12), 450)], F(12), breath_=0.05), F(636), 0.05, 0.1, "the guard sinks 636-648: a falling slide whistle ...")
D(G.bloop(700, 260, 0.08, 1.0, 0.03, 0.2), F(648), 0.05, 0.1, "... + the hatch 'pop' (648)")
for j, (o, m) in enumerate(((0, 76), (0.12, 80), (0.24, 83))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.1 if j < 2 else 0.5, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.1), F(643) + o, 0.30, 0,
      "'follow' 643: a bright proud 'ta-ta-DAA' sting (brass + glock, E major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(644), 0.06, 0.4, "... + the FOLLOW sign 'bloop'")
for j, fr_ in enumerate((690, 694)):
    S(poof(r_()), F(fr_), 0.05, 0.4, "THE POOF 690-698: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(24), r_(), F(12), 250, 1400, 0.9, 0.25, 0.15), F(694), 0.03, 0, "the glide back 694-718: a soft whoosh")
D(G.mug_clink(r_()), F(704), 0.07, 0.05, "the mug clink back ~704: a soft porcelain tap")
cb = np.zeros(ns(F(732 - 700)))
for j in range(8):
    G._place_mono(cb, celesta(m2f(76 + [0, 3, 7, 10, 12, 15, 19, 22][j]), 0.3 + 0.07 * j, r_(), 0.4) * (0.3 + 0.1 * j), F(3.6 * j))
tcb = tt(F(32)); n_ = min(len(tcb), len(cb))
cb[:n_] += 0.2 * np.sin(phase(np.geomspace(1500, 6400, n_))) * (0.6 + 0.4 * np.sin(TAU * 10 * tcb[:n_])) * (tcb[:n_] / tcb[n_ - 1]) ** 2
S(fades(nrm(cb), 0.01, 0.004), F(700), 0.10, -0.3, "THE SUSPICION CREEPS BACK 700-731: a rising tingle shimmer (+ the pulse and the amb fizz fading up) building INTO frame 0's HIT (THE LOOP)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
      "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.07)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 731 -> 0: no fade; bed + pulse (circular, B7 -> Em on the grid), plaza amb + tingle fizz (circular) and the creep-back shimmer land on frame 0's HIT + downbeat")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 1.0)); AMB_T = float(os.environ.get("AMB_T", -30.0))
STING_REL = float(os.environ.get("STING_REL", 0.0))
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
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
s = s + mk   # stem_sfx = room/dry sfx + stingers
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
for a_, b_, lab_ in [(0, 96, "PLAZA"), (96, 306, "HQ"), (306, 475, "LAB"), (475, 525, "PAUSE"), (525, 570, "TURN"), (570, 643, "MEME"), (643, 732, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("ZAP 66", 66, 72), ("SNAP 271", 271, 278), ("CARD 364", 362, 368), ("ALL 465", 465, 472), ("TURN 525", 525, 532),
                     ("SPIN 572", 572, 586), ("WAH 588", 588, 600), ("STAMP 600", 600, 606), ("FOLLOW 643", 643, 650)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
