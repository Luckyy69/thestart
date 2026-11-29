// OWNER: cast. BEAN for "Tiny Bomb" (NEW drawing: the channel's BEAN, bean head, messy brown hair, red nose, royal-blue
// STRIPED tee) as a home cook STANDING behind the kitchen island: a cream APRON reading "CHEF" in big friendly letters, a
// chef's TOQUE one size too big (it sits down on his brows), a friendly cartoon chef's knife in his right hand (screen
// left). Two cards (cast.ts): a BODY card (torso, apron, arms, knife, the launched toque) and a sharper HEAD card 1 cm in
// front (head, face, hair, toque, the tissue hand), both drawn here in shared "bean units" (soles y 975, centre x 300).
//   modes: wary (shot 1: squint + pursed lips, knife up, the other hand points "I'm watching you" at the onion) | gulp |
//   meme (THE PEAK: eyeballs bulging, a huge "O", hair + brows blasted straight BACK, cheeks rippling like a wind tunnel,
//   toque LAUNCHED, arms flung up; 2 drawings on the buzz) | stunned (frazzled, a smoke curl) | cross (cross-eyed at the
//   gas on his nose) | uhoh | ow (the poke) | sting | monster (shot 6: towering, knife HIGH, flashlight-under-the-chin
//   light, dark sockets, two tiny glinting pupils, a manic concentration grin) | sob | sniff (knife down, tissue dab).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, alpha, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, letter, puffPts, ellPts, cl01 } from "./cast_kit";

export const SKIN_B = "#ffdcc0";
const HAIR = "#6a3b22", TEE = "#2f6dff", TEE_DK = "#1f45b0", STRIPE = "#bfe0ff";
const APRON = "#fff6e4", APRON_DK = "#e6d2b4", CHEF_RED = "#e8453a", TOQUE = "#ffffff", TOQUE_DK = "#dfe4f0";
/** head half-width (bean units) */
export const B_A = 108;
export type BeanMode = "wary" | "gulp" | "meme" | "stunned" | "cross" | "uhoh" | "ow" | "sting" | "monster" | "sob" | "sniff";
export type BeanS = {
  mode: BeanMode; face: FaceS; lid: number; light: number;
  /** head centre (bean units) */ head: P2;
  /** knife raise 0..1 (shot 1) */ knife?: number;
  buzz?: number;
  /** monster: the under-light strength 0..1 and the eye glint 0..1 */ under?: number; glint?: number;
  /** shot 6 the lights snapped on: no toque wobble */ toque?: boolean;
};
const SH_R: P2 = [196, 468], SH_L: P2 = [404, 468];

// ---------------- the knife (local frame: grip at 0,0, blade toward -y) ----------------
const knife = (p: Pen, glint = 0) => {
  p.poly(rrect(-13, -8, 13, 92, 10), "#8a5232", 5);           // the wooden handle
  for (const y of [14, 44, 72]) p.dot(0, y, 4.5, "#e8d8a8");     // brass rivets
  p.poly(rrect(-17, -22, 17, -6, 4), "#c8ccd8", 4.5);            // the bolster
  const bl: P2[] = [[-14, -22], [-17, -150], ...thru([-17, -150], [-14, -250], [8, -292], 10).slice(1), ...thru([8, -292], [18, -200], [20, -22], 10).slice(1)];
  p.poly(bl, "#e4e9f2", 0);
  p.clip(bl, () => { p.poly([[-30, -30], [-2, -30], [-2, -300], [-30, -300]], "#c3cbdb", 0); p.stroke([[6, -40], [8, -230]], 6, rgba(WHITE, 0.9)); });
  p.poly(bl, null, 5);
  if (glint > 0.01) { glow(p, 4, -250, 70 * glint, "#ffffff", 0.9); for (let i = 0; i < 4; i++) { const a = rad(i * 45); p.stroke([[4 - Math.cos(a) * 60 * glint, -250 - Math.sin(a) * 60 * glint], [4 + Math.cos(a) * 60 * glint, -250 + Math.sin(a) * 60 * glint]], i % 2 ? 3 : 6, WHITE); } }
};
/** (qa2) shot 6 monster: the knife's horror lighting, drawn AFTER the night wash (which otherwise sinks it into a dark
 *  silhouette): a cold moon rim along the cutting edge + spine, a sickly under-glow climbing the blade from the bolster,
 *  and the glint on top. Same local frame as knife(). */
const knifeRim = (p: Pen, k: number, glint = 0) => {
  const edge = thru([8, -292], [18, -200], [20, -22], 10), spine: P2[] = [[-14, -22], [-17, -150], ...thru([-17, -150], [-14, -250], [8, -292], 10).slice(1)];
  const bl: P2[] = [...spine, ...edge.slice(1)];
  p.clip(bl, () => {
    const g = p.g, gr = g.createLinearGradient(0, -22, 0, -230);
    gr.addColorStop(0, rgba("#eaff9a", 0.6 * k)); gr.addColorStop(0.5, rgba("#b8d878", 0.25 * k)); gr.addColorStop(1, rgba("#9ab0ff", 0.15 * k));
    g.fillStyle = gr; g.fillRect(-40, -310, 80, 300);
  });
  p.stroke(edge, 11, rgba("#bcd4ff", 0.35 * k)); p.stroke(edge, 5, rgba("#eef6ff", 0.95 * k));
  p.stroke(spine, 3.5, rgba("#9ab8ff", 0.7 * k));
  p.poly(rrect(-17, -22, 17, -6, 4), rgba("#f0ffb0", 0.55 * k), 0); // the bolster catches the under-glow
  glow(p, 10, -40, 46, "#eaff9a", 0.3 * k);
  if (glint > 0.01) { glow(p, 4, -250, 70 * glint, "#ffffff", 0.9); for (let i = 0; i < 4; i++) { const a = rad(i * 45); p.stroke([[4 - Math.cos(a) * 60 * glint, -250 - Math.sin(a) * 60 * glint], [4 + Math.cos(a) * 60 * glint, -250 + Math.sin(a) * 60 * glint]], i % 2 ? 3 : 6, WHITE); } }
};
const sleeve = (p: Pen, sh: P2, el: P2) => {
  const e = mixP(sh, el, 0.45);
  limb(p, [sh, e], TEE, 64, 5);
  p.stroke([mixP(sh, e, 0.45), mixP(sh, e, 0.62)], 60, rgba(STRIPE, 0.8));
};
/** an arm: shoulder -> elbow -> wrist, the hand along the forearm (+ extra twist); knife = draw it in the grip */
const arm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, kn: number | null = null, kRot = 0, glint = 0, hk = 0.34) => {
  limb(p, [sh, el, wr], SKIN_B, 42, 5); sleeve(p, sh, el);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => {
    if (kn !== null) local(p, 0, -HAND_WRIST * 0.8, kRot, () => knife(p, glint), 1.75 * kn);
    local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_B, mirror));
  }, hk);
};
/** the hand point (bean units) of an arm(): the palm centre */
export const palmOf = (el: P2, wr: P2, extra = 0, hk = 0.34): P2 => { const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra, d = HAND_WRIST * 0.8 * hk; return [wr[0] + Math.sin(an) * d, wr[1] - Math.cos(an) * d]; };

// ---------------- the toque ----------------
const toque = (p: Pen, a: number, squash = 0) => {
  const puff = puffPts(0.06 * a, -1.62 * a + squash * 0.3 * a, 1.08 * a, (0.78 - 0.3 * squash) * a, 7, 41, 1.12);
  p.poly(puff, TOQUE, 0);
  p.clip(puff, () => { p.ell(0.45 * a, -1.3 * a, 0.9 * a, 0.5 * a, rgba("#b8c4e0", 0.35), 0); for (const x of [-0.45, 0, 0.45]) p.stroke(thru([x * a, -1.0 * a], [x * a + 0.06 * a, -1.6 * a], [x * a - 0.04 * a, -2.2 * a], 6), 4, rgba("#9aa6c8", 0.55)); });
  p.poly(puff, null, 5.5);
  const band = rrect(-0.96 * a, -1.02 * a, 0.96 * a, -0.5 * a, 0.12 * a);
  p.poly(band, TOQUE, 0);
  p.clip(band, () => { p.poly([[-a, -0.62 * a], [a, -0.62 * a], [a, -0.4 * a], [-a, -0.4 * a]], TOQUE_DK, 0); for (let i = -3; i <= 3; i++) p.stroke([[i * 0.26 * a, -1.0 * a], [i * 0.26 * a + 4, -0.52 * a]], 3, rgba("#9aa6c8", 0.45)); });
  p.poly(band, null, 5.5);
};
/** messy bean hair (the tufts that show under the toque band; full cap when bare) */
const hairCap = (p: Pen, a: number, light: number, frazzle = 0) => {
  const hd = mul(HAIR, SH_HAIR);
  const cap: P2[] = [...thru([-0.99 * a, -0.05 * a], [-0.78 * a, -0.86 * a], [0.02 * a, -1.02 * a], 10), ...thru([0.02 * a, -1.02 * a], [0.78 * a, -0.86 * a], [0.99 * a, -0.1 * a], 10).slice(1),
    ...thru([0.99 * a, -0.1 * a], [0.85 * a, -0.45 * a], [0.55 * a, -0.5 * a], 6).slice(1), [0.38 * a, -0.36 * a], [0.3 * a, -0.46 * a],
    ...thru([0.3 * a, -0.46 * a], [0.05 * a, -0.3 * a], [-0.2 * a, -0.42 * a], 8).slice(1), [-0.3 * a, -0.3 * a], [-0.45 * a, -0.44 * a],
    ...thru([-0.45 * a, -0.44 * a], [-0.8 * a, -0.3 * a], [-0.99 * a, -0.05 * a], 6).slice(1)];
  p.gradFill(cap, HAIR, hd, light, 0.3); p.poly(cap, null, 5);
  if (frazzle > 0) { // frazzled: a jagged singed frizz standing up off the scalp
    const fr: P2[] = [];
    for (let i = 0; i <= 26; i++) { const an = rad(188 + (i / 26) * 164), r = (i % 2 ? 1.02 : 1.3 + 0.12 * rnd(8, i)) * a; fr.push([Math.cos(an) * r, -0.12 * a + Math.sin(an) * r * 0.92]); }
    fr.push([0.95 * a, -0.2 * a], [0, -0.55 * a], [-0.95 * a, -0.2 * a]);
    p.poly(fr, mul(HAIR, [0.85, 0.85, 0.9]), 5);
    for (let i = 0; i < 5; i++) { const an = rad(215 + i * 27); p.stroke([[Math.cos(an) * 0.9 * a, -0.12 * a + Math.sin(an) * 0.85 * a], [Math.cos(an) * 1.15 * a, -0.12 * a + Math.sin(an) * 1.05 * a]], 4, rgba("#2a1a10", 0.6)); }
  }
};
/** THE MEME hair: blasted straight BACK (seen from the front: slicked flat + streaming up off the scalp like a wind
 *  tunnel), flapping on the buzz */
const blastHair = (p: Pen, a: number, bz: number) => {
  for (let i = 0; i < 11; i++) {
    const u = i / 10, bx = (u - 0.5) * 1.8 * a, by = -0.55 * a - 0.42 * a * Math.sin(u * Math.PI);
    const L = a * (0.9 + 0.5 * Math.sin(u * Math.PI) + 0.25 * rnd(9, i)), lean = (u - 0.5) * 0.9;
    const w = 0.13 * a, flap = (bz ? 1 : -1) * ((i % 2) * 2 - 1) * 0.09 * a;
    const d: P2 = [Math.sin(lean), -Math.cos(lean)], n: P2 = [-d[1], d[0]];
    const tip: P2 = [bx + d[0] * L + n[0] * flap, by + d[1] * L + n[1] * flap];
    const mid: P2 = [bx + d[0] * L * 0.55 - n[0] * flap * 0.6, by + d[1] * L * 0.55 - n[1] * flap * 0.6];
    const pts: P2[] = [[bx + n[0] * w, by + n[1] * w], [mid[0] + n[0] * w * 0.7, mid[1] + n[1] * w * 0.7], tip, [mid[0] - n[0] * w * 0.7, mid[1] - n[1] * w * 0.7], [bx - n[0] * w, by - n[1] * w]];
    p.poly(pts, i % 2 ? HAIR : mul(HAIR, [1.22, 1.12, 1.05]), 5);
  }
  for (let i = 0; i < 9; i++) { // wind streaks rushing past his head
    const x = (-1.25 + (i * 0.31)) * a + (bz ? 6 : -6), y0 = -0.9 * a - 0.5 * a * Math.cos((i / 8 - 0.5) * 2.2), L = (0.55 + 0.35 * rnd(4, i)) * a;
    p.stroke([[x, y0 - 0.2 * a], [x + (i - 4) * 4, y0 - 0.2 * a - L]], 9, WHITE); p.stroke([[x, y0 - 0.2 * a], [x + (i - 4) * 4, y0 - 0.2 * a - L]], 3, rgba(INK, 0.45));
  }
};
const ear = (p: Pen, sd: number, a: number, skin: string, flap = 0) => {
  local(p, sd * 0.98 * a, 0.08 * a, sd * flap, () => {
    p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5);
    p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
  });
};

// ---------------- the HEAD card content ----------------
const head = (p: Pen, s: BeanS) => {
  const a = B_A, skin = SKIN_B, bz = s.buzz ?? 0, m = s.mode, lt = s.light, meme = m === "meme", mon = m === "monster";
  local(p, s.head[0], s.head[1], meme ? (bz ? 0.025 : -0.025) : 0, () => {
    if (meme) blastHair(p, a, bz);
    for (const sd of [-1, 1]) ear(p, sd, a, skin, meme ? (bz ? -0.5 : -0.38) : 0);
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (meme) hp = hp.map(([x, y]) => { // G-FORCE cheeks: the sides ripple back like a face in a wind tunnel
      const sideK = cl01((Math.abs(x) / a - 0.35) / 0.6) * cl01((y / a + 0.4) / 0.6);
      return [x * (1 + 0.1 * sideK * Math.sin(y / a * 14 + (bz ? 0 : 1.6))) * (1 + 0.04 * sideK), y * 1.04] as P2;
    });
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (meme) p.clip(hp, () => {
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.62 * a, 0.1 * a], [sd * 0.78 * a, 0.32 * a + (bz ? 5 : -5)], [sd * 0.66 * a, 0.6 * a], 8), 5, rgba("#a04a5a", 0.6)); // cheek folds flapping
      glow(p, 0, 0.55 * a, 0.8 * a, "#ffe9a0", 0.25);
    });
    if (s.mode === "sob" || s.mode === "sniff" || s.mode === "sting") p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.55 * a, 0.3 * a, 0.35 * a, "#ff6a7a", 0.45); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // ---- the face ----
    face(p, s.face, a, skin, s.lid, { nose: "#ff4a4a", noBrow: meme, mouthDy: meme ? 6 : 0, browW: mon ? 1.8 : 1 });
    if (mon) { p.ell(0.3 * a, 0.5 * a, 0.09 * a, 0.11 * a, "#ff6f86", 3.5); p.stroke([[0.3 * a, 0.44 * a], [0.3 * a, 0.56 * a]], 2, "rgba(160,32,64,0.7)"); } // tongue poking out of the corner: pure concentration
    if (meme) for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { // the blast wind streaming past his cheeks
      const y = (-0.1 + i * 0.2) * a, x0 = sd * (1.12 + 0.05 * (i % 2)) * a + (bz ? 4 : -4) * sd;
      p.stroke([[x0, y], [x0 + sd * 0.38 * a, y - 0.3 * a]], 9, WHITE); p.stroke([[x0, y], [x0 + sd * 0.38 * a, y - 0.3 * a]], 3, rgba(INK, 0.4));
    }
    if (meme) { // brows blasted up to the hairline, stretched thin and fluttering
      for (const sd of [-1, 1]) { const y = -0.78 * a + (bz ? 3 : -3) * sd; p.stroke(thru([sd * 0.16 * a, y + 0.06 * a], [sd * 0.42 * a, y - 0.1 * a], [sd * 0.78 * a, y - 0.26 * a + (bz ? 8 : 0)], 8), 13, INK); }
      for (const [x, y, r] of [[-1.2, -0.3, -0.6], [1.25, -0.1, 0.7], [-1.3, 0.35, -1.1], [1.18, 0.5, 1.2]] as const) local(p, x * a + (bz ? 5 : -5), y * a, r, () => p.poly([[0, -0.15 * a], [0.075 * a, 0.02 * a], [0, 0.085 * a], [-0.075 * a, 0.02 * a]], "#bfe8ff", 3.5));
    }
    if (mon) monsterLight(p, s, hp);
    // ---- hair + toque ----
    if (meme) { const band = [...thru([-0.92 * a, -0.42 * a], [0, -1.05 * a], [0.92 * a, -0.42 * a], 12), ...thru([0.92 * a, -0.42 * a], [0, -0.86 * a], [-0.92 * a, -0.42 * a], 12).slice(1)]; p.poly(band, HAIR, 4.5); }
    else if (s.toque === false) { hairCap(p, a, lt, m === "stunned" || m === "cross" || m === "uhoh" || m === "ow" || m === "sting" ? 1 : 0); if (m === "stunned") smoke(p, a); }
    else {
      hairCap(p, a, lt);
      local(p, 0.02 * a, 0, s.mode === "gulp" ? 0.03 : -0.07, () => toque(p, a, 0));
      if (mon) local(p, 0.02 * a, 0, -0.07, () => p.clip(rrect(-1.3 * a, -2.6 * a, 1.3 * a, -0.4 * a, 4), () => { // the toque catches the under-light only at its band; the puff goes dark
        const g = p.g, gr = g.createLinearGradient(0, -0.5 * a, 0, -2.4 * a); gr.addColorStop(0, "rgba(20,24,60,0)"); gr.addColorStop(1, rgba("#141838", 0.72 * (s.under ?? 1)));
        g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = gr; g.fillRect(-1.3 * a, -2.6 * a, 2.6 * a, 2.2 * a); g.restore();
      }));
    }
    // ---- the tissue dab (sniff): his left hand (screen right) pressing a crumpled tissue to his eye ----
    if (m === "sniff") local(p, 0.5 * a, 0.12 * a, -0.5, () => {
      const t = puffPts(0, -0.05 * a, 0.3 * a, 0.25 * a, 7, 77, 1.2); p.poly(t, WHITE, 4.5); p.stroke(thru([-0.15 * a, -0.05 * a], [0, 0.04 * a], [0.12 * a, -0.08 * a], 6), 3, rgba("#9aa6c8", 0.8));
      local(p, 0.05 * a, 0.3 * a, 0.2, () => drawHand(p, "grip", SKIN_B, true), 0.34);
    });
  });
};
const smoke = (p: Pen, a: number) => {
  const pts: P2[] = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([0.15 * a + 0.18 * a * Math.sin(u * 9), -1.0 * a - u * 0.9 * a]); }
  p.stroke(pts, 22, rgba("#8a8a9a", 0.45)); p.stroke(pts, 10, rgba("#d8d8e4", 0.7));
};
/** flashlight-under-the-chin: dark from the top down, the chin + nose underside + brow undersides lit, dark sockets,
 *  two tiny glinting pupils */
const monsterLight = (p: Pen, s: BeanS, hp: P2[]) => {
  const a = B_A, k = s.under ?? 1, g = p.g, ex = 0.37 * a, ey = -0.05 * a;
  p.clip(hp, () => {
    g.save(); g.globalCompositeOperation = "multiply";
    const gr = g.createLinearGradient(0, 0.95 * a, 0, -a);
    gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, "#d8c8ff"); gr.addColorStop(0.62, mixHex("#ffffff", "#4a3c8a", k)); gr.addColorStop(1, mixHex("#ffffff", "#1c1840", k));
    g.fillStyle = gr; g.fillRect(-1.3 * a, -1.3 * a, 2.6 * a, 2.6 * a);
    for (const sd of [-1, 1]) { const r = g.createRadialGradient(sd * ex, ey, 0, sd * ex, ey, 0.34 * a); r.addColorStop(0, mixHex("#ffffff", "#140c2a", 0.95 * k)); r.addColorStop(0.7, mixHex("#ffffff", "#2a1c50", 0.8 * k)); r.addColorStop(1, "#ffffff"); g.fillStyle = r; g.fillRect(sd * ex - 0.4 * a, ey - 0.4 * a, 0.8 * a, 0.8 * a); }
    g.restore();
    g.save(); g.globalCompositeOperation = "screen";
    glow(p, 0, 0.98 * a, 0.75 * a, "#ffe08a", 0.75 * k);          // the chin
    glow(p, 0, 0.3 * a, 0.22 * a, "#ffe8a0", 0.6 * k);             // the nose underside
    g.restore();
    for (const sd of [-1, 1]) p.stroke(thru([sd * (ex - 0.2 * a), ey - 0.25 * a], [sd * ex, ey - 0.17 * a], [sd * (ex + 0.2 * a), ey - 0.22 * a], 8), 5, rgba("#ffe7a0", 0.75 * k)); // lit brow undersides
  });
  for (const sd of [-1, 1]) { // the tiny glinting pupils
    const x = sd * ex + (sd < 0 ? 4 : -4), y = ey + 0.08 * a;
    p.dot(x, y, 7, WHITE);
    const gl = s.glint ?? 0;
    if (gl > 0.01) { glow(p, x, y, 40 * gl, "#ffffff", 0.9); p.stroke([[x - 34 * gl, y], [x + 34 * gl, y]], 4, WHITE); p.stroke([[x, y - 34 * gl], [x, y + 34 * gl]], 4, WHITE); }
  }
  // nostrils lit from below
  p.dot(-0.06 * a, 0.22 * a, 5, "#5a1424"); p.dot(0.06 * a, 0.22 * a, 5, "#5a1424");
};
const mixHex = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), c = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * cl01(k));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

// ---------------- the BODY card content ----------------
const torso = (p: Pen, s: BeanS) => {
  const c: P2 = [300, 600], RX = 120, RY = 168;
  const pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 26 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, s.light, RX, 0.4);
  p.clip(pts, () => { for (let i = 0; i < 6; i++) { const y = c[1] - 0.66 * RY + i * 0.3 * RY; p.poly(rrect(c[0] - 2 * RX, y, c[0] + 2 * RX, y + 0.11 * RY, 2), rgba(STRIPE, 0.85), 0); } });
  p.inkRing(pts, 5, thickAngle(s.light), 0.4);
  // the apron: a bib + straps round the neck, "CHEF" in big friendly letters
  for (const sd of [-1, 1]) limb(p, [[300 + sd * 58, 462], [300 + sd * 40, 412]], APRON, 16, 4);
  const bib: P2[] = [[236, 456], [364, 456], [372, 540], [418, 600], [420, 780], [180, 780], [182, 600], [228, 540]];
  p.gradFill(bib, APRON, APRON_DK, s.light, 0.35); p.poly(bib, null, 5);
  p.stroke([[184, 600], [416, 600]], 6, rgba("#c8b08a", 0.8));                 // the waist tie seam
  p.poly(rrect(262, 470, 338, 486, 6), rgba("#e8453a", 0.18), 0);
  letter(p, "CHEF", 300, 508, 46, CHEF_RED, 7, 0, 120);
  if (s.mode === "monster") p.clip(bib, () => { const g = p.g; g.save(); g.globalCompositeOperation = "multiply"; const gr = g.createLinearGradient(0, 600, 0, 440); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, mixHex("#ffffff", "#4a3c8a", s.under ?? 1)); g.fillStyle = gr; g.fillRect(150, 430, 300, 360); g.restore(); });
};
const arms = (p: Pen, s: BeanS) => {
  const bz = s.buzz ?? 0, kn = s.knife ?? 1, j = bz ? 8 : -8;
  switch (s.mode) {
    case "wary": case "gulp": { // knife raised high beside his head; the other hand: "I'm watching you" -> clutching the apron
      const hy = 300 - 70 * kn;
      arm(p, SH_R, [128, 420], [150, hy], "grip", false, -0.15, 1, 0.12);
      if (s.mode === "wary") arm(p, SH_L, [470, 470], [452, 385], "point", true, 2.5);
      else arm(p, SH_L, [430, 560], [355, 505], "fist", true, -0.6);
      break;
    }
    case "meme": // arms flung UP, fingers splayed, knife still clutched
      arm(p, SH_R, [112, 360 + j], [84, 200 - j], "grip", false, -0.3, 1, 0.2);
      arm(p, SH_L, [492, 360 - j], [520, 200 + j], "splay", true, 0.3);
      break;
    case "stunned": case "cross": case "uhoh":
      arm(p, SH_R, [150, 560], [175, 500], "grip", false, 0.1, 1, 0.1);
      arm(p, SH_L, [450, 560], [425, 540], "rest", true, -1.6);
      break;
    case "ow": case "sting":
      arm(p, SH_R, [120, 430], [130, 330], "grip", false, -0.2, 1, 0.2);
      arm(p, SH_L, [482, 430], [472, 330], "splay", true, 0.2);
      break;
    case "monster": // the horror-poster pose: knife HIGH overhead, the other hand a claw reaching down at us
      arm(p, SH_R, [140, 300], [200, 150], "grip", false, -0.1, 1, 0.25, s.glint ?? 0);
      arm(p, SH_L, [470, 560], [430, 640], "splay", true, 3.0, null, 0, 0, 0.38);
      break;
    case "sob": // knife drooping (blade down), the other fist pressed to his chest
      arm(p, SH_R, [150, 560], [178, 600], "grip", false, 0.2, 1, Math.PI * 0.92);
      arm(p, SH_L, [430, 580], [350, 520], "fist", true, -0.8);
      break;
    case "sniff": // knife set down (hand empty on the counter), the other forearm up to the tissue at his eye
      arm(p, SH_R, [150, 560], [180, 560], "rest", false, 1.6);
      limb(p, [SH_L, [470, 470], [s.head[0] + 0.5 * B_A + 20, s.head[1] + 0.5 * B_A]], SKIN_B, 42, 5); sleeve(p, SH_L, [470, 470]);
      break;
  }
};
/** the launched toque (meme): spinning up over his head, whoosh lines */
const flyingToque = (p: Pen, s: BeanS) => {
  const bz = s.buzz ?? 0, a = B_A;
  local(p, s.head[0] + 0.95 * a + (bz ? 10 : -4), s.head[1] - 1.55 * a + (bz ? -6 : 0), bz ? 0.62 : 0.5, () => {
    toque(p, a * 0.85, 0);
    for (let i = 0; i < 3; i++) p.stroke([[-70 + i * 70, 0], [-80 + i * 70 + (bz ? 6 : -6), 110]], 7, rgba(WHITE, 0.95));
  });
};

/** (qa1) the launched toque on its own 512 x 512 fx card (centred; whoosh lines trailing below it); v = buzz drawing */
export const drawToqueCard = (p: Pen, v: number) => {
  const olS = p.ol, A = B_A * 0.85; p.ol = 5;
  local(p, 256, 256, 0, () => {
    local(p, 0, 1.45 * A, 0, () => toque(p, A, 0));
    for (let i = 0; i < 3; i++) p.stroke([[-55 + i * 55, 100], [-60 + i * 55 + (v ? 6 : -6), 150]], 7, rgba(WHITE, 0.95));
  }, 1.6);
  p.ol = olS;
};
void flyingToque;
/** BODY card: neck, torso, apron, arms, knife, the launched toque (bean units) */
export const drawBeanBody = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  p.poly(rrect(s.head[0] - 0.26 * B_A, s.head[1] + 0.5 * B_A, s.head[0] + 0.26 * B_A, 470, 14), s.mode === "monster" ? "#ffe2b0" : SKIN_B, 4.5);
  torso(p, s);
  arms(p, s);
  // (qa1) the launched toque is fx's own card now (it spins up OUT of frame 418-434: drawToqueCard)
  if (s.mode === "monster") {
    nightPaint(p, s, 40, 640, [300, 640], 260);
    // (qa2) re-light the raised knife on top of the night wash (same transform as arms() "monster")
    const el: P2 = [140, 300], wr: P2 = [200, 150], an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) - 0.1;
    local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0.25, () => knifeRim(p, s.under ?? 1, s.glint ?? 0), 1.75), 0.34);
  }
  p.ol = olS;
};
/** shot 6 at night: paint BEAN himself dark + moody (the scene tint alone leaves him bright cream): a cold navy wash
 *  over everything drawn (heaviest up top), then the sickly-warm horror under-glow rising from below (only on his own
 *  pixels: source-atop) */
const nightPaint = (p: Pen, s: BeanS, y0: number, y1: number, glowAt: P2, glowR: number) => {
  const g = p.g, k = s.under ?? 1;
  g.save(); g.globalCompositeOperation = "source-atop";
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, rgba("#0c1030", 0.78 * k)); gr.addColorStop(0.55, rgba("#141a44", 0.6 * k)); gr.addColorStop(1, rgba("#1a1a40", 0.22 * k));
  g.fillStyle = gr; g.fillRect(-3000, -3000, 6600, 6600);
  const rg = g.createRadialGradient(glowAt[0], glowAt[1], 0, glowAt[0], glowAt[1], glowR);
  rg.addColorStop(0, rgba("#e8ff9a", 0.5 * k)); rg.addColorStop(0.5, rgba("#c8e070", 0.25 * k)); rg.addColorStop(1, rgba("#c8e070", 0));
  g.fillStyle = rg; g.fillRect(-3000, -3000, 6600, 6600);
  g.restore();
};
/** HEAD card: ears, head, face, hair, toque, the tissue hand (bean units) */
export const drawBeanHead = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5; head(p, s);
  if (s.mode === "monster") { // darken hair, ears, toque + cheeks; the chin + nose stay under-lit; re-add the eye glints on top
    nightPaint(p, s, s.head[1] - 2.4 * B_A, s.head[1] + 1.0 * B_A, [s.head[0], s.head[1] + 1.05 * B_A], 0.95 * B_A);
    const ex = 0.37 * B_A, ey = -0.05 * B_A, gl = s.glint ?? 0;
    for (const sd of [-1, 1]) { const x = s.head[0] + sd * ex + (sd < 0 ? 4 : -4), y = s.head[1] + ey + 0.08 * B_A; p.dot(x, y, 7, WHITE); if (gl > 0.01) { glow(p, x, y, 40 * gl, "#ffffff", 0.9); p.stroke([[x - 34 * gl, y], [x + 34 * gl, y]], 4, WHITE); p.stroke([[x, y - 34 * gl], [x, y + 34 * gl]], 4, WHITE); } }
  }
  p.ol = olS;
};
void ellPts; void alpha;
