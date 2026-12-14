# Sound for "Body Alarm" (AlarmShort), Bean Stories: 21.6333 s (649 frames @ 30 fps), 48 kHz stereo, N = 1038400.
# Adapted from name-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real alarm-clock / phone alarm recording, no real air-horn sample, no OS / app notification sound). No sfx_gen vox-based voice
# functions are used (the snores are stick-slip buzz through resonators, the "yawn" is a slide whistle). Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/ALARM_BRIEF.md (AUDIO) + src/videos/alarm/story.ts (BEAT, CUTS, PAUSE, BANG_F, clockAt, dialAt,
# hormoneAt, statusAt, lidsAt, workerAt, surpriseAt, memeAt, endAt) + ../voice/words.json.
# THE BED: an original sleepy-cute lullaby-to-morning groove at 88.75 BPM, exactly 32 beats per loop (beat b at round(b * N / 32)),
#   rendered CIRCULAR: music box + soft marimba + pizzicato bass + brushed kit (F | Dm | Bb | C | F | Am | Gm | C).
#   bedroom (lullaby) -> brain "night shift" (low-passed, ticking clockwork bass) -> the pause (a held note) -> THE TURN 373 (warm
#   major bloom) -> bed out for the crash + the meme cue -> a deflated sad-brass "wah" (shot 4) -> the lullaby back, C bar landing ON
#   frame 0's F downbeat + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated, modal,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, reson)
from instruments import (m2f, glock, pluck, pad, brass, chip, fm_bell, sub_bass, cello, musicbox, timpani, brush, bassoon, celesta)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 649
DUR = TOTAL / FPS; N = 1038400
assert TOTAL * SR // FPS == N == 1038400 and abs(DUR - 649 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261214 + 649)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 114, 490, 534, 561, 649]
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
# ============================ ALARM KIT (own synthesis) ============================
def marimba(f, vel=0.6, r=None, dur=0.7):
    """soft marimba bar: partials 1 : 3.93 : 9.2, a felt-mallet thump"""
    y = modal(dur, [(f, 1.0, 0.32), (f * 3.93, 0.28, 0.05), (f * 9.2, 0.08, 0.015)], r)
    y += 0.15 * lp(r.standard_normal(len(y)), 900) * np.exp(-tt(dur) / 0.004)
    return fades(lp(y, 3800) * vel, 0.0008, 0.05)
def bell_strike(f, r, dur=0.5):
    """one FM-bell-like metal bell strike (inharmonic partials)"""
    return modal(dur, [(f, 1.0, 0.22), (f * 2.32, 0.55, 0.11), (f * 3.91, 0.3, 0.05), (f * 0.61, 0.25, 0.3), (f * 5.4, 0.12, 0.02)], r)
def twin_bell(r, d):
    """THE BELL ALARM RING (synthesized): a hammer trilling at 25 Hz between two detuned metal bells + the clock body rattling;
       ends DEAD (a 5 ms cut) - the tap takes over"""
    n = ns(d); y = np.zeros(n + ns(0.6))
    bA, bB = bell_strike(2150, r), bell_strike(2290, r)
    k = 0
    for tm in np.arange(0, d, 1 / 25.0):
        G._place_mono(y, (bA if k % 2 == 0 else bB) * float(r.uniform(0.75, 1.0)), tm); k += 1
    y = y[:n]
    y += 0.35 * nrm(G.rattle(d, r, 50, None, heavy=False))[:n]
    y += 0.2 * hp(r.standard_normal(n), 4000) * (0.5 + 0.5 * np.sign(np.sin(TAU * 25 * np.arange(n) / SR))) * 0.3
    env = np.clip(np.arange(n) / SR / 0.004, 0, 1)
    y = np.tanh(1.3 * nrm(y * env))
    y[-ns(0.005):] *= np.linspace(1, 0, ns(0.005))
    return y
def tap_click(r):
    """the plastic top-button 'click' + a tiny clunk (the bell choked)"""
    y = fit(nrm(G.switch_click(r)), ns(0.25)) + 0.6 * fit(at(nrm(thump(r, 260, 120, 1.0, 0.12, 0.025)), 0.004), ns(0.25))
    y += 0.25 * fit(at(nrm(modal(0.12, [(2150, 1.0, 0.012), (2290, 0.8, 0.01)], r)), 0.002), ns(0.25))   # the choked bell
    return fades(nrm(y), 0.0003, 0.03)
def pot_clash(r, big=1.0):
    """a synthesized pot-and-lid CLASH: two inharmonic metal bodies struck together + a noise burst + a body thump"""
    d = 1.4; n = ns(d); t = np.arange(n) / SR
    pot = [(412, 1.0, 0.45), (418, 0.7, 0.42), (1033, 0.7, 0.3), (1621, 0.55, 0.22), (2290, 0.45, 0.16), (3107, 0.3, 0.1), (4180, 0.2, 0.06)]
    lid = [(731, 1.0, 0.5), (737, 0.6, 0.5), (1694, 0.7, 0.3), (2803, 0.5, 0.2), (3922, 0.35, 0.12), (5310, 0.25, 0.07), (6820, 0.15, 0.04)]
    y = nrm(modal(d, pot, r)) + 0.9 * fit(at(nrm(modal(d - 0.004, lid, r)), 0.003), n)
    y += (0.9 * big) * bp(r.standard_normal(n), 1800, 9000, 1) * np.exp(-t / 0.035)
    y += 0.6 * fit(nrm(thump(r, 220, 90, 1.0, 0.2, 0.03)), n)
    y *= 1 + 0.25 * np.sin(TAU * 7 * t) * np.exp(-t / 0.3)   # the wobbling lid
    return fades(np.tanh((1.4 + 0.4 * big) * nrm(y)), 0.0003, 0.15)
def horn_blast(r, d=0.42):
    """a comedy AIR-HORN-LIKE synth blast: a detuned saw stack (F + A), a lip scoop up, NOT a sample"""
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for f in (349.2, 440.0, 523.3):
        for c in (-9, 0, 8):
            ff = f * 2 ** (c / 1200) * (1 - 0.06 * np.exp(-t / 0.03))
            ph = phase(ff) + r.uniform(0, TAU)
            y += sum(np.sin(k * ph) / k for k in range(1, 22))
    y = peq(lp(y, 3600), 1300, 5, 1.0)
    env = np.clip(t / 0.012, 0, 1) * np.clip((d - t) / 0.06, 0, 1)
    return fades(np.tanh(1.5 * nrm(y * env)), 0.002, 0.03)
def dizzy(r, d):
    """THE DIZZY WOBBLE: a woozy vibrato whistle circling up and down (the spiral eye) + a slow tremolo + a low wobbly warble"""
    n = ns(d); t = np.arange(n) / SR
    f = 820 * 2 ** (0.45 * np.sin(TAU * 1.05 * t) + 0.06 * np.sin(TAU * 6.5 * t))
    ph = phase(f); w = np.sin(ph) + 0.12 * np.sin(2 * ph)
    lo = phase(180 * 2 ** (0.25 * np.sin(TAU * 1.6 * t + 1)))
    w2 = np.sin(lo) + 0.4 * np.sin(2 * lo) + 0.2 * np.sin(3 * lo)
    trem = 0.7 + 0.3 * np.sin(TAU * 4.2 * t)
    env = np.clip(t / 0.06, 0, 1) * np.clip((d - t) / 0.1, 0, 1)
    return fades(pan_move(nrm(0.6 * w + 0.4 * lp(w2, 1500)) * trem * env, 0.6 * np.sin(TAU * 1.05 * t)), 0.004, 0.02)
def deflate(r, d=0.75):
    """a sad DEFLATE: a descending 'wah-wah' (saw through a sweeping wah) + a deflating air hiss"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.3 * d, 0.33 * d, d], [233, 220, 196, 160]) * (1 + 0.015 * np.sin(TAU * 6 * t) * (t > 0.4 * d))
    ph = phase(f); saw = sum(np.sin(k * ph) / k for k in range(1, 26))
    fc = lambda T: 350 + 1300 * np.abs(np.sin(np.pi * np.clip(T, 0, d) / (0.33 * d))) ** 1.5
    wah = shape(saw, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.6) ** 2), 512, 128)[:n]
    hiss = band(n, r, lambda T: np.interp(T, [0, d], [4200, 900]), 0.7, 0.2) * np.interp(t, [0, 0.05, d], [0, 1, 0.1])
    env = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return fades(nrm(nrm(wah) * env + 0.35 * nrm(hiss)), 0.003, 0.04)
def metal_scrape(r, d=0.18):
    y = G.creak(d, r, 300, 420, [(2300, 25, 1.0), (3700, 30, 0.6), (5200, 30, 0.3)], [(0, 0), (0.2, 1), (0.8, 0.7), (1, 0)], rough=0.2, noise=0.12)
    return fades(nrm(y), 0.004, 0.03)
def snap_zip(r, d=0.07, f0=900, f1=3600):
    n = ns(d); t = np.arange(n) / SR
    z = np.sin(phase(np.geomspace(f0, f1, n))) * np.sin(np.pi * t / d) ** 0.5
    return fades(z + 0.3 * band(n, r, lambda T: np.geomspace(f0 * 2, f1 * 2, len(T)), 0.4, 0.2) / 3, 0.001, 0.01)
def fwap(r):
    """a roller blind snapping UP: a fast flap 'FWAP' + a spring whirr"""
    y = fit(nrm(G.flap(r, 0.14, 1.0, 400, 6000)), ns(0.3)) + 0.5 * fit(nrm(G.whirr(0.12, r, 300, 1200)), ns(0.3))
    y += 0.4 * fit(at(nrm(thump(r, 300, 160, 1.0, 0.08, 0.015)), 0.1), ns(0.3))
    return fades(np.tanh(1.3 * nrm(y)), 0.0005, 0.04)
def flutter(r, d=0.2):
    """the lash flutter 'brrrp'"""
    n = ns(d); t = np.arange(n) / SR
    y = bp(r.standard_normal(n), 600, 3000, 1) * (0.5 + 0.5 * np.sin(TAU * 32 * t)) ** 2 * np.interp(t, [0, 0.02, d], [0, 1, 0])
    return fades(nrm(y), 0.002, 0.02)
def wbpair(r, f=1300):
    y = np.zeros(ns(0.3)); G._place_mono(y, nrm(G.woodblock(r, f, 1.0, 0.06)), 0.0); G._place_mono(y, 0.8 * nrm(G.woodblock(r, f * 0.84, 1.0, 0.06)), 0.14)
    return fades(y, 0.0003, 0.02)
def tsk(r):
    """a marker 'tsk' (a short felt-tip squeak + scratch)"""
    y = fit(nrm(G.squeak(r, 2400, 3300, 0.06, 1.0, 60)), ns(0.09)) + 0.5 * fit(nrm(bp(r.standard_normal(ns(0.05)), 3000, 9000) * np.exp(-tt(0.05) / 0.015)), ns(0.09))
    return fades(nrm(y), 0.002, 0.02)
def bwom(r):
    """the dial face light-up 'bwom' (a low FM swell + glow)"""
    n = ns(0.6); t = np.arange(n) / SR
    y = nrm(fm_bell(m2f(53), 0.6, 0.8, 1.0, 1.5, 0.15, 0.4, r)) * np.clip(t / 0.03, 0, 1) + 0.4 * np.sin(phase(np.geomspace(70, 110, n))) * np.exp(-t / 0.25)
    return fades(nrm(lp(y, 2500)), 0.002, 0.06)
def chime500(r):
    """the ORIGINAL little '5:00' wall-clock chime: a soft 2-note FM bell (C6 -> F6)"""
    y = np.zeros(ns(1.3))
    for o, m in ((0.0, 84), (0.16, 89)):
        G._place_mono(y, nrm(add(nrm(fm_bell(m2f(m), 1.1, 0.6, 2.0, 1.4, 0.05, 0.45, r)), 0.4 * nrm(glock(m2f(m), 0.6, r, 0.9)))) * (0.8 if o == 0 else 1.0), o)
    return fades(nrm(y), 0.0005, 0.1)
def hum_on(r, d=0.6):
    """the tank label hum-on: a rising mains hum + a soft 'vmm'"""
    n = ns(d); t = np.arange(n) / SR
    ph = phase(np.interp(t, [0, 0.12, d], [70, 120, 120]))
    y = sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 12)) * np.interp(t, [0, 0.1, 0.3, d], [0, 1, 0.55, 0])
    return fades(lp(y, 2400), 0.004, 0.05)
def sad_brass(r):
    """shot 4: a deflated sad-brass phrase (ORIGINAL: Bb3 - A3 - a long wobbly F3 droop)"""
    y = np.zeros(ns(1.2))
    for o, m, dl, fl in ((0.0, 58, 0.18, 0.0), (0.2, 57, 0.18, 0.0), (0.42, 53, 0.38, 0.0)):
        x = brass(m2f(m), dl, 0.55, r, "soft", scoop=-8)
        if o > 0.4:
            tl = np.arange(len(x)) / SR; x = x * (0.8 + 0.2 * np.sin(TAU * 5.5 * tl))
        G._place_mono(y, x, o)
    return fades(lp(y, 1800), 0.002, 0.08)

# ============================ THE FRAME-0 HIT ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + the comic 'eyes SNAP open' stab: a bright two-note pluck 'ding-dink' (A6 -> F6) + a short
       rising zip; peak < 40 ms"""
    y = np.zeros((2, ns(0.8)))
    place(y, pan(nrm(thump(r, 170, 48, 1.0, 0.3, 0.065)), 0), 0.0, 1.0)
    place(y, pan(nrm(snap_zip(r, 0.06, 900, 4200)), -0.1), 0.001, 0.35)
    d1 = add(pluck(m2f(93), 0.9, r, 0.5, 0.9, 0.12), 0.6 * nrm(glock(m2f(93), 0.7, r, 0.6)))
    d2 = add(pluck(m2f(89), 0.8, r, 0.5, 0.9, 0.12), 0.5 * nrm(glock(m2f(89), 0.6, r, 0.6)))
    place(y, pan(nrm(d1), 0.12), 0.003, 0.5); place(y, pan(nrm(d2), 0.2), 0.075, 0.38)
    place(y, pan(hp(r.standard_normal(ns(0.03)), 5000) * np.exp(-tt(0.03) / 0.004), 0), 0.0, 0.3)
    return fades(y / np.abs(y).max(), 0.0003, 0.12)

# ============================ THE BED (ORIGINAL; 32 beats per loop, 4 per bar) ============================
# per bar: (bass root midi, marimba voicing)
CH = {"F": (41, (53, 57, 60, 65)), "Dm": (38, (50, 57, 62, 65)), "Bb": (34, (46, 53, 58, 62)), "C": (36, (48, 55, 60, 64)),
      "Am": (33, (45, 52, 57, 60)), "Gm": (31, (43, 50, 55, 58))}
PROG = ["F", "Dm", "Bb", "C", "F", "Am", "Gm", "C"]
# the music-box lullaby (beat offset in bar, midi): ORIGINAL
MEL = {0: [(0, 81), (1, 84), (1.5, 81), (2, 77), (3, 79)], 1: [(0, 77), (1, 81), (2, 86), (3, 84), (3.5, 81)],
       2: [(0, 82), (1, 81), (1.5, 79), (2, 77), (3, 74)], 3: [(0, 76), (1, 79), (2, 84), (2.5, 82), (3, 79)],
       4: [(0, 81), (0.5, 84), (1, 89), (2, 88), (3, 84)], 5: [(0, 84), (1, 81), (2, 76), (3, 81), (3.5, 84)],
       6: [(0, 82), (1, 86), (2, 82), (3, 79)], 7: [(0, 84), (1, 82), (2, 79), (2.5, 76), (3, 72)]}
ARP = [0, 2, 1, 3, 2, 1, 3, 2]   # marimba 8th-note arpeggio (voicing index)
BEAT_SEC = N / NB / SR
def cadd(buf, x, i0):
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
REG = {"room": [(0, 114), (561, 649)], "night": [(114, 336)], "dawn": [(372, 490)]}
def in_reg(fr, want): return any(a - 0.5 <= fr < b - 0.5 for a, b in REG[want])
def render_bed(want):
    buf = np.zeros((2, N))
    for bar in range(8):
        root, vo = CH[PROG[bar]]
        for o in np.arange(0, 4, 0.5):
            b = 4 * bar + o
            if not in_reg(bf(b), want): continue
            j = int(o * 2)
            if want in ("room", "dawn"):
                m = vo[ARP[j]] + 12
                cadd(buf, pan(marimba(m2f(m), 0.55 if o % 1 == 0 else 0.4, r_()), 0.25 * (-1) ** j) * (0.09 if want == "room" else 0.11), bs(b))
                if o in (0.0, 2.0):
                    mm = root + (7 if o == 2.0 else 0); mm = mm + 12 if mm < 36 else mm
                    cadd(buf, pan(G.ubass(m2f(mm), 0.75, r_(), 0.7), -0.05) * 0.26, bs(b))
                    cadd(buf, pan(nrm(thump(r_(), 100, 45, 1.0, 0.22, 0.05)), 0) * 0.12, bs(b))
                if o in (1.0, 3.0):
                    cadd(buf, pan(fades(brush(0.7, r_(), 0.26, True), 0.003, 0.03), 0.2) * 0.09, bs(b) - ns(0.05))
                    cadd(buf, pan(brush(0.7, r_(), 0.22), 0.2) * 0.07, bs(b))
                cadd(buf, pan(nrm(G.hat(r_(), 1.0, 0.03, 0.006)), 0.35) * (0.012 if o % 1 else 0.02), bs(b))
                for fo, mn in MEL[bar]:
                    if abs(fo - o) < 1e-6:
                        cadd(buf, pan(musicbox(m2f(mn), 0.7, r_(), 1.4), -0.25) * 0.10, bs(b))
                        if want == "dawn":
                            cadd(buf, pan(glock(m2f(mn), 0.5, r_(), 1.0), 0.3) * 0.035, bs(b))
            else:   # night shift: low marimba, ticking clockwork bass (a pluck on every beat + tick-tock woodblocks on the 8ths)
                m = vo[ARP[j]]
                if o % 1 == 0:
                    cadd(buf, pan(marimba(m2f(m), 0.5, r_()), 0.2 * (-1) ** j) * 0.10, bs(b))
                    mm = root + (0, 7, 12, 7)[int(o)]; mm = mm + 12 if mm < 36 else mm
                    cadd(buf, pan(G.ubass(m2f(mm), 0.7, r_(), 0.5), 0) * 0.24, bs(b))
                cadd(buf, pan(nrm(G.woodblock(r_(), 1500 if o % 1 == 0 else 1150, 1.0, 0.04)), 0.35 * (-1) ** j) * 0.035, bs(b))
                for fo, mn in MEL[bar]:
                    if abs(fo - o) < 1e-6 and fo % 2 == 0:
                        cadd(buf, pan(musicbox(m2f(mn - 12), 0.6, r_(), 1.2), -0.3) * 0.07, bs(b))
    return buf
tN = np.arange(N) / SR; FR = tN * FPS
def mask(spans, ramps):
    """region mask over the loop: spans [(a, b)] in frames, ramps [(in_s, out_s)]"""
    g = np.zeros(N)
    for (a, b), (ri, ro) in zip(spans, ramps):
        i0, i1 = ns(F(a)), ns(F(b)); L = i1 - i0; e = np.ones(L)
        ki, ko = max(1, ns(ri)), max(1, ns(ro))
        e[:ki] *= np.linspace(0, 1, ki); e[-ko:] *= np.linspace(1, 0, ko)
        g[i0:i1] = np.maximum(g[i0:i1], e)
    return g
H4 = 0.004
mRoom = mask([(0, 114), (561, 649)], [(0.0, H4), (H4, 0.0)])
mRoom[0] = 1.0; mRoom[-1] = 1.0   # circular: no ramp at the loop seam
mNight = mask([(114, 336)], [(H4, 0.3)])
mDawn = mask([(373, 490)], [(0.005, H4)])
BED = render_bed("room") * mRoom + np.stack([lp(c, 1500) for c in render_bed("night")]) * 1.3 * mNight + render_bed("dawn") * mDawn
# bed level automation (out under the ring, dips on the key hits)
gM = np.interp(FR, [0, 43, 45, 54, 58, 222, 227, 236, 556, 561, 568, 575, 649], [1, 1, 0.35, 0.35, 1, 1, 0.55, 1, 1, 0.6, 0.6, 1, 1])
BED = BED * gM[None, :]
ev(0, f"MUSIC: THE BED (ORIGINAL sleepy-cute lullaby, F major, {BPM:.2f} BPM, 32 beats / loop: music box + soft marimba + pizz bass + brushed kit) ON its downbeat at frame 0, circular")
ev(F(114), "MUSIC: HARD CUT 114: the same groove 'night shift' (lower, low-passed 1.5 kHz, ticking clockwork bass + tick-tock woodblocks)")
# THE PAUSE (336-373): the bed thins to a held note
EXTRA = np.zeros((2, N))
hold = pad([m2f(m) for m in (41, 53, 60)], F(373 - 336), 0.5, r_(), att=0.35, rel=0.05, warm=900, detune=5)
hold = hold[:, :ns(F(373 - 336))] * mask([(336, 373)], [(0.3, 0.04)])[None, ns(F(336)):ns(F(373))]
cadd(EXTRA, hold * 0.12, ns(F(336)))
ev(F(336), "MUSIC: THE PAUSE 336-373: the bed thins to a held low F-major note (+ the bubbles + the clock race)")
# THE TURN (373): THE SUNRISE SWELL: a warm F-major pad bloom + a bright chime bloom
sw = pad([m2f(m) for m in (53, 57, 60, 65, 69, 72)], F(490 - 373), 0.6, r_(), att=0.5, rel=0.1, warm=2200, detune=7)
sw = sw[:, :ns(F(490 - 373))] * np.interp(np.arange(ns(F(490 - 373))) / SR, [0, 0.9, 1.4, 3.9], [0.3, 1.0, 0.45, 0.4])[None, :]
sw *= mask([(373, 490)], [(0.01, H4)])[None, ns(F(373)):ns(F(490))]
cadd(EXTRA, sw * 0.10, ns(F(373)))
for j, m in enumerate((77, 81, 84, 89, 93, 96)):
    cadd(EXTRA, pan(add(nrm(celesta(m2f(m), 0.6, r_(), 1.4)), 0.4 * nrm(glock(m2f(m), 0.5, r_(), 1.2))), -0.5 + 0.2 * j) * 0.045, ns(F(374) + 0.07 * j))
cadd(EXTRA, pan(timpani(m2f(41), 0.5, r_(), 2.0), 0) * 0.10, ns(F(373)))
ev(F(373), "MUSIC: 'Now' 373: THE SUNRISE SWELL: a warm F-major pad bloom + a rising celesta/glock chime bloom (373-400) + a soft timpani; the bed blooms warm + major 373-490")
# shot 4 (534-561): the deflated sad-brass phrase
sb = sad_brass(r_()); sb = pan(sb, -0.1)
cadd(EXTRA, sb[:, :ns(F(561 - 536))] * mask([(536, 561)], [(0.002, H4)])[None, ns(F(536)):ns(F(561))] * 0.20, ns(F(536)))
ev(F(536), "MUSIC: shot 4 534-561: a deflated sad-brass phrase (Bb3 - A3 - a wobbly F3 droop), low-passed")
ev(F(490), "MUSIC: HARD CUT 490: the bed OUT for the crash + the meme cue (THE DIZZY WOBBLE on the stings bus)")
ev(F(561), "MUSIC: HARD CUT 561: the lullaby back (bedroom), C bar 568-649 landing ON frame 0's F downbeat (THE LOOP)")
MUS = BED + EXTRA
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0)
# other score cues
for j, (fr_, m) in enumerate(((20, 41), (25, 42), (30, 43), (35, 44), (40, 45))):
    M(pan(pluck(m2f(m + 12), 0.55, r_(), 0.3, 0.35, 0.14), -0.15) * 0.14, F(fr_), 1.0, 0, "the squint 20-40: a suspicious low chromatic pizzicato creep (F3 -> A3)" if j == 0 else None)
for j, (fr_, m, dl) in enumerate(((62, 55, 0.16), (70, 60, 0.3))):
    M(pan(bassoon(m2f(m), dl, 0.55, r_()), 0.15) * 0.12, F(fr_), 1.0, 0, "smug 62-75: a sly two-note woodwind (bassoon G3 -> C4)" if j == 0 else None)
M(pad([m2f(m) for m in (53, 60, 65, 69)], 0.9, 0.4, r_(), att=0.3, rel=0.4, warm=1500, detune=6) * 0.06, F(616), 1.0, 0, "the snuggle 616: a contented sigh-pad (soft F major)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(649)
rt = norm2(G.room_tone(nB / SR, ra))
cr = G.crickets(nB / SR, ra, 3)
cr = lp(cr, 6000) * (0.6 + 0.4 * smooth_noise(nB, ra, 0.3))
crS = np.stack([cr, np.roll(cr, ns(0.37))])        # a soft stereo cricket texture
birdF = fit(G.bird_chirps(nB / SR, ra, 0.06, "sparrow"), nB)
night = circ(0.55 * rt + 0.07 * norm2(crS) + 0.025 * pan(lp(nrm(birdF), 5000), -0.7), XL)
lark = fit(G.lark(nB / SR, ra, 0.5), nB); birdB = fit(G.bird_chirps(nB / SR, ra, 0.4, "sparrow"), nB)
sunrise = circ(0.5 * rt + 0.08 * pan(nrm(lark), 0.5) + 0.07 * pan(nrm(birdB), -0.4), XL)
mach = G.control_hum(nB / SR, ra); mach = np.stack([lp(c, 1200) for c in mach])
brain = circ(0.6 * norm2(mach) + 0.35 * rt, XL)
dry = circ(0.5 * np.stack([hp(c, 500) for c in rt]) + 0.15 * norm2(mach), XL)
inbirds = circ(0.06 * np.stack([lp(c, 2500) for c in pan(nrm(lark), 0.3)]), XL)
mN = mask([(0, 114), (561, 649)], [(0.0, H4), (H4, 0.0)]); mN[0] = mN[-1] = 1
mB = mask([(114, 490)], [(H4, H4)]); mS = mask([(490, 534)], [(H4, H4)]); mD = mask([(534, 561)], [(H4, H4)])
birdsIn = np.interp(FR, [0, 374, 384, 489, 649], [0, 0, 1, 1, 0]) * mB
amb = night * mN + brain * mB + sunrise * mS + dry * mD + inbirds * birdsIn
# the clock TICK on every beat (bedroom shots) + a soft muffled tick (brain)
TK = np.zeros((2, N))
for b in range(NB):
    fr = bf(b)
    if fr < 113 or fr >= 561:
        cadd(TK, pan(fades(G.clock_tick(r_(), b % 2 == 1, 1.0), 0.0005, 0.02), 0.35) * 0.09, bs(b))
    elif 114 <= fr < 489:
        cadd(TK, pan(lp(fades(G.clock_tick(r_(), b % 2 == 1, 1.0), 0.0005, 0.02), 2500), -0.4) * 0.06, bs(b))
amb = amb + TK * np.maximum(mN, mB)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: bedroom pre-dawn (shots 1/5, CIRCULAR 648 -> 0): soft room tone + a night-cricket synth texture + a far bird + the clock TICK on every beat")
ev(F(114), "AMB: the brain (shot 2): a warm machine-room hum + soft muffled ticks on the beat; birds through the windows from 374")
ev(F(490), "AMB: shot 3 sunrise: brighter birdsong + the room tone")
ev(F(534), "AMB: shot 4 'dry': a thin glary room tone")

# ============================ SFX ============================
# 1 THE HOOK (0-113)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + the 'eyes SNAP open' stab: bright two-note pluck 'ding-dink' (A6 -> F6) + a short rising zip (peak < 40 ms), ON the bed downbeat")
D(pip(r_(), 2300), F(8), 0.03, 0.1, "'woke' 8: a tiny eye-twitch 'blink' pip")
D(clack(r_(), 1400), F(44), 0.10, 0.35, "44: the digit flip 'clack' (5:59 -> 6:00)")
K(twin_bell(r_(), F(54 - 45)), F(45), 0.50, 0.3, "'alarm' 45-54: THE BELL ALARM RING (synthesized: a 25 Hz hammer trill between two detuned FM-like metal bells + the clock rattling), CUT DEAD ON 54")
S(rustle(r_(), 0.25), F(46), 0.05, 0.1, "the reach 46: a soft cloth rustle")
K(tap_click(r_()), F(54), 0.55, 0.3, "54: THE TAP: a plastic button 'click' + a tiny clunk (the bell choked)")
S(G.whoosh(F(20), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(60), 0.03, 0, "the glide 60-80: soft whoosh")
for j, fr_ in enumerate((93, 97)):
    D(G.boing(r_(), 440 + 60 * j, 0.35), F(fr_), 0.08, 0.15 * (-1) ** j, "'luck' 93: a brow-waggle 'boing-boing' (two tiny springs 93, 97)" if j == 0 else None)
S(riser(r_(), F(13.5), 250, 3500), F(100), 0.07, 0, "the push-in 100-113: a rising whoosh INTO the head (gated at 114)")
# 2 THE BRAIN NIGHT SHIFT (114-489)
S(G.snore(r_(), 0.2, 30, 0.6), F(114.3), 0.05, -0.2, "114: the worker dozing (a soft snore tail) ...")
D(G.snore(r_(), 0.16, 52, 1.2), F(120), 0.08, -0.2, "... + a SNORT awake 120")
S(G.sparkler(F(6), r_(), 1.0), F(143), 0.04, 0.2, "'secret' 145: the plaque glow 'shimmer' 143-148 ...")
S(sparkle([84, 89, 93], 0.05, 0.0, 0.2, 0.6, 0.9, lambda f, r: glock(f, 0.5, r, 0.7)), F(144), 0.05, 0.2)
D(add(nrm(brass(m2f(46), 0.08, 0.45, r_(), "tuba", scoop=-6)), 0.6 * nrm(thump(r_(), 180, 90, 1.0, 0.1, 0.02))), F(160), 0.06, -0.15, "the pat 160: a soft brass 'tunk'")
D(bwom(r_()), F(163), 0.10, 0.0, "'clock' 163-167: the dial face light-up 'bwom'")
D(lp(G.slide_whistle(r_(), [(0, 520), (0.12, 640), (0.4, 360)], 0.42), 1500), F(186), 0.04, -0.2, "the yawn 186-198: a small synth yawn slide (slide whistle, no voice)")
rt_ = [F(f_) - F(192) for f_ in np.arange(192, 225, 2.75)]
S(ratchet(r_(), rt_, 2000), F(192), 0.07, -0.1, "THE CRANK 192-225: a ratchet 'clk-clk-clk' on each turn")
K(add(nrm(G.clank(r_(), 380)), 1.0 * nrm(thump(r_(), 130, 45, 1.0, 0.4, 0.08)), 0.7 * fit(at(nrm(G.ding(r_(), m2f(88), 1.0, 1.3)), 0.01), ns(1.3))), F(227), 0.55, 0, "'six' 227: THE CLUNK (a heavy brass clunk + a bright 'ding') (KICK)")
for j, fr_ in enumerate(np.arange(234, 250, 2.5)):
    D(step(r_(), 560 + 70 * (j % 2)), F(fr_), 0.03, -0.1 + 0.08 * j, "the trot 234-250: patter footsteps in slippers" if j == 0 else None)
for j, fr_ in enumerate(np.arange(252, 271, 5)):
    D(G.squeak(r_(), 700 + 40 * j, 1050 + 50 * j, 0.15, 1.0, 23), F(fr_), 0.045, 0.3, "THE VALVE 252-272: a squeaky wheel (four turns)" if j == 0 else None)
bub_d = F(490 - 266); bub_t = np.arange(ns(bub_d)) / SR
bub = G.bubbles(bub_d, r_(), 7.0, 240, 720, (0.02, 0.05), None, (3, 9))
bub = lp(bub, 3000) * np.clip(bub_t / 0.4, 0, 1) * np.clip((bub_d - bub_t) / 0.004, 0, 1)
S(pan_move(nrm(bub), 0.6 * np.sin(TAU * 0.33 * bub_t - 1.2)), F(266), 0.05, 0, "THE BUBBLING PIPES 266-490: soft round 'blup-blup' bubbles travelling up the pipe (panned with the bubble front), continuous")
D(clack(r_(), 1150), F(269), 0.08, -0.35, "'pumping' 269: the wall clock flip 'clack' 4:59 -> 5:00 ...")
D(chime500(r_()), F(270), 0.06, -0.35, "... + the ORIGINAL little 5:00 chime (C6 -> F6)")
D(hum_on(r_()), F(288), 0.06, 0.2, "'hormone' 292: the tank label hum-on (288)")
S(G.whirr(F(6), r_(), 200, 700), F(307), 0.04, 0.4, "'hour before' 311: THE STATUS SIGN: a rising pole whirr (307-313) ...")
D(G.ding(r_(), m2f(91), 1.0, 1.2), F(311), 0.10, 0.4, "... + a 'ding' 311")
rc = [0.0]; dt = 0.13
while rc[-1] < F(368 - 340): dt = max(0.032, dt * 0.9); rc.append(rc[-1] + dt)
S(ratchet(r_(), rc[:-1], 2600), F(340), 0.05, -0.3, "THE CLOCK RACE 340-369: accelerating clockwork ticks ...")
S(G.whirr(F(29), r_(), 120, 600), F(340), 0.035, -0.3, "... + a fast-forward clockwork whirr")
D(G.ding(r_(), m2f(96), 1.0, 0.8), F(370), 0.05, -0.3, "... ending on a tiny bell 370")
S(G.rev_cymbal(r_(), 0.4), F(373) - 0.4, 0.03, 0, "a faint reverse swell into THE TURN")
K(fwap(r_()), F(373), 0.40, -0.35, "'Now' 373: THE TURN: THE BLINDS SNAP UP: two fast roller 'FWAP's (373, 375) ...")
K(fwap(r_()), F(375), 0.36, 0.35)
D(flutter(r_()), F(376), 0.05, 0, "... + a lash flutter 'brrrp' (376)")
S(G.whoosh(0.9, r_(), 0.12, 300, 2600, 0.9, 0.4, 0.3), F(373.5), 0.07, 0, "... + the curtain-WHOOSH of light (+ THE SUNRISE SWELL on music)")
D(G.blip(520, 880, 0.18, 1.0, 0.02, 0.3), F(386), 0.03, 0.25, "the worker's dazzled 'ooh' blip (386)")
S(G.whirr(F(10), r_(), 600, 180), F(404), 0.03, 0.4, "the status sign lowers 404-414 (whirr down)")
S(G.flap(r_(), 0.2, 1.0, 600, 5000), F(411), 0.04, -0.1, "the clipboard up 410-420 (paper flap)")
K(whap(r_()), F(445), 0.36, -0.1, "'know' 445: the clipboard SLAP (a crisp palm 'whap')")
K(add(nrm(G.ding(r_(), m2f(96), 1.0, 1.2)), 0.5 * fit(at(nrm(tsk(r_())), 0.02), ns(1.2))), F(454), 0.40, 0.1, "'time' 454: THE CHECK STAMP: a bright 'ding!' + a marker 'tsk'")
D(wbpair(r_()), F(459), 0.05, 0, "the knowing nod 459-468: a small 'mm-hm' woodblock pair")
S(riser(r_(), F(489.5 - 474), 400, 5000), F(474), 0.05, 0, "a riser 474-490 into the HARD CUT")
# 3 THE SURPRISE (490-533)
S(G.snore(r_(), F(13), 34, 0.8, 1500), F(490.2), 0.06, 0.1, "490-503: BEAN's soft whistling snore ...")
D(metal_scrape(r_(), 0.17), F(490.5), 0.04, -0.45, "... + the pot + lid raised: a little metal scrape 490-495")
K(pot_clash(r_(), 0.8), F(497), 0.55, -0.4, "BANG_F 497: the FIRST CLASH (synthesized pot + lid: inharmonic metal partials + noise burst)")
K(pot_clash(r_(), 1.2), F(503), 0.80, -0.4, "BANG_F 503: THE BIG CLASH (louder) ...")
K(horn_blast(r_()), F(503), 0.40, -0.2, "... + a comedy AIR-HORN-LIKE synth blast (detuned saw stack, NOT a sample)")
D(G.boing(r_(), 140, 0.9), F(503.5), 0.20, 0, "THE JOLT 503-504: a big 'BOING' ...")
D(add(nrm(G.boing(r_(), 520, 0.4)), 0.4 * nrm(G.zap(r_(), 0.22))), F(504.5), 0.08, 0.25, "... + a hair 'sproing-zap' (static crackle) 504")
K(dizzy(r_(), F(534 - 506)), F(506), 0.17, 0, "THE MEME 504-534: THE DIZZY WOBBLE: a woozy pitch-bending warble + slow tremolo, the spiral eye as a circling rising/falling whistle")
D(blup(r_(), 300, 800), F(510), 0.07, 0.35, "'WHERE AM I?' 510: a bubble 'blup'")
# 4 NO HORMONE (534-560)
K(deflate(r_(), 0.7), F(535), 0.36, 0.3, "'No hormone' 535-541: a sad DEFLATE (a descending 'wah-wah' + a deflating air hiss) as the status sign rises ...")
D(add(nrm(G.powder_puff(r_())), 0.6 * fit(nrm(G.squeak(r_(), 1500, 1000, 0.1, 1.0, 40)), ns(0.4))), F(538), 0.06, -0.35, "538: THE DRY TAP COUGH (a dusty 'pff-kh' + a squeak)")
D(fm_bell(m2f(57), 1.2, 0.6, 1.4, 1.2, 0.1, 0.5, r_()), F(541), 0.07, 0.3, "... + the sign 'dong' 541")
S(G.snore(r_(), 0.6, 26, 0.7), F(543), 0.045, -0.2, "the worker's slow snore under it (543-561)")
# 5 FOLLOW + THE LOOP (561-648)
for j, (o, m, dl) in enumerate(((0, 72, 0.1), (0.12, 77, 0.1), (0.24, 81, 0.45))):
    K(pan(add(nrm(brass(m2f(m - 12), dl, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.15), F(561) + 0.004 + o, 0.30, 0,
      "'follow' 561: a bright proud 'ta-ta-DAA' sting (brass + glock, F major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(562), 0.06, 0.4, "... + the sign 'bloop'")
D(tink(r_(), 4800), F(600), 0.06, -0.2, "wink 'facts' 600: a 'tink'")
for j, fr_ in enumerate((606, 610)):
    S(poof(r_()), F(fr_), 0.06, (0.45, 0.3)[j], "THE POOF 606-614: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(26), r_(), F(12), 250, 1400, 0.9, 0.25, 0.15), F(612), 0.03, 0, "the glide back 612-638: a soft whoosh")
S(rustle(r_(), 0.45, 900, 3500), F(614), 0.04, -0.1, "the snuggle 614-628: a quilt rustle")
D(clack(r_(), 1400), F(640), 0.08, 0.35, "640: the 5:59 flip 'clack' ...")
S(riser(r_(), F(649 - 628), 400, 4500), F(628), 0.05, 0, "... the eye SNAP building 628-649 INTO frame 0's HIT (THE LOOP)")
# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
      "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.07)}
HEAD_IR = (make_ir(0.5, 23, pre=0.004, hf=0.5), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = HEAD_IR if (CUTS[i] in (114, 534) and k in "sdk") else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 648 -> 0: no fade; bed (circular, C -> F on the grid), the pre-dawn amb + ticks (circular) and the snap riser land on frame 0's HIT + downbeat")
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
for a_, b_, lab_ in [(0, 114, "HOOK"), (114, 336, "NIGHT"), (336, 373, "PAUSE"), (373, 490, "DAWN"), (490, 534, "SURPRISE"), (534, 561, "NOHORM"), (561, 649, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("RING 45", 45, 54), ("TAP 54", 54, 60), ("CLUNK 227", 227, 233), ("TURN 373", 373, 380), ("STAMP 454", 454, 460),
                     ("CLASH 497", 497, 503), ("CLASH 503", 503, 509), ("WOBBLE", 509, 534), ("DEFLATE 535", 535, 545), ("FOLLOW 561", 561, 568)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")