// "Invisible Nose" (Bean Stories #29): the composition (OWNER: lead). Same post chain as blush/Blush.tsx (floaters, yawn, dizzy):
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Ink runs before the DOF so lines blur with what they belong to; bloom after the DOF so glows defocus with their
// source; the grade is display-referred, so it comes after tone mapping. Every pixel-sized parameter is specified at
// 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the 1440x2560 final match.
// Place changes: the 3 EYE PORTALS crossfade by stacking a second canvas for the fade frames (XFADE); THE PEAK is a hard cut
// (337) with one decaying flash on the meme; "Sorry." (385) is a hard cut; the two BLINK WIPES (fx_vision BlinkWipe, story
// blinkAt) hide the cuts at 56 and 416 (THE TURN). Overlays over the 3D, under the captions: NoseView (the POV nose, story
// noseAt), MirrorFrame (shot 6: the camera is the mirror), the blackout DIP (story dipAt), BlinkWipe.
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
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt, blinkAt, noseAt, mirrorAt, dipAt, shotAt, camAt, BATH, EYEPM_L, V3 } from "./story";
import { BlinkWipe, NoseView, MirrorFrame, Blackout } from "./fx_vision";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const NOSE_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("nose kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit }> = ({ id, kit }) => {
  const f = useStoryFrame();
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
  gradeFor(fx.grade, SHOTS[id - 1].light);
  fx.grain.seed = f; // deterministic per frame
  return (
    <>
      <primitive object={world.root} dispose={null} />
    </>
  );
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size (R3F clamps dpr to >= 1 by default) */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
/** (QA2 B#17) portal 2's outgoing layer: during the dissolve only the iris (+ the sclera ring) stays; the rest of the huge
 *  face (the black "o", the foam, the red nose) fades out 602-608 so it never smears over the editing suite */
const project = (id: number, f: number, P: V3): { x: number; y: number; r: number } => {
  const c = camAt(id, f), F = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(F[0], F[1], F[2]) || 1;
  const fw = F.map((v) => v / l), rl = Math.hypot(fw[0], fw[2]) || 1, R = [-fw[2] / rl, 0, fw[0] / rl];
  const U = [R[1] * fw[2] - R[2] * fw[1], R[2] * fw[0] - R[0] * fw[2], R[0] * fw[1] - R[1] * fw[0]];
  const d = [P[0] - c.pos[0], P[1] - c.pos[1], P[2] - c.pos[2]], z = Math.max(0.01, d[0] * fw[0] + d[1] * fw[1] + d[2] * fw[2]);
  const th = Math.tan((c.fov * Math.PI) / 360), asp = 1080 / 1920;
  return { x: 0.5 + (d[0] * R[0] + d[1] * R[1] + d[2] * R[2]) / z / th / asp / 2, y: 0.5 - (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) / z / th / 2, r: 0.06 / z / th / 2 };
};
const portalMask = (id: number, f: number): React.CSSProperties => {
  if (id !== 6 || f < 602 || f >= 618) return {};
  const k = Math.max(0, 1 - (f - 602) / 6), e = project(6, f, [BATH[0] + EYEPM_L[0], BATH[1] + EYEPM_L[1], BATH[2] + EYEPM_L[2]]);
  // an ellipse in % of the frame (a circle on screen: rx = r * 16 / 9 of the width), solid to the iris + sclera, soft edge
  const rx = e.r * (1920 / 1080) * 100, ry = e.r * 100;
  const m = `radial-gradient(ellipse ${(rx * 1.1).toFixed(2)}% ${(ry * 1.1).toFixed(2)}% at ${(e.x * 100).toFixed(2)}% ${(e.y * 100).toFixed(2)}%, #000 90.9%, rgba(0,0,0,${k.toFixed(3)}) 100%)`;
  return { WebkitMaskImage: m, maskImage: m };
};
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number }> = ({ id, kit, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha, ...portalMask(id, useStoryFrame()) }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range: keep the captions clear of faces, the POV nose, the
 *  screens' noses, the IGNORED cards, the SORRY card, the counter + key gags. FIRST PASS: the cam pass re-checks every framing.
 *  Every switch sits on the frame the next word APPEARS, in a gap between words (words.ts gaps: 47-63, 80-100, 133-150, 189-205,
 *  266-286, 321-337, 366-385, 401-420, 450-469, 495-501, 545-564, 605-624, 686-695, 735-754, 801-808, 835-854, 869-881). */
const CAP_Y: [number, number, number][] = [
  [0, 63, 0.56],                       // the POV hook: the nose blob owns the bottom 30 %, "YOUR NOSE" ~0.62-0.67, the ring ~0.7-0.9 (QA C#22)
  [63, 100, 0.86],                     // "Right now.": BEAN medium (face upper-middle), his tummy under the caption
  [100, 133, 0.3],                     // (QA B#9) "Both eyes can see it...": his head rises through the bottom on the glide: the caption
                                       // rides HIGH, between the VISION DEPT. sign + the eye screens' tops (their noses sit low in the glass)
  [133, 286, 0.88],                    // Brain HQ: the screens up top, the editor's legs under the caption
  [286, 337, 0.91],                    // (cam) "said it": under the editor's gasping face
  [337, 385, 0.88],                    // THE PEAK: the meme head fills the middle: captions on his chest
  [385, 420, 0.88],                    // "Sorry.": under the SORRY card (on his chest)
  [420, 450, 0.88],                    // the mirror: BEAN over the sink (the sink low)
  [450, 545, 0.71],                    // (QA2 C#25) on the pyjama chest, off the faucet + taps
  [545, 605, 0.88],                    // the close-up: the face fills the frame, the caption over the sink
  [605, 624, 0.95],                    // (QA2 A#1) "move." held through portal 2: below the editor's face (the bench drawers)
  [624, 789, 0.93],                    // (QA2 A#4) the splicer (re-framed): on the bench drawers, under the counter + the hands
  [789, 808, 0.965],                   // portal 3's push: the editor's face sinks through the bottom: the caption under his chin
  [808, 913, 0.88],                    // the park at dusk
  [913, TOTAL + 1, 0.93],              // (QA2 A#5) the BONK framing: BEAN low, the lamp above: under his chin
];
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };

export const NoseShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const bl = blinkAt(f), no = noseAt(f), sh = shotAt(f), mi = mirrorAt(sh.id, f / 30), dip = dipAt(f);
  // the MEME punch: one warm-white flash as the meme lands ("you can't unsee it") (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#1a1624" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      <Blackout f={f} k={dip} />
      <NoseView f={f} {...no} />
      <MirrorFrame f={f} k={mi.frame} />
      <BlinkWipe f={f} shut={bl.shut} />
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={WORDS} y={capY(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
