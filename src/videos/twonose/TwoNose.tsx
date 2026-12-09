// "Two Noses" (Bean Stories): the composition (OWNER: lead). Same post chain as ruler/Ruler.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.4 and the 1440x2560
// final match. Transitions: HARD CUTS 70 (THE CROSS INSERT), 423 (BRAIN HQ), 702 (THE STOA: THE TURN), 873 (THE MEME in: a camera flash;
// a second flash on "two" 898), 925 (BRAIN HQ: the meme out), 828 (KNOW IT), 999 (FOLLOW); THE LOOP 1087 -> 0. No dissolves.
// Screen-space overlays OVER the 3D, UNDER the flash, captions + watermark: THE PROMPT slate (ov_prompt.tsx 278-357), THE STOPWATCH
// (ov_timer.tsx 280-357), THE PASSPORT-PHOTO FRAME (ov_photo.tsx 873-925).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit } from "./world";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur, GrainEffect } from "../bridge/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor, GradeParams } from "../bridge/grade";
/** THE MEME (6): the punchy S-curve + saturated (the reds of the two noses pop) */
const MEME_GRADE: GradeParams = { ...GRADES.golden, ky: [0.018, 0.04, 0.1, 0.35, 0.75, 0.935, 1], sat: [1.16, 1.36, 1.2], tintM: [0.0, 0.01], tintH: [0.01, 0.0] };
/** BRAIN HQ (3, 7): the golden S-curve with firm darks and NO pastel desaturation (never milky): the map's cyan + the lamps stay rich */
const HQ_GRADE: GradeParams = { ...GRADES.golden, ky: [0.012, 0.036, 0.1, 0.35, 0.72, 0.915, 1], sat: [1.04, 1.08, 1.0] };
import { Kit } from "../bridge/build";
import { TOTAL, FLASHES, SHOTS, CUTS, layersAt, dofAt } from "./story";
import { PromptCard } from "./ov_prompt";
import { TimerCard } from "./ov_timer";
import { PhotoFrame } from "./ov_photo";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const TWONOSE_FRAMES = TOTAL;
/** A/B switches for test stills only (Remotion inputProps `{ post: { ink: false, ... } }`); everything is on by default. */
type PostToggles = { ink: boolean; lens: boolean; pre: boolean; bloom: boolean; grade: boolean; grain: boolean; inkDebug: number };
const toggles = (): PostToggles => ({ ink: true, lens: true, pre: true, bloom: true, grade: true, grain: false, inkDebug: 0, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

/** Bloom for emissive sources only (depth.md 6.4). Its MIP chain always starts at 540x960 (half of 1080x1920),
 *  whatever the output size, so the glow keeps the same size relative to the frame (e-fold ~30 px at 1080p,
 *  ~1.5 % of the frame height) at 540, 1080 and 1440 widths. ADD blend: HDR-safe (SCREEN darkens values > 1). */
const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass;
  const setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3(), sz = new THREE.Vector2();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("twonose kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit; fr?: number }> = ({ id, kit, fr }) => {
  const cf = useStoryFrame();
  const f = fr ?? cf; // fr = a FROZEN frame (unused in this short: kept for the shared API)
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(kit), [kit]);
  const target = useMemo(() => new THREE.Vector3(), []);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }), // film grain, OFF by default (inputProps post.grain): the reference measures no grain and it quadruples the file size
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.ink.debug = on.inkDebug;
  // Composer built synchronously (the @react-three/postprocessing v3 component creates it in an effect, so the single
  // advance() Remotion does per rendered frame would find no composer and draw nothing).
  const { gl, size } = useThree();
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: (getInputProps() as { msaa?: number }).msaa ?? 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    if (on.ink) c.addPass(fx.ink);
    if (on.lens && on.pre) c.addPass(new EffectPass(camera, fx.lens.pre));
    if (on.lens) c.addPass(new EffectPass(camera, fx.lens.main));
    const tail = [...(on.bloom ? [fx.bloom] : []), fx.tone, ...(on.grade ? [fx.grade] : []), ...(on.grain ? [fx.grain] : [])];
    c.addPass(new EffectPass(camera, ...tail));
    return c;
  }, [gl, scene, camera, fx, on]);
  useEffect(() => () => composer.dispose(), [composer]);
  useFrame(() => { gl.getSize(sz); composer.setSize(sz.x, sz.y, false); composer.render(); }, 1);
  void size;
  const cam = camera as THREE.PerspectiveCamera;
  target.copy(world.update(id, f, cam, scene));
  noInkFallback(world.root);
  // thin-lens focus: distance along the view axis to the shot's focus point (default: the camera's look target)
  const d = dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  // THE MEME + BRAIN HQ get their own grades: the golden S-curve, but saturated / firm (the golden preset desaturates: pastel)
  if (id === 6 || id === 3 || id === 7) {
    const tag = fx.grade as unknown as { _light?: string }, key = id === 6 ? "meme" : "hqT";
    if (tag._light !== key) { fx.grade.set(id === 6 ? MEME_GRADE : HQ_GRADE); tag._light = key; }
    fx.grade.amount = GRADE_STRENGTH.golden;
  } else gradeFor(fx.grade, SHOTS[id - 1].light);
  fx.grain.seed = f; // deterministic per frame
  return (
    <>
      <primitive object={world.root} dispose={null} />
    </>
  );
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size (R3F clamps dpr to >= 1 by default) */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number; fr?: number }> = ({ id, kit, alpha, fr }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} fr={fr} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range: captions OFF FACES and OFF HANDS (this short is all fingers + noses),
 *  off the cross insert's hand, the rub insert's fingertips + nose, the slate + the stopwatch, the ghost nose, the finger map's pins + NEVER,
 *  the report + stamps, the scroll, the "IT'S ONE NOSE" sign, the meme's two noses + placard (inside the photo frame's bottom band), the
 *  TRUTH note, the FOLLOW sign. FIRST PASS: the cam pass re-checks every framing. RULE: every switch sits in a GAP between words (frames:
 *  36-47, 62-82, 149-160, 188-207, 275-361, 385-391, 403-423, 478-491, 519-524, 586-596, 626-640, 666-702, 731-750, 821-828, 868-873,
 *  909-925, 988-999). Switches = the hard cuts (each cut word is snapped onto its cut), so the caption Y NEVER changes while a word is up. */
const CAP_Y: [number, number, number][] = [
  [0, 70, 0.88],                       // THE HOOK: under his feet (BEAN ~57 % of the frame, centred)
  [70, 155, 0.2],                      // (QA fix B7) THE CROSS INSERT: the calm sky ABOVE the fingertips (below the watermark band)
  [155, 423, 0.9],                     // C2med chest, THE RUB INSERT's collar band (off his face + the hand), C2try's tee
  [423, 702, 0.9],                     // BRAIN HQ: on the floor below the desk
  [702, 828, 0.9],                     // THE STOA: on the floor below the bench
  [828, 873, 0.88],                    // KNOW IT
  [873, 925, 0.91],                    // THE MEME: in the photo frame's bottom band (below the placard)
  [925, 999, 0.9],                     // BRAIN HQ: TRUST THE MAP
  [999, TOTAL + 1, 0.88],              // FOLLOW: under BEAN + the FOLLOW sign
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)):
 *  1. every word that starts within 1.5 frames of ANY boundary B (a hard cut or a CAP_Y switch) is snapped to switch exactly on B
 *     ("Two" 360.6 stays (no boundary), "Your" 422.6 -> 423, "Now" 701.6 -> 702, "And" 828.4 -> 828, "it" 872.6 -> 873, "Your" 925.2 -> 925,
 *     "Follow" 998.7 -> 999);
 *  2. at every boundary B the word before B has its HANG trimmed to end at B (e = B/30 - 0.501), but ONLY when its spoken end w.e <= B
 *     (hum QA A1: a SPOKEN span is never cut).
 *  CAP_ISSUES lists any word whose spoken span still straddles a boundary (must stay empty: move the boundary into a gap). */
const BOUNDS = [...new Set([...CUTS, ...CAP_Y.slice(1).map((r) => r[0])])].filter((b) => b < TOTAL).sort((x, y) => x - y);
const CAP_WORDS = WORDS.map((w) => {
  const c = BOUNDS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  return { ...w, w: w.w.replace(/["\u201c\u201d]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w) => {
  let e = w.e;
  for (const B of BOUNDS) if (w.s < B / 30 - 0.005 && w.e <= B / 30 && e + 0.5 > B / 30) e = Math.min(e, B / 30 - 0.501);
  return { ...w, e };
});
export const CAP_ISSUES = CAP_WORDS.filter((w) => BOUNDS.some((B) => w.s < B / 30 - 0.005 && w.e > B / 30)).map((w) => `${w.w}@${Math.round(w.s * 30)}`);
if (CAP_ISSUES.length) console.warn("twonose captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };
/** the caption's soft dark halo (common/Captions `strong`) where the background is BUSY (the lawn, the map room, the stoa): everywhere
 *  but FOLLOW (999+, plain; the cam pass may extend it). Every edge is a CAP_Y boundary, so the style never changes while a word is up. */
const capStrong = (f: number) => f < 999;
/** a soft dark CALM patch behind the watermark corner where the set behind it is busy (none planned: the sets keep the corner calm; the
 *  cam pass may add eased ranges here, never a pop) */
// (QA-B fix 11) the finger map's neon lines run through the corner in the HQ close-ups (C3stamp 630-702, C7 925-999): a soft navy patch
// dims them there (eased in over the 630-646 glide; a step only at the hard cuts 702 / 925 / 999)
const wmCalm = (f: number) => {
  if (f >= 925 && f < 999) return 0.95;
  if (f >= 628 && f < 702) { const u = Math.min(1, Math.max(0, (f - 628) / 16)); return 0.95 * u * u * (3 - 2 * u); }
  return 0;
};

export const TwoNoseShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  // THE MEME's camera flashes (story FLASHES 873 + 898): one white flash each, decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 5 ? [0.55, 0.3, 0.14, 0.06, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#16203a" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} fr={l.fr} />)}
      <PhotoFrame f={f} />
      <PromptCard f={f} />
      <TimerCard f={f} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      {wmCalm(f) > 0.005 && <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse 640px 175px at 250px 244px, rgba(14,20,48,${wmCalm(f).toFixed(3)}) 0%, rgba(14,20,48,${(0.92 * wmCalm(f)).toFixed(3)}) 55%, rgba(14,20,48,0) 100%)` }} />}
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
