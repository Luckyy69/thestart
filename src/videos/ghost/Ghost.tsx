// "Ghost Colours" (Bean Stories): the composition (OWNER: lead). Same post chain as twonose/TwoNose.tsx:
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain: InkPass -> lens blur pre + main (thin-lens
// DOF per shot from dofAt) -> [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Every pixel-sized parameter is specified at 1080x1920 and scaled with the output size (stills at --scale 0.4 match the 1440x2560 final).
// Transitions: HARD CUTS 458 (THE WHITE), 563 (THE SENSOR ROOM), 857 (THE TURN), 893 (THE DEN), 938 (THE MEME in), 985 (THE STUDIO: the
// meme out), 1039 (FOLLOW); THE LOOP 1128 -> 0. No dissolves.
// ===================== THE AFTERIMAGE (this file owns it; story.ts STARE / stareAt / invertAt / layersAt) =====================
//   * THE STARE (110-457): layersAt draws shot 1 FROZEN at STARE.f0 (110) -> pixel-static (the world is a pure function of the frame it is
//     given). The 3D layer is COLOUR-INVERTED as a whole-frame post effect: `filter: invert(1)` on the 3D layer's wrapper (0-457 + 1124-1128);
//     the RIPPLE back to inverted in THE LOOP (1100-1124) is a `backdrop-filter: invert(1)` circle (soft-edged radial mask + a thin bright
//     ring) over the 3D layer only. Overlays above it (the dot, the band, captions, the watermark) are NEVER inverted.
//   * THE DOT: a crisp dark disc (DOT_PX final px) on BEAN's nose tip: cast's noseAt(1, f0) projected through camAt(1, f0) (frozen), scaled
//     in 112-118, the SAME screen position in THE WHITE, faded out 548-560 as the real-colour portrait arrives.
//   * THE BAND: a solid dark caption band (BAND_Y0 -> the bottom) faded in during the glide (88-104) so the captions sit OUTSIDE the portrait;
//     captions HIDDEN 250-457 (the silent pause).
//   * THE WHITE (458-562): a pure #FFFFFF frame + the dot + captions + the watermark; THE REVEAL 515-560: the same frozen shot-1 layer, NOT
//     inverted, fading in very softly over the white (alpha = stareAt.reveal). The canvas stays mounted (alpha 0) through 458-514.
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
import { TOTAL, FPS, SHOTS, CUTS, STARE, DOT_PX, BAND_Y0, STARE_DOT, GH_PAL, layersAt, dofAt, stareAt, invertAt, camAt, WIPE } from "./story";
import { noseAt } from "./cast";
import { WORDS } from "./words";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
const useStoryFrame = () => useCurrentFrame();

export const GHOST_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("ghost kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit; fr?: number }> = ({ id, kit, fr }) => {
  const cf = useStoryFrame();
  const f = fr ?? cf; // fr = a FROZEN frame (THE STARE + THE REVEAL: shot 1 at STARE.f0)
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
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }), // film grain, OFF by default: it would also break THE STARE's stillness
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
  gradeFor(fx.grade, SHOTS[id - 1].light);
  fx.grain.seed = f; // deterministic per frame
  return <primitive object={world.root} dispose={null} />;
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number; fr?: number; invert: boolean }> = ({ id, kit, alpha, fr, invert }) => (
  <AbsoluteFill style={{ opacity: alpha, filter: invert ? "invert(1)" : undefined }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} fr={fr} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** THE DOT's final-px position: cast's drawn nose (noseAt) projected through the FROZEN stare camera (memoised; falls back to STARE_DOT) */
let DOT_XY: [number, number] | null = null;
export const stareDot = (): [number, number] => {
  if (DOT_XY) return DOT_XY;
  try {
    const c = camAt(1, STARE.f0), cam = new THREE.PerspectiveCamera(c.fov, 1080 / 1920, 0.05, 100);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const p = new THREE.Vector3(...noseAt(1, STARE.f0 / FPS, 0)).project(cam);
    DOT_XY = [Math.round(((p.x + 1) / 2) * 1440 * 2) / 2, Math.round(((1 - p.y) / 2) * 2560 * 2) / 2];
  } catch { DOT_XY = STARE_DOT; }
  return DOT_XY;
};
/** the fixation dot (final px, in a 1440 x 2560 viewBox): a crisp dark disc with a hair-thin light rim (reads on blue skin AND on white) */
const Dot: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const [x, y] = stareDot(), r = (DOT_PX / 2) * Math.min(1, 0.4 + 0.6 * k);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox="0 0 1440 2560" style={{ position: "absolute", inset: 0 }}>
        <circle cx={x} cy={y} r={r + 1.5} fill="#ffffff" opacity={0.55 * k} />
        <circle cx={x} cy={y} r={r} fill={GH_PAL.dot} opacity={k} />
      </svg>
    </AbsoluteFill>
  );
};
/** THE LOOP's ripple: the 3D layer behind a growing circle is inverted (backdrop-filter), with a soft feathered edge + a thin bright ring */
const Ripple: React.FC<{ c: [number, number]; r: number }> = ({ c, r }) => {
  if (r <= 1) return null;
  const k = 1080 / 1440, cx = c[0] * k, cy = c[1] * k, rr = r * k, fe = WIPE.feather * k;
  const mask = `radial-gradient(circle at ${cx}px ${cy}px, #000 ${Math.max(0, rr - fe)}px, transparent ${rr}px)`;
  return (
    <>
      <AbsoluteFill style={{ backdropFilter: "invert(1)", WebkitBackdropFilter: "invert(1)", maskImage: mask, WebkitMaskImage: mask, pointerEvents: "none" }} />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 1440 2560" style={{ position: "absolute", inset: 0 }}>
          <circle cx={c[0]} cy={c[1]} r={Math.max(1, r - WIPE.feather * 0.5)} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={10} style={{ filter: "blur(4px)" }} />
        </svg>
      </AbsoluteFill>
    </>
  );
};

/** caption centre (fraction of the frame height) per frame range; every switch is a hard cut (CAP_WORDS snaps the cut words onto it).
 *  0-563: IN THE BAND (BAND_Y0 -> bottom: the stare band, then the same height on the white). FIRST PASS for 563+: the cam pass re-checks
 *  every framing (off faces, hands, the dials, the YELLOW! sign, the phone screen, the bubble, the canvas, the FOLLOW sign). */
const CAP_Y: [number, number, number][] = [
  [0, 563, (BAND_Y0 + 2560) / 2 / 2560],   // THE HOOK, THE STARE (in the band), THE WHITE
  [563, 893, 0.9],                          // THE SENSOR ROOM + THE TURN: on the floor below the desks
  [893, 985, 0.9],                          // THE DEN + THE MEME
  [985, 1039, 0.9],                         // THE STUDIO
  [1039, TOTAL + 1, 0.9],                   // FOLLOW
];
/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)): words starting within 1.5 frames of
 *  a boundary are snapped onto it ("Now" 457.7 -> 458, "Your" 563.2 -> 563, "Now" 857.5 -> 857, "The" 893.3 -> 893, "was" 938.3 -> 938,
 *  "Your" 985.0 -> 985, "Follow" 1038.9 -> 1039); hangs are trimmed at boundaries (never a spoken span). CAP_ISSUES must stay empty. */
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
if (CAP_ISSUES.length) console.warn("ghost captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.9; };
/** the caption's soft dark halo everywhere (busy sets; on THE WHITE it is what makes the white word read) */
const capStrong = (_f: number) => true;

export const GhostShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const S = stareAt(f), I = invertAt(f), P = getInputProps() as { noCaptions?: boolean; noWatermark?: boolean };
  return (
    <AbsoluteFill style={{ background: S.white ? "#ffffff" : "#16203a" }}>
      {layersAt(f).map((l) => <ShotView key="base" id={l.id} kit={kit} alpha={l.hidden ? 0 : l.alpha} fr={l.fr} invert={I.k > 0 && I.full} />)}
      {I.k > 0 && !I.full && <Ripple c={I.c} r={I.r} />}
      {/* (QA-A 13) THE REVEAL stays inside the stare's window: pure white below BAND_Y0 (the body the stare never showed stays hidden) */}
      {S.white && S.reveal > 0 && <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: `${(BAND_Y0 / 2560) * 100}%`, background: "#ffffff" }} />
      </AbsoluteFill>}
      {S.band > 0.001 && <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: `${(BAND_Y0 / 2560) * 100}%`, background: GH_PAL.band, opacity: S.band }} />
      </AbsoluteFill>}
      <Dot k={S.dot} />
      {P.noCaptions || !S.caps ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {P.noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
