// GENERATED from /home/user/mirror-short/voice/words.json (57 words, last word "OUT!" ends 18.22 s = frame 547; voice.wav 19.5 s,
// the pause is already in it before "Now the weird part" . Do not edit by hand (regenerate: python3 src/videos/mirror/genwords.py src/videos/mirror/words.ts).
// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Mirror.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y
// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: "cant"); repeats get a
// numeric suffix in order (you2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.
// Repeats: left2, to2, the2, it2, up2, it3, flip2, and2, look2, it4, looks2, and3, to3, you2, so2, your2, out2
export const WORDS: { w: string; s: number; e: number }[] = [{"w": "Mirrors", "s": 0.0, "e": 0.43}, {"w": "flip", "s": 0.488, "e": 0.801}, {"w": "LEFT", "s": 0.934, "e": 1.166}, {"w": "and", "s": 1.201, "e": 1.271}, {"w": "RIGHT!", "s": 1.329, "e": 1.689}, {"w": "Except...", "s": 1.823, "e": 2.334}, {"w": "they", "s": 2.467, "e": 2.595}, {"w": "DON'T!", "s": 2.734, "e": 3.268}, {"w": "Lean", "s": 3.401, "e": 3.587}, {"w": "to", "s": 3.645, "e": 3.692}, {"w": "the", "s": 3.761, "e": 3.831}, {"w": "left...", "s": 3.901, "e": 4.342}, {"w": "it", "s": 4.476, "e": 4.604}, {"w": "leans", "s": 4.662, "e": 4.929}, {"w": "to", "s": 4.975, "e": 5.022}, {"w": "the", "s": 5.091, "e": 5.161}, {"w": "SAME", "s": 5.242, "e": 5.556}, {"w": "side!", "s": 5.614, "e": 6.148}, {"w": "Look", "s": 6.281, "e": 6.49}, {"w": "UP...", "s": 6.583, "e": 6.862}, {"w": "it", "s": 6.995, "e": 7.134}, {"w": "looks", "s": 7.192, "e": 7.459}, {"w": "UP!", "s": 7.552, "e": 7.866}, {"w": "So", "s": 8.0, "e": 8.139}, {"w": "what", "s": 8.197, "e": 8.313}, {"w": "did", "s": 8.348, "e": 8.452}, {"w": "it", "s": 8.487, "e": 8.534}, {"w": "FLIP?!", "s": 8.58, "e": 9.01}, {"w": "FRONT", "s": 9.143, "e": 9.421}, {"w": "and", "s": 9.456, "e": 9.526}, {"w": "BACK!", "s": 9.584, "e": 10.014}, {"w": "You", "s": 10.147, "e": 10.251}, {"w": "look", "s": 10.321, "e": 10.46}, {"w": "IN...", "s": 10.541, "e": 10.89}, {"w": "it", "s": 11.024, "e": 11.152}, {"w": "looks", "s": 11.198, "e": 11.395}, {"w": "OUT!", "s": 11.453, "e": 11.871}, {"w": "But", "s": 12.004, "e": 12.143}, {"w": "your", "s": 12.178, "e": 12.282}, {"w": "brain", "s": 12.329, "e": 12.596}, {"w": "thinks", "s": 12.665, "e": 12.886}, {"w": "someone", "s": 12.932, "e": 13.281}, {"w": "walked", "s": 13.315, "e": 13.594}, {"w": "AROUND", "s": 13.629, "e": 13.966}, {"w": "and", "s": 14.024, "e": 14.105}, {"w": "turned", "s": 14.151, "e": 14.395}, {"w": "to", "s": 14.418, "e": 14.465}, {"w": "face", "s": 14.534, "e": 14.86}, {"w": "you!", "s": 14.906, "e": 15.219}, {"w": "So", "s": 15.352, "e": 15.527}, {"w": "your", "s": 15.573, "e": 15.666}, {"w": "twin", "s": 15.701, "e": 15.945}, {"w": "isn't", "s": 16.003, "e": 16.154}, {"w": "BACKWARDS...", "s": 16.246, "e": 16.862}, {"w": "it's", "s": 16.989, "e": 17.14}, {"w": "INSIDE", "s": 17.187, "e": 17.616}, {"w": "OUT!", "s": 17.651, "e": 18.22}];
/** word start times (s) */
export const W = {
  mirrors: 0.0, flip: 0.488, left: 0.934, and: 1.201, right: 1.329, except: 1.823, they: 2.467, dont: 2.734, lean: 3.401, to: 3.645,
  the: 3.761, left2: 3.901, it: 4.476, leans: 4.662, to2: 4.975, the2: 5.091, same: 5.242, side: 5.614, look: 6.281, up: 6.583, it2: 6.995,
  looks: 7.192, up2: 7.552, so: 8.0, what: 8.197, did: 8.348, it3: 8.487, flip2: 8.58, front: 9.143, and2: 9.456, back: 9.584, you: 10.147,
  look2: 10.321, in: 10.541, it4: 11.024, looks2: 11.198, out: 11.453, but: 12.004, your: 12.178, brain: 12.329, thinks: 12.665,
  someone: 12.932, walked: 13.315, around: 13.629, and3: 14.024, turned: 14.151, to3: 14.418, face: 14.534, you2: 14.906, so2: 15.352,
  your2: 15.573, twin: 15.701, isnt: 16.003, backwards: 16.246, its: 16.989, inside: 17.187, out2: 17.651,
} as const;
export type WordKey = keyof typeof W;
/** word start FRAMES (30 fps) */
export const WF = {
  mirrors: 0, flip: 15, left: 28, and: 36, right: 40, except: 55, they: 74, dont: 82, lean: 102, to: 109, the: 113, left2: 117, it: 134,
  leans: 140, to2: 149, the2: 153, same: 157, side: 168, look: 188, up: 197, it2: 210, looks: 216, up2: 227, so: 240, what: 246, did: 250,
  it3: 255, flip2: 257, front: 274, and2: 284, back: 288, you: 304, look2: 310, in: 316, it4: 331, looks2: 336, out: 344, but: 360,
  your: 365, brain: 370, thinks: 380, someone: 388, walked: 399, around: 409, and3: 421, turned: 425, to3: 433, face: 436, you2: 447,
  so2: 461, your2: 467, twin: 471, isnt: 480, backwards: 487, its: 510, inside: 516, out2: 530,
} as const;
/** word end times (s) */
export const WE = {
  mirrors: 0.43, flip: 0.801, left: 1.166, and: 1.271, right: 1.689, except: 2.334, they: 2.595, dont: 3.268, lean: 3.587, to: 3.692,
  the: 3.831, left2: 4.342, it: 4.604, leans: 4.929, to2: 5.022, the2: 5.161, same: 5.556, side: 6.148, look: 6.49, up: 6.862, it2: 7.134,
  looks: 7.459, up2: 7.866, so: 8.139, what: 8.313, did: 8.452, it3: 8.534, flip2: 9.01, front: 9.421, and2: 9.526, back: 10.014,
  you: 10.251, look2: 10.46, in: 10.89, it4: 11.152, looks2: 11.395, out: 11.871, but: 12.143, your: 12.282, brain: 12.596, thinks: 12.886,
  someone: 13.281, walked: 13.594, around: 13.966, and3: 14.105, turned: 14.395, to3: 14.465, face: 14.86, you2: 15.219, so2: 15.527,
  your2: 15.666, twin: 15.945, isnt: 16.154, backwards: 16.862, its: 17.14, inside: 17.616, out2: 18.22,
} as const;
/** word END frames */
export const WEF = {
  mirrors: 13, flip: 24, left: 35, and: 38, right: 51, except: 70, they: 78, dont: 98, lean: 108, to: 111, the: 115, left2: 130, it: 138,
  leans: 148, to2: 151, the2: 155, same: 167, side: 184, look: 195, up: 206, it2: 214, looks: 224, up2: 236, so: 244, what: 249, did: 254,
  it3: 256, flip2: 270, front: 283, and2: 286, back: 300, you: 308, look2: 314, in: 327, it4: 335, looks2: 342, out: 356, but: 364,
  your: 368, brain: 378, thinks: 387, someone: 398, walked: 408, around: 419, and3: 423, turned: 432, to3: 434, face: 446, you2: 457,
  so2: 466, your2: 470, twin: 478, isnt: 485, backwards: 506, its: 514, inside: 528, out2: 547,
} as const;
