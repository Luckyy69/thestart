// "Deja Vu" (Bean Stories #33): the composition (OWNER: lead). Same post chain as shower/Shower.tsx (hangry, chili, nose):
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Ink runs before the DOF so lines blur with what they belong to; bloom after the DOF so glows defocus with their
// source; the grade is display-referred, so it comes after tone mapping. Every pixel-sized parameter is specified at
// 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the 1440x2560 final match.
// Transitions: THE BRAIN IRIS 29-43 (story IRIS: the HQ layer drawn OVER the street, clipped to a growing circle on BEAN's head;
// fx_vision BrainIris draws the rim); HQ 2 -> 3 and the lab 6 -> 7 are SEAMLESS (no visible change at 92 / 433: at 433 only the
// LIGHT turns); hard cuts at 186 (THE PEAK: one decaying flash on the meme), 224, 308, 743; the SCAN WIPE (story scanAt: fx_vision
// ScanWipe covers the frame, the cut at 586 hides under it).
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
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt, scanAt, irisAt } from "./story";
import { BrainIris, ScanWipe } from "./fx_vision";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const DEJA_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("deja kit"));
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
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number; clip?: { r: number; cx: number; cy: number } }> = ({ id, kit, alpha, clip }) => (
  <AbsoluteFill style={{ opacity: alpha, ...(clip ? { clipPath: `circle(${clip.r.toFixed(2)}px at ${clip.cx.toFixed(1)}px ${clip.cy.toFixed(1)}px)` } : {}) }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** caption centre (fraction of the frame height) per frame range: keep the captions clear of faces, the two console buttons + the
 *  "SEEN IT!" ticket, the new moment's name tag, the meme's bubble + stamp, the drawer + the moth, the FALSE ALARM sign, the word
 *  cards + the SLEEP? bubble, the scan screen's "MEMORY" label, the stamped ticket, the thumbs up. FIRST PASS: the cam pass
 *  re-checks every framing. Every switch sits on the frame the next word APPEARS, in a gap between words (words.ts gaps: 76-92,
 *  181-186, 211-224, 245-271, 294-308, 414-433, 462-481, 560-566, 609-628, 661-677, 738-743, 767-786, 815-820). */
const CAP_Y: [number, number, number][] = [
  [0, 186, 0.86],                      // the street hook + HQ (console, archive): on the pavement / the console front / the floor
  [186, 224, 0.88],                    // THE PEAK: under the meme's chin + pointing hand, clear of the bubble + the stamp
  [224, 308, 0.86],                    // HQ again: the drawer close + the wide (under the clerk's feet)
  [308, 433, 0.88],                    // the lab: the floor (the word board + the SLEEP? bubble above)
  [433, 609, 0.86],                    // THE TURN + the scan screen: under the screen's bottom edge (QA-B: held through the wipe to the 609-628 gap: "brain's" jumped at 586)
  [609, 743, 0.88],                    // the fact-check office: the desk front
  [743, TOTAL + 1, 0.86],              // the button: the pavement
];
/** QA fix: the displayed words: no quote marks (a lone '"I' read as a stray glyph at phone size), and "Scientists" cut in exactly on
 *  the hard cut 308 (the caption's 1-frame lead showed "alarm." on the lab's first frame) */
const CAP_WORDS = WORDS.map((w) => ({ ...w, w: w.w.replace(/["\u201c\u201d]/g, ""), s: w.w === "Scientists" ? 10.265 : w.s >= 24.7 ? Math.floor(w.s * 30 + 1e-6) / 30 : w.s }));
// QA-B: shot 9 words switch ON their start frame (floor): "working." showed on the dusk cut 743, "get,"/"the" ran a frame late at 820/825
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };

export const DejaShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const ir = irisAt(f), sw = scanAt(f);
  // the MEME punch: one warm-white flash as the meme lands (story FLASHES), decaying (no strobe)
  const flash = Math.max(0, ...FLASHES.map((a) => (f >= a && f < a + 4 ? [0.3, 0.14, 0.05, 0.02][Math.floor(f - a)] : 0)));
  return (
    <AbsoluteFill style={{ background: "#1a1624" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} clip={l.clip} />)}
      {ir.on && <BrainIris f={f} r={ir.r} cx={ir.cx} cy={ir.cy} />}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff8e8", opacity: flash }} />}
      <ScanWipe f={f} cover={sw.cover} out={sw.out} r={sw.r} cx={sw.cx} cy={sw.cy} />
      {(getInputProps() as { noCaptions?: boolean }).noCaptions ? null : <Captions words={CAP_WORDS} y={capY(f)} />}
      {(getInputProps() as { noWatermark?: boolean }).noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
