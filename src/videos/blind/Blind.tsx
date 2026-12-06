// "Blind Spot" (Bean Stories): the composition (OWNER: lead). Same post chain as finger/Finger.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.4 and the 1440x2560
// final match. Transitions: SEAMLESS 84 (hook -> close), 669 + 773 (the screen timeline); HARD CUTS 346 (THE PEAK: one decaying
// flash), 368 (INSIDE THE EYE), 534 (THE TURN), 570 (THE SCREEN), 866 (FOLLOW); THE LOOP 959 -> 0. THE TEST CARD (ov_testcard.tsx,
// story TC) is a screen-space overlay drawn OVER the 3D: it slides up 110-126 and is PIXEL-STILL 126-345. Under it (126-345) the base
// layer renders THE PEAK's first frame (shot 4 frozen at 346, story layersAt `fr`): fully covered, it keeps the one WebGL canvas warm
// and mounted, so the hard cut at 346 has no cold-tab lighting glitch.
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
const MEME_GRADE: GradeParams = { ...GRADES.golden, sat: [1.08, 1.24, 1.12], tintM: [-0.018, 0.016], tintH: [-0.034, 0.014] };
import { Kit } from "../bridge/build";
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt } from "./story";
import { TestCard } from "./ov_testcard";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const BLIND_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("blind kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit; fr?: number }> = ({ id, kit, fr }) => {
  const cf = useStoryFrame();
  const f = fr ?? cf; // fr = a FROZEN frame (the warm base layer under THE TEST CARD)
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
  // THE PEAK gets its own hotter grade: the golden S-curve, but saturated + warm (the golden preset desaturates: pastel)
  if (id === 4) {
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

/** caption centre (fraction of the frame height) per frame range: captions OFF FACES, off BEAN's hands, the hole, the signs ("BLIND
 *  SPOT", "NO SENSORS", FOLLOW), the plug + fixer, the switch + projectionist, the painter + his tools. During THE TEST they sit on the
 *  card's BOTTOM backdrop band (TC.card[3] = 2130 px of 2560 = 0.832: the centre 0.9 = 2304 px, never on the card). FIRST PASS: the cam
 *  pass re-checks every framing. RULE: every switch sits in a GAP between words (words.ts gaps, frames: 41-54, 70-84, 115-129, 158-163,
 *  216-238, 263-324, 346-355, 387-397, 453-462, 522-534, 561-570, 621-630, 658-669, 721-728, 763-773, 829-834, 854-866) and CAP_WORDS trims the
 *  hang of the word before each switch, so the caption Y NEVER changes while a word is on screen (check: scratch capcheck). */
const CAP_Y: [number, number, number][] = [
  [0, 80, 0.9],                        // THE HOOK: POV (the hole mid-frame, the finger lower right) -> BEAN whole pointing (QA: under his soles)
  [80, 115, 0.88],                     // CLOSE: under BEAN's chin + the slapping hand (QA fix B8: "eye." leaves at 115, before the card's paper reaches 0.88)
  [115, 346, 0.9],                     // THE CARD slide (115-126) + THE TEST: the card's bottom backdrop band (never on the card)
  [346, 368, 0.9],                     // THE PEAK: under the meme head + the hands on the cheeks (>= 40 % of the frame above)
  [368, 392, 0.88],                    // THE PATCH + the BLIND SPOT sign (upper)
  [392, 458, 0.86],                    // THE PLUG + the fixer's kick (mid)
  [458, 534, 0.9],                     // THE WALL: the sensor crowd + the shrug + NO SENSORS (upper-mid)
  [534, 566, 0.9],                     // THE TURN: the house floor (the booth + switch upper left, the crew low: cam pass)
  [566, 570, 0.9],
  [570, 664, 0.9],                     // THE SCREEN: under the crew's heads (the picture above)
  [664, 768, 0.9],                     // THE PAINTER: under his scaffold deck
  [768, 866, 0.88],                    // THE TWIST: the screen fills the frame (the patch at HOLE_UV upper-mid; the painter leans in right)
  [866, TOTAL + 1, 0.9],               // FOLLOW: under BEAN + his FOLLOW sign (above)
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)):
 *  1. every word that starts ON a hard cut (within 1.5 frames) is snapped to switch exactly on the cut frame ("blind" 367.6 -> 368, "Now"
 *     534, "You've" 569.6 -> 570, "Follow" 866);
 *  2. at EVERY boundary B (a hard cut or a CAP_Y switch) the word before B has its hang trimmed to end at B (e = B/30 - 0.501), so on a
 *     cut frame the caption never still shows the previous shot's word ("gone." leaves exactly at 346) and the caption Y never changes
 *     while a word is up. Boundaries must sit in word gaps (the trim only shortens a HANG, never a spoken word). */
const CUTS = [346, 368, 534, 570, 866];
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
/** (QA fix B17) the caption gets a soft dark halo where it sits on BEAN's striped shirt (CLOSE 80-115, THE PEAK 346-368); both edges
 *  are CAP_Y boundaries (word gaps / cuts), so the style never changes while a word is up */
const capStrong = (f: number) => (f >= 80 && f < 115) || (f >= 346 && f < 368);

export const BlindShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  // the MEME punch: one warm-white flash as the meme lands (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#16203a" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} fr={l.fr} />)}
      <TestCard f={f} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
