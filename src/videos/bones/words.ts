// GENERATED from /home/user/bones-short/voice/words.json (53 words, last word "facts." ends 20.90 s = frame 627; voice.wav 21.09 s,
// the 0.8 s pause is already in it before "Now the weird part" (day. ends 317 -> Now 367). Do not edit by hand (regenerate: python3 src/videos/bones/genwords.py src/videos/bones/words.ts).
// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Bones.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y
// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: "cant"); repeats get a
// numeric suffix in order (you2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.
// Repeats: bone2, day2, your2, skeleton2, every2, your3, bones2, are2, ten2, weird2
export const WORDS: { w: string; s: number; e: number }[] = [{"w": "Your", "s": 0.0, "e": 0.209}, {"w": "skeleton", "s": 0.255, "e": 0.662}, {"w": "is", "s": 0.708, "e": 0.778}, {"w": "younger", "s": 0.836, "e": 1.091}, {"w": "than", "s": 1.138, "e": 1.254}, {"w": "you.", "s": 1.312, "e": 1.625}, {"w": "Seriously.", "s": 2.09, "e": 2.786}, {"w": "Bones", "s": 3.332, "e": 3.669}, {"w": "aren't", "s": 3.727, "e": 3.959}, {"w": "dead", "s": 4.017, "e": 4.203}, {"w": "rock.", "s": 4.261, "e": 4.644}, {"w": "Tiny", "s": 4.992, "e": 5.294}, {"w": "cells", "s": 5.352, "e": 5.642}, {"w": "are", "s": 5.7, "e": 5.828}, {"w": "munching", "s": 5.863, "e": 6.188}, {"w": "old", "s": 6.269, "e": 6.478}, {"w": "bone", "s": 6.536, "e": 6.896}, {"w": "and", "s": 7.012, "e": 7.163}, {"w": "building", "s": 7.221, "e": 7.523}, {"w": "new", "s": 7.581, "e": 7.686}, {"w": "bone.", "s": 7.744, "e": 8.127}, {"w": "All", "s": 8.766, "e": 8.963}, {"w": "day.", "s": 9.021, "e": 9.334}, {"w": "Every", "s": 9.88, "e": 10.17}, {"w": "day.", "s": 10.217, "e": 10.577}, {"w": "Now", "s": 12.247, "e": 12.387}, {"w": "the", "s": 12.445, "e": 12.514000000000001}, {"w": "weird", "s": 12.561, "e": 12.758000000000001}, {"w": "part.", "s": 12.793000000000001, "e": 13.153}, {"w": "They", "s": 13.443000000000001, "e": 13.629000000000001}, {"w": "replace", "s": 13.687000000000001, "e": 14.07}, {"w": "your", "s": 14.105, "e": 14.233}, {"w": "whole", "s": 14.291, "e": 14.511000000000001}, {"w": "skeleton", "s": 14.546000000000001, "e": 14.976}, {"w": "about", "s": 15.011000000000001, "e": 15.208}, {"w": "every", "s": 15.278, "e": 15.521}, {"w": "ten", "s": 15.579, "e": 15.742}, {"w": "years.", "s": 15.8, "e": 16.23}, {"w": "So", "s": 16.392, "e": 16.508}, {"w": "if", "s": 16.566, "e": 16.625}, {"w": "you're", "s": 16.648, "e": 16.811}, {"w": "thirty...", "s": 16.834, "e": 17.379}, {"w": "your", "s": 17.635, "e": 17.763}, {"w": "bones", "s": 17.809, "e": 18.018}, {"w": "are", "s": 18.041, "e": 18.123}, {"w": "basically", "s": 18.146, "e": 18.529}, {"w": "ten.", "s": 18.587, "e": 18.958000000000002}, {"w": "Follow", "s": 19.249000000000002, "e": 19.539}, {"w": "for", "s": 19.597, "e": 19.701}, {"w": "more", "s": 19.76, "e": 19.934}, {"w": "weird", "s": 19.969, "e": 20.189}, {"w": "body", "s": 20.224, "e": 20.421}, {"w": "facts.", "s": 20.479, "e": 20.897000000000002}];
/** word start times (s) */
export const W = {
  your: 0.0, skeleton: 0.255, is: 0.708, younger: 0.836, than: 1.138, you: 1.312, seriously: 2.09, bones: 3.332, arent: 3.727, dead: 4.017,
  rock: 4.261, tiny: 4.992, cells: 5.352, are: 5.7, munching: 5.863, old: 6.269, bone: 6.536, and: 7.012, building: 7.221, new: 7.581,
  bone2: 7.744, all: 8.766, day: 9.021, every: 9.88, day2: 10.217, now: 12.247, the: 12.445, weird: 12.561, part: 12.793000000000001,
  they: 13.443000000000001, replace: 13.687000000000001, your2: 14.105, whole: 14.291, skeleton2: 14.546000000000001,
  about: 15.011000000000001, every2: 15.278, ten: 15.579, years: 15.8, so: 16.392, if: 16.566, youre: 16.648, thirty: 16.834,
  your3: 17.635, bones2: 17.809, are2: 18.041, basically: 18.146, ten2: 18.587, follow: 19.249000000000002, for: 19.597, more: 19.76,
  weird2: 19.969, body: 20.224, facts: 20.479,
} as const;
export type WordKey = keyof typeof W;
/** word start FRAMES (30 fps) */
export const WF = {
  your: 0, skeleton: 8, is: 21, younger: 25, than: 34, you: 39, seriously: 63, bones: 100, arent: 112, dead: 121, rock: 128, tiny: 150,
  cells: 161, are: 171, munching: 176, old: 188, bone: 196, and: 210, building: 217, new: 227, bone2: 232, all: 263, day: 271, every: 296,
  day2: 307, now: 367, the: 373, weird: 377, part: 384, they: 403, replace: 411, your2: 423, whole: 429, skeleton2: 436, about: 450,
  every2: 458, ten: 467, years: 474, so: 492, if: 497, youre: 499, thirty: 505, your3: 529, bones2: 534, are2: 541, basically: 544,
  ten2: 558, follow: 577, for: 588, more: 593, weird2: 599, body: 607, facts: 614,
} as const;
/** word end times (s) */
export const WE = {
  your: 0.209, skeleton: 0.662, is: 0.778, younger: 1.091, than: 1.254, you: 1.625, seriously: 2.786, bones: 3.669, arent: 3.959,
  dead: 4.203, rock: 4.644, tiny: 5.294, cells: 5.642, are: 5.828, munching: 6.188, old: 6.478, bone: 6.896, and: 7.163, building: 7.523,
  new: 7.686, bone2: 8.127, all: 8.963, day: 9.334, every: 10.17, day2: 10.577, now: 12.387, the: 12.514000000000001,
  weird: 12.758000000000001, part: 13.153, they: 13.629000000000001, replace: 14.07, your2: 14.233, whole: 14.511000000000001,
  skeleton2: 14.976, about: 15.208, every2: 15.521, ten: 15.742, years: 16.23, so: 16.508, if: 16.625, youre: 16.811, thirty: 17.379,
  your3: 17.763, bones2: 18.018, are2: 18.123, basically: 18.529, ten2: 18.958000000000002, follow: 19.539, for: 19.701, more: 19.934,
  weird2: 20.189, body: 20.421, facts: 20.897000000000002,
} as const;
/** word END frames */
export const WEF = {
  your: 6, skeleton: 20, is: 23, younger: 33, than: 38, you: 49, seriously: 84, bones: 110, arent: 119, dead: 126, rock: 139, tiny: 159,
  cells: 169, are: 175, munching: 186, old: 194, bone: 207, and: 215, building: 226, new: 231, bone2: 244, all: 269, day: 280, every: 305,
  day2: 317, now: 372, the: 375, weird: 383, part: 395, they: 409, replace: 422, your2: 427, whole: 435, skeleton2: 449, about: 456,
  every2: 466, ten: 472, years: 487, so: 495, if: 499, youre: 504, thirty: 521, your3: 533, bones2: 541, are2: 544, basically: 556,
  ten2: 569, follow: 586, for: 591, more: 598, weird2: 606, body: 613, facts: 627,
} as const;
