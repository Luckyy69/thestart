// "Catch This Yawn" (Bean Stories #25): the composition (OWNER: lead). Same post chain as dizzy/Dizzy.tsx (headrush):
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Ink runs before the DOF so lines blur with what they belong to; bloom after the DOF so glows defocus with their
// source; the grade is display-referred, so it comes after tone mapping. Every pixel-sized parameter is specified at
// 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the 1440x2560 final match.
// Place changes: portal 1 crossfades by stacking a second canvas for the fade frames; the peak is a HARD CUT (528) with one
// decaying flash on the meme (529); the turn (800) is a hard cut hidden under the EYELID BLINK (fx_vision BlinkWipe).
// fx_vision.tsx overlays (under captions + watermark): ChillOverlay (story chillAt: the icy air blast + the peak yawn) and
// BlinkWipe (story blinkAt: the two eyelids closing over the frame at the turn).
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
import { TOTAL, FLASHES, SHOTS, BEAT, layersAt, dofAt, chillAt, blinkAt, smooth } from "./story";
import { ChillOverlay, BlinkWipe } from "./fx_vision";
import { WORDS, WF } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const YAWN_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("yawn kit"));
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
  // (qa) the button (988-1080): ease the heavy golden vignette + lift the mids (the punchline is the brightest moment)
  const bk = id === 4 ? smooth((f - 988) / 20) : 0;
  if (bk > 0) { fx.grade.set(GRADES.golden, { ...GRADES.golden, ky: [0.028, 0.055, 0.13, 0.42, 0.77, 0.925, 1], vig: [0.1, 0.5] }, bk); fx.grade.amount = GRADE_STRENGTH.golden; (fx.grade as unknown as { _light?: string })._light = undefined; }
  else gradeFor(fx.grade, SHOTS[id - 1].light);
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

/** caption centre (fraction of the frame height) per frame range: keep the captions clear of faces + key gags. Default
 *  0.7 (y ~1345). FIRST PASS: the cam pass re-checks every framing. Every switch sits in a gap between words (words.ts). */
const CAP_Y: [number, number, number][] = [
  // (cam) every switch sits in a gap between words (words.ts); checked on stills at the cam pass
  [0, 96, 0.82],                       // the hook: BEAN + Mom (the sign above them): captions on their laps
  [96, 127, 0.88],                     // (qa) every switch on the frame the next word APPEARS (Captions: the earlier chunk wins an overlap). "Seriously.": BEAN's face close: captions on his shirt
  [127, 186, 0.82],                    // his demo yawn (the jaw drops: captions on the lap)
  [186, 283, 0.84],                    // (qa) "yours" appears on 283 ("set" is still up on 282); the row-4 line-up far down the aisle: captions on the empty seats in front
  [283, 291, 0.88],                    // "yours": BEAN + Mom yawn at us (their laps)
  [291, 317, 0.93],                    // (qa) "off." (291) sits low for its whole life; "Scientists" (317) goes up; the portal dolly into his forehead: below his chin until the dissolve
  [317, 391, 0.86],                    // HQ: the desk + the rug
  [391, 476, 0.9],                     // the mouth garage: on the lower jaw / molars (the "MOUTH GARAGE" sign + the opening fill the top + middle)
  [476, BEAT.cut, 0.86],               // the ride up + HQ cooling + the bliss
  [BEAT.cut, 557, 0.9],                // (qa) "head." is hidden over the cut (528-530); "And" appears on 557. THE PEAK: below the dropped jaw (the burst is up top)
  [557, 800, 0.84],                    // social: BEAN + Mom / the friend / the stranger: on their chests + laps
  [800, TOTAL + 1, 0.9],               // the room: on the rug under the dog's bed; the button: on BEAN's shirt
];
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };

export const YawnShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const ch = chillAt(f), bl = blinkAt(f);
  // the MEME punch: one cool-white flash as the meme yawn lands ("Ahhh...") (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.34, 0.16, 0.06, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#cfe3f2" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} />)}
      <ChillOverlay f={f} chill={ch.chill} ang={ch.ang} />
      {flash > 0 && <AbsoluteFill style={{ background: "#eefaff", opacity: flash }} />}
      <BlinkWipe f={f} lids={bl.lids} />
      {(getInputProps() as { noCaptions?: boolean }).noCaptions || (f >= BEAT.cut && f <= WF.ahhh) ? null : <Captions words={WORDS} y={capY(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
