# Synthesized instruments for the original march (all own additive / modal synthesis):
# brass (tuba, after-beat horns, stabs), glockenspiel, vibraphone, music box, fife, human whistle (phrase-level with
# portamento, scoops, vibrato, breath), field snare (strokes, flams, buzz rolls), clash cymbal, triangle, timpani,
# warm pad, plucked strings, brushes.
# Added for "Secret Tunnel" (ear short): harpsichord (two 8' choirs + optional 4', quill pluck, damper),
# bowed cello (body formants, vibrato, bow noise, tremolo, glide), church bell (minor-third bell partials).
import numpy as np
from scipy import signal
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, reson, peq, colored, smooth_noise, ramp, fades, shape, phase, modal


def m2f(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)


def _env(n, att, dur_n, rel, curve=1.5):
    e = np.ones(n)
    a = max(1, ns(att))
    e[:a] = np.linspace(0, 1, a) ** curve
    if dur_n < n:
        e[dur_n:] *= np.linspace(1, 0, n - dur_n) ** 2
    return e


# ---------------------------------------------------------------- brass
def brass(f, dur, vel=0.8, r=None, kind="tuba", scoop=-22.0, rel=0.07, fall=0.0):
    """additive brass: louder = brighter (brassy blat on the attack), lip scoop, small formant per instrument"""
    r = r or rng(0)
    n = ns(dur + rel)
    t = np.arange(n) / SR
    att = {"tuba": 0.035, "horn": 0.025, "stab": 0.012, "soft": 0.09}[kind]
    env = _env(n, att, ns(dur), rel)
    env *= 1 + (0.25 if kind == "stab" else 0.14) * vel * np.exp(-((t - att) / 0.035) ** 2)
    env *= (0.72 if kind == "stab" else 0.85) + (0.28 if kind == "stab" else 0.15) * np.exp(-t / (0.09 if kind == "stab" else 0.16))
    cents = scoop * np.exp(-t / 0.03) + 4 * smooth_noise(n, r, 3.0)
    if fall:
        cents += fall * 100 * np.clip((t - dur * 0.55) / (dur * 0.45 + rel), 0, 1) ** 2
    ph = phase(f * 2 ** (cents / 1200))
    form = {"tuba": (420, 260), "horn": (900, 450), "stab": (1100, 700), "soft": (380, 220)}[kind]
    top = {"tuba": 2400, "horn": 5000, "stab": 7000, "soft": 1500}[kind]
    K = max(1, int(min(48, top / f)))
    bc = (1.8 + 6.5 * vel * env ** 1.4) * (1.3 if kind == "stab" else 1.0)
    y = np.zeros(n)
    for k in range(1, K + 1):
        fk = k * f
        ak = k ** -0.75 / (1 + (k / bc) ** 3) * (1 + 1.2 * np.exp(-((fk - form[0]) / form[1]) ** 2))
        y += ak * np.sin(k * ph + r.uniform(0, TAU))
    nz = bp(r.standard_normal(n), 300, 3000, 1) * np.exp(-t / 0.02) * 0.04 * vel
    return (y * env + nz) * vel


# ---------------------------------------------------------------- mallets / bells
def glock(f, vel=0.7, r=None, dur=1.8):
    r = r or rng(0)
    t = tt(dur)
    k = (880.0 / f) ** 0.35
    y = modal(dur, [(f, 1.0, 1.25 * k), (f * 2.756, 0.30 * vel, 0.22 * k), (f * 5.404, 0.12 * vel, 0.07), (f * 8.933, 0.05 * vel, 0.025)], r)
    click = hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0007) * 0.25 * vel
    return fades((y + click) * vel, 0.0005, 0.05)


def vibes(f, vel=0.6, r=None, dur=1.6, damp=None, trem=5.2, trem_depth=0.25):
    """vibraphone: bars tuned 1 : 4 : 10, soft mallet, motor tremolo, damper at `damp` s"""
    r = r or rng(0)
    t = tt(dur)
    y = modal(dur, [(f, 1.0, 2.2), (f * 3.98, 0.16 * vel, 0.32), (f * 9.9, 0.04 * vel, 0.06)], r)
    y += hp(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.0015) * 0.05 * vel
    y *= 1 - trem_depth * (0.5 + 0.5 * np.sin(TAU * trem * t + r.uniform(0, TAU)))
    if damp is not None and damp < dur:
        k = ns(damp)
        y[k:] *= np.exp(-np.arange(len(t) - k) / SR / 0.06)
    return fades(y * vel, 0.002, 0.05)


def musicbox(f, vel=0.6, r=None, dur=1.6):
    """music-box tine (cantilever partials 1 : 6.27 : 17.55) with a tiny pluck click"""
    r = r or rng(0)
    t = tt(dur)
    y = modal(dur, [(f, 1.0, 1.1), (f * 2.0, 0.04, 0.4), (f * 6.27, 0.13 * vel, 0.08), (f * 17.55, 0.05 * vel, 0.02)], r)
    y += hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.0006) * 0.12 * vel
    return fades(y * vel, 0.0005, 0.05)


def triangle(vel=0.5, r=None, dur=1.6, f=1320.0):
    r = r or rng(0)
    modes = [(f, 1.0, 1.4), (f * 2.71, 0.6, 0.9), (f * 4.63, 0.45, 0.7), (f * 6.02, 0.3, 0.5), (f * 7.75, 0.2, 0.35), (f * 9.4, 0.12, 0.25)]
    y = modal(dur, modes, r)
    t = tt(dur)
    y += hp(r.standard_normal(len(t)), 5000) * np.exp(-t / 0.001) * 0.3
    return fades(y * vel * 0.4, 0.0003, 0.08)


# ---------------------------------------------------------------- winds
def fife(f, dur, vel=0.7, r=None, rel=0.05):
    r = r or rng(0)
    n = ns(dur + rel)
    t = np.arange(n) / SR
    env = _env(n, 0.018, ns(dur), rel, 1.2)
    env *= 1 + 0.1 * np.exp(-((t - 0.02) / 0.02) ** 2)
    vib = 11 * np.clip((t - 0.18) / 0.2, 0, 1) * np.sin(TAU * 5.6 * t + r.uniform(0, TAU))
    cents = 18 * np.exp(-t / 0.015) + vib + 3 * smooth_noise(n, r, 4.0)
    ph = phase(f * 2 ** (cents / 1200))
    y = np.sin(ph) + 0.20 * np.sin(2 * ph + 0.5) + 0.10 * np.sin(3 * ph + 1.1) + 0.035 * np.sin(4 * ph)
    nz = r.standard_normal(n)
    breath = reson(nz, f, 5) * 0.10 + hp(nz, 3000) * 0.015
    chiff = bp(nz, f * 1.5, min(f * 4, 16000), 1) * np.exp(-t / 0.012) * 0.25
    return (y * env + breath * env + chiff) * vel


def whistle(notes, r, detune=0.0, jit=0.010, lag=0.0, vib_rate=5.7, vib_depth=16.0, breath=0.05, bright=0.035,
            falter=None, gate=0.93, scoop=-70.0, ctrl=1000):
    """one person whistling a phrase. notes = [(t, dur, midi, vel)], legato notes glide into each other.
    falter = (time, semitones): pitch droops and the whistle dies out (nervous). Returns (start_time, mono)."""
    notes = sorted(notes)
    t0 = notes[0][0] + lag - 0.15
    t1 = notes[-1][0] + notes[-1][1] + lag + 0.4
    nc = int((t1 - t0) * ctrl) + 2
    tc = t0 + np.arange(nc) / ctrl
    logf = np.full(nc, np.nan)
    amp = np.zeros(nc)
    onset_off = np.zeros(nc)
    vib_env = np.zeros(nc)
    starts = []
    prev_end = -1e9
    for i, (ts, d, m, v) in enumerate(notes):
        s = ts + lag + r.normal(0, jit)
        e = s + d * gate
        nxt = notes[i + 1][0] + lag if i + 1 < len(notes) else 1e9
        legato = (s - prev_end) < 0.06
        a, b = int((s - t0) * ctrl), int((min(e, nxt) - t0) * ctrl)
        logf[a:b] = np.log2(m2f(m + detune / 100.0))
        amp[a:b] = v
        if not legato:
            k = np.arange(nc - a)
            onset_off[a:] += scoop * np.exp(-k / ctrl / 0.028)
        else:  # tongued articulation between legato notes
            k0 = max(0, a - 18)
            amp[k0:a + 6] = np.minimum(amp[k0:a + 6], 0.45 * v) if a + 6 <= nc else amp[k0:a + 6]
        if d > 0.3:
            ln = b - a
            u = np.clip((np.arange(ln) / ctrl - 0.16) / 0.22, 0, 1)
            vib_env[a:b] = np.maximum(vib_env[a:b], u)
        starts.append(s)
        prev_end = e
    # fill pitch through rests with the last pitch (so glides and releases stay on pitch)
    idx = np.where(~np.isnan(logf))[0]
    logf = np.interp(np.arange(nc), idx, logf[idx])
    # portamento: one-pole smoothing of the pitch line, asymmetric attack/release smoothing of the amplitude
    logf = signal.lfilter([1 - np.exp(-1 / (0.016 * ctrl))], [1, -np.exp(-1 / (0.016 * ctrl))], logf - logf[0]) + logf[0]
    a_att, a_rel = np.exp(-1 / (0.012 * ctrl)), np.exp(-1 / (0.035 * ctrl))
    sm = np.zeros(nc)
    acc = 0.0
    for i in range(nc):
        c = a_att if amp[i] > acc else a_rel
        acc = c * acc + (1 - c) * amp[i]
        sm[i] = acc
    amp = sm
    cents = onset_off + vib_depth * vib_env * np.sin(TAU * vib_rate * (tc - t0) + r.uniform(0, TAU))
    drift = signal.sosfiltfilt(signal.butter(2, 2.5 / (ctrl / 2), output="sos"), r.standard_normal(nc)) if nc > 64 else np.zeros(nc)
    cents += 5 * drift / (np.max(np.abs(drift)) + 1e-9)
    if falter:
        tf, semi = falter
        u = np.clip((tc - tf) / 0.38, 0, 1)
        cents += semi * 100 * u ** 1.6
        amp *= np.clip(1 - (tc - tf - 0.12) / 0.3, 0, 1)
    f = 2 ** logf * 2 ** (cents / 1200)
    n = int((t1 - t0) * SR)
    ta = np.arange(n) / SR
    fa = np.interp(ta, tc - t0, f)
    aa = np.interp(ta, tc - t0, amp)
    ph = phase(fa)
    y = np.sin(ph) + bright * np.sin(2 * ph + 0.4) + 0.008 * np.sin(3 * ph + 1.0)
    nz = r.standard_normal(n)
    fr_t = lambda T: np.interp(T, ta, fa)
    br = shape(nz, lambda T, F: np.exp(-0.5 * (np.log2(np.maximum(F[:, None], 20) / fr_t(T)[None, :]) / 0.09) ** 2), 2048, 256)
    air = hp(nz, 2500) * 0.25
    y = aa * (y + breath * 0.7 * br / (np.std(br) + 1e-9) + breath * air)
    return t0, fades(y, 0.005, 0.05)


# ---------------------------------------------------------------- drums
def snare(vel=0.8, r=None, dur=0.34, tune=1.0, snappy=1.0, buzz=False):
    """field (military) snare: head modes with tension pitch drop + snare wires + stick click"""
    r = r or rng(0)
    n = ns(dur)
    t = np.arange(n) / SR
    f0 = 196 * tune * (1 + 0.07 * vel * np.exp(-t / 0.01))
    ph = phase(f0)
    body = (0.9 * np.exp(-t / 0.05) * np.sin(ph) + 0.5 * np.exp(-t / 0.035) * np.sin(1.593 * ph + 1)
            + 0.3 * np.exp(-t / 0.028) * np.sin(2.136 * ph + 2) + 0.22 * np.exp(-t / 0.022) * np.sin(2.296 * ph + 0.5)
            + 0.14 * np.exp(-t / 0.018) * np.sin(2.653 * ph + 1.3))
    nz = r.standard_normal(n)
    tail = 0.055 + 0.07 * vel if not buzz else 0.035
    wires = bp(nz, 1700, 10500, 2) * np.exp(-t / tail) * (1 - np.exp(-t / 0.0012))
    wires = peq(wires, 4200, 3, 0.8)
    click = hp(r.standard_normal(n), 2500) * np.exp(-t / 0.0007)
    y = 0.55 * body * vel ** 1.2 + 0.85 * snappy * wires * vel ** 1.15 + 0.3 * click * vel
    return fades(y, 0.0002, 0.02)


def snare_roll(t_start, t_end, v0, v1, r, rate=28.0):
    """buzz roll: strokes at ~rate/s with velocity ramp; returns list of (t, vel)"""
    out = []
    t = t_start
    i = 0
    while t < t_end:
        u = (t - t_start) / max(t_end - t_start, 1e-6)
        v = (v0 + (v1 - v0) * u ** 1.3) * (0.85 + 0.3 * (i % 2)) * r.uniform(0.9, 1.08)
        out.append((t + r.normal(0, 0.002), v))
        t += 1.0 / rate
        i += 1
    return out


def cymbal(vel=0.7, r=None, dur=2.4, bright=1.0):
    """clash cymbal: dense inharmonic partials + hiss, highs fade first"""
    r = r or rng(0)
    n = ns(dur)
    t = np.arange(n) / SR
    y = np.zeros(n)
    fs = np.exp(r.uniform(np.log(380), np.log(12500), 150))
    for f in fs:
        tau = 1.6 * (900 / f) ** 0.45
        y += r.uniform(0.3, 1.0) * np.exp(-t / tau) * np.sin(TAU * f * t + r.uniform(0, TAU)) / np.sqrt(150)
    hiss = hp(r.standard_normal(n), 5200, 2) * np.exp(-t / (0.7 * bright)) * 0.6
    y = (y + hiss) * (1 - np.exp(-t / 0.002))
    y += bp(r.standard_normal(n), 2000, 9000, 1) * np.exp(-t / 0.006) * 0.8
    return fades(y * vel, 0.0005, 0.2)


def timpani(f, vel=0.8, r=None, dur=2.2):
    r = r or rng(0)
    t = tt(dur)
    modes = [(f, 1.0, 1.5), (f * 1.504, 0.55, 0.9), (f * 1.742, 0.3, 0.6), (f * 2.0, 0.35, 0.5), (f * 2.245, 0.18, 0.4), (f * 2.494, 0.12, 0.3)]
    y = modal(dur, modes, r, glide=0.025 * vel, glide_tau=0.06)
    thump = lp(r.standard_normal(len(t)), 400, 2) * np.exp(-t / 0.018) * 0.9
    return fades((y + thump) * vel, 0.001, 0.1)


def brush(vel=0.5, r=None, dur=0.35, swish=False):
    r = r or rng(0)
    n = ns(dur)
    t = np.arange(n) / SR
    nz = bp(r.standard_normal(n), 900, 9000, 1)
    if swish:
        e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    else:
        e = np.exp(-t / 0.045) * (1 - np.exp(-t / 0.003))
    return nz * e * vel * 0.5


# ---------------------------------------------------------------- strings / pads
def pluck(f, vel=0.7, r=None, dur=0.9, bright=0.5, pos=0.17):
    """plucked string (pizzicato) by additive partials with frequency-dependent decay"""
    r = r or rng(0)
    t = tt(dur)
    K = max(1, int(min(28, 7000 / f)))
    tau0 = 0.55 * (110 / f) ** 0.35
    y = np.zeros_like(t)
    for k in range(1, K + 1):
        ak = abs(np.sin(np.pi * k * pos)) / k ** (1.3 - 0.6 * bright)
        tau = tau0 / (1 + 0.45 * (k - 1) * (f / 150) ** 0.4)
        fk = k * f * np.sqrt(1 + 2e-5 * k * k)
        y += ak * np.exp(-t / tau) * np.sin(TAU * fk * t + r.uniform(0, TAU))
    y += lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.008) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.06)


def pad(freqs, dur, vel=0.5, r=None, att=0.6, rel=0.9, warm=900.0, detune=7.0, trem=None):
    """warm pad: three detuned saw voices per note through a gentle roll-off; stereo"""
    r = r or rng(0)
    n = ns(dur + rel)
    t = np.arange(n) / SR
    env = np.ones(n)
    a = ns(att)
    env[:a] = ramp(a)
    d = ns(dur)
    env[d:] *= ramp(n - d)[::-1]
    out = np.zeros((2, n))
    for f in freqs:
        for vi, (dc, pn) in enumerate([(-detune, -0.6), (0.0, 0.0), (detune, 0.6)]):
            cents = dc + 3 * np.sin(TAU * r.uniform(0.15, 0.4) * t + r.uniform(0, TAU))
            ph = phase(f * 2 ** (cents / 1200))
            K = max(1, int(min(30, 4000 / f)))
            y = np.zeros(n)
            for k in range(1, K + 1):
                y += (1 / k) / (1 + (k * f / warm) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
            th = (pn + 1) * np.pi / 4
            out[0] += y * np.cos(th)
            out[1] += y * np.sin(th)
    if trem is not None:
        out *= trem(t)[None, :]
    return out * env[None, :] * vel / np.sqrt(len(freqs) * 3)


# ---------------------------------------------------------------- baroque (ear short)
def harpsichord(f, vel=0.7, r=None, dur=0.4, pos=0.085, four=0.0, tail=0.05):
    """harpsichord note: plucked near the end (bright, nasal), two slightly detuned 8' strings (+ optional 4'),
    quill click on the attack, damper felt stops the string at `dur`"""
    r = r or rng(0)
    n = ns(dur + tail)
    t = np.arange(n) / SR
    tau0 = 1.5 * (200.0 / f) ** 0.55
    y = np.zeros(n)
    for det, g, mult in ((0.0, 1.0, 1), (3.0, 0.65, 1), (-1.5, four, 2)):
        if g <= 0:
            continue
        f0 = f * mult * 2 ** (det / 1200)
        K = max(1, int(min(36, 10000 / f0)))
        for k in range(1, K + 1):
            ak = abs(np.sin(np.pi * k * pos)) / k ** 0.6
            tau = tau0 / mult ** 0.5 / (1 + 0.3 * (k - 1) * (f0 / 220) ** 0.35)
            fk = k * f0 * np.sqrt(1 + 1e-5 * k * k)
            y += g * ak * np.exp(-t / tau) * np.sin(TAU * fk * t + r.uniform(0, TAU))
    y /= np.abs(y).max() + 1e-12
    y *= 1 - np.exp(-t / 0.0004)
    nz = r.standard_normal(n)
    y += bp(nz, 1800, 9000, 1) * np.exp(-t / 0.0012) * 0.35
    k = ns(dur)
    if k < n:
        y[k:] *= np.exp(-(t[k:] - dur) / 0.016)
        y[k:] += bp(nz[k:], 500, 3000, 1) * np.exp(-(t[k:] - dur) / 0.004) * 0.04
    return fades(y * vel, 0.0002, 0.012)


def cello(f, dur, vel=0.7, r=None, att=0.07, rel=0.18, vib=14.0, trem=0.0, glide=0.0, accent=0.0, bright=1.0, swell=None):
    """bowed cello / viola (additive saw through body formants), vibrato that blooms, bow noise; trem = bow strokes per s"""
    r = r or rng(0)
    n = ns(dur + rel)
    t = np.arange(n) / SR
    env = np.ones(n)
    a = max(1, ns(att))
    env[:a] = ramp(a)
    d = min(ns(dur), n)
    if d < n:
        env[d:] *= ramp(n - d)[::-1]
    env *= 1 + accent * np.exp(-t / 0.08)
    if swell is not None:
        env *= np.interp(t, [p[0] for p in swell], [p[1] for p in swell])
    if trem:
        env *= 0.3 + 0.7 * np.abs(np.sin(np.pi * trem * t + 0.3)) ** 0.6
    u = np.clip(t / max(dur, 1e-3), 0, 1)
    cents = (vib * np.clip((t - 0.12) / 0.25, 0, 1) * np.sin(TAU * 5.2 * t + r.uniform(0, TAU)) + 4 * smooth_noise(n, r, 2.0)
             - 12 * np.exp(-t / 0.04) + glide * 100 * u)
    ph = phase(f * 2 ** (cents / 1200))
    K = max(1, int(min(40, 8000 / f)))
    y = np.zeros(n)
    for k in range(1, K + 1):
        fk = k * f
        body = 0.35 + sum(g * np.exp(-0.5 * (np.log2(fk / fb) / 0.3) ** 2) for fb, g in ((220, 1.0), (560, 0.7), (1150, 0.5), (2600, 0.3)))
        y += body / k / (1 + (fk / (3500 * bright)) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
    y /= np.std(y) + 1e-9
    bn = bp(r.standard_normal(n), 1200, 6000, 1)
    y += 0.08 * bn / (np.std(bn) + 1e-9)
    return fades(y * env * vel * 0.3, 0.003, 0.02)


def church_bell(f, r=None, dur=4.0, vel=0.7):
    """swinging church bell: hum, prime, minor tierce, quint, nominal + upper partials, strike clank"""
    r = r or rng(0)
    parts = [(0.5, 0.55, 3.5), (1.0, 0.8, 2.4), (1.183, 0.6, 2.0), (1.506, 0.3, 1.6), (2.0, 0.7, 1.4), (2.514, 0.25, 0.9),
             (2.662, 0.2, 0.8), (3.011, 0.18, 0.6), (4.166, 0.1, 0.4)]
    y = modal(dur, [(f * p, a, tau) for p, a, tau in parts], r)
    t = tt(dur)
    y += bp(r.standard_normal(len(t)), 800, 5000, 1) * np.exp(-t / 0.004) * 0.3
    return fades(y * vel, 0.0005, 0.3)


# ---------------------------------------------------------------- added for "Tiny Bomb" (onion short)
def theremin(pts, dur, vel=0.6, r=None, vib=5.8, vib_c=28.0, att=0.25, rel=0.4):
    """theremin: near-sine with a little 2nd/3rd harmonic, portamento between (t, midi) points, wide slow vibrato,
    amplitude swell; pts = [(t, midi)] (linear glide in pitch between points)"""
    r = r or rng(0)
    n = ns(dur + rel); t = np.arange(n) / SR
    m = np.interp(t, [p[0] for p in pts], [p[1] for p in pts])
    cents = vib_c * np.clip((t - 0.15) / 0.4, 0, 1) * np.sin(TAU * vib * t + r.uniform(0, TAU)) + 5 * smooth_noise(n, r, 1.5)
    f = 440.0 * 2 ** ((m - 69) / 12.0) * 2 ** (cents / 1200)
    ph = phase(f)
    y = np.sin(ph) + 0.18 * np.sin(2 * ph + 0.5) + 0.07 * np.sin(3 * ph + 1.1)
    env = np.ones(n); a = ns(att); env[:a] = ramp(a); d = min(ns(dur), n)
    env[d:] *= ramp(n - d)[::-1]
    env *= 0.85 + 0.15 * smooth_noise(n, r, 0.8)
    return fades(y * env * vel, 0.005, 0.02)


def organ(freqs, dur, vel=0.6, r=None, att=0.05, rel=0.6, draw=((0.5, 0.8), (1, 1.0), (2, 0.6), (3, 0.45), (4, 0.3), (6, 0.15), (8, 0.12)),
          leslie=5.5):
    """horror pipe/tonewheel organ chord (additive drawbars, slow leslie wobble), stereo"""
    r = r or rng(0)
    n = ns(dur + rel); t = np.arange(n) / SR
    env = np.ones(n); a = max(1, ns(att)); env[:a] = ramp(a); d = min(ns(dur), n); env[d:] *= ramp(n - d)[::-1]
    out = np.zeros((2, n))
    for f in freqs:
        for ch in range(2):
            y = np.zeros(n)
            for mlt, g in draw:
                fk = f * mlt
                if fk > 9000: continue
                y += g * np.sin(phase(fk * (1 + 0.0015 * np.sin(TAU * leslie * t + ch * 1.7))) + r.uniform(0, TAU))
            out[ch] += y * (0.8 + 0.2 * np.sin(TAU * leslie * t + ch * np.pi))
    return out * env[None, :] * vel / np.sqrt(len(freqs) * 4)


def celesta(f, vel=0.6, r=None, dur=1.6):
    """celesta: soft hammered bar (near-harmonic, short bright transient, warm sustain)"""
    r = r or rng(0); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.9 * (660 / f) ** 0.3), (f * 2.0, 0.22, 0.25), (f * 3.0, 0.08, 0.12), (f * 4.2, 0.05, 0.04)], r)
    y += hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.0008) * 0.12
    return fades(y * vel * (1 - np.exp(-t / 0.001)), 0.0005, 0.08)


def kazoo(pts, dur, vel=0.6, r=None, wob=6.5):
    """kazoo: buzzy hummed saw through a nasal membrane formant; pts = [(t, midi)]"""
    r = r or rng(0)
    n = ns(dur); t = np.arange(n) / SR
    m = np.interp(t, [p[0] for p in pts], [p[1] for p in pts])
    f = 440.0 * 2 ** ((m - 69) / 12.0) * (1 + 0.012 * np.sin(TAU * wob * t) + 0.006 * smooth_noise(n, r, 9))
    ph = phase(f)
    K = 40
    y = sum(np.sin(k * ph + 0.3 * k) / k ** 0.6 * (k * f.mean() < 9000) for k in range(1, K + 1))
    y = peq(peq(bp(y, 300, 7000, 1), 1300, 10, 1.4), 2900, 6, 2)
    y = np.tanh(1.4 * y / (np.abs(y).max() + 1e-9))
    y += bp(r.standard_normal(n), 2000, 8000, 1) * 0.05
    env = np.clip(t / 0.03, 0, 1) * np.clip((dur - t) / 0.06, 0, 1)
    return fades(y * env * vel, 0.003, 0.02)


def bassoon(f, dur, vel=0.7, r=None, rel=0.05):
    """bassoon (reedy, nasal low double reed): additive with the bassoon formants (~440 Hz, ~1150 Hz), soft attack"""
    r = r or rng(0)
    n = ns(dur + rel); t = np.arange(n) / SR
    env = _env(n, 0.025, ns(dur), rel)
    env *= 1 + 0.2 * np.exp(-t / 0.04)
    cents = -15 * np.exp(-t / 0.025) + 3 * smooth_noise(n, r, 3.0) + 8 * np.clip((t - 0.15) / 0.2, 0, 1) * np.sin(TAU * 5 * t)
    ph = phase(f * 2 ** (cents / 1200))
    K = max(1, int(min(40, 5000 / f)))
    y = np.zeros(n)
    for k in range(1, K + 1):
        fk = k * f
        ak = k ** -0.5 * (0.25 + np.exp(-0.5 * (np.log2(fk / 470) / 0.35) ** 2) + 0.5 * np.exp(-0.5 * (np.log2(fk / 1180) / 0.3) ** 2))
        y += ak * np.sin(k * ph + r.uniform(0, TAU))
    y /= np.abs(y).max() + 1e-9
    y += bp(r.standard_normal(n), 800, 4000, 1) * 0.03
    return fades(y * env * vel, 0.002, 0.02)


# ---------------------------------------------------------------- added for "Off and On Again" (asleep short): chiptune + synths
def chip(f, dur, vel=0.6, duty=0.25, att=0.002, rel=0.025, vib=0.0, vib_rate=6.0, slide=None, decay=None, sus=1.0, r=None):
    """band-limited pulse wave (additive Fourier series of a duty-cycle pulse): the 8-bit lead.
    slide = (semitones, tau): starts that far off and glides into pitch; decay = tau of the sustain drop to `sus`"""
    n = ns(dur + rel); t = np.arange(n) / SR
    cents = 0.0 * t
    if slide:
        cents = cents + slide[0] * 100 * np.exp(-t / slide[1])
    if vib:
        cents = cents + vib * np.clip((t - 0.08) / 0.1, 0, 1) * np.sin(TAU * vib_rate * t)
    fr = f * 2 ** (cents / 1200)
    ph = phase(fr)
    fmax = float(fr.max())
    K = max(1, int(min(60, 0.42 * SR / fmax)))
    y = np.zeros(n)
    for k in range(1, K + 1):
        y += (2 / (k * np.pi)) * np.sin(np.pi * k * duty) * np.cos(k * ph)
    env = np.ones(n); a = max(1, ns(att)); env[:a] = np.linspace(0, 1, a)
    if decay:
        env *= sus + (1 - sus) * np.exp(-t / decay)
    d = min(ns(dur), n)
    env[d:] *= np.linspace(1, 0, n - d) ** 1.5
    return fades(y * env * vel, 0.001, 0.004)


def chip_tri(f, dur, vel=0.7, rel=0.02, slide=None):
    """NES-style triangle bass (odd harmonics 1/k^2, slightly stepped)"""
    n = ns(dur + rel); t = np.arange(n) / SR
    fr = f * (2 ** (slide[0] * np.exp(-t / slide[1]) / 12) if slide else 1.0) * np.ones(n)
    ph = phase(fr)
    y = np.zeros(n)
    for k in range(1, 16, 2):
        if k * fr.max() > 0.42 * SR: break
        y += ((-1) ** ((k - 1) // 2)) / k ** 2 * np.sin(k * ph)
    y = np.round(y * 8) / 8 * 0.35 + y * 0.65   # a hint of the 4-bit staircase
    y = lp(y, 6000, 2)
    env = np.ones(n); d = min(ns(dur), n); env[:ns(0.002)] = np.linspace(0, 1, ns(0.002)); env[d:] *= np.linspace(1, 0, n - d)
    return fades(y * env * vel, 0.001, 0.004)


def chip_noise(r, dur=0.08, vel=0.5, rate=9000, tau=0.02, hpf=1500):
    """8-bit noise channel: sample-and-hold noise with a fast decay (hats / snares / explosions)"""
    n = ns(dur); t = np.arange(n) / SR
    hold = max(1, int(SR / rate))
    z = np.repeat(r.choice([-1.0, 1.0], n // hold + 1), hold)[:n]
    y = hp(z, hpf, 2) * np.exp(-t / tau)
    return fades(y * vel, 0.0005, 0.005)


def fm_bell(f, dur=1.6, vel=0.6, ratio=2.0, index=2.5, itau=0.25, tau=0.8, r=None):
    """two-operator FM bell / e-piano tine (bright attack that mellows)"""
    t = tt(dur)
    I = index * np.exp(-t / itau)
    y = np.sin(TAU * f * t + I * np.sin(TAU * f * ratio * t)) * np.exp(-t / tau)
    y += 0.25 * np.sin(TAU * f * 2.01 * t) * np.exp(-t / (tau * 0.4))
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.08)


def sub_bass(f, dur, vel=0.7, rel=0.08, glide=0.0):
    """round synth sub bass: sine + a little 2nd/3rd for small speakers"""
    n = ns(dur + rel); t = np.arange(n) / SR
    fr = f * (1 + glide * np.exp(-t / 0.03))
    ph = phase(fr)
    y = np.sin(ph) + 0.25 * np.sin(2 * ph + 0.3) + 0.08 * np.sin(3 * ph)
    env = np.ones(n); a = ns(0.006); env[:a] = np.linspace(0, 1, a); d = min(ns(dur), n); env[d:] *= np.linspace(1, 0, n - d) ** 2
    env *= 0.8 + 0.2 * np.exp(-t / 0.12)
    return fades(y * env * vel, 0.001, 0.005)


def synth_lead(f, dur, vel=0.6, r=None, cutoff=2500.0, att=0.01, rel=0.12, detune=8.0, vib=10.0):
    """soft detuned-saw synth lead through a gentle low-pass with an envelope 'wow'"""
    r = r or rng(0)
    n = ns(dur + rel); t = np.arange(n) / SR
    y = np.zeros(n)
    for dc in (-detune / 2, detune / 2):
        cents = dc + vib * np.clip((t - 0.15) / 0.2, 0, 1) * np.sin(TAU * 5.5 * t)
        ph = phase(f * 2 ** (cents / 1200))
        K = max(1, int(min(40, 0.42 * SR / f)))
        cut = cutoff * (1 + 1.2 * np.exp(-t / 0.08))
        for k in range(1, K + 1):
            y += (1 / k) / (1 + (k * f / cut) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
    env = np.ones(n); a = max(1, ns(att)); env[:a] = ramp(a); d = min(ns(dur), n); env[d:] *= ramp(n - d)[::-1]
    return fades(y * env * vel * 0.5, 0.002, 0.01)


# ---------------------------------------------------------------- added for "Parking": the frog's party-funk boombox kit
def dkick(r, vel=1.0, d=0.34):
    """round dance kick: pitch drop + short beater click"""
    t = tt(d)
    y = np.sin(phase(47 + 120 * np.exp(-t / 0.022) + 45 * np.exp(-t / 0.004))) * np.exp(-t / 0.11) * (1 - np.exp(-t / 0.0008))
    y += bp(r.standard_normal(len(t)), 1800, 6000, 1) * np.exp(-t / 0.003) * 0.25
    return fades(np.tanh(1.6 * y) * vel, 0.0003, 0.04)


def dclap(r, vel=1.0, d=0.3):
    """hand clap: three quick noise bursts + a short room tail"""
    t = tt(d)
    e = sum(np.where(t >= k, np.exp(-np.maximum(t - k, 0) / 0.005), 0) for k in (0, 0.010, 0.021)) + 0.7 * np.where(t >= 0.027, np.exp(-np.maximum(t - 0.027, 0) / 0.055), 0)
    y = bp(r.standard_normal(len(t)), 850, 5200, 1) * e
    return fades(y / (np.abs(y).max() + 1e-9) * vel, 0.0005, 0.04)


def ohat(r, vel=1.0, tau=0.07, d=0.2):
    t = tt(d)
    y = hp(r.standard_normal(len(t)), 7000) * np.exp(-t / tau)
    y += sum(np.sign(np.sin(TAU * f * t)) for f in (3170, 4210, 5390, 6830)) * 0.12 * np.exp(-t / tau)
    y = hp(y, 6000)
    return fades(y / (np.abs(y).max() + 1e-9) * vel, 0.0005, 0.03)


def slap_bass(f, dur, vel=0.8, r=None):
    """rubbery funk bass: plucked partials, a wah-like closing filter, a thumb click"""
    r = r or rng(0)
    n = ns(dur + 0.05)
    t = np.arange(n) / SR
    ph = phase(f * (1 + 0.02 * np.exp(-t / 0.012)))
    fc = 350 + 2300 * vel * np.exp(-t / 0.075)
    y = np.zeros(n)
    for k in range(1, 22):
        y += np.sin(k * ph + 0.3 * k) / k ** 0.9 / np.sqrt(1 + (k * f / fc) ** 4) * np.exp(-t * (1.2 + 0.35 * k))
    y += bp(r.standard_normal(n), 1500, 4500, 1) * np.exp(-t / 0.003) * 0.15 * vel
    e = np.ones(n)
    k0 = ns(dur)
    e[k0:] = np.linspace(1, 0, n - k0) ** 2
    return fades(np.tanh(1.3 * y) * e * vel, 0.001, 0.005)


def chop(freqs, r, vel=0.6, dur=0.07, up=False):
    """muted funk-guitar chop: the chord raked in a few ms, quick damping, single-coil brightness"""
    n = ns(dur + 0.09)
    y = np.zeros(n)
    for i, f in enumerate(freqs[::-1] if up else freqs):
        x = pluck(f, vel, r, dur + 0.06, 0.85, 0.12)
        k = ns(0.0035 * i)
        L = min(len(x), n - k)
        y[k:k + L] += x[:L]
    t = np.arange(n) / SR
    y *= np.where(t < dur, 1.0, np.exp(-np.maximum(t - dur, 0) / 0.012))
    return fades(peq(hp(y, 260), 2100, 5, 0.8), 0.0005, 0.02)


def ribbit(r, vel=0.6, f=1.0):
    """frog-guiro percussion: two fast rasps of clicks through a hollow body (a wooden frog, no voice)"""
    n = ns(0.24)
    x = np.zeros(n)
    for a, b, r0, r1 in ((0.0, 0.07, 95, 130), (0.1, 0.21, 120, 210)):
        t = a
        while t < b:
            x[ns(t)] += r.uniform(0.7, 1.0) * np.sin(np.pi * (t - a + 0.01) / (b - a + 0.02))
            t += 1 / (r0 + (r1 - r0) * (t - a) / (b - a))
    y = sum(g * reson(x, fq * f, q) for fq, q, g in ((620, 7, 1.0), (1180, 9, 0.8), (2350, 8, 0.4)))
    return fades(y / (np.abs(y).max() + 1e-9) * vel, 0.0005, 0.02)
