# Sound for "Blood Falls Down" (why you see stars when you stand up too fast), Bean Stories #23: 38.5 s (1155 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples, no downloads); kit copied from door-short/audio (dsp, instruments, sfx_gen).
# Cues keyed off /home/user/lookmatch/HEADRUSH_BRIEF.md frames and ../voice/words.json.
# Music map (frames):
#  A  SNACK   (0-82)    playful C-major ukulele/vibes groove + whistle sting (5-40), stops for "Seriously."
#  B  WATER   (124-192) lazy F-major calypso (vibes/pluck/woodblock) for the leg-pool water park
#  -  heart pump (192-235) bare cello pedal, sad trombone (240), rising run (276), power-down sag (289-320),
#     music-box eeny-meeny (338-375), yank = dead stop (389), drained glock + shimmer (419-470)
#  -  HARD CUT 480: record scratch, wobbly brass WHOA sting (488), ringing, nothing else
#  C  NECK    (556-652) sneaky A-minor pizz; "dun!" at 652
#  D  SQUEEZE (676-841) frantic E-minor 168 bpm: snare, timpani, vibes stabs, siren; elevator riser (770-781)
#  E  RELIEF  (841-880) bright C major; stopwatch ding
#  F  TURN    (883-1118) cool airy D-major pad + flight arps, heroic brass sting (927), G-force tremolo (947),
#     blackout muffle (979-998), comic squeeze march (1007-1112), toilet-bubble plink (1082)
#  -  button  (1118-1155) evening room tone, slow careful rise, proud DING at 1142 (done by 38.3 s)
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, timpani, snare, brass, cello, celesta, kazoo, bassoon,
                         whistle, chip, chip_tri, chip_noise, fm_bell, sub_bass, synth_lead, snare_roll, musicbox, theremin)
import sfx_gen as G
from sfx_gen import woodblock, bassdrum, thump, squeak, blip, harp, ubass, mute_tpt, bloop, ding, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1155          # TOTAL confirmed = TOTAL in remotion-demo/src/videos/headrush/story.ts
DUR = TOTAL / FPS; N = 1848000
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261130 + 23)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def gate(t0, t1, a=0.02, b=0.02, lo=0.0): return env([(0, lo), (max(0, t0 - a), lo), (t0, 1), (t1, 1), (t1 + b, lo), (DUR + 1, lo)])
mus, sfx, hit, amb, sfxR = (bus() for _ in range(5))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def SR_(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxR)   # bathroom-echo bus
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def tvfilt(x): return np.tanh(1.2 * peq(bp(x, 380, 6000, 2), 2600, 4, 1.0)) / 1.2
def cut_after(b, t, ramp=0.004):   # hard stop of a bus at time t (everything earlier survives)
    i = ns(t); b[:, i - ns(ramp):i] *= np.linspace(1, 0, ns(ramp))[None, :]; b[:, i:] = 0.0
tick = G.tick
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y

# ---------------- generic groove
def groove(t0, t1, bpm, prog, mel, mshift=0, busy=0, vol=1.0, swing=0.0, pad_on=False):
    """prog = [(bass_midi, [chord midi])] one per bar (4 beats); mel = [(beat, midi, dur)] over len(prog) bars"""
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            M(ubass(m2f(bm + (off if b_ else 0)), 0.8, r_(), 0.5), tb + b_ * bt, 0.42 * vol, 0, g)
        for b_ in (1.5, 3.5):
            for i, m in enumerate(ch): M(vibes(m2f(m), 0.42, r_(), 0.5, trem=0, trem_depth=0), tb + (b_ + swing) * bt + 0.004 * i, 0.06 * vol, -0.3 + 0.3 * i, g)
        for b_ in (1, 3): M(woodblock(r_(), 1300 if b_ == 1 else 1000, 0.4, 0.06), tb + b_ * bt, 0.05 * vol, -0.4, g)
        if busy:
            for b_ in (1, 3): M(snare(0.3, r_(), 0.08, buzz=True), tb + b_ * bt, 0.05 * busy * vol, 0.1, g)
            M(bassdrum(r_(), 0.5), tb, 0.1 * busy * vol, 0, g); M(bassdrum(r_(), 0.5), tb + 2 * bt, 0.08 * busy * vol, 0, g)
        if pad_on: M(pad([m2f(m) for m in ch], bar * 0.95, 0.3, r_(), 0.3, 0.4, 700), tb, 0.06 * vol, 0, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + b_ * bt + (swing * bt if (b_ % 1) else 0)
            M(pluck(m2f(m + mshift), 0.6, r_(), max(0.2, d * bt * 1.4), 0.8), tm, 0.14 * vol, 0.25, g)
            M(glock(m2f(m + mshift + 12), 0.4, r_(), 0.5), tm, 0.03 * vol, 0.35, g)
        rep += 1
    return g

def blackout_muffle(x, t0, t1, t2, t3, lvl=0.55):
    fc = lambda T: np.interp(T, [0, t0, t1, t2, t3, 99], [20000, 20000, 380, 380, 20000, 20000])
    lv = lambda T: np.interp(T, [0, t0, t1, t2, t3, 99], [1, 1, lvl, lvl, 1, 1])
    gfn = lambda T, Fq: (1 + (Fq[:, None] / fc(T)[None, :]) ** 4) ** -0.5 * lv(T)[None, :]
    return np.stack([shape(x[c], gfn, 2048, 256) for c in range(2)])

# ============================ MUSIC ============================
# A) SNACK 0-82 (C major, 124 bpm)
gA = groove(F(14), F(82) + 0.1, 124, [(36, [64, 67, 72]), (33, [64, 69, 72]), (41, [65, 69, 72]), (43, [62, 67, 71])],
            [(0, 76, 0.5), (0.5, 79, 0.5), (1, 84, 1), (2.5, 83, 0.5), (3, 79, 1), (4, 76, 0.5), (4.5, 77, 0.5), (5, 81, 1), (6.5, 79, 0.5), (7, 76, 1),
             (8, 77, 0.5), (8.5, 81, 0.5), (9, 84, 1), (10.5, 86, 0.5), (11, 84, 1), (12, 83, 0.5), (12.5, 79, 0.5), (13, 74, 1), (14, 79, 1), (15, 83, 0.5)])
mus += gA * gate(F(14), F(82) - 0.02, 0.05, 0.03)[None, :]
ev(F(14), "MUSIC A: playful C-major groove (ukulele/vibes/woodblock), stops at 'Seriously.'")
# snack-time ukulele + whistle sting 5-40 (original tune)
for i, (m, tq) in enumerate([(60, 5), (64, 5), (67, 5), (72, 5)]): M(pluck(m2f(m), 0.7, r_(), 0.6, 0.9), F(tq) + 0.012 * i, 0.12, -0.2 + 0.15 * i, None, "snack-time ukulele strum + whistle sting (5-40)" if i == 0 else None)
for i, (m, tq) in enumerate([(55, 14), (59, 14), (62, 14), (67, 14)]): M(pluck(m2f(m), 0.6, r_(), 0.5, 0.9), F(tq) + 0.012 * i, 0.08, 0.2)
wt0, wy = whistle([(0.0, 0.14, 79, 0.8), (0.17, 0.14, 83, 0.8), (0.34, 0.14, 86, 0.8), (0.55, 0.28, 84, 0.85), (0.9, 0.3, 79, 0.8)], r_())
M(wy, F(7) + wt0, 0.2, 0.15)
# B) WATER PARK 124-192 (F major, 108 bpm, lazy calypso)
gB = groove(F(124), F(194), 108, [(29, [60, 65, 69]), (26, [62, 65, 69]), (34, [62, 65, 70]), (36, [60, 64, 67])],
            [(0, 72, 0.75), (0.75, 77, 0.75), (1.5, 81, 0.5), (2, 79, 0.75), (3, 77, 1), (4, 74, 0.75), (4.75, 77, 0.75), (5.5, 81, 0.5), (6, 84, 1), (7.5, 81, 0.5),
             (8, 79, 0.75), (8.75, 77, 0.75), (9.5, 74, 0.5), (10, 72, 1), (11, 74, 0.5), (11.5, 77, 0.5), (12, 79, 1.5), (14, 77, 1)], swing=0.12, pad_on=True)
mus += gB * env([(0, 0), (F(124), 0), (F(132), 1), (F(188), 1), (F(196), 0), (DUR, 0)])[None, :]
ev(F(124), "MUSIC B: lazy F-major calypso for the leg-pool water park")
# heart pump 192-235: bare cello pedal + plucks under the thumps
M(cello(m2f(36), F(235) - F(194), 0.55, r_(), att=0.25, rel=0.2), F(194), 0.16, 0, None, "cello pedal under the heart pump (194-235)")
for i, m in enumerate([60, 64, 67, 64, 60, 64, 67, 64]): M(pluck(m2f(m), 0.5, r_(), 0.4, 0.4), F(198) + i * 0.5, 0.06, 0.2 * (-1) ** i)
# sad trombone 240-275 (tuba-voiced, falling, original)
for i, (m, d, tq) in enumerate([(58, 0.55, 243), (57, 0.55, 251), (55, 0.6, 259), (52, 1.5, 267)]):
    M(brass(m2f(m), d, 0.7, r_(), "soft", scoop=-30, rel=0.12, fall=1.8 if i == 3 else 0.6), F(tq), 0.22, -0.1, None, "sad trombone 'wah-wah-wah-waaah' (243-275)" if i == 0 else None)
# rising run to HQ 276-289
for i, m in enumerate([48, 52, 55, 60, 64, 67, 72, 76, 79]): M(pluck(m2f(m), 0.6, r_(), 0.3, 0.8), F(276) + i * 0.045, 0.1, -0.4 + 0.1 * i, None, "rising pluck run to HQ (276-289)" if i == 0 else None)
# power-down sag 289-320: sinking notes + drooping pad
for i, m in enumerate([72, 71, 69, 66, 62, 57, 52, 45]):
    M(bassoon(m2f(m - 12), 0.28 + 0.03 * i, 0.5, r_(), rel=0.12), F(291) + i * 0.4, 0.14 * (1 - 0.08 * i), 0.1, None, "power-down sag, battery low (291-320)" if i == 0 else None)
# music-box eeny-meeny 338-375
for i, m in enumerate([79, 76, 81, 77, 74, 79, 72, 76, 74, 72, 71]):
    M(musicbox(m2f(m + 12), 0.5, r_(), 0.8), F(339) + i * 0.105 * (1.0 if i < 9 else 1.8) + (0.0 if i < 9 else 0.35), 0.1, 0.3 * (-1) ** i, None, "music-box eeny-meeny plinks over the plugs (338-375)" if i == 0 else None)
# YANK 389: tiny stinger, then drained shimmer 419-470
M(timpani(m2f(40), 0.8, r_(), 1.2), F(389), 0.22, 0, None, "YANK stinger (389)")
for i, m in enumerate([84, 83, 79, 76, 72, 71, 67, 64]): M(glock(m2f(m), 0.4 * (1 - 0.1 * i), r_(), 1.5), F(421) + i * 0.24, 0.08 * (1 - 0.08 * i), 0.3 * (-1) ** i, None, "colour drains: thinning glock shimmer (419-470)" if i == 0 else None)
M(pad([m2f(60), m2f(67), m2f(71)], 1.7, 0.4, r_(), 0.5, 0.5, 600), F(419), 0.07)
cut_after(mus, F(480))      # HARD CUT 480: nothing carries over
ev(F(480), "HARD CUT 480: everything before is silenced")
# PEAK 480-548: wobbly brass WHOA sting at 488 (original)
def wob(f, d, vel=0.8):
    y = brass(f, d, vel, r_(), "horn", scoop=-45, rel=0.15, fall=-0.8)
    t = np.arange(len(y)) / SR
    return y * (0.78 + 0.22 * np.sin(TAU * 6.2 * t))
for i, (m, d, tq) in enumerate([(65, 0.22, 488), (62, 0.22, 488.5 + 0.0), (58, 0.22, 489), (55, 0.9, 489.4)]):
    M(wob(m2f(m), d, 0.8), F(tq) + (0.0 if i == 0 else 0.0), 0.25, -0.25 + 0.17 * i, None, "wobbly woozy brass 'WHOA' sting (488)" if i == 0 else None)
M(wob(m2f(53), 1.0, 0.7), F(496), 0.18, 0.1)
for i, m in enumerate([89, 93, 96, 101, 98, 94]): M(glock(m2f(m), 0.5, r_(), 1.0), F(499) + i * 0.13, 0.07, -0.5 + 0.2 * i, None, "glitter twinkles on the peak (499-535)" if i == 0 else None)

# C) NECK 556-652 (A minor sneaky pizz, 104 bpm)
gC = groove(F(556), F(652), 104, [(33, [57, 60, 64]), (33, [57, 60, 64]), (40, [56, 59, 62]), (33, [57, 60, 64])],
            [(0, 69, 0.5), (0.5, 72, 0.5), (1, 71, 0.5), (2, 69, 1), (4, 76, 0.5), (4.5, 75, 0.5), (5, 76, 0.5), (6, 72, 1), (8, 69, 0.5), (9, 72, 0.5), (10, 76, 1), (12, 75, 0.5), (13, 71, 1)], vol=0.85)
mus += gC * gate(F(556), F(652) - 0.01, 0.1, 0.03)[None, :]
ev(F(556), "MUSIC C: sneaky A-minor pizz in the neck club (556-652)")
for i, m in enumerate([40, 44, 47, 52]): M(timpani(m2f(m - 12), 0.9, r_(), 1.8), F(652) + 0.02 + 0.0 * i, 0.0)
M(timpani(m2f(33), 0.95, r_(), 2.0), F(652), 0.3, 0, None, "dramatic 'dun!' (652)")
M(brass(m2f(45), 0.8, 0.8, r_(), "tuba", scoop=-20, rel=0.2), F(652), 0.25)
M(pad([m2f(45), m2f(52), m2f(56)], 0.9, 0.5, r_(), 0.05, 0.3, 700), F(652), 0.12)
# tension riser 660-676
for i in range(10): M(timpani(m2f(33 + (i // 3) * 2), 0.5 + 0.04 * i, r_(), 0.5), F(655) + i * 0.14 * (1 - 0.02 * i), 0.1 + 0.015 * i)
mus_hold = mus.copy()

# D) SQUEEZE 676-841 (E minor, frantic 168 bpm)
gD = groove(F(676), F(841), 168, [(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [62, 66, 69]), (35, [59, 63, 66])],
            [(0, 76, 0.5), (0.5, 79, 0.5), (1, 83, 0.5), (1.5, 79, 0.5), (2, 76, 0.5), (3, 74, 0.5), (3.5, 76, 0.5), (4, 72, 0.5), (4.5, 76, 0.5), (5, 79, 0.5), (6, 84, 0.5), (6.5, 83, 0.5), (7, 79, 0.5),
             (8, 78, 0.5), (8.5, 81, 0.5), (9, 86, 0.5), (10, 81, 0.5), (11, 78, 0.5), (12, 76, 0.5), (12.5, 79, 0.5), (13, 83, 1), (14.5, 85, 0.5), (15, 83, 0.5)], busy=1.3, vol=1.0)
mus += gD * env([(0, 0), (F(676) - 0.01, 0), (F(676), 1), (F(835), 1), (F(841) - 0.02, 0.8), (F(841), 0), (DUR, 0)])[None, :]
ev(F(676), "MUSIC D: frantic E-minor 168 bpm (snare, kick, vibes) on SQUEEZE (676)")
for i in range(16): M(snare(0.25 + 0.04 * i, r_(), 0.08), F(709) + i * 0.09, 0.05 + 0.003 * i)           # turbo snare roll under the heart
for i in range(8): M(timpani(m2f(40 + (i % 2) * 7), 0.8, r_(), 0.5), F(709) + i * 0.18, 0.1)
# rocket-up elevator riser 770-781 -> FWOOMP 781, bright
for i, m in enumerate([64, 67, 71, 76, 79, 83, 88]): M(pluck(m2f(m), 0.7, r_(), 0.3, 0.9), F(771) + i * 0.045, 0.1, -0.5 + 0.15 * i, None, "rocket-launch run up (771-781)" if i == 0 else None)
for i, m in enumerate([64, 68, 71, 76]): M(brass(m2f(m), 0.2, 0.8, r_(), "stab", rel=0.1), F(781), 0.12, -0.3 + 0.2 * i)
# E) RELIEF 841-880 (C major)
gE = groove(F(841), F(886), 124, [(36, [64, 67, 72]), (43, [62, 67, 71])],
            [(0, 79, 0.5), (0.5, 84, 0.5), (1, 88, 1), (2.5, 86, 0.5), (3, 84, 1), (4, 79, 0.5), (4.5, 83, 0.5), (5, 86, 1), (6, 84, 1.5)], vol=0.8)
mus += gE * env([(0, 0), (F(841), 0), (F(843), 1), (F(872), 1), (F(883), 0), (DUR, 0)])[None, :]
ev(F(841), "MUSIC E: relief, bright C major under the stopwatch (841-880)")
for i, m in enumerate([60, 64, 67, 72, 76]): M(pluck(m2f(m), 0.7, r_(), 0.5, 0.9), F(840) + i * 0.035, 0.12, -0.3 + 0.15 * i)

# F) THE TURN 883: cool airy pad + flight arps (D major), heroic sting
mus_pre_turn = None
chords = [([50, 57, 62, 64, 66], 38), ([47, 54, 62, 66, 69], 35), ([43, 55, 62, 66, 71], 31), ([45, 57, 61, 64, 69], 33)]
tq = F(883); k = 0; BARF = 2.4
while tq < F(1112) - 0.1:
    ch, bm = chords[k % 4]
    M(pad([m2f(m) for m in ch], BARF * 0.98, 0.5, r_(), 0.9, 1.2, 1100), tq, 0.1, 0, None, "cool airy D-major synth pad (883)" if k == 0 else None)
    M(sub_bass(m2f(bm), BARF * 0.9, 0.5, 0.2), tq, 0.1)
    arp = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[3] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12]
    for j in range(12):
        m = arp[j % 8]
        M(pluck(m2f(m + (12 if j % 6 == 5 else 0)), 0.5, r_(), 0.35, 0.8), tq + j * BARF / 12, 0.045, 0.45 * np.sin(j * 1.3))
    k += 1; tq += BARF
# heroic brass sting 927-945 (original fanfare, D major)
for i, (m, d, t_) in enumerate([(62, 0.16, 927), (66, 0.16, 930), (69, 0.16, 933), (74, 0.5, 936), (73, 0.14, 941), (74, 0.7, 943)]):
    M(brass(m2f(m), d, 0.85, r_(), "horn", scoop=-25, rel=0.1), F(t_), 0.22, -0.2, None, "heroic little brass sting (927-945)" if i == 0 else None)
    M(brass(m2f(m - 12), d, 0.7, r_(), "tuba", rel=0.1), F(t_), 0.12)
M(timpani(m2f(38), 0.9, r_(), 1.6), F(943), 0.22)
# G-force tension 947-975: tremolo cello + rising chromatic pluck
M(cello(m2f(38), F(977) - F(947), 0.8, r_(), att=0.2, rel=0.1, trem=14, glide=12, swell=None), F(947), 0.2, 0, None, "G-force tremolo strings rising (947-975)")
for i in range(14): M(pluck(m2f(62 + i), 0.5, r_(), 0.2, 0.9), F(949) + i * 0.065 * (1 - 0.01 * i) * 1.0 + 0.0, 0.07, 0.3 * (-1) ** i)
for i in range(18): M(woodblock(r_(), 1500 + 80 * i, 0.4, 0.04), F(947) + i * 0.14 * (1 - 0.016 * i), 0.04)
# blackout 979-998: music is replaced by a low bed; pop back 998 with comic bounce
M(pluck(m2f(31), 0.9, r_(), 1.0, 0.2), F(998), 0.3, 0, None, "pop-back bounce (998)")
for i, m in enumerate([67, 71, 74, 79]): M(glock(m2f(m + 12), 0.6, r_(), 0.8), F(998) + 0.03 + i * 0.04, 0.08, -0.3 + 0.2 * i)
# comic squeeze march 1007-1075: sneaky bassoon oom-pah that strains upward
for k in range(9):
    tb = F(1008) + k * 0.46
    mb = 38 + (k // 3)
    M(bassoon(m2f(mb), 0.2, 0.7, r_(), rel=0.05), tb, 0.16, -0.1, None, "comic squeeze march, bassoon oom-pah straining upward (1008-1075)" if k == 0 else None)
    for i, m in enumerate([mb + 19, mb + 23, mb + 26]): M(pluck(m2f(m), 0.4, r_(), 0.15, 0.4), tb + 0.23 + 0.004 * i, 0.05, 0.2 * i - 0.2)
for i in range(12): M(cello(m2f(50 + i), 0.18, 0.6, r_(), att=0.02, rel=0.04), F(1040) + i * 0.15, 0.06 + 0.004 * i, 0.15)
# kettle-whistle tension: rising slide-whistle bed 1030-1075 (sfx-bus, see below)
# peak 1076-1112 strain: held kazoo-ish buzz rising, drops dead for the plink at 1082 and resolves 1112
M(kazoo([(0, 62), (0.7, 62), (1.3, 63), (2.5, 66), (3.4, 66)], 3.6, 0.5, r_()), F(1079), 0.07, 0.0, None, "strained kazoo drone under the toilet gag (1079-1112)")
M(glock(m2f(100), 0.7, r_(), 0.9), F(1082), 0.14, 0.2, None, "toilet-bubble PLINK (1082)")
for i, m in enumerate([74, 72, 71, 69, 67]): M(bassoon(m2f(m - 12), 0.14, 0.6, r_(), rel=0.06), F(1100) + i * 0.17, 0.14, 0.1, None, "droopy bassoon sigh-off (1100-1112)" if i == 0 else None)
# quiet evening game loop (TV chiptune) 1112-1142, very soft
for i, m in enumerate([64, 67, 72, 67, 65, 69, 72, 69]):
    M(tvfilt(chip(m2f(m), 0.1, 0.35, 0.5, rel=0.02)), F(1112) + i * 0.2, 0.1, 0.3, None, "TV game loop, quiet (1112-1142)" if i == 0 else None)
for i, m in enumerate([64, 67, 72, 67, 65, 69]): M(tvfilt(chip(m2f(m), 0.1, 0.35, 0.5, rel=0.02)), F(1112) + 1.6 + i * 0.2, 0.08, 0.3)
# button sting: proud DING 1142 + a one-note sparkle, done by ~38.35 s
M(ding(r_(), m2f(84), 1.0, 0.3), F(1142), 0.2, 0, None, "proud little DING + one-note button sting (1142)")
M(fm_bell(m2f(91), 0.25, 0.5, r=r_()), F(1142) + 0.12, 0.08, 0.15)
M(glock(m2f(96), 0.6, r_(), 0.25), F(1142) + 0.12, 0.05, -0.15)

# ============================ SFX ============================
# --- 0-14: game blips, controller clacks, the jump
for i, (m, tq) in enumerate([(72, 0.0), (76, 0.07), (79, 0.14), (84, 0.21), (79, 0.30), (76, 0.37)]):
    S(tvfilt(chip(m2f(m), 0.05, 0.6, 0.5, rel=0.01)), tq, 0.1, 0.5, "TV game chiptune blips (0-3)" if i == 0 else None)
for tq in [1, 4, 8]: S(add(woodblock(r_(), 2000, 0.5, 0.03), tick(r_(), 3500, 0.002, 0.5)), F(tq), 0.1, 0.4)
S(G.boing(r_(), 170, 0.75), F(3), 0.3, -0.1, "springy BOING jump (3-14)")
S(G.whoosh(0.4, r_(), 0.15, 400, 3500, width=0.8, tail=0.15, air=0.3), F(3), 0.18, 0, "jump whoosh (3-14)")
S(G.flump(r_()), F(14), 0.4, 0, "sofa-cushion fwump (14)")
S(thump(r_(), 110, 50, 1.0, 0.25, 0.06), F(14), 0.3, 0, "landing thud (14)")
S(G.squeak(r_(), 500, 800, 0.1, 0.3), F(15), 0.06, 0.2)
# --- 31-40 x-ray hum, wheee chorus, slide-whistle down 37-60
S(G.xray_vwoom(r_(), 0.9), F(31), 0.22, 0, "x-ray 'bzzzt-hum' as the circle opens (31-40)")
S(G.bzzzt(r_(), 0.3), F(31), 0.07, 0.1)
xh = bus(); n_h = ns(F(42) - F(34));
S(lp(np.sin(phase(np.full(ns(1.8), 120.0))) + 0.4 * np.sin(phase(np.full(ns(1.8), 240.5))) + 0.1 * G.crackle(r_(), 1.8, 40, (2000, 6000), None, 0.3)[:ns(1.8)], 2500) * np.hanning(ns(1.8)) ** 0.5, F(34), 0.1, 0, "cool electric hum while the circle holds (34-70)")
for i, (b_, tq, d, p) in enumerate([(520, 37, 0.8, -0.5), (610, 40, 0.7, 0.3), (700, 44, 0.75, -0.2), (560, 48, 0.8, 0.5), (650, 52, 0.7, 0.0), (760, 56, 0.7, -0.4)]):
    S(G.wheee(r_(), b_, d), F(tq), 0.14, p, "tiny red-cell chorus 'wheeee!' (37-62)" if i == 0 else None)
S(G.slide_whistle(r_(), [(0, 2200), (0.2, 1900), (0.5, 1100), (0.8, 700), (0.95, 420)], 0.95), F(37), 0.08, 0.1, "slide-whistle DOWN (37-60)")
S(G.slide_whistle(r_(), [(0, 1800), (0.4, 1400), (0.75, 600)], 0.75), F(49), 0.05, -0.2)
S(G.whoosh(0.8, r_(), 0.3, 300, 2200, width=0.9, tail=0.3, air=0.2), F(40), 0.1, 0.0)
# --- 82 twinkle
S(ding(r_(), m2f(100), 1.0, 0.9), F(82), 0.2, 0.35, "single tiny 'ting' (82) then a beat of silence")
# --- 96-130 whoosh into the circle, water park fades up
S(G.whoosh(F(130) - F(96), r_(), 0.7, 250, 4200, width=0.9, tail=0.3, air=0.3), F(96), 0.28, 0, "whoosh INTO the circle (96-130)")
S(G.slide_whistle(r_(), [(0, 1500), (0.04, 2300), (0.12, 2300), (0.22, 1500)], 0.22), F(112), 0.035, 0.5, "lifeguard pea-whistle (112)")
for i, tq in enumerate([121, 127, 133, 139, 145]):
    S(add(G.slide_whistle(r_(), [(0, 1500 + 100 * (i % 3)), (0.18, 500 + 60 * i)], 0.2) * 0.4, G.whoosh(0.3, r_(), 0.08, 800, 3500, 0.8, 0.12, 0.3)), F(tq), 0.1, -0.4 + 0.2 * i, "slide 'zwoop's, one per cell (121-165)" if i == 0 else None)
S(G.bubbles(1.6, r_(), 40, 250, 1200, (0.01, 0.04), rise=(3, 8)), F(136), 0.18, 0.3, "bubbly level-rise gurgle (136-190)")
for i, tq in enumerate([150, 154, 158, 162, 166]): S(G.bloop(250 + 30 * i, 900 + 50 * i, 0.2, 0.5), F(tq), 0.08, 0.3 * (-1) ** i)
# --- 169 cannonball splash + crowd yaaay
H(G.splash_big(r_()), F(169), 0.5, 0, "CANNONBALL SPLASH (169)")
for i in range(4): S(G.hurrah(r_(), 400 + 60 * i, 1.0, True), F(172) + 0.04 * i, 0.1, -0.5 + 0.35 * i, "tiny crowd 'yaaay' (172)" if i == 0 else None)
# --- 182-198 elevator whoosh, heart pump 192-235
S(G.whoosh(F(198) - F(182), r_(), 0.9, 200, 3500, width=0.9, tail=0.2, air=0.2), F(182), 0.25, 0, "rising elevator whoosh (182-198)")
S(G.whirr(0.5, r_(), 110, 420), F(188), 0.05, 0)
beat = 60 / 72.0; k = 0
while F(192) + k * beat < F(237):
    tb = F(192) + k * beat
    H(add(thump(r_(), 120, 42, 1.0, 0.3, 0.09), 0.6 * lp(G.thump(r_(), 70, 40, 0.8, 0.3, 0.12), 150)), tb, 0.38, 0, "heart pump 'ka-THUMP' (192-235)" if k == 0 else None)
    S(thump(r_(), 150, 55, 0.7, 0.2, 0.05), tb - 0.17, 0.12, 0)            # the 'ka'
    k += 1
for i, tq in enumerate([196, 205, 214, 223, 231]): S(G.squeak(r_(), 600 + 40 * i, 900 + 80 * i, 0.3, 0.3, 17), F(tq), 0.08, -0.5, "crank squeaks (196-231)" if i == 0 else None)
# --- 240-275 returns chute: plip, plop, sad trombone (music)
S(G.plip(r_()), F(247), 0.35, 0.4, "pathetic 'plip' (247)"); S(G.bloop(180, 300, 0.2, 0.7), F(262), 0.25, 0.4, "'plop' (262)")
S(G.tumbleweed(1.4, r_()), F(255), 0.1, 0, "empty conveyor tumbleweed creak (255)")
S(G.clank(r_(), 330, 0.6), F(256), 0.05, 0.3)
# --- 276-289 rising whoosh to HQ; 289-320 power-down hums, battery boops
S(G.whoosh(F(289) - F(276), r_(), 0.85, 250, 3800, width=0.9, tail=0.2, air=0.2), F(276), 0.25, 0, "rising whoosh to HQ (276-289)")
for i, tq in enumerate([293, 300, 307, 314]): S(blip(880 - 40 * i, 880 - 40 * i, 0.12, 0.5, 0, 0.2), F(tq), 0.1, 0.3, "battery-low 'boop-boop-boop' (293-314)" if i == 0 else None); S(blip(880 - 40 * i, 880 - 40 * i, 0.12, 0.5, 0, 0.2), F(tq) + 0.2, 0.08, 0.3)
S(G.power_down(r_(), 2.4, 260, 34), F(298), 0.28, 0, "switchboard power-down hum winding down (298-320)")
S(G.power_down(r_(), 1.3, 440, 70), F(310), 0.1, 0.4)
# --- 338-375 hmm, 389 YANK
S(G.hm(r_(), 150, 0.55), F(341), 0.12, 0, "operator 'hmm' (341)")
for i, tq in enumerate([348, 356, 364, 372]): S(G.switch_click(r_()), F(tq), 0.1, -0.3 + 0.2 * i)
S(add(G.rubber_snap(r_()), G.stamp(r_()) * 0.5), F(389), 0.45, 0, "cable YANK 'THWOK' (389)")
S(G.zap(r_(), 0.35), F(390), 0.14, 0.1, "spark crackle (390)")
S(G.crackle(r_(), 0.7, 120, (2500, 9000), [(0, 1), (0.3, 0.4), (1, 0)], 0.6), F(391), 0.2, 0.3)
# --- 419-470 greyout: descending synth wahhh + glitter shimmer
S(G.power_down(r_(), 2.0, 700, 70), F(419), 0.2, 0, "colour drains: descending synth 'wahhh' (419-470)")
S(G.sparkler(2.2, r_()), F(423), 0.18, 0, "glitter shimmer (423-478)")
# --- 480 HARD CUT
cut_after(sfx, F(480)); cut_after(hit, F(480))
src = glock(m2f(72), 0.8, r_(), 1.0) + 0.5 * brass(m2f(60), 0.5, 0.8, r_(), "horn")[:ns(1.0)] if False else (lp(colored(ns(0.8), r_(), 0.4), 5000) + np.sin(phase(np.full(ns(0.8), 330.0))))
S(G.record_scratch(r_(), src, 0.45), F(480), 0.5, 0, "HARD CUT record-scratch (480)")
# woozy wobbly ringing 480-548 (eeee ring: detuned high sines with wobble, fades 535-548)
n_r = ns(F(548) - F(481)); t_r = np.arange(n_r) / SR
ring = (np.sin(phase(2480 * (1 + 0.012 * np.sin(TAU * 3.1 * t_r)))) + 0.7 * np.sin(phase(2523 * (1 + 0.015 * np.sin(TAU * 2.3 * t_r + 1)))) + 0.3 * np.sin(phase(1240 * (1 + 0.01 * np.sin(TAU * 3.1 * t_r))))) * (0.6 + 0.4 * np.sin(TAU * 4.4 * t_r))
ring *= np.interp(t_r, [0, 0.03, F(535) - F(481), F(548) - F(481)], [0, 1, 0.7, 0])
S(ring, F(481), 0.08, 0, "woozy wobbly ringing 'eeee' (481-548, fades 535-548)")
S(G.whoosh(0.6, r_(), 0.1, 300, 3000, 0.9, 0.3, 0.2), F(480) + 0.05, 0.1, 0, "camera-kick flash whoosh (481)")
H(G.thump(r_(), 140, 45, 1.0, 0.5, 0.15), F(488), 0.3, 0, "WHOA impact (488)")
for i, (tq, p) in enumerate([(492, -0.7), (497, 0.6), (503, -0.3), (508, 0.8), (514, -0.6), (520, 0.4), (526, -0.8)]):
    S(G.bird_chirps(0.5, r_(), 3, "sparrow") * 1.0, F(tq), 0.1, p, "cartoon birdies tweeting (492-530)" if i == 0 else None)
S(G.sparkler(1.6, r_()), F(500), 0.14, 0.2)
S(G.sparkler(1.2, r_()), F(520), 0.1, -0.2)
# --- 538-572 whoosh into the neck; club
S(G.whoosh(F(572) - F(538), r_(), 0.8, 250, 4200, width=0.9, tail=0.3, air=0.3), F(538), 0.26, 0, "whoosh into the neck (538-572)")
S(G.xray_vwoom(r_(), 0.8), F(540), 0.1, 0, "neck x-ray opening (540)")
# --- 601-613 badge flips + glint, 652 needle drop, 676 megaphone SQUEEZE + siren
for i, tq in enumerate([601, 604]): S(G.flap(r_(), 0.1, 0.5, 1200, 7000), F(tq), 0.18, -0.4 + 0.8 * i, "two badge flips 'fwip-fwip' (601-604)" if i == 0 else None)
S(G.shing(r_()), F(612), 0.12, 0.2, "badge glint 'ting' (612)")
S(G.slide_whistle(r_(), [(0, 1400), (0.45, 90)], 0.5) * 0.7, F(649), 0.22, 0, "gauge needle drop, falling 'dwoooop' (649-660)")
S(blip(500, 60, 0.5, 0.8, 0, 0.3), F(652), 0.12, 0)
S(G.yelp(r_(), 800, 0.22), F(656), 0.08, -0.4, "bouncers' '!!' (656)"); S(G.yelp(r_(), 700, 0.22), F(656) + 0.04, 0.08, 0.4)
meg = G.klaxon(r_(), 0.5); meg = np.tanh(3 * peq(bp(meg, 500, 3500, 2), 1500, 8, 1.0)) * np.exp(-np.linspace(0, 1.2, len(meg)))
H(add(meg, tvfilt(G.honk(r_(), 380, 0.35)) * 0.5), F(676), 0.35, 0, "MEGAPHONE squawk 'SQUEEZE!' (676)")
H(G.thump(r_(), 100, 45, 1.0, 0.3, 0.08), F(676), 0.25, 0)
# siren 676-841: swept sine wail
n_s = ns(F(841) - F(676)); t_s = np.arange(n_s) / SR
f_s = 700 + 260 * np.sin(TAU * 1.3 * t_s) + 80 * np.sin(TAU * 2.6 * t_s)
siren = lp(np.tanh(2.0 * (np.sin(phase(f_s)) + 0.35 * np.sin(2 * phase(f_s)))), 4500) * np.interp(t_s, [0, 0.05, t_s[-1] - 0.1, t_s[-1]], [0, 1, 1, 0])
sir = np.stack([siren, np.roll(siren, ns(0.004))]); place(hit, sir, F(676), 0.09); ev(F(676), "red-beacon ALARM SIREN (676-841, stops at 841)")
# 682-709 falling whoosh
S(G.whoosh(F(709) - F(682), r_(), 0.7, 3500, 250, width=0.9, tail=0.3, air=0.2), F(682), 0.28, 0, "falling whoosh down the tower (682-709)")
S(G.slide_whistle(r_(), [(0, 1800), (1.0, 250)], 1.0) * 0.5, F(683), 0.08, 0.3)
# --- 709-735 turbo heart
beat2 = 60 / 140.0; k = 0
while F(709) + k * beat2 < F(737):
    tb = F(709) + k * beat2
    for off, a in ((0, 1.0), (0.14, 0.75)):
        H(thump(r_(), 130, 45, 1.0, 0.25, 0.07), tb + off, 0.3 * a, 0, "turbo heart 'BA-DUM BA-DUM' (709-735)" if k == 0 and off == 0 else None)
    k += 1
S(G.engine(F(740) - F(709), r_(), 0.3, [(0, 0.1), (0.4, 0.9), (1, 1)]), F(709), 0.5, 0, "revving engine (709-740)")
S(G.rattle(F(735) - F(709), r_(), 55, None, True), F(709), 0.14, 0.3, "crank rattling (709-735)")
S(lp(hp(colored(ns(1.2), r_(), 0.2), 3000), 9000) * np.interp(np.arange(ns(1.2)) / SR, [0, 0.1, 0.8, 1.2], [0, 1, 0.7, 0]), F(716), 0.14, 0, "steam hiss (716-745)")
S(lp(hp(colored(ns(1.2), r_(), 0.2), 3000), 9000) * np.interp(np.arange(ns(1.2)) / SR, [0, 0.1, 0.8, 1.2], [0, 1, 0.7, 0]), F(726), 0.12, 0.4)
# --- 745-768 toothpaste-tube squeezes x3
for i, tq in enumerate([745, 753, 761]): S(add(G.hose_squish(r_(), 0.5), G.squeak(r_(), 600 + 150 * i, 1300 + 200 * i, 0.3, 0.5, 40) * 0.6), F(tq), 0.3, -0.5 + 0.5 * i, "rubbery squeeze 'skrrrnch' x3 (745-768)" if i == 0 else None)
# --- 781-830 tube elevator launch
H(add(G.rubber_snap(r_()), 0.7 * G.big_pop(r_())), F(781), 0.35, 0, "pneumatic 'FWOOOMP' launch (781)")
S(G.whoosh(F(830) - F(781), r_(), 1.3, 200, 5000, width=0.9, tail=0.6, air=0.3), F(782), 0.3, 0, "rising whoosh up the tube (782-830)")
for i, tq in enumerate([788, 797, 806, 815]): S(G.wheee(r_(), 600 + 40 * i, 0.55), F(tq), 0.07, -0.6 + 0.4 * i, "tiny 'wheee's riding up (788-815)" if i == 0 else None)
# --- 830-841 pop pop pop + cheer; 838 CLICK + vwoom; 841 stopwatch
for i, tq in enumerate([830, 833, 836]): S(add(G.bloop(300 + 120 * i, 1000 + 200 * i, 0.12, 0.6), tick(r_(), 4000, 0.003, 0.8)), F(tq), 0.18, -0.4 + 0.4 * i, "cells tumble out 'pop-pop-pop' (830-836)" if i == 0 else None)
S(G.applause(1.6, r_(), 14), F(833), 0.1, 0, "mini crowd cheer (833-)")
for i in range(3): S(G.hurrah(r_(), 380 + 70 * i, 1.0, True), F(832) + 0.05 * i, 0.08, -0.4 + 0.4 * i)
S(G.switch_click(r_()), F(838), 0.35, 0, "plug back in 'CLICK' (838)")
S(G.zhoom(r_(), 0.9, 60, 400), F(838) + 0.03, 0.3, 0, "power-up 'vwoom', lights on (838)")
for i, tq in enumerate([846, 853]): S(add(G.timer_tick(r_()), 0.4 * G.clock_tick(r_(), i % 2 == 1)), F(tq), 0.15, 0.3); S(G.timer_tick(r_()), F(tq) + 0.5, 0.12, 0.3, "stopwatch 'tick-tick' (846-860)" if i == 0 else None)
S(G.timer_tick(r_()), F(860), 0.14, 0.3)
S(ding(r_(), m2f(88), 1.0, 1.0), F(863), 0.35, 0.1, "stopwatch DING '3 SEC' (863)")
# --- 866-900 whoosh into the screen, jet roar fades in; 883 THE TURN
S(G.whoosh(F(900) - F(866), r_(), 0.7, 250, 4500, width=0.9, tail=0.3, air=0.3), F(866), 0.28, 0, "whoosh into the screen (866-900)")
S(G.xray_vwoom(r_(), 0.7), F(870), 0.06, 0)
S(G.rumble(2.0, r_(), True), F(881), 0.2, 0, "distant jet rumble under THE TURN (883)")
# --- 927-945 jet flyby; 947-975 hard turn; 979-1000 blackout
S(G.doppler_zing(r_(), 1.4), F(927), 0.3, -0.2, "jet flyby whoosh, doppler (927-945)")
S(G.whoosh(1.2, r_(), 0.5, 400, 4000, 0.9, 0.5, 0.3), F(930), 0.28, 0.4)
S(G.creak(F(975) - F(950), r_(), 40, 130) * 1.0, F(950), 0.22, -0.2, "engine strain creaking (950-975)")
n_w = ns(F(978) - F(947)); t_w = np.arange(n_w) / SR; u_w = t_w / t_w[-1]
wub = (np.sin(phase(70 + 40 * u_w)) + 0.5 * np.sin(phase(2 * (70 + 40 * u_w)))) * (0.55 + 0.45 * np.sin(phase(3.5 + 9 * u_w))) * np.interp(u_w, [0, 0.1, 0.9, 1], [0, 1, 1, 0.5])
S(wub, F(947), 0.35, 0, "rising G-force 'wub-wub' (947-978)")
for i, tq in enumerate(np.linspace(950, 976, 16) ** 1.0):
    pass
tb_ = F(950)
while tb_ < F(977):
    S(blip(1800, 1800, 0.05, 0.4, 0, 0.1), tb_, 0.08, 0.5, "HUD beeps getting faster (950-977)" if tb_ == F(950) else None)
    tb_ += 0.5 - 0.4 * (tb_ - F(950)) / (F(977) - F(950))
# blackout heartbeat 979-998 (kept in sfx; the muffle below leaves it alone because it is added after)
hb = bus(); place(hb, pan(G.heartbeat(F(998) - F(979) + 0.3, r_(), 52), 0), F(979), 1.0)
S(G.big_pop(r_()) * 0.7, F(998), 0.3, 0, "sound pops back (998)")
S(G.whoosh(0.4, r_(), 0.1, 500, 5000, 0.9, 0.2, 0.3), F(997), 0.12, 0)
# jet roar 866-1118 ambience below
# --- 1016-1070 comic strain "nnnngh" muffled, creaky leather, kettle whistle tension
def strain(d, base, r, rise=0.0):
    y = G.grunt(r, base, d)
    return y
for i, (tq, d, b_) in enumerate([(1018, 0.9, 110), (1035, 1.1, 118), (1052, 1.5, 128)]):
    S(lp(strain(d, b_, r_()), 1400), F(tq), 0.35, 0, "comic strain 'nnnnngh', muffled through the mask (1018-1070)" if i == 0 else None)
S(G.creak(F(1070) - F(1020), r_(), 30, 70, scale=0.8), F(1020), 0.12, -0.3, "creaky leather (1020-1070)")
kt = G.slide_whistle(r_(), [(0, 900), (1.2, 1150), (2.4, 1500), (3.2, 2400), (3.8, 3100)], 3.8) * np.interp(np.arange(ns(3.8)) / SR, [0, 1, 3.2, 3.8], [0.15, 0.5, 1, 0.0])
S(kt, F(1036), 0.045, 0.25, "rising kettle-whistle tension (1036-1075)")
# --- 1076-1112 toilet gag: tiny bathroom echo + strain peak + plink
SR_(lp(G.grunt(r_(), 135, 1.8), 1800), F(1078), 0.4, 0, "strain peak in a tiny bathroom echo (1078-1112)")
SR_(lp(G.grunt(r_(), 150, 1.2), 1800), F(1096), 0.35, 0)
SR_(add(G.bloop(900, 2600, 0.15, 0.8, 0.04), G.bubbles(0.2, r_(), 40, 1500, 4000, (0.002, 0.006), rise=(10, 25)) * 0.4), F(1082), 0.3, 0.2, "cartoon 'plink' as the toilet bubble pops in (1082)")
S(G.squeak(r_(), 700, 1100, 0.2, 0.3, 25), F(1100), 0.07, 0.1, "toilet-roll paper rustle / squeak (1100)")
S(G.page(r_(), 0.5), F(1101), 0.1, 0.3)
# --- 1104-1132 whoosh into the face; BEAN's nngh; careful rise
S(G.whoosh(F(1132) - F(1104), r_(), 0.7, 250, 4000, 0.9, 0.35, 0.3), F(1104), 0.22, 0, "whoosh (1104-1132)")
for i, tq in enumerate([1118, 1124]): S(lp(G.grunt(r_(), 175, 0.28), 2000), F(tq), 0.18, 0.2, "BEAN's tiny matching 'nnngh' (1118-1127)" if i == 0 else None)
S(G.creak(F(1142) - F(1130), r_(), 60, 100, scale=0.6), F(1130), 0.1, 0.2, "soft sofa creak (1130-1142)")
n_b = ns(1.1); t_b = np.arange(n_b) / SR
S(bp(colored(n_b, r_(), 0.5), 400, 3000, 1) * np.sin(np.pi * t_b / 1.1) ** 2, F(1131), 0.05, 0, "held breath (1131-1141)")

# ============================ AMBIENCE ============================
room = bus(); place(room, G.room_tone(DUR, r_()), 0, 0.6)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(room, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.08)
amb += room * env([(0, 0), (0.03, 1), (F(96), 1), (F(115), 0), (DUR, 0)])[None, :]
ev(0.0, "AMB: golden living room tone (0-96)")
wp = bus(); place(wp, G.water_bed(F(196) - F(96) + 1, r_(), 1.0), F(96) - 0.5, 0.6); place(wp, widen(G.bird_chirps(F(196) - F(96), r_(), 0.3, "sparrow"), r_(), 11, 1.0), F(96), 0.4)
amb += wp * env([(0, 0), (F(96), 0), (F(126), 1), (F(182), 1), (F(198), 0), (DUR, 0)])[None, :]
ev(F(96), "AMB: water-park splashes + crowd (96-198)")
bodyh = bus(); place(bodyh, G.control_hum(F(480) - F(190), r_()), F(190), 0.5)
amb += bodyh * env([(0, 0), (F(190), 0), (F(210), 0.5), (F(276), 0.5), (F(289), 1), (F(320), 1), (F(330), 0.6), (F(419), 0.5), (F(470), 0.2), (F(480) - 0.004, 0.15), (F(480), 0), (DUR, 0)])[None, :]
ev(F(190), "AMB: body-city hum / switchboard (190-480)")
amb_pre = amb.copy(); cut_after(amb, F(480))
clubn = bus()
bt_c = 60 / 124.0; k = 0
while F(538) + k * bt_c < F(676):
    place(clubn, pan(lp(thump(r_(), 100, 50, 1.0, 0.3, 0.08) * 1.0, 140), 0), F(538) + k * bt_c, 0.9); k += 1
place(clubn, lp(colored(ns(F(676) - F(538)), r_(), 0.8), 700) * 0.12 * np.stack([np.ones(1), np.ones(1)])[:, :1], F(538), 1.0) if False else None
for ch in range(2): clubn[ch, ns(F(538)):ns(F(676))] += lp(colored(ns(F(676) - F(538)), r_(), 0.8), 600) * 0.1
amb += clubn * env([(0, 0), (F(538), 0), (F(556), 1), (F(645), 1), (F(652), 0.3), (F(660), 0.1), (F(676), 0), (DUR, 0)])[None, :]
ev(F(538), "AMB: muffled club bass thump behind a door (538-676)")
# jet roar 866-1118 (stereo engine), muffles in blackout via the global muffle
jet = G.engine(F(1118) - F(866), r_(), 0.0, [(0, 0.0), (F(883) - F(866), 0.7), (F(927) - F(866), 1.0), (F(947) - F(866), 1.3), (F(975) - F(866), 1.5), (F(1000) - F(866), 1.0), (F(1100) - F(866), 0.7), (F(1118) - F(866), 0.0)])
jetb = bus(); place(jetb, jet, F(866), 1.0)
place(jetb, G.breeze(F(1118) - F(866), r_(), 1.0, 0.3, 1400), F(866), 0.7)
amb += jetb
ev(F(866), "AMB: jet-engine roar + wind (866-1118; G-force swell 947-975)")
eve = bus(); place(eve, G.room_tone(DUR, r_(), 0.7), 0, 0.7)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(eve, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.07)
tvg = bus(); hy = sum(np.sin(k * phase(np.full(N, 60.0))) / k ** 1.3 for k in range(1, 7))
place(tvg, widen(lp(colored(N, r_(), 0.5), 6000) * 0.03 * (0.8 + 0.2 * np.sin(TAU * 12 * TIME)) + hy * 0.01, r_(), 9, 0.7), 0)
amb += (eve + tvg) * env([(0, 0), (F(1104), 0), (F(1118), 1), (DUR, 1)])[None, :]
ev(F(1104), "AMB: evening room tone, quiet TV loop (1104-1155)")

# ============================ ROOMS + MUFFLE ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.4, 13, hf=1.6); IR_BATH = make_ir(1.3, 77, hf=1.5, early=[(0.006, 0.5, -0.4), (0.011, 0.4, 0.4), (0.017, 0.3, -0.2)])
mus = mus + 0.1 * convolve_st(mus, IR_MUS)
sfx = sfx + 0.1 * convolve_st(sfx, IR_ROOM) + 0.45 * convolve_st(sfxR, IR_BATH)[:, :N] + 0.5 * sfxR
amb = amb + 0.06 * convolve_st(amb, IR_ROOM)
def trim(x): return x[:, :N]
mus, sfx, amb = trim(mus), trim(sfx), trim(amb)
# the 480 HARD CUT must also silence sfx/hit tails that cross it (sounds starting at/after 480 are placed after the cut: protected by the 2-pass below)
# BLACKOUT 979-998: all non-voice goes muffled and quiet, then pops back
mus = blackout_muffle(mus, F(977), F(984), F(996), F(999), 0.35)
sfx = blackout_muffle(sfx, F(977), F(984), F(996), F(999), 0.4)
hit = blackout_muffle(hit, F(977), F(984), F(996), F(999), 0.4)
amb = blackout_muffle(amb, F(977), F(984), F(996), F(999), 0.7)
sfx = sfx + hb * 0.55; ev(F(979), "BLACKOUT: everything muffles to a low heartbeat (979-998)")

# ============================ MIX ============================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -16.0)); SFX_T = float(os.environ.get("SFX_T", -21.5))
HIT_T = float(os.environ.get("HIT_T", -10.5)); AMB_T = float(os.environ.get("AMB_T", -30.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-9.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-4.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-3.0 * duck) / 20)
raw = hp(v + m + s + hm + a, 25)
def limit(x): return limiter(x, -1.35, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(12):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
# the last sting must be finished: gentle fade on the final 0.12 s only
tail_n = ns(0.12); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
seg = mix[:, ns(F(1142)) + ns(0.45):]; print("last-sting tail: peak after 38.52 s", round(20 * np.log10(np.abs(mix[:, ns(38.3):]).max() + 1e-12), 1), "dBFS; final 120 ms peak", round(20 * np.log10(np.abs(mix[:, -tail_n:]).max() + 1e-12), 1))
for ch in (0, 1):
    d = np.abs(np.diff(mix[ch])); print("ch", ch, "max sample step", round(float(d.max()), 3), "at", round(int(d.argmax()) / SR, 3))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
