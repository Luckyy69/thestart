// "Breathe It Out" (Bean Stories #36): the composition (OWNER: lead). Same post chain as nostril/Nostril.tsx (butterfly, deja, hangry):
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Ink runs before the DOF so lines blur with what they belong to; bloom after the DOF so glows defocus with their
// source; the grade is display-referred, so it comes after tone mapping. Every pixel-sized parameter is specified at
// 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the 1440x2560 final match.
// Transitions: bedtime 1 -> 2, the sleep 4 -> 5 -> 6 and the fat lab 8 -> 9 are SEAMLESS (no visible change at 76 / 271 / 392 / 628);
// hard cuts at 119 (the DAWN MATCH CUT on the scale), 235, 464 (THE TURN), 689 (THE PEAK: one decaying flash on the meme), 751; THE
// TUMMY IRIS 495-509 (story IRIS: the fat-lab layer drawn OVER the sunny bedroom, clipped to a growing circle on BEAN's tummy;
// fx_vision TummyIris draws the rim).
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
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt, irisAt } from "./story";
import { TummyIris } from "./fx_vision";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const WEIGHT_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("weight kit"));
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
  // (QA-B fix B13) THE PEAK gets its own hotter grade: the golden S-curve, but saturated + warm (the golden preset desaturates: pastel)
  if (id === 10) {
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
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number; clip?: { r: number; cx: number; cy: number } }> = ({ id, kit, alpha, clip }) => (
  <AbsoluteFill style={{ opacity: alpha, ...(clip ? { clipPath: `circle(${clip.r.toFixed(2)}px at ${clip.cx.toFixed(1)}px ${clip.cy.toFixed(1)}px)` } : {}) }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range: keep the captions clear of faces, BEAN's hands, THE SCALE DISPLAY +
 *  the "-0.5" runner, the flashlight beam + the "?", the conga line + THE JAR, the curtains, the "FAT" tag + the NOPE stamps, the CO2 board +
 *  the EXIT sign, the meme parade, the GYM sign / banner + the FOLLOW badge. FIRST PASS: the cam pass re-checks every framing. Every
 *  switch sits on a hard cut, the iris or in a gap between words (words.ts gaps: 64-76, 109-119, 151-162, 174-190, 216-235, 259-271,
 *  328-342, 381-392, 445-464, 493-509, 544-552, 614-628, 683-689, 739-751, 772-785, 832-858). */
const CAP_Y: [number, number, number][] = [
  [0, 76, 0.86],                       // the hook: under BEAN's knees (the morning bubble sits beside his head)
  [76, 235, 0.9],                      // the scale + the search: low on the rug (the display is at BEAN's hip, the runner dashes at floor level)
  [235, 272, 0.2],                     // asleep, close on his face: the dark top of the frame over the pillow (the puff leaves his mouth at mid-frame)
  // (QA fix C16/C23) switches on 272, the first frame of "Every" ("mouth." hangs to 271); .152 sits under the curtain rail
  [272, 464, 0.152],                   // the conga + the time-lapse: under the ceiling (the line runs from the pillow down to the jar at the bottom)
  [464, 509, 0.88],                    // THE TURN: the duvet (BEAN stands on the bed; the curtains + the window above)
  // (QA-B fix A3) 628-689: high, over the pipe's top (the march runs along the floor, the board + EXIT mid-frame)
  [509, 628, 0.9], [628, 689, 0.2],                     // the fat lab: the floor (the blob, the stamps above)
  [689, 751, 0.88],                    // THE PEAK: under the meme's chin (the parade streams out to screen-right + up)
  // (QA-B fix C24) .93: under his jogging feet (the belt's front end), not across his shins
  [751, TOTAL + 1, 0.93],              // the gym: the floor in front of the treadmill (the banner above, the badge top-centre)
];
/** the displayed words: every word that starts ON a hard cut is snapped to switch exactly on the cut frame (Captions shows a word from
 *  s - 0.03 s: "then" / "Out" / "Now" / "You" / "So" would lead their cuts by a frame), and the word BEFORE it is pulled off (butterfly
 *  QA-A B#3: on a cut frame the caption must never still show the previous shot's word) */
const CUTS = [119, 235, 464, 689, 751];
const CAP_WORDS = WORDS.map((w) => {
  const c = CUTS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  // (QA fix C19) "tonight..." lands WITH the 70.0 on 95 (its audio starts at 95.4): it starts just before 95 so "yourself" is off on 95
  if (Math.abs(w.s * 30 - 95.4) < 0.1) return { ...w, s: 95 / 30 - 0.001 };
  return { ...w, w: w.w.replace(/["\u201c\u201d]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w, i, all) => {
  // Captions keeps a chunk until min(e + 0.5 hang, next.s) and returns the earlier chunk on the one-frame overlap, so the word before
  // each snapped cut word ends at cut - 0.5 s (the hang then ends exactly at the cut)
  const n = all[i + 1];
  const c = n ? CUTS.find((k) => Math.abs(n.s * 30 - (k + 0.897)) < 0.01) : undefined;
  return c !== undefined ? { ...w, e: Math.min(w.e, c / 30 - 0.501) } : w;
})
  // "part." leaves at the iris start (495): no caption hangs over the opening TUMMY IRIS
  .map((w) => (Math.abs(w.s * 30 - 482) < 2 ? { ...w, e: Math.min(w.e, 495 / 30 - 0.501) } : w));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };

export const WeightShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const ir = irisAt(f);
  // the MEME punch: one warm-white flash as the meme lands (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#1a1624" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} clip={l.clip} />)}
      {ir.on && <TummyIris f={f} r={ir.r} cx={ir.cx} cy={ir.cy} />}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
