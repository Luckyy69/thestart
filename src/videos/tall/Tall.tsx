// "Morning Giant" (Bean Stories #28): the composition (OWNER: lead). Same post chain as blush/Blush.tsx (floaters, yawn,
// dizzy, headrush): one three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain:
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the
// 1440x2560 final match.
// Place changes: the 2 portals crossfade by stacking a second canvas for the fade frames (XFADE); the peak is THE HARD CUT
// (445) with one decaying flash on the meme; the meme's exit is the LIGHTS-OUT (fx_vision LightsOut, story lightsAt: the cut to
// the night at 479 hides under the black); the fall home is the CLOUD WIPE (fx_vision CloudWipe, story cloudAt: the cut to
// the dawn at 878 hides under the clouds).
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
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt, lightsAt, cloudAt } from "./story";
import { LightsOut, CloudWipe } from "./fx_vision";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const TALL_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("tall kit"));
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
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number }> = ({ id, kit, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range: keep the captions clear of faces, the chart marks, the
 *  zoom bubble, the x-ray inset, the tape + key gags. FIRST PASS: the cam pass re-checks every framing. Every switch sits on
 *  the frame the next word APPEARS, in a gap between words (words.ts: gaps 56-67, 107-125, 157-176, 270-292, 356-374, 406-424,
 *  461-479, 529-537, 599-617, 633-651, 681-702, 772-785, 862-880, 913-934, 969-987, 1015-1030). */
const CAP_Y: [number, number, number][] = [
  [0, 67, 0.86],                       // the hook: BEAN in bed -> the leap -> the chart (full figure)
  [67, 176, 0.88],                     // the marks + the zoom bubble (upper middle) + the timelapse + the x-ray push
  [176, 292, 0.9],                     // the whole spine tower (the "23" counter sits beside it, mid-height)
  [292, 445, 0.86],                    // the tower top: GRAVITY, the squeeze, the leak
  [445, 479, 0.88],                    // THE PEAK: the squashed meme (face mid-frame: captions on his feet)
  [479, 651, 0.9],                     // the night bed (the x-ray inset sits above it) + the moon push
  [651, 785, 0.86],                    // the station: the porthole, the astronaut, the sign
  [785, 880, 0.9],                     // the astronaut + the tape ((qa) his boots sit above 0.85)
  [880, 987, 0.88],                    // the garden through the window: the capsule, the pool
  [987, TOTAL + 1, 0.9],               // "Want to be tall? Measure yourself before breakfast." ((qa) his sneakers sit above 0.85)
];
/** (qa) "shrink." lands EXACTLY on the hard cut 445 (its chunk would start at 446 and "literally" would hold on the cut frame) */
const CAP_WORDS = WORDS.map((w) => (w.w === "shrink." ? { ...w, s: 14.8325 } : w));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };

export const TallShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  // the MEME punch: one warm-white flash as the meme lands ("You literally SHRINK.") (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#1a1a2a" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      <LightsOut f={f} dark={lightsAt(f).dark} />
      <CloudWipe f={f} k={cloudAt(f).k} />
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
