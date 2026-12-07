// "Nose Hum" (Bean Stories): the composition (OWNER: lead). Same post chain as blind/Blind.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.4 and the 1440x2560
// final match. Transitions: SEAMLESS 74 (hook -> try), 194 (try -> dies), 697 (talk -> cold); HARD CUTS 251 (INTO THE HEAD HOUSE: the
// match cut out of the nostril doors), 538 (THE TURN), 572 (YOUR NOSE TALKS), 803 (THE PEAK: one decaying flash), 852 (FOLLOW); THE LOOP
// 935 -> 0. Screen-space overlays OVER the 3D, UNDER the captions + watermark: THE PROMPT "PINCH + HUM" (ov_prompt.tsx, 108-194) and
// THE PEAK's bubble "BY DOSE" (ov_bubble.tsx, 805-852).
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
const MEME_GRADE: GradeParams = { ...GRADES.golden, sat: [1.08, 1.22, 1.1], tintM: [-0.01, 0.012], tintH: [-0.03, 0.02] }; // the peak: punchy, a touch cool (he has a cold)
import { Kit } from "../bridge/build";
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt } from "./story";
import { PromptCard } from "./ov_prompt";
import { BubbleCard } from "./ov_bubble";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const HUM_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("hum kit"));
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
  if (id === 8) {
    const tag = fx.grade as unknown as { _light?: string };
    if (tag._light !== "meme") { fx.grade.set(MEME_GRADE); tag._light = "meme"; }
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

/** caption centre (fraction of the frame height) per frame range: captions OFF FACES, off BEAN's pointing / pinching hand, the peg, the
 *  notes, the prompt slate + the bubble, the letters, the cork. FIRST PASS: the cam pass re-checks every framing. RULE (blind QA B8): every
 *  switch sits in a GAP between words (words.ts gaps, frames: 50-54, 68-74, 100-106, 124-194, 206-215, 235-251, 355-363, 390-399,
 *  433-443, 476-481, 518-538, 567-572, 609-617, 691-697, 734-753, 761-765, 833-852) and CAP_WORDS trims the hang of the word before each
 *  switch, so the caption Y NEVER changes while a word is on screen. */
const CAP_Y: [number, number, number][] = [
  [0, 194, 0.88],                      // THE HOOK + TRY IT + THE PAUSE: under his chest / the pinch + the puffed cheeks (the prompt slate is upper right).
                                       // ONE range: a split at 74 cut "Pinch" (starts 73.5, before the 68-74 gap ends) to a 1-frame flash (QA A1)
  [194, 251, 0.88],                    // SEE? IT DIES: under the wilting note's fall (it lands on the deck: keep the caption below the deck line)
  [251, 538, 0.9],                     // THE HEAD HOUSE: below the throat landing / the basement (busy: strong)
  [538, 572, 0.88],                    // THE TURN: the studio floor (the nose bean + the cord + the shutters above)
  [572, 697, 0.9],                     // YOUR NOSE TALKS: under the mouth door + the letters' exits (busy: strong)
  [697, 803, 0.9],                     // THE COLD: under the ledge + the germ (busy: strong)
  [803, 852, 0.9],                     // THE PEAK: under his chin + the tissue (the bubble upper right)
  [852, TOTAL + 1, 0.9],               // FOLLOW: under BEAN + the FOLLOW sign
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)):
 *  1. every word that starts ON a hard cut (within 1.5 frames) is snapped to switch exactly on the cut frame ("A" 251.2 -> 251, "Now"
 *     537.5 -> 538, "Your" 571.7 -> 572, "by" 804.3 -> 803, "Follow" 851.7 -> 852);
 *  2. at EVERY boundary B (a hard cut or a CAP_Y switch) the word before B has its hang trimmed to end at B (e = B/30 - 0.501), so on a
 *     cut frame the caption never still shows the previous shot's word and the caption Y never changes while a word is up. Boundaries
 *     must sit in word gaps (the trim only shortens a HANG, never a spoken word). The quotes round "my nose" / "by dose" are dropped. */
const CUTS = [251, 538, 572, 803, 852];
const BOUNDS = [...new Set([...CUTS, ...CAP_Y.slice(1).map((r) => r[0])])].filter((b) => b < TOTAL).sort((x, y) => x - y);
const CAP_WORDS = WORDS.map((w) => {
  const c = CUTS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  return { ...w, w: w.w.replace(/["\u201c\u201d]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w) => {
  let e = w.e;
  for (const B of BOUNDS) if (w.s < B / 30 - 0.005 && e + 0.5 > B / 30) e = Math.min(e, B / 30 - 0.501);
  return { ...w, e };
});
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };
/** the caption's soft dark halo (common/Captions `strong`) where the background is BUSY: the laundry + town behind BEAN (0-251), the cut-
 *  away head house (251-803), THE PEAK (803-852). Every edge is a CAP_Y boundary (word gaps / cuts), so the style never changes while a
 *  word is up. FOLLOW (852+) plain (the cam pass may extend it). */
const capStrong = (f: number) => f < 852;

export const HumShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  // THE PEAK punch: one warm-white flash as the meme lands (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#16203a" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} fr={l.fr} />)}
      <PromptCard f={f} />
      <BubbleCard f={f} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
