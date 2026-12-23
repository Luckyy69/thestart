// OWNER: lead. "Crunch" (Bean Stories): the composition. One three.js world (world.ts) posed per frame from story.ts. Post chain: InkPass -> lens blur (dofAt) -> [bloom + NEUTRAL tone
// mapping + grade]. Overlays, bottom -> top: THE COMMENT BUBBLE / TELL ME, HOOK TEXT, captions, watermark.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit } from "./cp_world";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur, GrainEffect } from "../bridge/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../bridge/grade";
import { Kit } from "../bridge/build";
import { TOTAL, CUTS, CAP_OFF, CAP_Y, HOOK_LINES, HOOK_OUT, HOOK_TOP, HOOK_PULSE, HOOK_SIZE, HOOK_WORD_GAP, TELL_WIN, viewsAt, View, dofAt, lastCrunch, drainAt, hookSide, clockOf } from "./story";
import { WORDS } from "./words";
import { ShockEffect } from "./cp_shock";
import { Bubble } from "./cp_bubble";
import { Captions } from "../common/Captions";
import { Watermark } from "../common/Watermark";
import { HookText } from "../common/HookText";
const useStoryFrame = () => useCurrentFrame();

export const CRUNCH_FRAMES = TOTAL;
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
  const [handle] = useState(() => delayRender("crunch kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

type Live = { f: number; views: View[] };
const Inner: React.FC<{ kit: Kit; live: React.MutableRefObject<Live> }> = ({ kit, live }) => {
  const { camera, scene, gl, size } = useThree(); void size;
  const world = useMemo(() => new World(kit), [kit]);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    shock: new ShockEffect(),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }), // film grain, OFF by default
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  fx.ink.debug = on.inkDebug;
  // Composer built synchronously (Remotion advances once per rendered frame)
  const shockPass = useMemo(() => new EffectPass(camera, fx.shock), [camera, fx]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: (getInputProps() as { msaa?: number }).msaa ?? 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    if (on.ink) c.addPass(fx.ink);
    if (on.lens && on.pre) c.addPass(new EffectPass(camera, fx.lens.pre));
    if (on.lens) c.addPass(new EffectPass(camera, fx.lens.main));
    c.addPass(shockPass);
    c.addPass(new EffectPass(camera, ...[...(on.bloom ? [fx.bloom] : []), fx.tone, ...(on.grade ? [fx.grade] : []), ...(on.grain ? [fx.grain] : [])]));
    return c;
  }, [gl, scene, camera, fx, on, shockPass]);
  useEffect(() => () => composer.dispose(), [composer]);
  useFrame(() => {
    const { f, views } = live.current, cam = camera as THREE.PerspectiveCamera, v = views[0]; gl.getSize(sz); composer.setSize(sz.x, sz.y, false);
    world.update(v.id, f, cam, scene); noInkFallback(world.root); world.root.updateMatrixWorld(true);
    const d = dofAt(v.id, f); cam.getWorldDirection(fwd); fpt.set(...d.focus); fx.lens.focus = Math.max(0.05, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = d.cInf; gradeFor(fx.grade, "golden"); fx.grade.amount = GRADE_STRENGTH.golden * (d.grade ?? 1); fx.grain.seed = f;
    // THE SHOCK RING: one soft ripple of air leaves the mouth and runs out over the whole house
    { const { g, p, c } = lastCrunch(f), on2 = c !== null && g < 26 && !(hookSide(f) && c.f < 65 && clockOf(f) >= 65); shockPass.enabled = on2; if (on2 && c) { fpt.set(...c.at).project(cam); fx.shock.set((fpt.x + 1) / 2, (fpt.y + 1) / 2, 0.05 + 0.052 * g, 0.02 * Math.min(1.5, p) * Math.exp(-g / 11) * Math.min(1, (g + 1) / 2), 0.05 + 0.004 * g); } }
    composer.render();
  }, 1);
  return <primitive object={world.root} dispose={null} />;
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const Picture: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useStoryFrame(), live = useRef<Live>({ f, views: viewsAt(f) }); live.current = { f, views: viewsAt(f) };
  const d = drainAt(f);
  return (
    <AbsoluteFill style={d > 0.004 ? { filter: `saturate(${(1 - 0.72 * d).toFixed(3)}) contrast(${(1 + 0.04 * d).toFixed(3)})` } : undefined}>
      <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.2, far: 1500 }}>
        <Inner kit={kit} live={live} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/** the displayed words (Captions shows a word from s - 0.03 s to min(e + 0.5 s hang, the next word's s)): words starting within 1.5 frames of
 *  a boundary are snapped onto it (see words.ts for the cut words); hangs are trimmed at boundaries (never a
 *  spoken span). CAP_ISSUES must stay empty. */
const BOUNDS = [...new Set([...CUTS, ...CAP_Y.slice(1).filter((r, i) => r[2] !== CAP_Y[i][2]).map((r) => r[0])])].filter((b) => b < TOTAL).sort((x, y) => x - y);
const CAP_WORDS = WORDS.map((w) => {
  const c = BOUNDS.find((k) => Math.abs(w.s * 30 - k) < 1.5);
  return { ...w, w: w.w.replace(/["“”]/g, ""), s: c !== undefined ? c / 30 + 0.0299 : w.s };
}).map((w) => {
  const END: [string, number, number][] = [];   // (a caption ends with its sentence)
  let e = w.e; for (const [q, a, b] of END) if (w.w === q && Math.abs(w.s * 30 - a) < 3) e = b / 30 - 0.501;
  for (const B of BOUNDS) if (w.s < B / 30 - 0.005 && w.e <= B / 30 && e + 0.5 > B / 30) e = Math.min(e, B / 30 - 0.501);
  return { ...w, e };
});
export const CAP_ISSUES = CAP_WORDS.filter((w) => w.s * 30 < TELL_WIN[0] && BOUNDS.some((B) => w.s < B / 30 - 0.005 && w.e > B / 30)).map((w) => `${w.w}@${Math.round(w.s * 30)}`);
if (CAP_ISSUES.length) console.warn("crunch captions straddle a boundary:", CAP_ISSUES.join(" "));
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y; return 0.78; };
/** the caption's soft dark halo everywhere (busy sets) */
const capStrong = (_f: number) => true;

/** off: under the hook text and while TELL ME says the words itself */
const capsOn = (f: number) => !(f >= CAP_OFF[0] && f < CAP_OFF[1]) && f < TELL_WIN[0];

export const CrunchShort: React.FC = () => {
  const f = useStoryFrame();
  const kit = useKit();
  if (!kit) return null;
  const P = getInputProps() as { noCaptions?: boolean; noWatermark?: boolean; noHook?: boolean; noOverlays?: boolean };
  return (
    <AbsoluteFill style={{ background: "#5a1020" }}>
      <Picture kit={kit} />
      {P.noOverlays ? null : <Bubble />}
      {P.noHook ? null : <HookText lines={HOOK_LINES} out={HOOK_OUT} top={HOOK_TOP} size={HOOK_SIZE} wordGap={HOOK_WORD_GAP} pulseAt={HOOK_PULSE} pulseBounce />}
      {P.noCaptions || !capsOn(f) ? null : <Captions words={CAP_WORDS} y={capY(f)} strong={capStrong(f)} />}
      {P.noWatermark ? null : <Watermark />}
    </AbsoluteFill>
  );
};
