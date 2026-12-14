// OWNER: agent c (cast). The things BEAN holds in "Phantom Buzz" + his meme eyes, drawn ON his card (they never drift off him):
//   THE PHONE   a GENERIC rounded slab (plain dark bezel, NO logo, NO brand, NO real UI). Hand-local (the wrist at 0,0, fingers toward -y): it
//               lies along the hand axis. Its back (dark, a soft sheen) faces the lens while HE looks at it; turned to the lens (the hand
//               twisted palm-forward) it shows the screen: the big grey "0" + an EMPTY bubble outline ("zero"), cartoon bubbles ("feed"), or
//               dark. Mid-turn it narrows to its edge (never a pop). NEVER a notification: the phone never really buzzes.
//   THE BURGER  a ROUND half-eaten burger (sesame bun, a lettuce frill, a cheese corner, a brown patty, a bite notch): always drawn UPRIGHT
//               (counter-rotated against the hand angle), its centre on the palm, the gripping fingers drawn over it.
//   THE FOLLOW SIGN  the generic pink pill on a wooden pole (cast_rl_bean followSignRl), scaled about his fist (the POOF shrinks pole + board
//               together).
//   THE SAUCER EYES (THE MEME): two huge round white saucers with a thick ink rim, tiny PINNED pupils darting left / right (memeAt.dart),
//               a wet highlight; drawn over his eye sockets (head-local), never red, never crossed.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, rrect, WHITE, cl01, thru } from "./cast_kit";
import { BZ_PAL } from "./story";
import { UM, PALM_C } from "./cast_rl_limb";
import { followSignRl } from "./cast_rl_bean";
import { EYE_X } from "./cast_nb";
import { B_A } from "./cast_bean";
import { drawBubble } from "./glyph";

export const PHONE_W = 0.08 * UM, PHONE_H = 0.158 * UM;
/** the phone's centre in hand-local units (along the fingers from the palm: it sticks out past the curled fingers) */
export const PHONE_CY = -PALM_C - 0.028 * UM;
export type PhoneLook = { tw: number; screen: "dark" | "zero" | "feed"; scroll: number; glow: number };
/** the phone, hand-local. tw = the hand's twist (0 back to the lens .. PI the palm / screen to the lens) */
export const drawPhone = (p: Pen, L: PhoneLook, cy = PHONE_CY) => {
  const c = Math.cos(L.tw), face = c < 0, k = Math.max(0.1, Math.abs(c)), w = PHONE_W * k, h = PHONE_H, r = Math.min(w / 2, 0.013 * UM);
  local(p, 0, cy, 0, () => {
    const body = rrect(-w / 2, -h / 2, w / 2, h / 2, r, 6);
    p.poly(body, BZ_PAL.phone, 4.5);
    if (!face) {
      // the BACK: a soft diagonal sheen + a lighter rim on the lit side (no logo, no camera bump text)
      p.clip(body, () => {
        p.poly([[-w / 2, -h * 0.1], [w / 2, -h * 0.42], [w / 2, -h * 0.2], [-w / 2, h * 0.12]], rgba(WHITE, 0.08), 0);
        p.stroke([[-w / 2 + 4, -h / 2 + 8], [-w / 2 + 4, h / 2 - 8]], 3, rgba(BZ_PAL.phoneEdge, 0.9));
      });
      if (L.glow > 0.05) p.stroke([[-w / 2 - 2, -h / 2 + 6], [-w / 2 - 2, h / 2 - 6]], 3, rgba(BZ_PAL.phoneGlow, 0.6 * L.glow));
      return;
    }
    // the SCREEN (inset), only when the face is at least a little toward the lens
    const sw = w - 0.012 * UM * k, sh = h - 0.026 * UM, scr = rrect(-sw / 2, -sh / 2, sw / 2, sh / 2, Math.max(2, r - 3), 5);
    p.poly(scr, L.screen === "dark" ? "#1a1a24" : BZ_PAL.phoneScreen, 0);
    if (k < 0.35 || L.screen === "dark") return;
    p.clip(scr, () => {
      const g = p.g;
      g.save(); g.scale(k, 1);
      const ww = sw / k;
      if (L.screen === "zero") {
        // the BIG "0" (nothing came) + an EMPTY bubble outline under it
        g.fillStyle = BZ_PAL.zero; g.strokeStyle = INK; g.lineWidth = 3;
        g.font = `900 ${Math.round(sh * 0.42)}px 'Inter Display', 'Inter', Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
        g.strokeText("0", 0, -sh * 0.16); g.fillText("0", 0, -sh * 0.16);
        const bw = ww * 0.72, bh = bw * 0.5, by = sh * 0.24;
        const bub = rrect(-bw / 2, by - bh / 2, bw / 2, by + bh / 2, bh * 0.4, 5);
        g.setLineDash([7, 5]); p.poly(bub, null, 3.2); g.setLineDash([]);
        p.poly([[-bw * 0.28, by + bh / 2 - 1], [-bw * 0.38, by + bh / 2 + 9], [-bw * 0.12, by + bh / 2 - 1]], BZ_PAL.phoneScreen, 0);
        p.stroke([[-bw * 0.28, by + bh / 2], [-bw * 0.38, by + bh / 2 + 9], [-bw * 0.12, by + bh / 2]], 3.2, INK);
      } else {
        // the generic FEED: cartoon bubbles sliding up (scroll 0..1 loops)
        const step = sh * 0.36;
        for (let i = -1; i < 4; i++) {
          const y = -sh / 2 + step * (i + 0.5) - step * L.scroll, kind = (["dots", "heart", "smile", "dots"] as const)[(i + 8) % 4];
          drawBubble(g, kind, (i % 2 ? 0.1 : -0.1) * ww, y, ww * 0.62, { tail: i % 2 ? 1 : -1, dots: 3 });
        }
      }
      g.restore();
    });
    // the glass glint
    p.stroke([[-sw * 0.3, -sh * 0.44], [-sw * 0.42, -sh * 0.3]], 3, rgba(WHITE, 0.6));
  });
};

export const BURGER_R = 0.058 * UM;
/** THE BURGER centred on (0, 0) (draw it inside a local() at its centre, upright); bite = the bite notch on the top-right (0..1) */
export const drawBurger = (p: Pen, bite = 1, squash = 0) => {
  const r = BURGER_R, sy = 1 - 0.12 * squash, sx = 1 + 0.08 * squash;
  local(p, 0, 0, 0, () => {
    // bottom bun
    p.poly(rrect(-r * 0.96, r * 0.22, r * 0.96, r * 0.62, r * 0.2, 6), BZ_PAL.bun, 4.5);
    // patty
    p.poly(rrect(-r * 1.02, r * 0.02, r * 1.02, r * 0.3, r * 0.14, 6), BZ_PAL.patty, 4.5);
    // cheese corner (a drip on the left) + a lettuce frill
    p.poly([[-r * 0.95, -r * 0.02], [r * 0.6, -r * 0.02], [-r * 0.55, r * 0.34]], BZ_PAL.cheese, 3.5);
    const fr: P2[] = [];
    for (let i = 0; i <= 10; i++) fr.push([-r * 1.02 + (i / 10) * 2.04 * r, -r * 0.04 + (i % 2 ? r * 0.1 : 0)]);
    fr.push([r * 1.02, -r * 0.14], [-r * 1.02, -r * 0.14]);
    p.poly(fr, BZ_PAL.lettuce, 3.5);
    // the top bun dome with a bite out of its top-right shoulder
    const dome: P2[] = [];
    const nb = cl01(bite);
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI + (i / 24) * Math.PI, x = Math.cos(a) * r, y = -r * 0.08 + Math.sin(a) * r * 0.78;
      // the bite: scallops pushed in round the angle -0.6 rad (top-right)
      const d = Math.abs(a - (2 * Math.PI - 0.62));
      const push = nb * (d < 0.42 ? r * 0.26 * (1 - (d / 0.42) ** 2) * (0.82 + 0.18 * Math.cos(d * 22)) : 0);
      dome.push([x - Math.cos(a) * push, y - Math.sin(a) * push]);
    }
    dome.push([r, -r * 0.1], [-r, -r * 0.1]);
    p.poly(dome, BZ_PAL.bun, 4.5);
    p.clip(dome, () => {
      p.ell(-r * 0.35, -r * 0.55, r * 0.35, r * 0.16, rgba(BZ_PAL.bunHi, 0.85), 0, 0, 360, -0.3);
      for (const [x, y] of [[-0.55, -0.3], [-0.2, -0.58], [0.1, -0.4], [-0.35, -0.12], [0.3, -0.2], [0.0, -0.18]] as P2[]) p.ell(x * r, y * r, r * 0.06, r * 0.035, BZ_PAL.sesame, 1.5, 0, 360, 0.4);
    });
  }, sx, sy);
};

/** THE FOLLOW SIGN about the fist: the board centre sits (dx, -dy) units from the grip; s = the WHOLE sign's scale about the grip (the pop +
 *  the POOF), k = the board's base scale */
export const SIGN_K = 0.78;
export const drawSign = (p: Pen, grip: P2, s: number, dx = 0.2 * UM, dy = 0.42 * UM) => {
  if (s < 0.02) return;
  const g = p.g, c: P2 = [grip[0] + dx, grip[1] - dy];
  g.save(); g.translate(grip[0], grip[1]); g.scale(s, s); g.translate(-grip[0], -grip[1]);
  // the board scaled about its own centre by SIGN_K, the pole from the board's left part down INTO the fist
  followSignRl(p, c, grip, SIGN_K);
  g.restore();
};

/** THE SAUCER EYES (head-local: B_A units, the nb head frame); k 0..1 (grows from the normal eye size), dart -1..1 the pupils' side */
export const saucerEyes = (p: Pen, k: number, dart: number, ph: number) => {
  if (k < 0.01) return;
  const a = B_A, R = a * (0.17 + 0.13 * cl01(k)), cy = -0.05 * a - 0.06 * a * k;
  for (const sd of [-1, 1]) {
    const cx = sd * (EYE_X + 0.015 * a * k);
    p.ell(cx, cy, R, R * 1.04, WHITE, 6.5);
    // a soft lower shade inside the white
    p.clip([...Array(32)].map((_, i) => [cx + Math.cos((i / 32) * Math.PI * 2) * R, cy + Math.sin((i / 32) * Math.PI * 2) * R * 1.04] as P2), () => p.ell(cx, cy + R * 0.85, R * 1.1, R * 0.45, rgba("#a8b4d8", 0.35), 0));
    // the tiny PINNED pupil (two drawings: left / right) + its highlight
    const px = cx + dart * R * 0.45, py = cy + R * 0.05;
    p.dot(px, py, a * 0.045 + 0.6 * (ph ? 1 : 0), INK);
    p.dot(px - a * 0.015, py - a * 0.018, a * 0.012, rgba(WHITE, 0.95));
    // the wet glint on the white
    p.stroke(thru([cx - R * 0.62, cy - R * 0.2], [cx - R * 0.55, cy - R * 0.55], [cx - R * 0.25, cy - R * 0.72], 8), 4.5, rgba("#cfe6ff", 0.9));
  }
};
