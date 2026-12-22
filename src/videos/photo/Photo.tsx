// OWNER: lead. "Photo" (Bean Stories): the composition. One three.js world (world.ts) posed per frame from story.ts. Post chain: InkPass -> lens blur (dofAt) -> [bloom + NEUTRAL tone
// mapping + grade]. Overlays, bottom -> top: THE FLASH, THE COMMENT BUBBLE / TELL ME, HOOK TEXT, captions, watermark. No thought bubble in this short.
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
import { TOTAL, SHOTS, BEAT, CAP_OFF, HOOK_LINES, HOOK_OUT, HOOK_TOP, HOOK_PULSE, HOOK_SIZE, HOOK_WORD_GAP, layersAt, dofAt } from "./story";
import { WORDS } from "./words";
import { Bubble } from "./ov_bubble";
import { Flash } from "./ov_flash";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
import { HookText } from "../common/HookText";
const useStoryFrame = () => useCurrentFrame();

export const PHOTO_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("photo kit"));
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
  fpt.set(...d.focus);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  gradeFor(fx.grade, "golden");
  fx.grade.amount = GRADE_STRENGTH.golden * (d.grade ?? 1);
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

/** caption centre (fraction of the frame height) per frame range; every switch is a hard cut. HIGH on purpose: the phone app's own text covers the bottom, so never below .82; one height for the whole film, except over the crowd. */
const CAP_Y: [number, number, number][] = [
  [0, 487, 0.8], [487, 524, 0.61], [524, TOTAL + 1, 0.8],
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)): words starting within 1.5 frames of
 *  a boundary are snapped onto it (see words.ts for the cut words); hangs are trimmed at boundaries (never a
 *  spoken span). CAP_ISSUES must stay empty. */
const BOUNDS = [...new Set([...SHOTS.slice(1).map((s) => s.a), ...CAP_Y.slice(1).map((r) => r[0]), 230])].filter((b) => b < TOTAL).sort((x, y) => x - y);
const CAP_WORDS = WORDS.map((w) => {
  const c = BOUNDS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  return { ...w, w: w.w.replace(/["“”]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w) => {
  let e = w.e; const till = (word: string, s0: number, f: number) => { if (w.w === word && w.s > s0) e = Math.min(w.e, f / 30 - 0.501); };
  till("THAT?!", 0, 156); till("part.", 0, 226); till("below!", 0, 749);   // (nothing over the silent beats)
  for (const B of BOUNDS) if (w.s < B / 30 - 0.005 && w.e <= B / 30 && e + 0.5 > B / 30) e = Math.min(e, B / 30 - 0.501);
  return { ...w, e };
});
export const CAP_ISSUES = CAP_WORDS.filter((w) => BOUNDS.some((B) => w.s < B / 30 - 0.005 && w.e > B / 30)).map((w) => `${w.w}@${Math.round(w.s * 30)}`);
if (CAP_ISSUES.length) console.warn("photo captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.8; };
/** off faces, mittens and trousers: the words move sideways onto a sweater, the counter or the drum (part of the width) */
const capX = (f: number) => (f >= 189 && f < 230 ? -0.2 : f >= 270 && f < 311 ? -0.25 : f >= 311 && f < 339 ? -0.24 : f >= 339 && f < 361 ? 0.03 : f >= 361 && f < 371 ? 0.13 : f >= 371 && f < 395 ? -0.24 : f >= 395 && f < 442 ? 0.24 : f >= 442 && f < 487 ? 0.29 : f >= 598 && f < 642 ? 0.2 : f >= 642 && f < 693 ? -0.23 : 0);
/** a soft shade under the watermark where a gold frame / white bulbs lie behind it */
const wmShade = (f: number) => (f >= 487 && f < 524) || (f >= 556 && f < 598) || (f >= 749 && f < 759);
/** the caption's soft dark halo everywhere (busy sets) */
const capStrong = (_f: number) => true;

/** (the TELL ME tag says the words itself: no caption under it) */
const capsOn = (f: number) => !(f >= CAP_OFF[0] && f < CAP_OFF[1]) && !(f >= BEAT.tell - 6 && f < BEAT.laughCut);

export const PhotoShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const P = getInputProps() as { noCaptions?: boolean; noWatermark?: boolean; noHook?: boolean; noOverlays?: boolean };
  return (
    <AbsoluteFill style={{ background: "#2a3448" }}>
      {layersAt(f).map((l) => <ShotView key="base" id={l.id} kit={kit} alpha={l.alpha} />)}
      {P.noOverlays ? null : <Flash />}
      {P.noOverlays ? null : <Bubble />}
      {P.noHook ? null : <HookText lines={HOOK_LINES} out={HOOK_OUT} top={HOOK_TOP} size={HOOK_SIZE} wordGap={HOOK_WORD_GAP} pulseAt={HOOK_PULSE} pulseBounce />}
      {P.noCaptions || !capsOn(f) ? null : <AbsoluteFill style={{ transform: `translateX(${capX(f) * 100}%)` }}><Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} /></AbsoluteFill>}
      {wmShade(f) ? <div style={{ position: "absolute", left: "-10%", top: "4%", width: "62%", height: "11%", background: "radial-gradient(closest-side, rgba(40,10,50,0.55), rgba(40,10,50,0.32) 55%, rgba(40,10,50,0))" }} /> : null}
      {P.noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
