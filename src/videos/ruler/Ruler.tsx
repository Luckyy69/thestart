// "Human Ruler" (Bean Stories): the composition (OWNER: lead). Same post chain as eigengrau/Eigengrau.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.4 and the 1440x2560
// final match. Transitions: HARD CUTS 67 (THE WORKBENCH), 272 (THE FENCE), 593 (THE TURN), 794 (THE PEAK: one decaying flash on "born"
// 819), 839 (FOLLOW); THE PORTAL 724-760 (a 12-frame dissolve 736-748 from BEAN's chest peek window to the heart room's porthole: two
// stacked canvases, layersAt); THE LOOP 924 -> 0.
// Screen-space overlay OVER the 3D, UNDER the captions + watermark: THE PROMPTS (ov_prompt.tsx: 140-197, 312-372, 642-692).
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
const MEME_GRADE: GradeParams = { ...GRADES.golden, ky: [0.018, 0.04, 0.1, 0.35, 0.75, 0.935, 1], sat: [1.16, 1.36, 1.2], tintM: [0.0, 0.01], tintH: [0.01, 0.0] }; // THE PEAK (6): the punchy S-curve + saturated
/** THE HEART ROOM (5): the golden S-curve with firm darks and NO pastel desaturation (never milky): the warm reds stay rich */
const HEART_GRADE: GradeParams = { ...GRADES.golden, ky: [0.012, 0.036, 0.1, 0.35, 0.72, 0.915, 1], sat: [1.04, 1.08, 1.0] };
import { Kit } from "../bridge/build";
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt } from "./story";
import { PromptCard } from "./ov_prompt";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const RULER_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("ruler kit"));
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
  // THE PEAK gets its own punchier grade: the golden S-curve, but saturated (the golden preset desaturates: pastel)
  if (id === 6 || id === 5) {
    const tag = fx.grade as unknown as { _light?: string }, key = id === 6 ? "meme" : "heartT";
    if (tag._light !== key) { fx.grade.set(id === 6 ? MEME_GRADE : HEART_GRADE); tag._light = key; }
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

/** caption centre (fraction of the frame height) per frame range: captions OFF FACES and OFF HANDS / FEET / FISTS (this short is all
 *  limbs), off the ruler bands, the foot + forearm stack + the tape + the MATCH tag, the T-pose fingertips + the square + the "1 cm"
 *  callout, the parchment, the fist + the peek window + the comparison rings, the beat counter, the "3 WEEKS" bubble, the FOLLOW sign.
 *  FIRST PASS: the cam pass re-checks every framing. RULE: every switch sits in a GAP between words (words.ts gaps, frames: 37-42,
 *  59-66, 110-117, 144-201, 223-233, 246-272, 321-374, 410-426, 449-460, 487-506, 570-593, 620-629, 650-689, 730-736, 787-794,
 *  830-839). Switches = the hard cuts (each cut word is snapped onto its cut) + 733 (THE PORTAL: inside the 730-736 gap), so the caption Y
 *  NEVER changes while a word is on screen. */
const CAP_Y: [number, number, number][] = [
  [0, 67, 0.88],                       // THE HOOK: under his standing foot (BEAN ~60 % of the frame, centred; the kicked leg is mid-frame)
  [67, 272, 0.88],                     // THE WORKBENCH: under the bench (the foot + forearm stack is mid-frame)
  [272, 593, 0.9],                     // THE FENCE: on the lawn below the square's bottom edge
  [593, 733, 0.88],                    // THE TURN: below his fist + the peek window
  [733, 794, 0.93],                    // THE HEART ROOM: under the stage (QA-B C23: 0.93, clear of the porthole rivets + the heart's gloves)
  [794, 839, 0.93],                    // THE PEAK (QA-B A3/B14): at the bottom, under the deckchair seat (the big "3 WEEKS" bubble owns the
                                       //   sky band)
  [839, TOTAL + 1, 0.88],              // FOLLOW: under BEAN + the FOLLOW sign
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)):
 *  1. every word that starts within 1.5 frames of ANY boundary B (a hard cut or a CAP_Y switch) is snapped to switch exactly on B
 *     ("Put" 66.5 -> 67, "Now" 272.4 -> 272, "Now" 592.6 -> 593, "since" 793.6 -> 794, "Follow" 838.9 -> 839);
 *  2. at every boundary B the word before B has its HANG trimmed to end at B (e = B/30 - 0.501), but ONLY when its spoken end w.e <= B
 *     (hum QA A1: a SPOKEN span is never cut).
 *  CAP_ISSUES lists any word whose spoken span still straddles a boundary (must stay empty: move the boundary into a gap). */
const CUTS = [67, 272, 593, 794, 839];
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
if (CAP_ISSUES.length) console.warn("ruler captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };
/** the caption's soft dark halo (common/Captions `strong`) where the background is BUSY (the lawn, the chart, the heart room): everywhere
 *  but FOLLOW (839+, plain; the cam pass may extend it). Every edge is a CAP_Y boundary, so the style never changes while a word is up. */
const capStrong = (f: number) => f < 839;
/** a soft dark CALM patch behind the watermark corner where the set behind it is busy (none planned: the sets keep the corner calm; the
 *  cam pass may add eased ranges here, never a pop) */
const wmCalm = (_f: number) => 0;

export const RulerShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  // THE PEAK punch: one warm-white flash as the meme lands (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#16203a" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} fr={l.fr} />)}
      <PromptCard f={f} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      {wmCalm(f) > 0.005 && <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse 470px 210px at 170px 118px, rgba(20,16,40,${wmCalm(f).toFixed(3)}) 0%, rgba(20,16,40,${(0.7 * wmCalm(f)).toFixed(3)}) 45%, rgba(20,16,40,0) 100%)` }} />}
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
