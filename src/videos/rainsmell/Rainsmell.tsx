// "Rainsmell" (Bean Stories): the composition (OWNER: lead). Same post chain as the Slowtime short: one three.js world (world.ts) posed per
// frame from the story timeline (story.ts). Post chain: InkPass -> lens blur pre + main (thin-lens DOF per shot from dofAt) -> [bloom
// (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size (stills at --scale 0.4 match the 1440x2560 final).
// Transitions: HARD CUTS 100 (THE STORM ROLLS IN + THE SNIFF + I KNOW), 270 (THE TURN: the storm bank swallows the sun, the first drops + DOWN
// IN THE DIRT), 695 (THE QUESTION); THE LOOP 803 -> 0. No dissolves. No black frames.
// Overlay order (bottom -> top): the 3D shot, SCREEN FX (ov_fx.tsx: the cool-white splash flash 473-486, the gold glow 634-652), THE LABELS
// (ov_labels.tsx: "STORM!" 104-145, "SNIFF" 160-195, "I KNOW!" 197-241, "NOT THE RAIN" 338-377, "BACTERIA!" 402-451, "BETTER THAN / A SHARK"
// 628-689), THE ZOOM BUBBLE (ov_thought.tsx: DOWN IN THE DIRT: the soil cross-section, the bacteria + smell puffs, the giant drop "SPLASH!",
// the bubble fountain "BUBBLES!", the split comparison: BEAN's nose + dial vs the shark + dial, 374-690), THE COMMENT BUBBLE (ov_bubble.tsx:
// "HAPPENED / TO YOU?" 698-771 + "TELL ME" + the chevron 731-771), THE HOOK TEXT (common/HookText.tsx, "YOU CAN / SMELL / RAIN" (RAIN yellow),
// fully visible on frame 0, gone by HOOK_OUT 75, punching on "rain" (HOOK_PULSE, pulseBounce)), the captions, the watermark (always on top).
// Captions: OFF 0-75 (story CAP_OFF: the hook text says it), then at CAP_Y; the strong halo everywhere.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit } from "./world";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur, GrainEffect } from "../bridge/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../bridge/grade";
import { Kit } from "../bridge/build";
import { TOTAL, CUTS, CAP_OFF, HOOK_LINES, HOOK_OUT, HOOK_TOP, HOOK_PULSE, HOOK_SIZE, HOOK_WORD_GAP, layersAt, dofAt, dusk } from "./story";
import { WORDS } from "./words";
import { Labels } from "./ov_labels";
import { Thought } from "./ov_thought";
import { Bubble } from "./ov_bubble";
import { ScreenFx } from "./ov_fx";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
import { HookText } from "../common/HookText";
const useStoryFrame = () => useCurrentFrame();

export const RAINSMELL_FRAMES = TOTAL;
/** A/B switches for test stills only (Remotion inputProps `{ post: { ink: false, ... } }`); everything is on by default. */
type PostToggles = { ink: boolean; lens: boolean; pre: boolean; bloom: boolean; grade: boolean; grain: boolean; inkDebug: number };
const toggles = (): PostToggles => ({ ink: true, lens: true, pre: true, bloom: true, grade: true, grain: false, inkDebug: 0, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

/** Bloom for emissive sources only. Its MIP chain always starts at 540x960 whatever the output size (the glow keeps its relative size). */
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
  const [handle] = useState(() => delayRender("rainsmell kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit; fr?: number }> = ({ id, kit, fr }) => {
  const cf = useStoryFrame();
  const f = fr ?? cf; // fr = a fixed frame (unused in this short: every shot is live)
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
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }), // film grain, OFF by default
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.ink.debug = on.inkDebug;
  // Composer built synchronously (Remotion advances once per rendered frame)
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
  const d = dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  // the grade follows THE RAIN LIGHT (dusk): the golden preset fades out to neutral at the ramp's middle, the cooler "day" preset fades
  // in after it (continuous: amount 0 at dusk .5 whichever preset is set), so the rain light reads cool instead of golden-graded
  const dk = dusk(f / 30);
  gradeFor(fx.grade, dk < 0.5 ? "golden" : "day");
  fx.grade.amount = (dk < 0.5 ? GRADE_STRENGTH.golden * (1 - 2 * dk) : GRADE_STRENGTH.day * (2 * dk - 1));
  fx.grain.seed = f; // deterministic per frame
  return <primitive object={world.root} dispose={null} />;
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number; fr?: number }> = ({ id, kit, alpha, fr }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} fr={fr} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range; every switch is a hard cut (CAP_WORDS snaps the cut words onto it).
 *  FIRST PASS: the cam pass re-checks every framing (captions off faces, off "BACTERIA!" / "BETTER THAN / A SHARK" (.82), "TELL ME"
 *  (.78); never over the watermark or the hook-text band). */
const CAP_Y: [number, number, number][] = [
  [0, 100, 0.915],                          // THE HOOK (captions off 0-75: CAP_OFF) + the reveal
  [100, 270, 0.9],                          // THE STORM + THE SNIFF + I KNOW ("STORM!" / "SNIFF" / "I KNOW!" top)
  [270, 695, 0.93],                         // THE TURN + DOWN IN THE DIRT (THE ZOOM BUBBLE top; "BACTERIA!" / "BETTER THAN A SHARK" .82)
  [695, TOTAL + 1, 0.93],                   // HAPPENED TO YOU? (top), TELL ME (.78) + THE LOOP
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)): words starting within 1.5 frames of
 *  a boundary are snapped onto it (see words.ts for the cut words); hangs are trimmed at boundaries (never a
 *  spoken span). CAP_ISSUES must stay empty. */
const BOUNDS = [...new Set([...CUTS, ...CAP_Y.slice(1).map((r) => r[0])])].filter((b) => b < TOTAL).sort((x, y) => x - y);
const CAP_WORDS = WORDS.map((w) => {
  const c = BOUNDS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  return { ...w, w: w.w.replace(/["“”]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w) => {
  let e = w.e;
  for (const B of BOUNDS) if (w.s < B / 30 - 0.005 && w.e <= B / 30 && e + 0.5 > B / 30) e = Math.min(e, B / 30 - 0.501);
  return { ...w, e };
});
export const CAP_ISSUES = CAP_WORDS.filter((w) => BOUNDS.some((B) => w.s < B / 30 - 0.005 && w.e > B / 30)).map((w) => `${w.w}@${Math.round(w.s * 30)}`);
if (CAP_ISSUES.length) console.warn("rainsmell captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.9; };
/** the caption's soft dark halo everywhere (busy sets) */
const capStrong = (_f: number) => true;

const capsOn = (f: number) => !(f >= CAP_OFF[0] && f < CAP_OFF[1]);

export const RainsmellShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const P = getInputProps() as { noCaptions?: boolean; noWatermark?: boolean; noHook?: boolean; noOverlays?: boolean };
  return (
    <AbsoluteFill style={{ background: "#2a3448" }}>
      {layersAt(f).map((l) => <ShotView key="base" id={l.id} kit={kit} alpha={l.alpha} />)}
      {P.noOverlays ? null : <ScreenFx />}
      {P.noOverlays ? null : <Labels />}
      {P.noOverlays ? null : <Thought />}
      {P.noOverlays ? null : <Bubble />}
      {P.noHook ? null : <HookText lines={HOOK_LINES} out={HOOK_OUT} top={HOOK_TOP} size={HOOK_SIZE} wordGap={HOOK_WORD_GAP} pulseAt={HOOK_PULSE} pulseBounce />}
      {P.noCaptions || !capsOn(f) ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {P.noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
