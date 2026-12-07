// "Own Grey" (Bean Stories): the composition (OWNER: lead). Same post chain as swallow/Swallow.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size, so stills at --scale 0.4 and the 1440x2560
// final match. Transitions: HARD CUTS 48 (INTO THE EYELID VIEW: the push onto his palms lands in the POV), 86 ("Try it." back in the
// bedroom), 744 (THE TURN: the blackout curtains), 983 (THE PEAK: one decaying flash), 1081 (FOLLOW); THE PORTAL 212-250 (a 12-frame
// dissolve 230-242 from BEAN's iris to the pupil gate: two stacked canvases, layersAt); SEAMLESS 870 (turn -> shirt); THE LOOP 1167 -> 0.
// Screen-space overlay OVER the 3D, UNDER the captions + watermark: THE PROMPT "CLOSE + / COVER" (ov_prompt.tsx, 103-199).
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
const MEME_GRADE: GradeParams = { ...GRADES.golden, ky: [0.018, 0.04, 0.1, 0.35, 0.75, 0.935, 1], sat: [1.16, 1.36, 1.2], tintM: [0.0, 0.01], tintH: [0.01, 0.0] }; // the peak: swallow's punchy S-curve + saturated, warm sun
/** INSIDE THE EYE (4): the golden S-curve with firm darks and NO pastel desaturation (swallow QA-B 13: never milky). The black tee (6)
 *  needs the true black to survive the grade: the golden preset's lifted toe would turn it grey (sets + looks tune with it). */
const EYE_GRADE: GradeParams = { ...GRADES.golden, ky: [0.012, 0.036, 0.1, 0.35, 0.72, 0.915, 1], sat: [1.02, 1.04, 0.96] };
import { Kit } from "../bridge/build";
import { TOTAL, FLASHES, SHOTS, layersAt, dofAt } from "./story";
import { PromptCard } from "./ov_prompt";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const EIGENGRAU_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("eigengrau kit"));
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
  if (id === 7 || id === 4) {
    const tag = fx.grade as unknown as { _light?: string }, key = id === 7 ? "meme" : "eyeT";
    if (tag._light !== key) { fx.grade.set(id === 7 ? MEME_GRADE : EYE_GRADE); tag._light = key; }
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

/** caption centre (fraction of the frame height) per frame range: captions OFF FACES, off BEAN's palms + the pointing hand, the slate
 *  (upper band), the hourglass, the chip stand + its swatches/tags, the hero light catcher + the thermometer, the "LIGHT!" bubble, the
 *  "EIGENGRAU" can, the black tee, the black hole above his head. FIRST PASS: the cam pass re-checks every framing. RULE (swallow): every
 *  switch sits in a GAP between words (words.ts gaps, frames: 38-48, 76-86, 101-120, 160-197, 219-233, 278-284, 325-344, 405-413,
 *  440-447, 483-490, 516-535, 549-558, 585-594, 608-622, 648-653, 685-705, 725-744, 772-791, 823-835, 857-876, 964-983, 1020-1043,
 *  1065-1081). Switches = the hard cuts (each cut word is snapped onto its cut) + 226 (the portal: inside the 219-233 gap), so the caption
 *  Y NEVER changes while a word is on screen. */
const CAP_Y: [number, number, number][] = [
  [0, 40, 0.88],                       // THE HOOK: under his chest / on his legs (BEAN ~50 % of the frame, centred)
  [40, 48, 0.88],                      // (QA B13) a boundary in the 38-48 gap: "eyes..." ends at 40, before the push puts his chin there
  [48, 86, 0.84],                      // THE EYELID VIEW: below the chip (the lower lid rim)
  [86, 104, 0.9],                      // TRY IT: below the akimbo fist + the pointing hand (the slate is the upper band)
  [104, 160, 0.8],                     // (QA B13) "Close" / "cover" on his jogger waistband: clear of the hanging hands (gap 101-120)
  [160, 226, 0.9],                     // the pause + "It's grey": below the hands coming down (switch in the 160-197 gap)
  [226, 550, 0.9],                     // INSIDE THE EYE: under the field / the HQ desk (busy, strong)
  [550, 744, 0.9],                     // (QA B13) a boundary in the 549-558 gap: "Pop!" ends before the ride's near rods fill the band
  [744, 983, 0.88],                    // THE TURN + THE SHIRT: the floor (the window, the curtains, the tee above)
  [983, 1081, 0.9],                    // THE PEAK: under his chin + hands (never on the face or the black hole)
  [1081, TOTAL + 1, 0.88],             // FOLLOW: under BEAN + the FOLLOW sign
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)):
 *  1. every word that starts within 1.5 frames of ANY boundary B (a hard cut or a CAP_Y switch) is snapped to switch exactly on B
 *     ("you" 48.4 -> 48, "Try" 86.4 -> 86, "Now" 744.3 -> 744, "Black" 983.2 -> 983, "Follow" 1081.05 -> 1081);
 *  2. at every boundary B the word before B has its HANG trimmed to end at B (e = B/30 - 0.501), but ONLY when its spoken end w.e <= B
 *     (hum QA A1: a SPOKEN span is never cut).
 *  CAP_ISSUES lists any word whose spoken span still straddles a boundary (must stay empty: move the boundary into a gap). */
const CUTS = [48, 86, 744, 983, 1081];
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
if (CAP_ISSUES.length) console.warn("eigengrau captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.7; };
/** the caption's soft dark halo (common/Captions `strong`) where the background is BUSY or DARK-GREY (the fuzz): everywhere but FOLLOW
 *  (1081+, plain; the cam pass may extend it). Every edge is a CAP_Y boundary, so the style never changes while a word is up. */
const capStrong = (f: number) => f < 1081;
/** (QA B10) a soft dark CALM patch behind the watermark corner where the set behind it is busy (the curtain rail in the palm push 32-48;
 *  the iris fibres, the stadium stands + the ride 230-592): eased in + out (or cut on a hard cut), never a pop */
const wmCalm = (f: number) => {
  const r = (a: number, d: number) => Math.max(0, Math.min(1, (f - a) / d));
  if (f >= 32 && f < 48) return 0.5 * r(32, 6);
  if (f >= 226 && f < 594) return 0.72 * r(226, 10) * (1 - r(586, 8));
  return 0;
};

export const EigengrauShort: React.FC = () => {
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
