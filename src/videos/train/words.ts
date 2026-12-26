// GENERATED from /home/user/train-short/voice/words.json (53 words, last word "you!" ends 16.78 s = frame 503; voice.wav 18.4 s,
// the pause is already in it before "Now the weird part" . Do not edit by hand (regenerate: python3 src/videos/train/genwords.py src/videos/train/words.ts).
// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Train.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y
// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: "cant"); repeats get a
// numeric suffix in order (you2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.
// Repeats: train2, it2, your2, it3, you2, your3, feel2, a2, so2, your4, you3, your5, brain2, you4
export const WORDS: { w: string; s: number; e: number }[] = [{"w": "Your", "s": 0.0, "e": 0.163}, {"w": "train", "s": 0.197, "e": 0.418}, {"w": "starts", "s": 0.464, "e": 0.697}, {"w": "MOVING!", "s": 0.778, "e": 1.312}, {"w": "Except...", "s": 1.445, "e": 1.933}, {"w": "it", "s": 2.026, "e": 2.142}, {"w": "ISN'T!", "s": 2.188, "e": 2.594}, {"w": "It's", "s": 2.728, "e": 2.89}, {"w": "the", "s": 2.925, "e": 3.006}, {"w": "OTHER", "s": 3.099, "e": 3.378}, {"w": "train!", "s": 3.436, "e": 3.947}, {"w": "So", "s": 4.08, "e": 4.208}, {"w": "why", "s": 4.254, "e": 4.393}, {"w": "did", "s": 4.44, "e": 4.521}, {"w": "you", "s": 4.568, "e": 4.637}, {"w": "FEEL", "s": 4.73, "e": 5.009}, {"w": "it?!", "s": 5.078, "e": 5.241}, {"w": "Your", "s": 5.374, "e": 5.514}, {"w": "brain", "s": 5.583, "e": 5.897}, {"w": "has", "s": 5.966, "e": 6.094}, {"w": "a", "s": 6.141, "e": 6.164}, {"w": "RULE!", "s": 6.257, "e": 6.721}, {"w": "If", "s": 6.855, "e": 6.983}, {"w": "EVERYTHING", "s": 7.041, "e": 7.355}, {"w": "outside", "s": 7.401, "e": 7.807}, {"w": "moves...", "s": 7.854, "e": 8.295}, {"w": "it", "s": 8.388, "e": 8.504}, {"w": "must", "s": 8.562, "e": 8.748}, {"w": "be", "s": 8.806, "e": 8.934}, {"w": "YOU!", "s": 9.003, "e": 9.456}, {"w": "And", "s": 9.589, "e": 9.705}, {"w": "your", "s": 9.752, "e": 9.856}, {"w": "inner", "s": 9.914, "e": 10.088}, {"w": "ear", "s": 10.158, "e": 10.355}, {"w": "can", "s": 10.402, "e": 10.506}, {"w": "barely", "s": 10.564, "e": 10.878}, {"w": "feel", "s": 10.948, "e": 11.18}, {"w": "a", "s": 11.226, "e": 11.249}, {"w": "SOFT", "s": 11.273, "e": 11.574}, {"w": "start!", "s": 11.621, "e": 12.12}, {"w": "So", "s": 12.253, "e": 12.416}, {"w": "your", "s": 12.474, "e": 12.59}, {"w": "eyes", "s": 12.659, "e": 12.822}, {"w": "WIN!", "s": 12.903, "e": 13.391}, {"w": "You", "s": 13.525, "e": 13.63}, {"w": "didn't", "s": 13.688, "e": 13.862}, {"w": "go", "s": 13.885, "e": 14.013}, {"w": "ANYWHERE...", "s": 14.094, "e": 14.791}, {"w": "your", "s": 14.924, "e": 15.052}, {"w": "brain", "s": 15.11, "e": 15.458}, {"w": "left", "s": 15.551, "e": 15.829}, {"w": "WITHOUT", "s": 15.887, "e": 16.282}, {"w": "you!", "s": 16.34, "e": 16.781}];
/** word start times (s) */
export const W = {
  your: 0.0, train: 0.197, starts: 0.464, moving: 0.778, except: 1.445, it: 2.026, isnt: 2.188, its: 2.728, the: 2.925, other: 3.099,
  train2: 3.436, so: 4.08, why: 4.254, did: 4.44, you: 4.568, feel: 4.73, it2: 5.078, your2: 5.374, brain: 5.583, has: 5.966, a: 6.141,
  rule: 6.257, if: 6.855, everything: 7.041, outside: 7.401, moves: 7.854, it3: 8.388, must: 8.562, be: 8.806, you2: 9.003, and: 9.589,
  your3: 9.752, inner: 9.914, ear: 10.158, can: 10.402, barely: 10.564, feel2: 10.948, a2: 11.226, soft: 11.273, start: 11.621,
  so2: 12.253, your4: 12.474, eyes: 12.659, win: 12.903, you3: 13.525, didnt: 13.688, go: 13.885, anywhere: 14.094, your5: 14.924,
  brain2: 15.11, left: 15.551, without: 15.887, you4: 16.34,
} as const;
export type WordKey = keyof typeof W;
/** word start FRAMES (30 fps) */
export const WF = {
  your: 0, train: 6, starts: 14, moving: 23, except: 43, it: 61, isnt: 66, its: 82, the: 88, other: 93, train2: 103, so: 122, why: 128,
  did: 133, you: 137, feel: 142, it2: 152, your2: 161, brain: 167, has: 179, a: 184, rule: 188, if: 206, everything: 211, outside: 222,
  moves: 236, it3: 252, must: 257, be: 264, you2: 270, and: 288, your3: 293, inner: 297, ear: 305, can: 312, barely: 317, feel2: 328,
  a2: 337, soft: 338, start: 349, so2: 368, your4: 374, eyes: 380, win: 387, you3: 406, didnt: 411, go: 417, anywhere: 423, your5: 448,
  brain2: 453, left: 467, without: 477, you4: 490,
} as const;
/** word end times (s) */
export const WE = {
  your: 0.163, train: 0.418, starts: 0.697, moving: 1.312, except: 1.933, it: 2.142, isnt: 2.594, its: 2.89, the: 3.006, other: 3.378,
  train2: 3.947, so: 4.208, why: 4.393, did: 4.521, you: 4.637, feel: 5.009, it2: 5.241, your2: 5.514, brain: 5.897, has: 6.094, a: 6.164,
  rule: 6.721, if: 6.983, everything: 7.355, outside: 7.807, moves: 8.295, it3: 8.504, must: 8.748, be: 8.934, you2: 9.456, and: 9.705,
  your3: 9.856, inner: 10.088, ear: 10.355, can: 10.506, barely: 10.878, feel2: 11.18, a2: 11.249, soft: 11.574, start: 12.12, so2: 12.416,
  your4: 12.59, eyes: 12.822, win: 13.391, you3: 13.63, didnt: 13.862, go: 14.013, anywhere: 14.791, your5: 15.052, brain2: 15.458,
  left: 15.829, without: 16.282, you4: 16.781,
} as const;
/** word END frames */
export const WEF = {
  your: 5, train: 13, starts: 21, moving: 39, except: 58, it: 64, isnt: 78, its: 87, the: 90, other: 101, train2: 118, so: 126, why: 132,
  did: 136, you: 139, feel: 150, it2: 157, your2: 165, brain: 177, has: 183, a: 185, rule: 202, if: 209, everything: 221, outside: 234,
  moves: 249, it3: 255, must: 262, be: 268, you2: 284, and: 291, your3: 296, inner: 303, ear: 311, can: 315, barely: 326, feel2: 335,
  a2: 337, soft: 347, start: 364, so2: 372, your4: 378, eyes: 385, win: 402, you3: 409, didnt: 416, go: 420, anywhere: 444, your5: 452,
  brain2: 464, left: 475, without: 488, you4: 503,
} as const;
