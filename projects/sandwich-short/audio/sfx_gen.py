# Procedural sound atoms for "Sandwich" (own numpy synthesis).
import numpy as np
from scipy import signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, reson, resbank, peq, colored, smooth_noise, ramp, fades, shape,
                 phase, modal, impulse_train, pan, st, widen)

def _place_mono(buf, x, t):
    i = ns(t)
    a, b = max(0, i), min(len(buf), i + len(x))
    if b > a:
        buf[a:b] += x[a - i: b - i]

def nrm(y): return y / (np.abs(y).max() + 1e-12)

def tick(r, f=3000, tau=0.004, g=0.4): t = tt(0.03); return fades(bp(r.standard_normal(len(t)), f, min(f * 3, 20000), 1) * np.exp(-t / tau) * g, 0.0005, 0.005)

def woodblock(r, f=1100, g=0.5, d=0.15):
    y = modal(d, [(f, 1.0, 0.025), (f * 2.7, 0.35, 0.012), (f * 4.1, 0.15, 0.006)], r)
    t = tt(d); y += bp(r.standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.0015) * 0.4
    return fades(y * g, 0.0003, 0.02)

def hat(r, g=0.2, d=0.06, tau=0.012): t = tt(d); return fades(hp(r.standard_normal(len(t)), 7500) * np.exp(-t / tau) * g, 0.0005, 0.01)

def thump(r, f0=140, f1=50, g=1.0, d=0.4, tau=0.1):
    t = tt(d); return fades((lp(r.standard_normal(len(t)), 350) * np.exp(-t / 0.035) + np.sin(phase(np.geomspace(f0, f1, len(t)))) * np.exp(-t / tau)) * g, 0.001, 0.05)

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

def bloop(f0=200, f1=700, d=0.22, g=0.5, tau=0.09, harm=0.12):
    t = tt(d); u = np.clip(t / (d * 0.55), 0, 1)
    f = f0 * (f1 / f0) ** (u ** 0.55); ph = phase(f)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau)
    return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * env * g, 0.002, 0.03)

def switch_click(r):
    """light switch CLICK (two quick plastic transients)"""
    d = 0.12; n = ns(d); y = np.zeros(n)
    for t0, f, a in [(0.0, 2600, 1.0), (0.012, 1700, 0.6)]:
        L = ns(0.05); tl = np.arange(L) / SR
        c = modal(0.05, [(f, 1.0, 0.004), (f * 2.2, 0.5, 0.002)], r) + hp(r.standard_normal(L), 2000) * np.exp(-tl / 0.0006)
        _place_mono(y, c * a, t0)
    return fades(nrm(y), 0.0002, 0.02)
