# Procedural sound effects for the bridge short (own numpy synthesis): marching boots on planks, deck flex + plank
# creaks, chain rattle and groan, bolt strain, metal snap/ping, chain whip, timber tearing, wood crack, big splash,
# droplets, river water, formant-synthesized crowd voices (oofs, whoa, murmur, hurrah) + applause, birds, crickets,
# breeze, swing squeaks, pushes, hammer on a sign, strolling footsteps, whooshes.
# Ear short ("Secret Tunnel"): the cartoon atoms of the knuckle build moved here (tick, woodblock, squeak, blip,
# bloop, big_pop, slide whistle, ding, yawn ...) + cabin engine drone, heartbeat, airline chime, eek, bye!, wheee,
# grunt, giant yawn, gulp, rubber snap, boing, balloon stretch creak, altimeter whirr, honk, splort, splat, candle bed,
# candle snuff, flump, powder puff, bubble wrap, plastic scrape, trolley rattle.
import numpy as np
from scipy import signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, reson, resbank, peq, colored, smooth_noise, ramp, fades, shape,
                 phase, modal, impulse_train, pan, st, widen)
from instruments import glock, pluck, brass, cymbal


def _place_mono(buf, x, t):
    i = ns(t)
    a, b = max(0, i), min(len(buf), i + len(x))
    if b > a:
        buf[a:b] += x[a - i: b - i]


# ================================================================ creak engine (stick-slip friction)
def stick_slip(dur, rate, r, jitter=0.12, amp=None, accel_noise=0.0):
    """impulse train whose instantaneous rate follows `rate` (array or float, Hz); returns (impulses, times)"""
    n = ns(dur)
    rt = np.full(n, rate, float) if np.isscalar(rate) else np.interp(np.arange(n), np.linspace(0, n - 1, len(rate)), rate)
    x = np.zeros(n)
    t = r.uniform(0, 1.0 / max(rt[0], 1))
    while t < dur:
        k = ns(t)
        if k >= n:
            break
        a = 1.0 if amp is None else amp[min(k, len(amp) - 1)]
        x[k] += a * r.uniform(0.55, 1.0)
        t += (1.0 / max(rt[k], 1.0)) * (1 + r.normal(0, jitter))
    return x


WOOD = [(230, 9, 1.0), (520, 12, 0.8), (940, 14, 0.55), (1650, 16, 0.35), (2800, 18, 0.18)]
TIMBER = [(95, 7, 1.0), (180, 9, 0.9), (330, 11, 0.7), (560, 12, 0.5), (930, 14, 0.3), (1500, 15, 0.15)]
CHAIN = [(190, 28, 0.9), (430, 34, 1.0), (760, 38, 0.8), (1180, 42, 0.6), (1720, 45, 0.45), (2500, 50, 0.3), (3400, 55, 0.18)]
SMALLMETAL = [(1850, 40, 1.0), (3100, 45, 0.8), (4600, 50, 0.6), (6900, 55, 0.35)]


def creak(dur, r, rate0=110, rate1=180, modes=WOOD, shape_pts=None, rough=0.12, noise=0.05, scale=1.0):
    """wooden/metal creak: friction impulses exciting a resonator bank; rate glides rate0 -> rate1 (with a bend)"""
    n = ns(dur)
    u = np.linspace(0, 1, 64)
    rate = rate0 + (rate1 - rate0) * u + 0.15 * (rate0 + rate1) / 2 * np.sin(np.pi * u) * r.uniform(-1, 1)
    env_pts = shape_pts or [(0, 0), (0.15, 1), (0.7, 0.85), (1.0, 0)]
    env = np.interp(np.linspace(0, 1, n), [p[0] for p in env_pts], [p[1] for p in env_pts])
    x = stick_slip(dur, rate, r, rough, env)
    md = [(f * scale * r.uniform(0.94, 1.06), q, g) for f, q, g in modes]
    y = resbank(x, md)
    y += noise * bp(r.standard_normal(n), 400, 4000, 1) * env
    return fades(y, 0.004, 0.03)


def clink(r, f0=None, dur=0.12, bright=1.0):
    """one small metal-on-metal clink (chain link, buckle, canteen)"""
    f0 = f0 or np.exp(r.uniform(np.log(1800), np.log(5200)))
    modes = [(f0, 1.0, r.uniform(0.012, 0.03)), (f0 * r.uniform(2.3, 2.9), 0.5 * bright, 0.01), (f0 * r.uniform(3.9, 5.1), 0.25 * bright, 0.006)]
    y = modal(dur, modes, r)
    t = tt(dur)
    y += hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0008) * 0.4
    return y


def rattle(dur, r, density=30.0, env=None, heavy=False):
    """chain / kit rattle: a cloud of clinks"""
    n = ns(dur)
    y = np.zeros(n)
    cnt = int(density * dur) + 1
    times = np.sort(r.uniform(0, dur, cnt))
    for tm in times:
        k = ns(tm)
        a = 1.0 if env is None else env[min(k, n - 1)]
        if a < 0.02:
            continue
        c = clink(r, np.exp(r.uniform(np.log(700 if heavy else 1600), np.log(2600 if heavy else 5500))), 0.1)
        _place_mono(y, c * a * r.uniform(0.4, 1.0), tm)
    return y


# ================================================================ marching boots
def boot(r, hard=1.0):
    """one hobnailed boot heel on a wooden plank"""
    dur = 0.22
    t = tt(dur)
    f = r.uniform(78, 118)
    thump = np.exp(-t / r.uniform(0.028, 0.045)) * np.sin(phase(f * (1 + 0.18 * np.exp(-t / 0.012))))
    plank = modal(dur, [(r.uniform(170, 260), 0.6, r.uniform(0.018, 0.035)), (r.uniform(380, 620), 0.45, r.uniform(0.012, 0.025)),
                        (r.uniform(800, 1300), 0.25, 0.01)], r)
    nz = r.standard_normal(len(t))
    slap = bp(nz, 500, 3500, 1) * np.exp(-t / 0.006) * 0.5
    click = hp(nz, 3500) * np.exp(-t / 0.0012) * 0.22 * hard
    return thump + plank + slap + click


def column_stomp(r, intensity=1.0, foot=0, boots=30, spread=0.007, width=0.6, boom_gain=1.0):
    """74 men landing the same foot together: ~30 audible boots with tiny timing spread + deck boom + kit jingle"""
    dur = 0.6
    out = np.zeros((2, ns(dur)))
    pre = 0.03
    for i in range(boots):
        row = i // 4
        g = r.uniform(0.6, 1.0) * 10 ** (-0.35 * row / 20)
        dt = pre + abs(r.normal(0, spread)) * (1 if r.uniform() < 0.7 else -0.6)
        x = boot(r, intensity) * g
        p = np.clip((i % 4 - 1.5) / 1.5 * width * 0.6 + r.normal(0, 0.1) + (0.05 if foot else -0.05), -1, 1)
        k = ns(max(0, dt))
        seg = pan(x, p)
        m = min(seg.shape[1], out.shape[1] - k)
        out[:, k:k + m] += seg[:, :m]
    t = tt(dur)
    boom = np.exp(-t / 0.13) * np.sin(phase(r.uniform(47, 56) * (1 + 0.25 * np.exp(-t / 0.02)))) * 2.2 * intensity * boom_gain
    out += np.roll(st(boom), ns(pre), axis=1)
    kit = rattle(0.25, r, 50, np.exp(-np.linspace(0, 1, ns(0.25)) * 3)) * 0.35
    out[:, ns(pre + 0.02): ns(pre + 0.02) + len(kit)] += widen(kit, r, 9, 0.8)
    return out, pre


def deck_flex(r, a):
    """the deck answers a footfall once it is bouncing: low flex 'whump', plank creak on the rebound, hangers rattle"""
    dur = 0.75
    n = ns(dur)
    t = np.arange(n) / SR
    whump = np.exp(-t / 0.2) * np.sin(phase(r.uniform(38, 48) * (1 - 0.12 * t))) * (1 - np.exp(-t / 0.015))
    c = creak(r.uniform(0.2, 0.32) + 0.2 * a, r, r.uniform(70, 110), r.uniform(150, 260), WOOD, rough=0.15, scale=r.uniform(0.85, 1.2))
    y = whump * 1.6
    _place_mono(y, c * (0.35 + 0.65 * a), r.uniform(0.07, 0.13))
    ratt = rattle(0.35, r, 25 + 40 * a, np.exp(-np.linspace(0, 1, ns(0.35)) * 2.5), heavy=True) * 0.3 * a
    _place_mono(y, ratt, 0.04)
    return widen(y, r, 13, 0.6)


def chain_groan(dur, r, i0=0.2, i1=1.0, rate0=22, rate1=40, beats=None, t0=0.0):
    """iron chains under rising tension: slow stick-slip through metal modes + a low moan; swells on each footfall"""
    n = ns(dur)
    t = np.arange(n) / SR
    inten = i0 + (i1 - i0) * (t / dur) ** 1.4
    am = np.full(n, 0.35)
    if beats is not None:
        for b in beats:
            u = t + t0 - (b + 0.04)
            am += np.where(u > 0, np.exp(-u / 0.22) * (1 - np.exp(-u / 0.03)), 0)
    env = np.clip(am, 0, 1.2) * inten
    rate = np.linspace(rate0, rate1, 64) * (1 + 0.1 * np.sin(np.linspace(0, 9, 64)))
    x = stick_slip(dur, rate, r, 0.2, env)
    y = resbank(x, [(f * r.uniform(0.97, 1.03), q, g) for f, q, g in CHAIN])
    moan_f = np.linspace(48, 72, n) * (1 + 0.03 * smooth_noise(n, r, 1.5))
    ph = phase(moan_f)
    moan = sum(np.sin(k * ph) / k for k in range(1, 14))
    moan = bp(moan, 180, 900, 2) * env * 0.4
    return fades(y + moan, 0.2, 0.05)


# ================================================================ metal / bolt
def bolt_strain(r, a=1.0, dur=0.32):
    c = creak(dur, r, r.uniform(320, 420) * (0.9 + 0.3 * a), r.uniform(520, 760) * (0.9 + 0.3 * a), SMALLMETAL,
              [(0, 0), (0.2, 1), (0.75, 0.7), (1, 0)], rough=0.1, noise=0.02)
    tick = clink(r, r.uniform(2500, 3800), 0.08) * 0.6
    y = c
    _place_mono(y, tick, 0.0)
    return y


def bolt_snap(r):
    """bolt shears: crack + two bolt halves ringing as they fly (slight Doppler drop) + release thunk + chain jolt"""
    dur = 1.6
    n = ns(dur)
    t = np.arange(n) / SR
    nz = r.standard_normal(n)
    crack = bp(nz, 900, 14000, 2) * np.exp(-t / 0.0028) * 2.2
    crack[: ns(0.0004)] += 1.5
    y = crack
    for k, (f0, dl, gl) in enumerate([(1760, 0.0, -0.07), (2090, 0.009, -0.05)]):
        g = 1 + gl * (1 - np.exp(-t / 0.35))
        ph = phase(f0 * g)
        ring = (np.exp(-t / 0.55) * np.sin(ph) + 0.55 * np.exp(-t / 0.22) * np.sin(2.756 * ph + 1)
                + 0.3 * np.exp(-t / 0.08) * np.sin(5.404 * ph + 2) + 0.12 * np.exp(-t / 0.03) * np.sin(8.933 * ph))
        ring *= 1 - np.exp(-t / 0.0015)
        y = y + np.roll(ring, ns(dl)) * (0.8 if k else 1.0)
    thunk = np.exp(-t / 0.07) * np.sin(phase(105 * (1 - 0.3 * t))) * 1.2
    y += thunk
    jolt = rattle(0.35, r, 70, np.exp(-np.linspace(0, 1, ns(0.35)) * 3), heavy=True) * 0.6
    _place_mono(y, jolt, 0.01)
    return fades(y, 0.0, 0.1)


def whoosh(dur, r, peak=0.3, f_lo=350, f_hi=2200, width=0.8, tail=0.25, air=0.15):
    """noise whoosh: band centre and level rise to `peak` then fall (ease-out burst when peak is early)"""
    n = ns(dur)
    nz = colored(n, r, 0.6)
    t = np.arange(n) / SR
    env = np.where(t < peak, (t / peak) ** 2.2, np.exp(-(t - peak) / tail))
    fc = lambda T: f_lo + (f_hi - f_lo) * np.interp(T, t, np.where(t < peak, t / peak, np.exp(-(t - peak) / (tail * 1.3))))
    y = shape(nz, lambda T, F: np.exp(-0.5 * (np.log2(np.maximum(F[:, None], 20) / fc(T)[None, :]) / width) ** 2), 1024, 256)
    y = y * env + air * hp(nz, 4000) * env ** 2
    return fades(y, 0.005, 0.04)


def chain_whip(r):
    """the snapped backstay whipping up: fast swish + rattle along it + heavy clank as it flops"""
    y = whoosh(0.75, r, peak=0.07, f_lo=500, f_hi=2600, width=0.7, tail=0.18, air=0.3)
    ratt = rattle(0.6, r, 90, np.exp(-np.linspace(0, 1, ns(0.6)) * 2.2), heavy=True) * 0.5
    _place_mono(y, ratt, 0.02)
    clank = modal(0.5, [(310, 0.8, 0.09), (690, 0.6, 0.06), (1130, 0.4, 0.04), (1870, 0.25, 0.03)], r)
    clank += lp(r.standard_normal(ns(0.5)), 500) * np.exp(-tt(0.5) / 0.03) * 0.8
    _place_mono(y, np.concatenate([clank, np.zeros(ns(0.3))]) * 0.7, 0.6)
    return y


# ================================================================ timber + water
def timber_tear(r, dur=0.8):
    """the near half tearing loose: big low creak + splintering crackle that thickens"""
    n = ns(dur)
    t = np.arange(n) / SR
    c = creak(dur, r, 28, 75, TIMBER, [(0, 0), (0.3, 0.8), (0.85, 1), (1, 0.3)], rough=0.25, noise=0.08)
    dens = 10 + 120 * (t / dur) ** 2
    cr = np.zeros(n)
    tm = 0.05
    while tm < dur:
        k = ns(tm)
        crk = modal(0.06, [(r.uniform(600, 1800), 1, 0.006), (r.uniform(2000, 5000), 0.6, 0.003)], r)
        crk += hp(r.standard_normal(ns(0.06)), 1500) * np.exp(-tt(0.06) / 0.002)
        _place_mono(cr, crk * r.uniform(0.2, 1.0) * (t[min(k, n - 1)] / dur), tm)
        tm += r.exponential(1.0 / dens[min(k, n - 1)])
    return c + 0.5 * cr


def wood_crack(r):
    """deck slamming down: splintering crack burst + heavy timber boom"""
    dur = 1.2
    n = ns(dur)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for i in range(9):
        tm = (abs(r.normal(0, 0.03)) if i else 0.0) + i * 0.006     # first splinter exactly on the impact
        md = [(r.uniform(500, 1400), 1.0, 0.012), (r.uniform(1500, 3500), 0.7, 0.006), (r.uniform(3500, 7000), 0.4, 0.003)]
        k = modal(0.15, md, r) + hp(r.standard_normal(ns(0.15)), 1200) * np.exp(-tt(0.15) / 0.003)
        _place_mono(y, k * (1.0 if i == 0 else r.uniform(0.3, 0.8)), tm)
    boom = np.exp(-t / 0.32) * np.sin(phase(52 * (1 + 0.4 * np.exp(-t / 0.03)))) * 3.0
    boom += resbank(lp(r.standard_normal(n), 900) * np.exp(-t / 0.05), [(f, q, g) for f, q, g in TIMBER[:4]]) * 0.5
    return y + boom


def bubbles(dur, r, rate, f_lo=300, f_hi=2500, tau=(0.008, 0.035), env=None, rise=(4, 12)):
    """Minnaert-style bubble 'plinks': damped sines gliding up"""
    n = ns(dur)
    y = np.zeros(n)
    tm = 0.0
    while tm < dur:
        k = ns(tm)
        a = 1.0 if env is None else env[min(k, n - 1)]
        rr = rate if np.isscalar(rate) else rate[min(k, n - 1)]
        if a > 0.01:
            f0 = np.exp(r.uniform(np.log(f_lo), np.log(f_hi)))
            ta = r.uniform(*tau)
            L = min(int(ta * 6 * SR), n - k)
            if L > 8:
                tl = np.arange(L) / SR
                b = np.exp(-tl / ta) * np.sin(phase(f0 * (1 + r.uniform(*rise) * tl)))
                y[k:k + L] += b * a * r.uniform(0.2, 1.0) * (600 / f0) ** 0.3
        tm += r.exponential(1.0 / max(rr, 0.1))
    return y


def splash_big(r):
    """the near half of the deck + 70 soldiers hitting two feet of water: thump, slap, body, bubble cloud, spray"""
    dur = 2.6
    n = ns(dur)
    t = np.arange(n) / SR
    nz = r.standard_normal(n)
    thump = np.exp(-t / 0.2) * np.sin(phase(58 * (1 + 0.5 * np.exp(-t / 0.025)))) * 2.0
    slap = bp(nz, 250, 7000, 1) * np.exp(-t / 0.035) * 1.6
    body_env = (1 - np.exp(-t / 0.02)) * (0.6 * np.exp(-t / 0.18) + 0.4 * np.exp(-t / 0.7))
    body = shape(colored(n, r, 0.4), lambda T, F: (np.exp(-0.5 * (np.log2(np.maximum(F[:, None], 20) / (900 + 1800 * np.exp(-T[None, :] / 0.4))) / 1.4) ** 2)), 1024, 256)
    body *= body_env * 1.4
    bub = bubbles(dur, r, 900 * np.exp(-t / 0.5) + 20, 250, 2600, (0.006, 0.03), np.exp(-t / 0.8)) * 1.1
    spray_env = np.clip((t - 0.25) / 0.2, 0, 1) * np.exp(-np.maximum(t - 0.45, 0) / 0.55)
    spray = bubbles(dur, r, 500 * spray_env + 5, 1200, 5000, (0.003, 0.012), spray_env, rise=(8, 25)) * 0.6
    spray += hp(nz, 3000) * spray_env * 0.06
    return fades(thump + slap + body + bub + spray, 0.0, 0.3)


def water_bed(dur, r, close=1.0, slosh_rate=0.8):
    """river around the soldiers sitting in it: flow noise, babble, lapping, sloshes, drips"""
    n = ns(dur)
    t = np.arange(n) / SR
    out = np.zeros((2, n))
    for ch in range(2):
        lap = 0.65 + 0.35 * smooth_noise(n, r, 0.5)
        flow = bp(colored(n, r, 0.8), 180, 2600, 1) * lap * 0.5
        bab = bubbles(dur, r, 70 * close + 15, 350, 2400, (0.006, 0.025)) * 0.9 * close
        rum = lp(colored(n, r, 2.0), 160, 2) * 0.35
        out[ch] = flow + bab + rum
    tm = r.uniform(0.2, 0.8)
    while tm < dur - 0.5:
        sl = shape(r.standard_normal(ns(0.5)), lambda T, F: np.exp(-0.5 * (np.log2(np.maximum(F[:, None], 20) / 700) / 1.2) ** 2), 512, 128)
        sl *= np.exp(-tt(0.5) / 0.12) * (1 - np.exp(-tt(0.5) / 0.03)) * 0.9 * close
        sl += bubbles(0.5, r, 120, 300, 1500, (0.006, 0.02), np.exp(-tt(0.5) / 0.15)) * 0.7 * close
        p = r.uniform(-0.7, 0.7)
        seg = pan(sl, p)
        k = ns(tm)
        out[:, k:k + seg.shape[1]] += seg[:, : n - k]
        tm += r.exponential(1 / slosh_rate) + 0.3
    drips = bubbles(dur, r, 3.5 * close, 1500, 4200, (0.004, 0.012), rise=(10, 30)) * 0.9
    out += widen(drips, r, 7, 1.0)
    return out


# ================================================================ formant voices
VOW = {"a": (730, 1090, 2440, 3400), "o": (570, 840, 2410, 3400), "u": (300, 870, 2240, 3300), "U": (440, 1020, 2240, 3300),
       "A": (640, 1190, 2390, 3400), "e": (530, 1840, 2480, 3500), "i": (270, 2290, 3010, 3600), "ae": (660, 1720, 2410, 3400),
       "er": (490, 1350, 1690, 3300), "E": (580, 1700, 2500, 3500), "ei": (400, 2000, 2550, 3500)}
BWS = np.array([85.0, 110.0, 160.0, 220.0])


def vox(f0, forms, amp, r, scale=1.0, tilt=1.15, breath=0.12, fmax=5500.0, jitter=0.012):
    """additive source-filter voice: f0 (n,), forms (n, 4) formant tracks, amp (n,) -> mono"""
    n = len(f0)
    jit = 1 + jitter * smooth_noise(n, r, 18.0)
    ph = phase(f0 * jit)
    y = np.zeros(n)
    K = int(fmax / max(f0.min(), 60))
    Fm = forms * scale
    for k in range(1, K + 1):
        fk = k * f0
        H = np.ones(n)
        for i in range(4):
            Fi = Fm[:, i]
            H *= Fi ** 2 / np.sqrt((Fi ** 2 - fk ** 2) ** 2 + (fk * BWS[i] * (1 + 0.3 * (scale - 1))) ** 2)
        y += H * k ** (-tilt) * np.sin(k * ph + r.uniform(0, TAU)) * (fk < fmax)
    asp = peq(bp(r.standard_normal(n), 500, 5000, 1), float(np.mean(Fm[:, 1])), 8, 1.5)
    y = y / (np.std(y) + 1e-9) + breath * asp / (np.std(asp) + 1e-9)
    return y * amp


def _track(n, pts, t_rel):
    """pts = [(time_s, value)] -> per-sample curve"""
    return np.interp(t_rel, [p[0] for p in pts], [p[1] for p in pts])


def vowel_track(n, segs):
    """segs = [(time_s, vowel)] -> (n, 4) formant tracks with smooth transitions"""
    t = np.arange(n) / SR
    out = np.zeros((n, 4))
    for i in range(4):
        out[:, i] = np.interp(t, [s[0] for s in segs], [VOW[s[1]][i] for s in segs])
    return out


def oof(r, kind="oof", base=None, scale=None):
    """one man's impact grunt: 'oof', 'ugh', 'oh', 'ow' (falling pitch, pushed air, fricative / glottal end)"""
    base = base or r.uniform(95, 150)
    scale = scale or r.uniform(0.95, 1.1)
    if kind == "oof":
        d = r.uniform(0.2, 0.26)
        segs, fpts = [(0, "U"), (d, "u")], [(0, 1.3), (0.05, 1.2), (d, 0.82)]
    elif kind == "ugh":
        d = r.uniform(0.18, 0.24)
        segs, fpts = [(0, "A"), (d, "er")], [(0, 1.25), (d * 0.6, 1.05), (d, 0.7)]
    elif kind == "oh":
        d = r.uniform(0.22, 0.3)
        segs, fpts = [(0, "o"), (d, "U")], [(0, 1.4), (0.06, 1.45), (d, 0.9)]
    else:  # ow
        d = r.uniform(0.28, 0.36)
        segs, fpts = [(0, "a"), (d * 0.45, "a"), (d, "u")], [(0, 1.2), (d * 0.3, 1.5), (d, 0.85)]
    tail = 0.12 if kind == "oof" else 0.04
    n = ns(d + tail)
    t = np.arange(n) / SR
    f0 = base * _track(n, fpts, t)
    forms = vowel_track(n, segs)
    amp = np.clip(t / 0.012, 0, 1) * np.where(t < d, 1 - 0.35 * t / d, np.clip(1 - (t - d) / 0.025, 0, 1) * 0.65)
    y = vox(f0, forms, amp, r, scale, tilt=1.05, breath=0.35)
    push = bp(r.standard_normal(n), 300, 3000, 1) * np.exp(-t / 0.03) * 0.5
    y += push
    if kind == "oof":
        fr = hp(r.standard_normal(n), 1300) * np.clip((t - d + 0.03) / 0.03, 0, 1) * np.exp(-np.maximum(t - d, 0) / 0.05) * 0.35
        y += peq(fr, 4000, 6, 1.0)
    return fades(y, 0.002, 0.02)


def whoa(r, base=None, dur=None):
    base = base or r.uniform(105, 165)
    d = dur or r.uniform(0.38, 0.55)
    n = ns(d)
    t = np.arange(n) / SR
    f0 = base * _track(n, [(0, 1.0), (d * 0.4, 1.35), (d, 1.1)], t)
    forms = vowel_track(n, [(0, "u"), (0.07, "o"), (d * 0.6, "a"), (d, "A")])
    amp = np.clip(t / 0.05, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return vox(f0, forms, amp, r, r.uniform(0.95, 1.1), tilt=1.0, breath=0.25)


def babble(dur, r, base, scale, rate=4.2, active=0.75, fmax=3600):
    """one person talking far away: random syllables, consonant puffs, pauses"""
    n = ns(dur)
    t = np.arange(n) / SR
    segs, fp, ap = [], [], []
    tm = r.uniform(0, 0.4)
    vs = list(VOW)
    while tm < dur:
        if r.uniform() > active:
            tm += r.uniform(0.25, 0.8)
            ap += [(tm - 0.01, 0.0)]
            continue
        L = r.uniform(0.6, 1.4) / rate
        v = vs[r.integers(len(vs))]
        segs.append((tm + L * 0.5, v))
        fp += [(tm, r.uniform(0.9, 1.2)), (tm + L, r.uniform(0.8, 1.1))]
        ap += [(tm, 0.05), (tm + L * 0.25, r.uniform(0.6, 1.0)), (tm + L * 0.8, r.uniform(0.4, 0.8)), (tm + L, 0.05)]
        tm += L
    if len(segs) < 2:
        return np.zeros(n)
    forms = vowel_track(n, [(0, segs[0][1])] + segs)
    f0 = base * _track(n, [(0, 1.0)] + sorted(fp), t) * (1 - 0.08 * t / dur)
    amp = _track(n, [(0, 0.0)] + sorted(ap) + [(dur, 0.0)], t)
    y = vox(f0, forms, amp, r, scale, tilt=1.25, breath=0.2, fmax=fmax)
    cons = hp(r.standard_normal(n), 2500) * np.clip(np.abs(np.gradient(amp)) * SR * 0.02, 0, 1) * 0.3
    return y + cons


def hurrah(r, base, scale, kid=False):
    """one 'hurrah!' / 'hooray!' / 'hey!'"""
    kind = r.integers(3)
    if kind == 0:   # hur-RAH
        d = r.uniform(0.6, 0.85)
        segs = [(0, "er"), (0.08, "er"), (0.16, "a"), (d, "A")]
        fpts = [(0, 1.15), (0.12, 1.2), (0.2, 1.6), (d * 0.7, 1.5), (d, 1.15)]
    elif kind == 1:  # hoo-RAY
        d = r.uniform(0.55, 0.8)
        segs = [(0, "u"), (0.1, "U"), (0.2, "e"), (d * 0.6, "ei"), (d, "i")]
        fpts = [(0, 1.2), (0.15, 1.25), (0.25, 1.65), (d, 1.3)]
    else:           # HEY!
        d = r.uniform(0.3, 0.45)
        segs = [(0, "E"), (d * 0.7, "ei"), (d, "i")]
        fpts = [(0, 1.5), (0.08, 1.7), (d, 1.35)]
    n = ns(d)
    t = np.arange(n) / SR
    f0 = base * _track(n, fpts, t)
    forms = vowel_track(n, segs)
    amp = np.clip(t / 0.04, 0, 1) * np.clip((d - t) / 0.1, 0, 1) * (0.7 + 0.3 * np.clip((t - 0.15) / 0.1, 0, 1))
    h = hp(r.standard_normal(n), 800) * np.clip(1 - t / 0.06, 0, 1) * 0.4
    return vox(f0, forms, amp, r, scale, tilt=0.9 if not kid else 0.95, breath=0.3) + h


def applause(dur, r, people=36, env=None):
    n = ns(dur)
    out = np.zeros((2, n))
    for p in range(people):
        rate = r.uniform(3.6, 5.6)
        fc = r.uniform(900, 2600)
        cup = r.uniform(0.0, 0.6)
        tm = r.uniform(0, 1 / rate)
        y = np.zeros(n)
        while tm < dur:
            k = ns(tm)
            L = ns(0.05)
            if k + L >= n:
                break
            tl = np.arange(L) / SR
            c = reson(r.standard_normal(L), fc * r.uniform(0.9, 1.1), 1.4) * np.exp(-tl / r.uniform(0.005, 0.009))
            c += cup * reson(r.standard_normal(L), r.uniform(400, 700), 4) * np.exp(-tl / 0.012)
            y[k:k + L] += c * r.uniform(0.6, 1.0)
            tm += (1 / rate) * r.uniform(0.9, 1.1)
        out += pan(y, r.uniform(-0.9, 0.9))
    if env is not None:
        out *= env[None, :]
    return out


# ================================================================ nature
def bird_chirps(dur, r, density=0.5, kind="sparrow"):
    """sparse distant birds: sparrow chips or a blackbird-like fluting phrase"""
    n = ns(dur)
    y = np.zeros(n)
    tm = r.uniform(0.2, 1.5)
    while tm < dur - 1.0:
        if kind == "sparrow":
            for j in range(r.integers(2, 6)):
                L = r.uniform(0.04, 0.08)
                tl = tt(L)
                f = r.uniform(3800, 5600) * (1 - 0.35 * tl / L) if r.uniform() < 0.6 else r.uniform(3000, 4200) * (1 + 0.4 * tl / L)
                c = np.sin(phase(f)) * np.sin(np.pi * tl / L) ** 2
                _place_mono(y, c * r.uniform(0.5, 1.0), tm + j * r.uniform(0.09, 0.16))
            tm += r.exponential(1 / density) + 0.6
        else:
            for j in range(r.integers(3, 7)):
                L = r.uniform(0.09, 0.22)
                tl = tt(L)
                f0 = r.uniform(1500, 2900)
                f = f0 * (1 + r.uniform(-0.25, 0.3) * np.sin(np.pi * tl / L * r.uniform(0.5, 1.5)))
                c = (np.sin(phase(f)) + 0.15 * np.sin(2 * phase(f))) * np.sin(np.pi * tl / L) ** 1.5
                _place_mono(y, c * r.uniform(0.4, 1.0), tm)
                tm += L + r.uniform(0.03, 0.12)
            tm += r.exponential(1 / density) + 1.0
    return y


def crickets(dur, r, voices=3):
    n = ns(dur)
    y = np.zeros(n)
    t = np.arange(n) / SR
    for v in range(voices):
        f = r.uniform(4200, 4900)
        pulse = (np.sin(TAU * r.uniform(28, 34) * t) > 0.2).astype(float)
        chirp = (np.sin(TAU * r.uniform(1.6, 2.4) * t + r.uniform(0, TAU)) > 0.55).astype(float)
        e = lp(pulse * chirp, 200, 1)
        y += np.sin(TAU * f * t) * e * r.uniform(0.4, 1.0)
    return y


def breeze(dur, r, level=1.0, gust=0.18, bright=900):
    n = ns(dur)
    out = np.zeros((2, n))
    g = 0.6 + 0.4 * smooth_noise(n, r, gust)
    for ch in range(2):
        w = lp(colored(n, r, 1.0), bright, 2) * g
        w += 0.25 * bp(colored(n, r, 0.5), 1200, 4000, 1) * g ** 2
        out[ch] = w * level
    return out


def flag_flutter(dur, r):
    n = ns(dur)
    t = np.arange(n) / SR
    rate = 5.5 + 1.5 * smooth_noise(n, r, 0.3)
    m = 0.5 + 0.5 * np.sin(phase(rate))
    return bp(r.standard_normal(n), 300, 3000, 1) * m ** 3 * (0.5 + 0.5 * smooth_noise(n, r, 0.2))


# ================================================================ park, sign, tourists
def swing_squeak(r, a=1.0, fwd=True):
    """playground swing hanger squeak through the bottom of the arc ('eee' forward, 'aww' back)"""
    d = 0.22 + 0.2 * a
    lo, hi = (520, 760) if fwd else (380, 470)
    c = creak(d, r, lo, hi, SMALLMETAL if fwd else CHAIN[2:], [(0, 0), (0.35, 1), (0.65, 1), (1, 0)], rough=0.06, noise=0.01,
              scale=r.uniform(0.9, 1.1))
    return c


def push_thump(r):
    d = 0.3
    t = tt(d)
    th = lp(r.standard_normal(len(t)), 350, 2) * np.exp(-t / 0.035) * 1.5
    cloth = bp(r.standard_normal(len(t)), 900, 4500, 1) * np.exp(-t / 0.05) * 0.25
    jing = rattle(0.25, r, 30, np.exp(-np.linspace(0, 1, ns(0.25)) * 3), heavy=False) * 0.25
    y = th + cloth
    _place_mono(y, jing, 0.02)
    return y


def hammer_hit(r, big=1.0):
    """officer's hammer: steel on nail head ('tink') + wooden sign 'thock' + post thump"""
    d = 0.9
    t = tt(d)
    tink = modal(d, [(3150, 0.6, 0.05), (5070, 0.45, 0.03), (7900, 0.25, 0.015)], r)
    sign = modal(d, [(165, 1.0, 0.09), (345, 0.8, 0.07), (610, 0.55, 0.05), (990, 0.35, 0.03), (1520, 0.2, 0.02)], r, glide=0.03)
    nz = r.standard_normal(len(t))
    hit = bp(nz, 400, 6000, 1) * np.exp(-t / 0.004) * 1.2
    post = np.exp(-t / 0.08) * np.sin(phase(82 * (1 + 0.3 * np.exp(-t / 0.01)))) * 1.3
    return fades((tink * 0.8 + sign * 1.2 + hit + post) * big, 0.0, 0.1)


def stroll_step(r, scuff=0.5):
    d = 0.3
    t = tt(d)
    heel = np.exp(-t / 0.03) * np.sin(phase(r.uniform(90, 130) * (1 + 0.15 * np.exp(-t / 0.01))))
    plank = modal(d, [(r.uniform(180, 280), 0.5, 0.025), (r.uniform(420, 700), 0.35, 0.015)], r)
    nz = r.standard_normal(len(t))
    tap = bp(nz, 700, 4000, 1) * np.exp(-t / 0.005) * 0.4
    sc = bp(nz, 400, 3000, 1) * np.clip(t / 0.02, 0, 1) * np.exp(-t / 0.07) * 0.25 * scuff
    return (heel * 0.7 + plank + tap + sc)


# ================================================================ cartoon atoms (from the knuckle build)
def nrm(y): return y / (np.abs(y).max() + 1e-12)
def tick(r, f=3000, tau=0.004, g=0.4): t = tt(0.03); return fades(bp(r.standard_normal(len(t)), f, min(f * 3, 20000), 1) * np.exp(-t / tau) * g, 0.0005, 0.005)
def woodblock(r, f=1100, g=0.5, d=0.15):
    y = modal(d, [(f, 1.0, 0.025), (f * 2.7, 0.35, 0.012), (f * 4.1, 0.15, 0.006)], r)
    t = tt(d); y += bp(r.standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.0015) * 0.4
    return fades(y * g, 0.0003, 0.02)
def bassdrum(r, g=1.0):
    t = tt(0.6); y = modal(0.6, [(62, 1.0, 0.16), (98, 0.4, 0.08), (141, 0.2, 0.05)], r, glide=0.04, glide_tau=0.03)
    return fades((y + lp(r.standard_normal(len(t)), 600) * np.exp(-t / 0.01) * 0.4) * g, 0.0005, 0.06)
def hat(r, g=0.2, d=0.06, tau=0.012): t = tt(d); return fades(hp(r.standard_normal(len(t)), 7500) * np.exp(-t / tau) * g, 0.0005, 0.01)
def thump(r, f0=140, f1=50, g=1.0, d=0.4, tau=0.1):
    t = tt(d); return fades((lp(r.standard_normal(len(t)), 350) * np.exp(-t / 0.035) + np.sin(phase(np.geomspace(f0, f1, len(t)))) * np.exp(-t / tau)) * g, 0.001, 0.05)
def squeak(r, f0=900, f1=1500, d=0.22, g=0.3, wob=31):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + 0.04 * np.sin(TAU * wob * t)); ph = phase(f)
    y = sum(np.sin(k * ph + k) / k ** 0.8 for k in range(1, 7)); y = bp(y, 700, 6000, 1)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.6 * (0.75 + 0.25 * np.sin(TAU * 47 * t))
    return fades(y * env * g, 0.004, 0.03)
def blip(f0, f1, d=0.15, g=0.3, vib=0.0, harm=0.0):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + vib * np.sin(TAU * 7 * t)); ph = phase(f)
    return fades((np.sin(ph) + harm * np.sin(2 * ph) + harm * 0.5 * np.sin(3 * ph)) * g * np.minimum(1, t / 0.008), 0.003, 0.04)
def crackle(r, d=0.8, rate=60, f=(2500, 9000), env=None, g=0.5):
    n = ns(d); y = np.zeros(n + ns(0.03)); tm = 0.0
    while tm < d:
        u = tm / d; e = 1.0 if env is None else float(np.interp(u, [p[0] for p in env], [p[1] for p in env]))
        c = tick(r, float(r.uniform(*f)), float(r.uniform(0.0006, 0.0025)), float(r.uniform(0.4, 1.0)) * e)
        k = ns(tm); y[k:k + len(c)] += c
        tm += r.exponential(1 / (rate * max(e, 0.15)))
    return fades(y[:n] * g, 0.001, 0.02)
def flap(r, d=0.12, g=0.5, lo=700, hi=5000):
    t = tt(d); y = bp(r.standard_normal(len(t)), lo, hi, 1) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002))
    y += lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.01) * 0.5
    return fades(y * g, 0.0005, 0.02)
def page(r, g=0.5):
    d = 0.11; t = tt(d); nz = r.standard_normal(len(t))
    e = np.sin(np.pi * np.clip(t / 0.07, 0, 1)) ** 1.5 * (t < 0.07)
    y = bp(nz, 1500, 9000, 1) * e * 0.6 + flap(r, d, 0.6, 900, 6000)
    y += crackle(r, d, 300, (3000, 9000), [(0, 1), (0.6, 0.4), (1, 0)], 0.15)
    return fades(y * g, 0.001, 0.02)
def harp(f, vel=0.6, r=None, dur=1.8):
    r = r or rng(0); t = tt(dur); y = np.zeros(len(t)); tau0 = 1.5 * (220 / f) ** 0.35
    for k in range(1, 9):
        if k * f > 12000: break
        y += abs(np.sin(np.pi * k * 0.28)) / k ** 1.4 * np.exp(-t / (tau0 / (1 + 0.5 * (k - 1)))) * np.sin(TAU * k * f * t + r.uniform(0, TAU))
    y += bp(r.standard_normal(len(t)), 1000, 5000, 1) * np.exp(-t / 0.002) * 0.05
    return fades(y * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.08)
def ubass(f, vel=0.8, r=None, dur=0.7):
    y = pluck(f, vel, r, dur, 0.25, 0.22); t = tt(dur)
    return fades(lp(y, 2500) + 0.15 * vel * np.sin(TAU * f * t) * np.exp(-t / 0.35), 0.0005, 0.05)
def mute_tpt(f, d, vel=0.7, r=None, fall=0.0):
    y = brass(f, d, vel, r, "horn", scoop=-35, rel=0.06, fall=fall)
    return lp(peq(hp(y, 450, 2), 1700, 9, 1.6), 5000)
def rev_cymbal(r, d=1.2):
    c = cymbal(0.9, r, d + 0.3, 1.2)[: ns(d)]; c = c[::-1].copy(); u = np.linspace(0, 1, len(c)); c *= u ** 1.5
    return fades(c, 0.02, 0.004)
def bloop(f0=200, f1=700, d=0.22, g=0.5, tau=0.09, harm=0.12):
    t = tt(d); u = np.clip(t / (d * 0.55), 0, 1)
    f = f0 * (f1 / f0) ** (u ** 0.55); ph = phase(f)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau)
    return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * env * g, 0.002, 0.03)
def bubbles_small(r, d, rate):
    return bubbles(d, r, rate, 900, 3500, (0.004, 0.015), np.exp(-tt(d) / (d / 3)), rise=(8, 20))
def big_pop(r):
    """cork 'thoonk' + bright bubble burst + air blast + sub drop"""
    d = 1.1; n = ns(d); t = np.arange(n) / SR
    click = hp(r.standard_normal(n), 2000, 2) * np.exp(-t / 0.0009) * 1.2
    cork = np.sin(phase(np.geomspace(1300, 260, n))) * np.exp(-t / 0.045) * (1 - np.exp(-t / 0.0005)) * 0.9
    burst = bp(r.standard_normal(n), 500, 4000, 2) * np.exp(-t / 0.012) * 0.8
    pling = np.sin(phase(1700 * (1 + 0.6 * (1 - np.exp(-t / 0.03))))) * np.exp(-t / 0.05) * 0.35
    sub = np.sin(phase(np.geomspace(95, 33, n))) * np.exp(-t / 0.17) * 1.0
    air = whoosh(d, r, 0.012, 3000, 400, width=1.1, tail=0.12, air=0.5) * 0.5
    y = click + cork + burst + pling + sub + air
    sp = bubbles_small(r, 0.6, 50) * 0.25; y[ns(0.04):ns(0.04) + len(sp)] += sp
    return fades(np.tanh(1.6 * nrm(y)), 0.0003, 0.1)
def slide_whistle(r, pts, d):
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + 0.012 * np.sin(TAU * 6 * t))
    ph = phase(f); y = np.sin(ph) + 0.08 * np.sin(2 * ph + 0.3) + 0.03 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * 0.04
    env = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.06, 0, 1)
    return fades(y * env, 0.003, 0.02)
def ding(r, f, g=1.0, dur=1.6):
    y = glock(f, 0.9, r, dur) + modal(dur, [(f * 2.0, 0.25, 0.6), (f * 3.01, 0.12, 0.3), (f * 0.5, 0.15, 0.7)], r)
    return fades(nrm(y) * g, 0.0005, 0.1)
def yawn(r, d=1.0, fs=1.0, scale=1.6):
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.15 * d, 0.4 * d, 0.75 * d, d], [300, 420, 450, 330, 250]) * fs
    amp = np.interp(t, [0, 0.1 * d, 0.5 * d, 0.8 * d, d], [0, 0.7, 1.0, 0.6, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.3 * d, "A"), (0.6 * d, "o"), (d, "u")]), amp, r, scale, tilt=1.2, breath=0.5, fmax=6000)
    y += bp(r.standard_normal(n), 400, 3000, 1) * np.interp(t, [0, 0.08, 0.2, d], [0, 0.4, 0.1, 0]) * 0.5
    return fades(y, 0.01, 0.05)
def swish(r, d=0.16, g=1.0): return whoosh(d, r, d * 0.45, 800, 4500, width=0.7, tail=d * 0.3, air=0.3) * g


# ================================================================ ear short: cabin, ear, Bologna
def _delay(y, sec, g):
    k = ns(sec); return np.concatenate([np.zeros(k), y])[: len(y)] * g


def engine(dur, r, rise=0.04, lvl=None):
    """airliner cabin: low rumble, air-con / slipstream hiss, turbine hum (slow L/R beating), faint fan whine.
    `rise` = fractional pitch climb over the clip (the climb), lvl = [(t, gain)] automation"""
    n = ns(dur); t = np.arange(n) / SR; u = t / dur
    out = np.zeros((2, n))
    for ch in range(2):
        rum = lp(colored(n, r, 2.0), 170, 2) * 1.0
        hiss = bp(colored(n, r, 0.9), 250, 4500, 1) * 0.32 * (0.85 + 0.15 * smooth_noise(n, r, 0.3))
        f1 = 88.0 * (1 + rise * u) * (1 + (0.002 if ch else -0.002))
        ph = phase(f1)
        hum = sum(np.sin(k * ph + 0.9 * k + ch) / k ** 1.1 for k in range(1, 9)) * 0.05
        whine = np.sin(phase(3150 * (1 + rise * u) * (1 + 0.001 * ch))) * 0.006
        out[ch] = rum + hiss + hum + whine
    if lvl is not None:
        out *= np.interp(t, [p[0] for p in lvl], [p[1] for p in lvl])[None, :]
    return out


def heartbeat(dur, r, bpm=64):
    """muffled cosy lub-dub heard from inside the head"""
    n = ns(dur); y = np.zeros(n); per = 60.0 / bpm; tm = 0.05
    while tm < dur - 0.3:
        for off, a, f in ((0.0, 1.0, 58), (0.26, 0.65, 66)):
            L = ns(0.25); tl = np.arange(L) / SR
            b = np.sin(phase(f * (1 + 0.4 * np.exp(-tl / 0.015)))) * np.exp(-tl / 0.06) * (1 - np.exp(-tl / 0.006))
            b += lp(r.standard_normal(L), 160) * np.exp(-tl / 0.03) * 0.5
            k = ns(tm + off)
            if k + L < n: y[k:k + L] += b * a
        tm += per * r.uniform(0.98, 1.02)
    return lp(y, 220)


def airline_chime(r, f1=1318.5, f2=1046.5):
    """'bing-bong' cabin chime: two soft mallet tones"""
    def tone(f):
        y = modal(1.6, [(f, 1.0, 0.8), (f * 2.0, 0.2, 0.35), (f * 3.0, 0.07, 0.15), (f * 0.5, 0.1, 0.5)], r)
        t = tt(1.6); return y * (1 - np.exp(-t / 0.003))
    y = np.zeros(ns(2.0)); a = tone(f1); y[:len(a)] += a
    b = tone(f2); k = ns(0.38); y[k:k + len(b)] += b[: len(y) - k]
    return fades(y, 0.001, 0.2)


def eek(r, d=0.32, base=640):
    """a small muffled 'eek' (hand clamped over the ear / gritted teeth)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, 0.2, d], [base * 0.9, base * 1.3, base * 1.45, base * 1.15])
    amp = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.1, 0, 1)
    y = vox(f0, vowel_track(n, [(0, "i"), (d, "ei")]), amp, r, 1.6, tilt=1.1, breath=0.25, fmax=7000)
    return fades(lp(y, 1500, 2), 0.003, 0.03)


def bye(r, base=760, d=0.3):
    """tiny molecule voice: 'bye!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.06, 0.18, d], [base, base * 1.25, base * 1.5, base * 1.3]) * (1 + 0.02 * np.sin(TAU * 7 * t))
    amp = np.interp(t, [0, 0.015, 0.03, 0.2, d], [0, 0.4, 1.0, 0.9, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.1, "A"), (0.2, "ei"), (d, "i")]), amp, r, 1.95, tilt=1.05, breath=0.12, fmax=9000)
    y[:ns(0.02)] += lp(r.standard_normal(ns(0.02)), 900) * np.exp(-tt(0.02) / 0.004) * 0.6
    return fades(y, 0.002, 0.03)


def wheee(r, base=560, d=0.75):
    """tiny molecule riding the slide: 'wheeee!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.08, 0.35, d], [base * 0.8, base * 1.4, base * 1.65, base * 1.55]) * (1 + 0.035 * np.sin(TAU * 6.5 * t))
    amp = np.clip(t / 0.04, 0, 1) * np.clip((d - t) / 0.2, 0, 1)
    y = vox(f0, vowel_track(n, [(0, "u"), (0.06, "i"), (d, "i")]), amp, r, 1.9, tilt=1.0, breath=0.15, fmax=9000)
    return fades(y, 0.003, 0.04)


def grunt(r, base=115, d=0.32):
    """the guard's effort grunt 'hnnngh'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, d], [base * 1.1, base * 1.05, base * 0.8]) * (1 + 0.04 * smooth_noise(n, r, 25))
    amp = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    y = vox(f0, vowel_track(n, [(0, "U"), (d, "er")]), amp, r, 0.95, tilt=1.0, breath=0.45, fmax=4500, jitter=0.03)
    return fades(lp(y, 2400), 0.003, 0.03)


def giant_yawn(r, d=1.5):
    """a HUGE yawn rumbling up the tunnel: low voice, sub rumble, tube echoes"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.2 * d, 0.45 * d, 0.8 * d, d], [72, 96, 104, 82, 62])
    amp = np.interp(t, [0, 0.12 * d, 0.5 * d, 0.85 * d, d], [0, 0.8, 1.0, 0.6, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.3 * d, "A"), (0.65 * d, "o"), (d, "u")]), amp, r, 0.78, tilt=1.1, breath=0.6, fmax=3200)
    y += np.sin(phase(f0 * 0.5)) * amp * 0.5
    y += lp(colored(n, r, 1.5), 300) * amp * 0.4
    y = lp(y, 2600)
    y = y + _delay(y, 0.055, 0.45) + _delay(y, 0.11, 0.25) + _delay(y, 0.17, 0.12)
    return fades(y, 0.02, 0.1)


def gulp(r, big=1.0):
    """cartoon swallow: throat click, a deep 'GLUNK' glide down, a small after-gluk"""
    d = 0.5; n = ns(d); t = np.arange(n) / SR
    y = reson(r.standard_normal(n), 900 / big, 8) * np.exp(-t / 0.004) * 1.5
    g1 = bloop(420 / big, 95 / big, 0.3, 1.0, 0.07, 0.3)
    y[:len(g1)] += g1
    g2 = bloop(300 / big, 150 / big, 0.15, 0.45, 0.03, 0.2); k = ns(0.17); y[k:k + len(g2)] += g2
    y += np.sin(phase(np.geomspace(110, 45, n) / big)) * np.exp(-t / 0.08) * 0.6
    return fades(nrm(lp(y, 3000)), 0.0005, 0.05)


def rubber_snap(r):
    """the tunnel mouth springing open: sharp crack, rubbery twang, deep 'thwop'"""
    d = 0.9; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    crack = hp(nz, 1800, 2) * np.exp(-t / 0.0015) * 1.6
    twang = np.sin(phase(175 * (1 + 0.5 * np.exp(-t / 0.01)) * (1 + 0.06 * np.exp(-t / 0.15) * np.sin(TAU * 21 * t)))) * np.exp(-t / 0.13)
    twang += 0.4 * np.sin(phase(352 * (1 + 0.5 * np.exp(-t / 0.01)))) * np.exp(-t / 0.06)
    thwop = np.sin(phase(np.geomspace(280, 55, n))) * np.exp(-t / 0.07) * 1.3
    body = resbank(nz * np.exp(-t / 0.012), [(330, 5, 1.0), (790, 7, 0.6), (1550, 9, 0.3)]) * 0.8
    y = crack + twang * 0.8 + thwop + body
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.1)


def boing(r, f0=150, d=1.0):
    """cartoon spring BOING (doyoyoing)"""
    n = ns(d); t = np.arange(n) / SR
    f = f0 * (1 + 0.32 * np.exp(-t / 0.32) * np.sin(TAU * 11 * t)) * (1 + 0.18 * np.exp(-t / 0.04))
    ph = phase(f)
    y = np.sin(ph) + 0.55 * np.sin(2 * ph + 0.3) + 0.35 * np.sin(3 * ph + 0.9) + 0.2 * np.sin(4 * ph + 1.4) + 0.1 * np.sin(6 * ph)
    y = peq(y, 900, 6, 1.2)
    env = np.exp(-t / 0.33) * (1 - np.exp(-t / 0.002))
    y = y * env + hp(r.standard_normal(n), 2500) * np.exp(-t / 0.003) * 0.3
    return fades(np.tanh(1.2 * nrm(y)), 0.0005, 0.1)


RUBBER = [(520, 10, 1.0), (1080, 12, 0.6), (1900, 14, 0.35), (3100, 16, 0.2)]


def balloon_stretch(dur, r):
    """rubber membrane stretching tighter: rubbery stick-slip creak rising in rate + squeaks rising in pitch"""
    n = ns(dur)
    y = creak(dur, r, 28, 190, RUBBER, [(0, 0.15), (0.5, 0.55), (0.92, 1.0), (1.0, 0.0)], rough=0.18, noise=0.02, scale=1.0)
    y = nrm(y)
    tm = 0.1
    while tm < dur - 0.2:
        u = tm / dur
        sq = squeak(r, 500 + 900 * u, 620 + 1100 * u, 0.16, 0.35 + 0.4 * u, wob=40)
        k = ns(tm); y[k:k + len(sq)] += sq[: n - k]
        tm += 0.32 - 0.18 * u
    return fades(y, 0.01, 0.03)


def whirr(dur, r, f0=90, f1=460):
    """altimeter mechanism winding up: geared motor buzz rising in pitch"""
    n = ns(dur); t = np.arange(n) / SR; u = t / dur
    f = f0 * (f1 / f0) ** (u ** 1.3) * (1 + 0.004 * smooth_noise(n, r, 6))
    ph = phase(f)
    y = sum(np.sin(k * ph + 0.5 * k) / k ** 0.9 for k in range(1, 18))
    y = bp(y, 300, 6000, 1) * (0.7 + 0.3 * np.abs(np.sin(phase(f / 6))))
    env = np.interp(u, [0, 0.08, 0.85, 1.0], [0, 0.7, 1.0, 0])
    return fades(y * env, 0.02, 0.05)


def honk(r, f=420, d=0.28):
    """rubber bulb horn 'HONK' (nose pinch)"""
    n = ns(d); t = np.arange(n) / SR
    ph = phase(f * (1 + 0.04 * np.exp(-t / 0.03)) * (1 - 0.04 * t / d))
    y = np.tanh(4 * np.sin(ph)) + 0.5 * np.tanh(3 * np.sin(2 * ph + 0.4))
    y = peq(bp(y, 380, 4500, 1), 1250, 8, 1.3)
    env = np.clip(t / 0.012, 0, 1) * np.clip((d - t) / 0.06, 0, 1) * (0.8 + 0.2 * np.sin(np.pi * t / d))
    return fades(nrm(y) * env, 0.002, 0.02)


def splort(r, d=0.55):
    """comic wet 'SPLORT!' (blob shooting out of an ear): fluttering squelch with a formant sweep + bloop + bubbles"""
    n = ns(d); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.01, 0.12, 0.3, d], [0, 1.0, 0.8, 0.25, 0])
    imp = stick_slip(d, np.linspace(42, 85, 64), r, 0.15, env)
    sq = resbank(imp, [(420, 4, 1.0), (950, 5, 0.7), (1900, 6, 0.4)])
    nz = r.standard_normal(n)
    sw = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (500 + 1600 * np.clip(T[None, :] / 0.25, 0, 1))) / 0.45) ** 2), 512, 128)
    sw *= env * 0.5
    y = nrm(sq) + sw / (np.abs(sw).max() + 1e-9) * 0.6
    b = bloop(650, 220, 0.25, 0.6, 0.06, 0.25); y[:len(b)] += b
    y += bubbles(d, r, 70, 400, 2000, (0.006, 0.02), np.exp(-t / 0.2)) * 0.35
    return fades(np.tanh(1.3 * nrm(y)), 0.001, 0.06)


def splat(r):
    """comic SPLAT on paper: thump + wet slap + squish + droplets"""
    d = 0.9; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    th = np.sin(phase(np.geomspace(150, 48, n))) * np.exp(-t / 0.06) * 1.2
    slap = bp(nz, 300, 6500, 1) * np.exp(-t / 0.018) * 1.3
    squish = reson(lp(nz, 2000), 700, 3) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.01)) * 1.0
    drops = bubbles(d, r, 260 * np.exp(-t / 0.18) + 2, 900, 3800, (0.004, 0.012), np.exp(-t / 0.3), rise=(10, 30)) * 0.5
    y = th + slap + squish + drops
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.1)


def candle_bed(dur, r):
    """candle room: soft flame flutter, sparse wick crackles (stereo)"""
    n = ns(dur); out = np.zeros((2, n))
    for ch in range(2):
        fl = lp(colored(n, r, 1.2), 450, 2) * (0.6 + 0.4 * smooth_noise(n, r, 1.5)) * 0.35
        cr = crackle(r, dur, 5, (1200, 5000), None, 0.25)
        out[ch] = fl + cr[:n]
    return out


def snuff(r, d=0.3):
    """candle snuffed: 'fff' breath + tiny wick sizzle"""
    n = ns(d); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.02, 0.1, d], [0, 1, 0.5, 0])
    y = peq(bp(r.standard_normal(n), 900, 7000, 2), 2800, 5, 1.0) * env
    y += crackle(r, d, 80, (3000, 8000), [(0, 0), (0.3, 1), (1, 0)], 0.2)[:n]
    return fades(y, 0.004, 0.03)


def flump(r):
    """soft wig landing back on: cloth/fluff thud"""
    d = 0.3; t = tt(d)
    y = lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.035) + np.sin(phase(np.geomspace(120, 70, len(t)))) * np.exp(-t / 0.05) * 0.6
    y += bp(r.standard_normal(len(t)), 800, 4000, 1) * np.exp(-t / 0.03) * 0.25
    return fades(nrm(y), 0.001, 0.04)


def powder_puff(r):
    """puff of wig powder: soft 'poof' + bright airy spray"""
    d = 0.7; n = ns(d); t = np.arange(n) / SR
    y = whoosh(d, r, 0.03, 2500, 7500, width=0.8, tail=0.18, air=0.6)
    y = nrm(y) * 0.7 + np.sin(phase(np.geomspace(160, 70, n))) * np.exp(-t / 0.04) * 0.5 + lp(r.standard_normal(n), 400) * np.exp(-t / 0.02) * 0.4
    return fades(y, 0.001, 0.1)


def bubble_wrap(r, count=7, spread=0.14):
    """a little burst of bubble-wrap snaps"""
    d = spread + 0.06; n = ns(d); y = np.zeros(n)
    for i, tm in enumerate([0.0] + sorted(r.uniform(0.01, spread, count - 1))):
        L = ns(0.04); tl = np.arange(L) / SR
        c = hp(r.standard_normal(L), 1500, 2) * np.exp(-tl / 0.0008) + reson(r.standard_normal(L), r.uniform(1800, 3200), 6) * np.exp(-tl / 0.003)
        k = ns(tm); y[k:k + L] += c[: n - k] * (1.0 if i == 0 else r.uniform(0.4, 0.9))
    return fades(nrm(y), 0.0003, 0.02)


def scrape(r, d=0.4):
    """plastic pudding cup slid across a tray"""
    n = ns(d)
    env = [(0, 0), (0.1, 1), (0.8, 0.8), (1, 0)]
    y = creak(d, r, 260, 300, [(1400, 15, 1.0), (2600, 18, 0.6), (4100, 20, 0.4)], env, rough=0.3, noise=0.15)
    return fades(nrm(y), 0.005, 0.04)


def trolley(dur, r):
    """drinks trolley rolling past: wheel rumble + bottle/can clinks"""
    n = ns(dur); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.3, dur - 0.4, dur], [0, 1, 1, 0])
    rum = lp(colored(n, r, 1.5), 300) * (0.7 + 0.3 * np.abs(np.sin(TAU * 4.3 * t))) * env
    cl = rattle(dur, r, 14, env, heavy=False) * 0.6
    return fades(rum * 0.5 + cl, 0.02, 0.05)


# ================================================================ "Tiny Bomb" (onion short): kitchen, cell, eye, garden, horror
def kettle(dur, r):
    """kettle simmering on the hob: soft hiss + low rolling bubbles, slow breathing level"""
    n = ns(dur); t = np.arange(n) / SR
    lvl = 0.75 + 0.25 * smooth_noise(n, r, 0.4)
    hiss = bp(colored(n, r, 0.4), 2500, 7000, 1) * 0.12 * lvl
    bub = bubbles(dur, r, 28, 180, 900, (0.01, 0.04), rise=(2, 6)) * 0.5
    rum = lp(colored(n, r, 1.5), 250) * 0.25
    return fades(hiss + lp(bub, 2500) + rum, 0.3, 0.3)


def fridge_hum(dur, r):
    """fridge compressor hum (mains harmonics + soft fan noise)"""
    n = ns(dur); t = np.arange(n) / SR
    ph = phase(np.full(n, 50.0) * (1 + 0.001 * smooth_noise(n, r, 0.3)))
    y = sum(np.sin(k * ph + k) / k ** 1.2 for k in range(1, 9)) * 0.15
    y += lp(colored(n, r, 1.0), 600) * 0.25
    return fades(y, 0.2, 0.2)


def clock_tick(r, tock=False, g=1.0):
    """wall clock escapement: 'tick' (bright) / 'tock' (darker)"""
    f = 1500 if tock else 2100
    d = 0.08; t = tt(d)
    y = modal(d, [(f, 1.0, 0.008), (f * 2.3, 0.6, 0.004), (f * 3.9, 0.3, 0.002)], r)
    y += hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0007) * 0.8
    return fades(nrm(y) * g, 0.0002, 0.02)


def timer_tick(r, g=1.0):
    """tomato kitchen timer ratchet: dry plastic+spring click"""
    d = 0.06; t = tt(d)
    y = modal(d, [(3300, 1.0, 0.005), (5200, 0.6, 0.003), (900, 0.4, 0.006)], r)
    y += bp(r.standard_normal(len(t)), 2000, 9000, 1) * np.exp(-t / 0.0012)
    return fades(nrm(y) * g, 0.0002, 0.01)


def match_strike(r):
    """match: rasp across the box, then the flare 'fwoomp'"""
    d = 0.9; n = ns(d); t = np.arange(n) / SR
    rasp = bp(r.standard_normal(n), 1500, 8000, 2) * np.clip(t / 0.01, 0, 1) * (t < 0.14) * (0.6 + 0.4 * (np.sin(TAU * 90 * t) > 0))
    flare_env = np.clip((t - 0.12) / 0.03, 0, 1) * np.exp(-np.maximum(t - 0.15, 0) / 0.25)
    flare = lp(colored(n, r, 0.8), 2500) * flare_env * 0.9
    y = rasp * 0.8 + flare + crackle(r, d, 40, (2000, 7000), [(0, 0), (0.15, 1), (1, 0)], 0.4)[:n]
    return fades(y, 0.001, 0.1)


def fuse_fizz(dur, r):
    """cartoon bomb fuse: bright sputtering hiss with dense crackle, slightly flickering"""
    n = ns(dur); t = np.arange(n) / SR
    fl = 0.7 + 0.3 * np.abs(smooth_noise(n, r, 14))
    hiss = peq(bp(colored(n, r, 0.2), 2500, 11000, 2), 5500, 6, 1.5) * fl * 0.35
    cr = crackle(r, dur, 140, (2500, 9000), None, 0.8)[:n]
    return fades(hiss + cr, 0.02, 0.15)


def knock(r, g=1.0):
    """knuckle on a thin wall: woody low thock"""
    d = 0.25; t = tt(d)
    y = modal(d, [(170, 1.0, 0.05), (410, 0.7, 0.03), (780, 0.4, 0.015), (1500, 0.2, 0.008)], r)
    y += lp(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.004) * 0.6
    return fades(nrm(y) * g, 0.0003, 0.03)


def sigh(r, base=180, d=0.9):
    """a long sad sitcom sigh 'haaaahh'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.15 * d, d], [base * 1.3, base * 1.2, base * 0.8])
    amp = np.interp(t, [0, 0.12 * d, 0.6 * d, d], [0, 0.8, 0.5, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.5 * d, "A"), (d, "er")]), amp, r, 1.0, tilt=1.3, breath=1.4, fmax=5000)
    return fades(lp(y, 4000), 0.01, 0.06)


def shhnk(r):
    """the giant blade: a swift metallic scrape up into a ringing blade 'SHHNK!' + deep chop thud"""
    d = 1.6; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    sc_env = np.clip(t / 0.03, 0, 1) * np.exp(-t / 0.09)
    scrape = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (2500 + 5000 * np.clip(T[None, :] / 0.12, 0, 1))) / 0.35) ** 2), 512, 128) * sc_env
    ring = modal(d, [(2380, 0.7, 0.5), (3710, 0.5, 0.35), (5930, 0.35, 0.2), (8150, 0.2, 0.1), (1210, 0.3, 0.6)], r)
    ring *= np.clip((t - 0.02) / 0.01, 0, 1) * (1 + 0.15 * np.sin(TAU * 7 * t))
    thud = np.sin(phase(np.geomspace(120, 38, n))) * np.exp(-t / 0.18) * 1.5 + lp(nz, 300) * np.exp(-t / 0.03) * 0.8
    y = nrm(scrape) * 0.9 + nrm(ring) * 0.5 + thud * 0.9
    return fades(np.tanh(1.3 * nrm(y)), 0.001, 0.15)


def rubble(r, d=1.2):
    """masonry crumbling: chunky thuds, gravel rattle, dust hiss"""
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    tm = 0.0
    while tm < d - 0.15:
        u = tm / d
        c = thump(r, r.uniform(160, 260), r.uniform(50, 80), r.uniform(0.3, 1.0) * (1 - 0.6 * u), 0.15, 0.03)
        if r.uniform() < 0.5: _place_mono(c, woodblock(r, r.uniform(500, 1100), r.uniform(0.1, 0.4), 0.1), 0.0)
        _place_mono(y, c, tm); tm += r.exponential(0.05 + 0.1 * u)
    y += rattle(d, r, 60, np.exp(-t / (d * 0.5)), heavy=True) * 0.4
    y += bp(colored(n, r, 0.5), 600, 6000, 1) * np.exp(-t / (d * 0.6)) * 0.2
    return fades(y, 0.001, 0.15)


def chem_fizz(r, d=1.2):
    """chemical reaction: fizzing alka-seltzer hiss + bright bubbling"""
    n = ns(d); t = np.arange(n) / SR
    e = np.clip(t / 0.02, 0, 1) * np.exp(-t / (d * 0.45))
    hiss = bp(colored(n, r, 0.3), 2000, 10000, 1) * e * 0.4
    bub = bubbles(d, r, 600 * e + 5, 700, 4000, (0.003, 0.012), e, rise=(6, 20))
    return fades(hiss + bub, 0.002, 0.1)


def big_boom(r):
    """huge CARTOON explosion: punchy kick-thump, a big bassy 'BOOM' body, a bright pop, a falling roar, crackle debris"""
    d = 3.2; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    kick = np.sin(phase(np.geomspace(160, 34, n))) * np.exp(-t / 0.45) * (1 - np.exp(-t / 0.002)) * 1.6
    sub = np.sin(phase(np.geomspace(60, 28, n))) * np.exp(-t / 0.9) * np.clip(t / 0.02, 0, 1) * 1.0
    pop = bp(nz, 200, 6000, 2) * np.exp(-t / 0.02) * 1.6
    roar = shape(colored(n, r, 0.6), lambda T, Fq: (1 + (Fq[:, None] / (300 + 3500 * np.exp(-T[None, :] / 0.35))) ** 4) ** -0.5, 2048, 256)
    roar = roar / (np.abs(roar).max() + 1e-9) * np.clip(t / 0.01, 0, 1) * (0.55 * np.exp(-t / 0.35) + 0.45 * np.exp(-t / 1.2)) * 1.4
    deb = crackle(r, 2.2, 90, (1200, 6000), [(0, 0.2), (0.1, 1.0), (1, 0)], 0.5)
    y = kick + sub + pop + roar
    y[ns(0.06):ns(0.06) + len(deb)] += deb
    return fades(np.tanh(1.8 * nrm(y)), 0.0003, 0.6)


def hehe(r, base=520):
    """sneaky little gas-cloud snicker: 'heh-heh-heh'"""
    d = 0.62; n = ns(d); t = np.arange(n) / SR
    amp = np.zeros(n)
    for k in range(3):
        a0 = 0.03 + 0.19 * k
        amp += np.exp(-0.5 * ((t - a0 - 0.05) / 0.035) ** 2) * (1 - 0.15 * k)
    f0 = base * (1.12 - 0.15 * t / d) * (1 + 0.03 * np.sin(TAU * 8 * t))
    y = vox(f0, vowel_track(n, [(0, "E"), (d, "e")]), amp, r, 1.5, tilt=1.1, breath=0.7, fmax=8000)
    return fades(y, 0.003, 0.03)


def boink(r, f0=380, g=1.0):
    """two-finger eye poke: rubbery 'boink'"""
    d = 0.3; n = ns(d); t = np.arange(n) / SR
    f = f0 * (1 + 1.2 * (1 - np.exp(-t / 0.03))) * (1 + 0.08 * np.exp(-t / 0.1) * np.sin(TAU * 26 * t))
    ph = phase(f)
    y = (np.sin(ph) + 0.4 * np.sin(2 * ph + 0.4) + 0.15 * np.sin(3 * ph)) * np.exp(-t / 0.09) * (1 - np.exp(-t / 0.002))
    y += lp(r.standard_normal(n), 900) * np.exp(-t / 0.006) * 0.4
    return fades(nrm(y) * g, 0.0005, 0.04)


def ow(r, base=420, d=0.42):
    """BEAN's high squeal 'OW!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.04, 0.15, d], [base, base * 1.5, base * 1.55, base * 1.05]) * (1 + 0.03 * np.sin(TAU * 9 * t))
    amp = np.interp(t, [0, 0.02, 0.2, d], [0, 1, 0.85, 0])
    y = vox(f0, vowel_track(n, [(0, "A"), (0.12, "a"), (0.25, "o"), (d, "u")]), amp, r, 1.25, tilt=1.0, breath=0.18, fmax=8000)
    return fades(y, 0.002, 0.04)


def zap(r, d=0.35):
    """electric ZAP: buzzing arc (gated saw + FM noise), crackle, sharp onset"""
    n = ns(d); t = np.arange(n) / SR
    f = 110 * (1 + 0.3 * smooth_noise(n, r, 40))
    ph = phase(f)
    saw = sum(np.sin(k * ph) / k for k in range(1, 40))
    gate = (smooth_noise(n, r, 60) > -0.3).astype(float); gate = lp(gate, 400, 1)
    y = hp(saw, 300) * gate * 0.6 + hp(r.standard_normal(n), 2500) * gate * 0.5
    y += crackle(r, d, 400, (2000, 9000), None, 0.9)[:n]
    env = np.clip(t / 0.003, 0, 1) * np.exp(-t / (d * 0.45))
    return fades(np.tanh(2.0 * nrm(y * env)), 0.0005, 0.04)


def yelp(r, base=700, d=0.22):
    """tiny nerve-guy yelp 'yip!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.04, d], [base, base * 1.7, base * 1.3])
    amp = np.interp(t, [0, 0.015, 0.1, d], [0, 1, 0.8, 0])
    y = vox(f0, vowel_track(n, [(0, "i"), (0.08, "e"), (d, "ae")]), amp, r, 1.9, tilt=1.0, breath=0.2, fmax=9000)
    return fades(y, 0.002, 0.03)


def alarm_bell(dur, r, f=1850):
    """electric alarm bell: clapper hammering a gong at ~19 Hz"""
    n = ns(dur); t = np.arange(n) / SR
    ex = np.zeros(n)
    for k in np.arange(0, dur - 0.01, 1 / 19.0):
        ex[ns(k)] = r.uniform(0.7, 1.0)
    modes = [(f, 1.0, 0.25), (f * 2.32, 0.6, 0.12), (f * 3.9, 0.35, 0.06), (f * 0.62, 0.25, 0.3)]
    y = np.zeros(n)
    for fm, a, tau in modes:
        b, aa = signal.iirpeak(fm / (SR / 2), fm / (1 / (np.pi * tau)) if tau else 30)
        y += a * signal.lfilter(b, aa, ex)
    env = np.clip(t / 0.01, 0, 1) * np.clip((dur - t) / 0.08, 0, 1)
    return fades(nrm(y) * env, 0.002, 0.05)


def klaxon(r, d=0.9):
    """submarine-style 'AH-OOO-GA' klaxon: buzzy saw glide with a horn formant"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.1, 0.5, 0.7, d], [260, 300, 520, 540, 500])
    ph = phase(f)
    y = sum(np.sin(k * ph + k) / k ** 0.8 for k in range(1, 30))
    y = peq(bp(y, 250, 6000, 1), 1400, 9, 1.2)
    y = np.tanh(2.5 * nrm(y))
    env = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return fades(y * env, 0.003, 0.03)


def slam(r):
    """big red button SLAM: palm thump + plastic clack + panel rattle"""
    d = 0.6; n = ns(d); t = np.arange(n) / SR
    y = thump(r, 180, 45, 1.2, d, 0.12) + modal(d, [(1250, 0.6, 0.02), (2900, 0.4, 0.01), (640, 0.5, 0.04)], r)
    _place_mono(y, rattle(0.4, r, 50, np.exp(-np.linspace(0, 1, ns(0.4)) * 4), heavy=False) * 0.3, 0.005)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.06)


def scurry(dur, r, rate=14, f=(900, 1700), g=1.0):
    """cartoon scramble: fast tiny footsteps (pitter-patter)"""
    n = ns(dur); y = np.zeros(n); tm = 0.0
    while tm < dur - 0.06:
        s = woodblock(r, r.uniform(*f), r.uniform(0.3, 0.8), 0.05)
        _place_mono(y, s, tm); tm += r.uniform(0.6, 1.4) / rate
    env = np.clip(np.arange(n) / SR / 0.05, 0, 1) * np.clip((dur - np.arange(n) / SR) / 0.1, 0, 1)
    return fades(y * env * g, 0.002, 0.03)


def water_roar(dur, r):
    """sprinklers + fire hoses blasting (stereo): broad hiss, jet roar, splatter"""
    n = ns(dur); out = np.zeros((2, n)); t = np.arange(n) / SR
    for ch in range(2):
        jet = bp(colored(n, r, 0.6), 400, 9000, 1) * (0.8 + 0.2 * smooth_noise(n, r, 3))
        rum = lp(colored(n, r, 1.5), 250) * 0.6
        spl = bubbles(dur, r, 200, 600, 4000, (0.003, 0.012), rise=(6, 20)) * 0.6
        out[ch] = jet * 0.5 + rum + spl
    return fades(out, 0.03, 0.2)


def duck_squeak(r):
    """rubber duck 'squee-eek'"""
    y = np.concatenate([squeak(r, 1100, 1500, 0.12, 0.6, 45), np.zeros(ns(0.04)), squeak(r, 1450, 1050, 0.16, 0.6, 45)])
    return fades(y, 0.002, 0.02)


def tiny_hey(r, base=620):
    """the washed-away gas cloud's tiny angry 'hey!'"""
    d = 0.32; n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, 0.15, d], [base * 1.2, base * 1.6, base * 1.5, base * 1.0])
    amp = np.interp(t, [0, 0.03, 0.06, 0.2, d], [0, 0.6, 1.0, 0.8, 0])
    y = vox(f0, vowel_track(n, [(0, "E"), (0.08, "e"), (0.18, "ei"), (d, "i")]), amp, r, 1.7, tilt=1.0, breath=0.3, fmax=9000)
    y[:ns(0.04)] += bp(r.standard_normal(ns(0.04)), 1500, 6000, 1) * np.exp(-tt(0.04) / 0.012) * 0.5
    return fades(y, 0.002, 0.03)


def owl(r, base=390):
    """tawny owl 'hoo... hoo-hoo-hoooo'"""
    d = 2.2; n = ns(d); y = np.zeros(n)
    for t0, L, a in [(0.0, 0.45, 1.0), (0.85, 0.16, 0.6), (1.06, 0.16, 0.6), (1.28, 0.8, 0.9)]:
        m = ns(L); tl = np.arange(m) / SR
        f = base * (1 + 0.04 * np.sin(np.pi * tl / L)) * (1 + 0.01 * np.sin(TAU * 18 * tl))
        h = (np.sin(phase(f)) + 0.08 * np.sin(2 * phase(f))) * np.sin(np.pi * tl / L) ** 1.2 * a
        h += bp(r.standard_normal(m), 300, 1500, 1) * np.sin(np.pi * tl / L) * 0.06
        _place_mono(y, h, t0)
    return fades(lp(y, 2000), 0.01, 0.05)


def drip(r, f0=900):
    """single water drop: 'plip' + two soft ripple bloops"""
    y = np.zeros(ns(0.7))
    _place_mono(y, bloop(f0, f0 * 2.2, 0.12, 1.0, 0.03, 0.05), 0.0)
    _place_mono(y, bloop(f0 * 0.6, f0 * 0.9, 0.2, 0.25, 0.06, 0.0), 0.12)
    _place_mono(y, bloop(f0 * 0.5, f0 * 0.7, 0.25, 0.15, 0.08, 0.0), 0.3)
    return fades(y, 0.001, 0.05)


def clank(r, f=620, g=1.0):
    """little helmet clank"""
    d = 0.5; t = tt(d)
    y = modal(d, [(f, 1.0, 0.12), (f * 2.41, 0.7, 0.07), (f * 3.93, 0.45, 0.04), (f * 5.6, 0.3, 0.02)], r)
    y += hp(r.standard_normal(len(t)), 2000) * np.exp(-t / 0.002) * 0.5
    return fades(nrm(y) * g, 0.0003, 0.05)


def sniff(r, g=1.0):
    """quick sniff (nasal inhale)"""
    d = 0.13; n = ns(d); t = np.arange(n) / SR
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.3
    y = peq(bp(r.standard_normal(n), 1200, 7000, 2), 3500, 6, 1.5) * env
    return fades(nrm(y) * g, 0.003, 0.02)


def chomp(r):
    """rabbit CHOMP: teeth clack + crunchy bite + juicy squelch"""
    d = 0.7; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    clack = modal(d, [(2200, 0.8, 0.012), (3600, 0.5, 0.006)], r) + hp(nz, 3000) * np.exp(-t / 0.001) * 0.8
    crunch = crackle(r, 0.35, 450, (1200, 7000), [(0, 1), (0.4, 0.7), (1, 0)], 1.0)
    body = np.sin(phase(np.geomspace(220, 70, n))) * np.exp(-t / 0.06) * 0.9
    sq = reson(lp(nz, 2500), 800, 3) * np.exp(-t / 0.08) * (1 - np.exp(-t / 0.01)) * 0.5
    y = clack + body + sq; y[:len(crunch)] += crunch * 0.9
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.08)


def wail(r, dur=1.6, base=480, sob_rate=0.0):
    """cartoon bawling 'WAAAAH' (with wobbly wail), optional sobbing pulses"""
    n = ns(dur); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.08, 0.3 * dur, 0.7 * dur, dur], [base * 0.9, base * 1.35, base * 1.4, base * 1.2, base * 0.9])
    f0 = f0 * (1 + 0.045 * np.sin(TAU * 7.5 * t))
    amp = np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.25, 0, 1)
    if sob_rate:
        amp *= 0.35 + 0.65 * np.abs(np.sin(np.pi * sob_rate * t)) ** 0.7
    y = vox(f0, vowel_track(n, [(0, "ae"), (0.1, "a"), (0.7 * dur, "a"), (dur, "A")]), amp, r, 1.35, tilt=1.0, breath=0.25, fmax=9000)
    return fades(y, 0.004, 0.05)


def scream_tiny(r, base=900, d=0.8):
    """tiny onion scream 'AAAAH!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, d], [base * 0.9, base * 1.2, base * 1.1]) * (1 + 0.04 * np.sin(TAU * 11 * t + r.uniform(0, 6)))
    amp = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.2, 0, 1)
    y = vox(f0, vowel_track(n, [(0, "ae"), (0.08, "a"), (d, "a")]), amp, r, 1.9, tilt=0.95, breath=0.3, fmax=10000)
    return fades(y, 0.003, 0.04)


def thunder(r, d=3.5):
    """thunder: sharp crack, then a long rolling rumble (stereo)"""
    n = ns(d); t = np.arange(n) / SR; out = np.zeros((2, n))
    for ch in range(2):
        nz = r.standard_normal(n)
        crack = hp(nz, 800, 2) * np.exp(-t / 0.03) * 1.2
        roll = lp(colored(n, r, 1.6), 400) * (0.4 + 0.6 * np.abs(smooth_noise(n, r, 3))) * np.clip(t / 0.08, 0, 1) * np.exp(-t / 1.1) * 2.0
        out[ch] = crack + roll
        cr = crackle(r, 0.45, 300, (800, 5000), [(0, 1), (1, 0)], 0.8)
        out[ch, :len(cr)] += cr
    return fades(out / (np.abs(out).max() + 1e-9), 0.0005, 0.5)


def shing(r):
    """knife glint 'SHING!': fast bright swish into a pure high ring with shimmer"""
    d = 1.4; n = ns(d); t = np.arange(n) / SR
    sw = whoosh(0.18, r, 0.12, 2000, 9000, width=0.6, tail=0.04, air=0.6)
    ring = modal(d, [(4186, 0.8, 0.45), (6272, 0.5, 0.3), (8372, 0.3, 0.18), (2093, 0.25, 0.5)], r) * (1 + 0.3 * np.sin(TAU * 9 * t))
    ring *= np.clip((t - 0.1) / 0.005, 0, 1)
    y = nrm(ring) * 0.8; y[:len(sw)] += nrm(sw) * 0.6
    return fades(y, 0.001, 0.1)


def switch_click(r):
    """light switch CLICK (two quick plastic transients)"""
    d = 0.12; n = ns(d); y = np.zeros(n)
    for t0, f, a in [(0.0, 2600, 1.0), (0.012, 1700, 0.6)]:
        L = ns(0.05); tl = np.arange(L) / SR
        c = modal(0.05, [(f, 1.0, 0.004), (f * 2.2, 0.5, 0.002)], r) + hp(r.standard_normal(L), 2000) * np.exp(-tl / 0.0006)
        _place_mono(y, c * a, t0)
    return fades(nrm(y), 0.0002, 0.02)


def sob(r, dur=2.0, base=300):
    """BEAN sobbing buckets: hiccuping 'hu-hu-hu-HUUUU' cries"""
    n = ns(dur); y = np.zeros(n); tm = 0.0
    while tm < dur - 0.5:
        for k in range(3):
            L = 0.12; m = ns(L); tl = np.arange(m) / SR
            f0 = base * (1.25 - 0.05 * k) * np.ones(m) * (1 + 0.03 * np.sin(TAU * 9 * tl))
            a = np.sin(np.pi * tl / L) ** 1.2
            _place_mono(y, vox(f0, vowel_track(m, [(0, "U"), (L, "u")]), a, r, 1.1, tilt=1.1, breath=0.7, fmax=6000) * 0.7, tm)
            tm += 0.15
        L = 0.75; m = ns(L); tl = np.arange(m) / SR
        f0 = base * np.interp(tl, [0, 0.1, L], [1.3, 1.6, 1.1]) * (1 + 0.05 * np.sin(TAU * 7 * tl))
        a = np.clip(tl / 0.04, 0, 1) * np.clip((L - tl) / 0.25, 0, 1)
        _place_mono(y, vox(f0, vowel_track(m, [(0, "U"), (0.1, "a"), (L, "o")]), a, r, 1.1, tilt=1.05, breath=0.45, fmax=7000), tm)
        tm += L + 0.2
    return fades(y, 0.005, 0.1)


def nose_blow(r, d=0.75):
    """big honking nose-blow into a tissue: noisy trumpet blat"""
    n = ns(d); t = np.arange(n) / SR
    f = 210 * (1 + 0.15 * np.sin(np.pi * t / d)) * (1 + 0.03 * smooth_noise(n, r, 20))
    ph = phase(f)
    tone = np.tanh(3 * np.sin(ph)) + 0.4 * np.tanh(2 * np.sin(2 * ph))
    nz = bp(r.standard_normal(n), 400, 5000, 1)
    y = peq(bp(tone * (0.6 + 0.4 * np.abs(smooth_noise(n, r, 25))), 200, 5000, 1), 1000, 6, 1.0) + nz * 0.8
    env = np.interp(t, [0, 0.04, 0.5 * d, d], [0, 1, 0.8, 0])
    return fades(nrm(y) * env, 0.003, 0.05)


def tissue(r):
    """tissue plucked from the box: papery swish"""
    d = 0.25; n = ns(d); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.03, 0.12, d], [0, 1, 0.4, 0])
    y = bp(r.standard_normal(n), 1500, 10000, 1) * env + crackle(r, d, 200, (3000, 9000), [(0, 1), (1, 0)], 0.3)[:n]
    return fades(nrm(y), 0.002, 0.03)


def rain_window(dur, r):
    """soft rain against a window (stereo): fine hiss + sparse drop ticks"""
    n = ns(dur); out = np.zeros((2, n))
    for ch in range(2):
        hiss = bp(colored(n, r, 0.6), 800, 8000, 1) * (0.8 + 0.2 * smooth_noise(n, r, 0.5)) * 0.25
        drops = bubbles(dur, r, 40, 2000, 6000, (0.002, 0.006), rise=(5, 15)) * 0.4
        out[ch] = hiss + drops
    return fades(out, 0.2, 0.2)


def underwater(dur, r):
    """underwater portal: muffled rush + rising bubbles"""
    n = ns(dur); t = np.arange(n) / SR
    rush = lp(colored(n, r, 1.0), 500) * np.sin(np.pi * t / dur) ** 1.2
    bub = bubbles(dur, r, 60 * np.sin(np.pi * t / dur) + 4, 250, 1500, (0.01, 0.04), rise=(3, 10))
    return fades(rush * 0.6 + bub, 0.05, 0.1)


def control_hum(dur, r):
    """retro control room: CRT whine, transformer hum, soft computer blips (stereo)"""
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    for ch in range(2):
        ph = phase(np.full(n, 60.0 + 0.2 * ch))
        hum = sum(np.sin(k * ph + k) / k ** 1.5 for k in range(1, 7)) * 0.2
        hum += lp(colored(n, r, 1.0), 900) * 0.15
        out[ch] = hum + np.sin(TAU * 15625 * 0.5 * t) * 0.004
    tm = 0.3
    while tm < dur - 0.3:
        f = float(r.choice([880, 1175, 1320, 1568, 1760]))
        b = blip(f, f, 0.06, 0.07)
        ch = int(r.integers(2)); k = ns(tm); out[ch, k:k + len(b)] += b[: n - k]
        tm += r.uniform(0.25, 0.7)
    return fades(out, 0.1, 0.1)


# ================================================================ "Off and On Again" (asleep short): room, leg, brain HQ, IT desk
def snore(r, d=1.0, f0=34.0, loud=1.0, whistle_f=0.0):
    """cartoon snore: a rattly soft-palate inhale (stick-slip buzz through throat formants) + optional whistly exhale"""
    n = ns(d); t = np.arange(n) / SR
    k_in = 0.55 if whistle_f else 1.0
    env_in = np.interp(t, [0, 0.15 * d, k_in * d * 0.8, k_in * d], [0, 0.6, 1.0, 0])
    rate = f0 * (1 + 0.15 * np.sin(np.pi * t / d)) * (1 + 0.1 * smooth_noise(n, r, 6))
    imp = stick_slip(d, rate[:: max(1, n // 64)], r, 0.25, env_in)
    y = resbank(imp, [(260, 3, 1.0), (620, 4, 0.7), (1150, 5, 0.35), (2400, 6, 0.12)])
    y = nrm(y) + bp(r.standard_normal(n), 300, 2500, 1) * env_in * 0.25 * loud
    if whistle_f:
        u = np.clip((t - k_in * d) / ((1 - k_in) * d), 0, 1)
        we = np.sin(np.pi * u) ** 1.5 * (t > k_in * d)
        wf = whistle_f * (1 + 0.25 * np.sin(np.pi * u)) * (1 + 0.01 * np.sin(TAU * 7 * t))
        y += 0.5 * np.sin(phase(wf)) * we + bp(r.standard_normal(n), 800, 5000, 1) * we * 0.15
    return fades(lp(y, 5000) * (0.6 + 0.4 * loud), 0.01, 0.05)


def plip(r):
    """snot bubble pop: tiny wet 'plip'"""
    y = np.zeros(ns(0.25))
    _place_mono(y, bloop(700, 1900, 0.08, 1.0, 0.02, 0.05), 0.0)
    t = tt(0.01); _place_mono(y, hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.0008) * 0.6, 0.0)
    _place_mono(y, bubbles(0.15, r, 60, 1500, 4000, (0.002, 0.006), rise=(10, 25)) * 0.3, 0.02)
    return fades(y, 0.0005, 0.03)


def hm(r, base=150, d=0.45):
    """a puzzled closed-mouth 'hm?' (rising)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.12, 0.3, d], [base, base * 0.95, base * 1.35, base * 1.5])
    amp = np.interp(t, [0, 0.03, 0.3, d], [0, 1, 0.9, 0])
    y = vox(f0, vowel_track(n, [(0, "u"), (d, "U")]), amp, r, 1.05, tilt=1.6, breath=0.08, fmax=3000)
    return fades(lp(y, 1100, 2), 0.004, 0.04)


def xray_vwoom(r, d=0.9):
    """sci-fi scanner opening: a rising detuned sine sweep with a fast tremolo, a hum bed and a shimmering top"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 140 * (8 ** np.clip(u / 0.45, 0, 1) ** 1.3)
    y = np.sin(phase(f)) + 0.6 * np.sin(phase(f * 1.007)) + 0.3 * np.sin(phase(f * 2.01))
    y *= 0.7 + 0.3 * np.sin(TAU * (18 + 20 * u) * t)
    y += 0.4 * np.sin(phase(np.full(n, 110.0))) + 0.2 * np.sin(phase(np.full(n, 220.0)))
    y += hp(r.standard_normal(n), 5000) * 0.05 * u
    env = np.interp(u, [0, 0.1, 0.5, 1.0], [0, 0.8, 1.0, 0])
    return fades(y * env, 0.01, 0.08)


def hose_squish(r, d=0.6):
    """a stepped-on garden hose: rubbery creak + squeaky kink + soft squelch"""
    n = ns(d); y = np.zeros(n)
    y += nrm(creak(d, r, 40, 120, RUBBER, [(0, 0), (0.1, 1), (0.6, 0.6), (1, 0)], rough=0.2, noise=0.02)) * 0.6
    _place_mono(y, squeak(r, 1300, 700, 0.22, 0.9, wob=38), 0.05)
    _place_mono(y, squeak(r, 900, 1250, 0.15, 0.6, wob=44), 0.3)
    _place_mono(y, splort(r, 0.35) * 0.35, 0.0)
    return fades(y, 0.002, 0.05)


def zhoom(r, d=0.8, f0=55, f1=220):
    """electric power-up: buzzy mains harmonics sweeping up + a bright whoosh"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.7)
    ph = phase(f)
    y = sum(np.sin(k * ph + k) / k ** 1.1 for k in range(1, 14))
    y = lp(y, 4000) + nrm(whoosh(d, r, d * 0.7, 300, 3500, width=0.8, tail=0.12, air=0.2)) * 0.5
    env = np.interp(u, [0, 0.6, 0.85, 1.0], [0, 0.8, 1.0, 0])
    return fades(y * env, 0.01, 0.05)


def power_down(r, d=0.9, f0=240, f1=35):
    """'wuuuu' power-down: the hum's pitch and brightness fall away"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.8)
    ph = phase(f)
    y = sum(np.sin(k * ph + k) / k ** 1.2 for k in range(1, 12))
    y = shape(y, lambda T, Fq: (1 + (Fq[:, None] / (3000 * np.exp(-3 * np.clip(T[None, :] / d, 0, 1)) + 150)) ** 4) ** -0.5, 1024, 256)
    env = np.interp(u, [0, 0.04, 0.6, 1.0], [0, 1, 0.7, 0])
    return fades(y * env, 0.003, 0.05)


def shop_bell(r):
    """little shop-door bell on a spring: a few bright jingles"""
    y = np.zeros(ns(1.0))
    for i, tm in enumerate([0.0, 0.07, 0.13, 0.22, 0.34]):
        f = [2637, 3136, 2794, 3322, 2960][i]
        b = modal(0.8, [(f, 1.0, 0.25), (f * 2.42, 0.4, 0.1), (f * 3.9, 0.2, 0.05)], r)
        _place_mono(y, b * (1 - 0.15 * i), tm)
    return fades(nrm(y), 0.0005, 0.1)


def hup(r, base=820, d=0.13):
    """tiny messenger 'hup!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.03, d], [base, base * 1.3, base * 1.1])
    amp = np.interp(t, [0, 0.01, 0.07, d], [0, 1, 0.8, 0])
    y = vox(f0, vowel_track(n, [(0, "U"), (d, "u")]), amp, r, 1.85, tilt=1.0, breath=0.3, fmax=9000)
    y[:ns(0.015)] += bp(r.standard_normal(ns(0.015)), 1500, 6000, 1) * 0.4
    return fades(y, 0.002, 0.02)


def skates(dur, r, rate=9.0, g=1.0):
    """roller skates: wheel rumble with a seam-click rhythm + little bearing rattles"""
    n = ns(dur); t = np.arange(n) / SR
    rum = lp(colored(n, r, 1.2), 900) * (0.7 + 0.3 * np.abs(np.sin(np.pi * rate * t)))
    clicks = np.zeros(n)
    for tm in np.arange(0.03, dur - 0.03, 1 / rate):
        _place_mono(clicks, tick(r, float(r.uniform(1800, 3000)), 0.002, 0.7), tm + r.normal(0, 0.004))
    y = rum * 0.6 + clicks + rattle(dur, r, 25, None, heavy=False) * 0.25
    env = np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.1, 0, 1)
    return fades(y * env * g, 0.003, 0.03)


def zing(r, d=0.45, f0=2600, f1=1700):
    """zipline / wire 'zing': a metallic friction whine riding a ringing wire"""
    n = ns(d); t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / d)
    y = np.sin(phase(f)) + 0.4 * np.sin(phase(f * 2.71)) + 0.2 * np.sin(phase(f * 0.5))
    y = y * (0.8 + 0.2 * np.sin(TAU * 37 * t)) + bp(r.standard_normal(n), 2000, 9000, 1) * 0.3
    env = np.clip(t / 0.01, 0, 1) * np.exp(-t / (d * 0.45))
    return fades(y * env, 0.002, 0.05)


def doppler_zing(r, d=1.0):
    """something zooming past: a whine that bends down through the pass + a whoosh"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 1400 * (1 - 0.35 / (1 + np.exp(-(u - 0.5) * 14)))
    y = np.sin(phase(f)) + 0.3 * np.sin(phase(2 * f)) + 0.15 * np.sin(phase(3 * f))
    env = np.exp(-((u - 0.5) / 0.2) ** 2)
    w = nrm(whoosh(d, r, d * 0.5, 500, 4000, width=0.8, tail=d * 0.2, air=0.3))
    return fades(y * env * 0.5 + w * 0.8, 0.005, 0.05)


def rumble(dur, r, rise=True):
    """huge shadow: deep sub rumble swelling (stereo-safe mono)"""
    n = ns(dur); t = np.arange(n) / SR; u = t / dur
    y = lp(colored(n, r, 2.0), 120, 2) * (0.6 + 0.4 * smooth_noise(n, r, 4))
    y += np.sin(phase(38 + 8 * u)) * 0.4
    env = u ** 1.5 if rise else np.ones(n)
    return fades(y * env, 0.05, 0.08)


def giant_squish(r):
    """the giant butt lands: huge rubbery THUMP + squelch + squeaky hose kink + dust + trestle rattle"""
    d = 2.0; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    sub = np.sin(phase(np.geomspace(90, 28, n))) * np.exp(-t / 0.35) * (1 - np.exp(-t / 0.003)) * 1.6
    body = lp(nz, 250) * np.exp(-t / 0.05) * 1.0
    sq = splort(r, 0.6); fl = np.zeros(n); _place_mono(fl, sq, 0.0)
    kink = np.zeros(n); _place_mono(kink, squeak(r, 900, 280, 0.35, 1.0, wob=26), 0.04)
    _place_mono(kink, squeak(r, 500, 700, 0.18, 0.6, wob=33), 0.4)
    dust = np.zeros(n); _place_mono(dust, powder_puff(r), 0.05)
    rat = np.zeros(n); _place_mono(rat, rattle(0.8, r, 45, np.exp(-np.linspace(0, 4, ns(0.8))), heavy=True), 0.03)
    wob = np.zeros(n); _place_mono(wob, creak(0.7, r, 30, 18, WOOD, [(0, 1), (0.5, 0.5), (1, 0)], rough=0.2), 0.08)
    y = sub + body + fl * 0.7 + kink * 0.45 + dust * 0.3 + rat * 0.3 + nrm(wob) * 0.25
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.3)


def car_horn(r, f=520, d=0.22, two=True):
    """tiny toy-car horn 'meep' (two-tone)"""
    n = ns(d); t = np.arange(n) / SR
    y = np.zeros(n)
    for ff in ([f, f * 1.26] if two else [f]):
        ph = phase(np.full(n, ff) * (1 + 0.01 * np.sin(TAU * 30 * t)))
        y += np.tanh(3 * np.sin(ph)) + 0.4 * np.tanh(2 * np.sin(2 * ph))
    y = peq(bp(y, 400, 6000, 1), 1800, 6, 1.4)
    env = np.clip(t / 0.01, 0, 1) * np.clip((d - t) / 0.03, 0, 1)
    return fades(nrm(y) * env, 0.002, 0.01)


def grumble(dur, r, base=420):
    """tiny grumpy mutters (sped-up babble, lots of 'er'/'U')"""
    y = babble(dur, r, base, 1.6, rate=7.5, active=0.85, fmax=6000)
    return fades(lp(y, 4000), 0.02, 0.05)


def office_hum(dur, r):
    """stale office: fluorescent tube buzz (120 Hz family) + air vent hiss (stereo)"""
    n = ns(dur); out = np.zeros((2, n))
    for ch in range(2):
        ph = phase(np.full(n, 120.0 + 0.15 * ch))
        b = sum(np.sin(k * ph + k * 1.3) / k ** 1.4 for k in range(1, 12)) * 0.12
        out[ch] = b * (0.9 + 0.1 * smooth_noise(n, r, 0.5)) + lp(colored(n, r, 1.0), 1400) * 0.2
    return fades(out, 0.1, 0.1)


def dial_tone(dur, r):
    """a dead-line dial tone through a telephone earpiece (350 + 440 Hz)"""
    t = tt(dur)
    y = np.sin(TAU * 350 * t) + np.sin(TAU * 440 * t)
    y = bp(np.tanh(1.3 * y), 300, 3400, 2)
    return fades(y, 0.02, 0.05)


def hello(r, base=230, d=0.5):
    """an operator's 'hello?' (rising question)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.12, 0.2, d * 0.7, d], [base, base * 1.05, base * 0.95, base * 1.25, base * 1.45])
    amp = np.interp(t, [0, 0.03, 0.12, 0.16, 0.22, d * 0.8, d], [0, 0.6, 0.9, 0.5, 0.95, 0.8, 0])
    y = vox(f0, vowel_track(n, [(0, "E"), (0.14, "e"), (0.2, "o"), (d * 0.7, "o"), (d, "u")]), amp, r, 1.15, tilt=1.15, breath=0.18, fmax=6000)
    y[:ns(0.05)] += bp(r.standard_normal(ns(0.05)), 800, 5000, 1) * np.linspace(0.6, 0, ns(0.05)) * 0.6
    return fades(bp(y, 300, 3800, 1), 0.003, 0.03)


def tumbleweed(dur, r):
    """a dry tumbleweed bouncing past: brushy rolling scrapes, twig crackle, little bounces"""
    n = ns(dur); t = np.arange(n) / SR; y = np.zeros(n)
    rot = 3.2
    roll = bp(colored(n, r, 0.4), 900, 7000, 1) * (0.35 + 0.65 * np.abs(np.sin(np.pi * rot * t)) ** 3)
    y += roll * 0.5
    y += crackle(r, dur, 50, (1800, 7000), None, 0.6)[:n]
    for tm in np.arange(0.2, dur - 0.2, 0.55):
        _place_mono(y, flap(r, 0.1, 0.9, 400, 3000), tm + r.uniform(-0.05, 0.05))
    env = np.clip(t / 0.3, 0, 1) * np.clip((dur - t) / 0.4, 0, 1)
    return fades(y * env, 0.01, 0.05)


def western_wind(dur, r):
    """lonely western wind: a hollow whistling howl (resonant noise with a slowly wandering pitch)"""
    n = ns(dur); t = np.arange(n) / SR
    fc = 520 * 2 ** (0.5 * smooth_noise(n, r, 0.6))
    nz = colored(n, r, 0.8)
    y = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.09) ** 2), 2048, 256)
    y = nrm(y) + lp(colored(n, r, 1.5), 500) * 0.3
    env = np.interp(t, [0, 0.5, dur * 0.6, dur], [0, 1, 0.8, 0])
    return fades(y * env, 0.05, 0.1)


def cricket(dur, r, f=4400, every=0.9):
    """one lonely cricket: chirp-chirp ... chirp-chirp"""
    n = ns(dur); y = np.zeros(n); tm = 0.1
    while tm < dur - 0.2:
        for j in range(3):
            L = ns(0.025); tl = np.arange(L) / SR
            _place_mono(y, np.sin(TAU * f * tl) * np.sin(np.pi * tl / 0.025) ** 2, tm + j * 0.035)
        tm += every * r.uniform(0.9, 1.1)
    return fades(y, 0.002, 0.02)


def chalk(r, d=0.35):
    """chalk squeak on a blackboard: a high stick-slip squeal"""
    y = creak(d, r, 900, 1300, [(2400, 18, 1.0), (3900, 22, 0.6), (5600, 25, 0.3)], [(0, 0), (0.15, 1), (0.8, 0.8), (1, 0)], rough=0.05, noise=0.1)
    return fades(nrm(y), 0.005, 0.03)


def sponge_wipe(r, strokes=3, d=0.24):
    """wet sponge rubbing back and forth: damp swishes + tiny squelches"""
    y = np.zeros(ns(strokes * d + 0.2))
    for i in range(strokes):
        n = ns(d); t = np.arange(n) / SR
        sw = bp(colored(n, r, 0.6), 500, 4500, 1) * np.sin(np.pi * t / d) ** 1.4
        sw += bubbles(d, r, 90, 800, 3000, (0.003, 0.01), np.sin(np.pi * t / d)) * 0.35
        _place_mono(y, sw * (1 - 0.15 * i), i * d)
    return fades(nrm(y), 0.005, 0.05)


def shloop(r, d=0.7):
    """giant suction unstick 'SHLOOP!': a rising wet formant sweep, then a big plunger pop"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    nz = r.standard_normal(n)
    fc = lambda T: 220 * 6 ** np.clip(T / (d * 0.75), 0, 1)
    sw = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.25) ** 2), 512, 128)
    imp = stick_slip(d, np.linspace(35, 90, 64), r, 0.2, np.interp(u, [0, 0.2, 0.75, 0.8, 1], [0, 1, 1, 0, 0]))
    gl = resbank(imp, [(300, 4, 1.0), (700, 5, 0.6), (1500, 6, 0.3)])
    y = nrm(sw) * np.interp(u, [0, 0.2, 0.75, 0.8, 1], [0, 0.8, 1, 0.1, 0]) + nrm(gl) * 0.7
    pop = bloop(180, 900, 0.18, 1.2, 0.05, 0.3); _place_mono(y, pop, d * 0.75)
    _place_mono(y, hp(r.standard_normal(ns(0.01)), 1500) * np.exp(-tt(0.01) / 0.001), d * 0.75)
    return fades(np.tanh(1.3 * nrm(y)), 0.003, 0.05)


def wire_whip(r, d=0.16):
    """a thrashing hose / cable: a fast 'whup' swish with a rubbery slap at the end"""
    y = nrm(whoosh(d, r, d * 0.7, 300, 2500, width=0.7, tail=0.03, air=0.2))
    _place_mono(y, flap(r, 0.05, 0.8, 300, 4000), d * 0.72)
    return fades(y, 0.002, 0.01)


def sparks(dur, r, rate=90, g=1.0):
    """crackling electric sparks: dense bright snaps + little arc buzzes"""
    n = ns(dur); y = crackle(r, dur, rate, (2500, 11000), None, 1.0)[:n]
    tm = r.uniform(0, 0.2)
    while tm < dur - 0.1:
        _place_mono(y, zap(r, r.uniform(0.05, 0.12)) * r.uniform(0.2, 0.5), tm); tm += r.exponential(0.25)
    return fades(y * g, 0.003, 0.03)


def phone_ring(r, d=1.0, f1=440, f2=480, on=0.4, off=0.2):
    """old desk phone bell ring (20 Hz trill), bursts of `on` s"""
    n = ns(d); t = np.arange(n) / SR
    tr = (np.sin(TAU * 20 * t) > 0).astype(float); tr = lp(tr, 300, 1)
    gate = ((t % (on + off)) < on).astype(float); gate = lp(gate, 80, 1)
    bell = modal(d, [(f1 * 2.7, 1.0, 0.05), (f2 * 3.3, 0.7, 0.04)], r)
    y = (np.sin(TAU * f1 * 2 * t) + np.sin(TAU * f2 * 2 * t)) * 0.4 * tr * gate + bell * 0
    y += np.sign(np.sin(TAU * 20 * t)) * 0.0
    return fades(bp(y, 300, 5000, 1), 0.005, 0.02)


def buzzer(r, d=0.35, f=110):
    """switchboard buzzer: square buzz with a little resonance"""
    t = tt(d); ph = phase(np.full(len(t), f))
    y = sum(np.sin(k * ph) / k for k in range(1, 60, 2) if k * f < 9000)
    y = peq(bp(y, 200, 5000, 1), 1100, 6, 1.2)
    env = np.clip(t / 0.005, 0, 1) * np.clip((d - t) / 0.01, 0, 1)
    return fades(nrm(y) * env, 0.002, 0.01)


def tv_static(dur, r):
    """loud TV static: white noise hiss through a small speaker + crackle + a little line whine (stereo)"""
    n = ns(dur); out = np.zeros((2, n)); t = np.arange(n) / SR
    for ch in range(2):
        z = bp(r.standard_normal(n), 250, 11000, 1) * (0.9 + 0.1 * smooth_noise(n, r, 9))
        z += crackle(r, dur, 120, (1500, 9000), None, 0.6)[:n]
        out[ch] = z + 0.02 * np.sin(TAU * 7867 * t)
    return fades(out, 0.01, 0.01)


def bzzzt(r, d=0.75):
    """big electric 'BZZZZT!': a fat mains buzz with arc crackle and a sharp onset"""
    n = ns(d); t = np.arange(n) / SR
    f = 95 * (1 + 0.04 * smooth_noise(n, r, 30))
    ph = phase(f)
    saw = sum(np.sin(k * ph + 0.2 * k) / k for k in range(1, 70) if k * 95 < 12000)
    y = np.tanh(2.5 * nrm(saw) * (0.75 + 0.25 * np.sin(TAU * 13 * t)))
    y += crackle(r, d, 300, (2000, 10000), None, 0.8)[:n] + hp(r.standard_normal(n), 3000) * np.exp(-t / 0.02) * 0.8
    env = np.clip(t / 0.002, 0, 1) * np.interp(t, [0, 0.4 * d, d], [1, 0.8, 0])
    return fades(nrm(y) * env, 0.0003, 0.05)


def eeee(r, base=560, d=0.9):
    """cartoon gritted-teeth pain yelp 'EEEEE!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, 0.4 * d, d], [base * 0.9, base * 1.4, base * 1.5, base * 1.2]) * (1 + 0.04 * np.sin(TAU * 11 * t))
    amp = np.interp(t, [0, 0.02, 0.6 * d, d], [0, 1, 0.85, 0])
    y = vox(f0, vowel_track(n, [(0, "i"), (d, "i")]), amp, r, 1.35, tilt=0.95, breath=0.3, fmax=9000)
    return fades(y, 0.002, 0.05)


def ow_small(r, base=480, d=0.16):
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.03, d], [base, base * 1.3, base * 1.0])
    amp = np.interp(t, [0, 0.015, 0.1, d], [0, 1, 0.7, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.06, "o"), (d, "u")]), amp, r, 1.25, tilt=1.05, breath=0.2, fmax=7000)
    return fades(y, 0.002, 0.02)


def record_scratch(r, src, d=0.45):
    """vinyl record scratch: scrub a source clip back and forth (variable-rate read-out) + needle noise"""
    n = ns(d); t = np.arange(n) / SR
    rate = np.interp(t, [0, 0.06, 0.12, 0.2, 0.28, 0.36, d], [1.0, -2.2, -2.6, 2.8, 1.6, -0.4, 0.0])
    pos = np.cumsum(rate) + len(src) * 0.6
    pos = np.clip(pos, 0, len(src) - 2)
    i = pos.astype(int); fr = pos - i
    y = src[i] * (1 - fr) + src[i + 1] * fr
    y = nrm(hp(y, 150)) + bp(r.standard_normal(n), 1500, 7000, 1) * np.abs(rate) * 0.08
    return fades(y * np.interp(t, [0, 0.02, d * 0.85, d], [0, 1, 1, 0]), 0.002, 0.02)


def server_hum(dur, r):
    """cosy server room: fan roar, a hard-drive whine, soft relay ticks, LED blips (stereo)"""
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    for ch in range(2):
        fan = lp(colored(n, r, 1.1), 1800) * 0.35 + bp(colored(n, r, 0.5), 2000, 6000, 1) * 0.04
        ph = phase(np.full(n, 98.0 + 0.3 * ch))
        whirr = sum(np.sin(k * ph + k) / k ** 1.3 for k in range(1, 6)) * 0.06 + np.sin(TAU * (5400 + 9 * ch) * t) * 0.004
        out[ch] = fan + whirr
    tm = 0.2
    while tm < dur - 0.2:
        b = blip(float(r.choice([1568, 2093, 2637])), None or float(r.choice([1568, 2093, 2637])), 0.04, 0.05)
        ch = int(r.integers(2)); k = ns(tm); out[ch, k:k + len(b)] += b[: n - k]; tm += r.uniform(0.3, 0.9)
    return fades(out, 0.1, 0.1)


def keyboard(dur, r, rate=9.0):
    """soft keyboard typing bursts"""
    n = ns(dur); y = np.zeros(n); tm = 0.05
    while tm < dur - 0.1:
        for j in range(int(r.integers(3, 9))):
            L = 0.04; tl = tt(L)
            c = modal(L, [(r.uniform(1800, 2600), 1.0, 0.004), (r.uniform(3500, 5000), 0.5, 0.002)], r) + lp(r.standard_normal(len(tl)), 1200) * np.exp(-tl / 0.004) * 0.6
            _place_mono(y, c * r.uniform(0.5, 1.0), tm); tm += r.uniform(0.6, 1.4) / rate
        tm += r.uniform(0.2, 0.6)
    return fades(y, 0.003, 0.03)


def sparkler(dur, r, g=1.0):
    """gentle tidy tingles: a soft sparkler fizz + scattered tiny glassy pings"""
    n = ns(dur); t = np.arange(n) / SR
    fz = bp(colored(n, r, 0.3), 4000, 12000, 1) * (0.6 + 0.4 * np.abs(smooth_noise(n, r, 8))) * 0.25
    y = fz + crackle(r, dur, 70, (5000, 11000), None, 0.35)[:n]
    tm = 0.05
    while tm < dur - 0.15:
        f = float(r.uniform(3000, 6000)); L = 0.12; tl = tt(L)
        _place_mono(y, np.sin(TAU * f * tl) * np.exp(-tl / 0.03) * 0.25, tm); tm += r.exponential(0.09)
    env = np.clip(t / 0.15, 0, 1) * np.clip((dur - t) / 0.3, 0, 1)
    return fades(y * env * g, 0.01, 0.05)


def stamp(r):
    """rubber stamp THUNK on paper"""
    d = 0.4; n = ns(d); t = np.arange(n) / SR
    y = thump(r, 170, 70, 1.2, d, 0.06) + flap(r, d, 0.6, 600, 5000)[:n] + modal(d, [(900, 0.3, 0.02), (1500, 0.2, 0.01)], r)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.05)


def slurp(r, d=0.55):
    """coffee slurp: a sucked airy whistle with a bubbly gurgle"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: 900 + 1600 * np.clip(T / d, 0, 1)
    nz = r.standard_normal(n)
    y = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.2) ** 2), 512, 128)
    y = nrm(y) * np.interp(t, [0, 0.05, d * 0.7, d], [0, 1, 0.8, 0])
    y += bubbles(d, r, 70, 400, 1800, (0.006, 0.02), np.sin(np.pi * t / d)) * 0.6
    return fades(y, 0.005, 0.04)


def ringtone(r, f1=1568.0, f2=2093.0, d=0.42):
    """a friendly video-call ring: a soft bubbly two-tone trill"""
    n = ns(d); t = np.arange(n) / SR
    sel = (np.sin(TAU * 14 * t) > 0)
    f = np.where(sel, f1, f2)
    y = np.sin(phase(f)) + 0.2 * np.sin(phase(2 * f))
    y = lp(y, 6000)
    env = np.clip(t / 0.01, 0, 1) * np.clip((d - t) / 0.05, 0, 1)
    return fades(y * env, 0.003, 0.02)


def room_tone(dur, r, warm=1.0):
    """quiet living-room tone: soft low air + faint fridge from the next room (stereo)"""
    n = ns(dur); out = np.zeros((2, n))
    for ch in range(2):
        out[ch] = lp(colored(n, r, 1.4), 700 * warm) * 0.35 + bp(colored(n, r, 0.6), 1500, 5000, 1) * 0.02
    return fades(out, 0.05, 0.05)


def lark(dur, r, density=0.35):
    """a cartoon skylark: bursts of rapid bright warbles"""
    n = ns(dur); y = np.zeros(n); tm = r.uniform(0.3, 1.0)
    while tm < dur - 1.0:
        L = r.uniform(0.5, 1.1); m = ns(L); tl = np.arange(m) / SR
        f = r.uniform(2800, 3600) * (1 + 0.22 * np.sin(TAU * r.uniform(14, 22) * tl) + 0.1 * smooth_noise(m, r, 6))
        a = (np.sin(TAU * r.uniform(9, 13) * tl) > -0.2).astype(float); a = lp(a, 150, 1) * np.sin(np.pi * tl / L) ** 0.6
        _place_mono(y, np.sin(phase(f)) * a, tm)
        tm += L + r.exponential(1 / density) + 0.4
    return y


def nyik(r, f0=1500, up=True):
    """little rubber toe squeak 'nyik'"""
    return squeak(r, f0 if up else f0 * 1.4, f0 * 1.4 if up else f0, 0.11, 0.8, wob=50)


def mug_clink(r):
    return fades(nrm(modal(0.6, [(2200, 1.0, 0.15), (3530, 0.5, 0.08), (5100, 0.3, 0.04), (1180, 0.3, 0.1)], r)), 0.0005, 0.05)
