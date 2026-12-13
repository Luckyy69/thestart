// OWNER: agent c (cast + fx). Every EFFECT card of "Earworm" (flat Canvas2D cards in the world), pure functions of (id, t).
//   THE NOTE RING (1, 3, 5): story noteAt round cast headAt, the classic glyphs (glyph.ts drawNote); the near half sorts IN FRONT of the head
//     card, the far half behind (they are real 3D billboards). In the meme each note becomes a SOAP BUBBLE (a soft iridescent rim + a white
//     glint swelling round the note) that bursts into ROUND droplets (POP_F, one by one); the loop return 712-736.
//   THE PELLET (3, 390-399): a round pink gum pellet hopping in an arc from the pack's open end (cast packAt) INTO his mouth (cast mouthAt).
//   THE CHOMP (3, 407): a burst of round white puffs + round sparks just OUTSIDE his screen-right cheek (never on the face); then CHEW SQUISH
//     puffs: two small round puffs beside his jaw on every chew close (3 from 412; 5 while chewing).
//   THE MEME BUBBLE (5, 600-618): a glossy round PINK bubble growing from his lips, its top kept BELOW his eyes (radius capped at 0.42 head
//     radii, the centre sinking as it grows; it may cover his nose/chin, never his eyes), drawn just in front of his face along the view ray
//     (screen-exact) -> POP 619: pink round shreds flung sideways/down + a white flash ring; nothing left on his face.
//   THE POOF (5, 700-706): round white puffs where the FOLLOW sign shrinks away (cast signAt).
//   No worms, tubes, tadpoles, comets or trails anywhere: every particle is a round blob or a glyph.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, EW_PAL, NOTE_N, NOTE_RING_R, NOTE_RING_TILT, BUBBLE_R, noteAt, turnAt, memeAt, endAt, chewAt, cyc } from "./story";
import { headAt, headPtAt, mouthAt, packAt, signAt } from "./cast";
import { rgba } from "./cast_kit";
import { B_A } from "./cast_bean";
import { drawNote } from "./glyph";

const q = (v: number, n = 24) => Math.round(v * n) / n;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const INK = EW_PAL.ink;

/** a round puff (ink edge, cream fill, a soft inner shade) */
const puff = (p: Pen, x: number, y: number, r: number, fill = "#ffffff") => {
  if (r < 1) return;
  p.ell(x, y, r, r, fill, Math.max(3, r * 0.14));
  p.ell(x + r * 0.18, y + r * 0.22, r * 0.62, r * 0.5, rgba("#d8d0e8", 0.55), 0);
  p.ell(x - r * 0.32, y - r * 0.34, r * 0.22, r * 0.16, "#ffffff", 0);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cp: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, soft: o.soft });
  };
  /** P moved dz metres toward the lens along its view ray (screen position exact) + the size factor that keeps its screen size */
  const toward = (P: V3, dz: number): [V3, number] => { const v = sub(Cp, P), d = len(v) || 1, k = Math.min(dz, d * 0.5) / d; return [at(P, v[0] * k, v[1] * k, v[2] * k), 1 - k]; };
  const headA = (): number => len(sub(headPtAt(id, t, [B_A, 0]), headPtAt(id, t, [0, 0])));

  // ---------------- THE NOTE RING ----------------
  if (id === 1 || id === 3 || id === 5) {
    const H = headAt(id, t);
    for (let i = 0; i < NOTE_N; i++) {
      const n = noteAt(id, t, i);
      if (n.on < 0.02) continue;
      // the hook band: the side + far notes sit a little lower (the near note over his forehead stays put: never over his eyes), so the ring
      // top clears HOOK_CLEAR_Y in C1hook; the same in the loop return (742 == 0)
      const front = Math.max(0, Math.min(1, n.off[2] / (NOTE_RING_R * Math.cos(NOTE_RING_TILT)))), low = id === 1 || (id === 5 && f >= 700) ? 0.055 * (1 - front) : 0;
      // NEVER over his eyes: a near note crossing his face is lifted so the glyph's bottom stays above his eye tops (0.29 head radii up)
      const S = n.size * 1.25, aw = 0.22, over = front * Math.max(0, Math.min(1, (1.0 - Math.abs(n.off[0]) / aw) / 0.35));
      const lift = over * Math.max(0, 0.3 * aw + 0.44 * S - (n.off[1] - low));
      const col = EW_PAL.note[n.col], grey = q(n.grey, 8), P = at(H, n.off[0], n.off[1] - low + lift, n.off[2]);
      if (n.pop <= 0) {
        card(`note|${n.glyph}|${n.col}|${grey}|${q(n.on, 12)}`, (p) => drawNote(p.g, n.glyph, 256, 256, 400 * n.on, col, { grey }), P, S);
        continue;
      }
      // THE SOAP-BUBBLE POP: swell (0-.55: a wobbling bubble round the note) -> burst (.55-1: round droplets fly out, shrinking)
      const u = n.pop, sw = sm(u / 0.55), wob = 1 + 0.08 * Math.sin(u * 30);
      if (u < 0.55) {
        card(`noteP|${n.glyph}|${n.col}|${grey}|${q(u)}`, (p) => drawNote(p.g, n.glyph, 256, 256, 400 * (1 - 0.25 * sw), col, { grey, squash: wob }), P, S);
        card(`soap|${q(u)}`, (p) => {
          const g = p.g, r = 150 + 70 * sw;
          g.save(); g.translate(256, 256); g.scale(wob, 1 / wob);
          const gr = g.createRadialGradient(0, 0, r * 0.7, 0, 0, r);
          gr.addColorStop(0, "rgba(255,255,255,0.06)"); gr.addColorStop(0.75, "rgba(200,240,255,0.25)"); gr.addColorStop(1, "rgba(255,255,255,0.5)");
          g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
          const rim = ["#ff8ad8", "#ffe07a", "#8af0c8", "#8ac8ff", "#c89aff"];
          g.lineWidth = 9; g.lineCap = "round";
          for (let j = 0; j < rim.length; j++) { g.strokeStyle = rgba(rim[j], 0.85); g.beginPath(); g.arc(0, 0, r - 4, (j / rim.length) * Math.PI * 2 + u * 3, ((j + 1) / rim.length) * Math.PI * 2 + u * 3); g.stroke(); }
          g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(-r * 0.42, -r * 0.45, r * 0.2, r * 0.11, -0.7, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.arc(-r * 0.15, -r * 0.62, r * 0.05, 0, Math.PI * 2); g.fill();
          g.restore();
        }, at(P, 0, 0, 0.005), S * 1.15, S * 1.15, { soft: true });
      } else {
        const b = (u - 0.55) / 0.45;
        card(`drops|${n.col}|${q(b)}`, (p) => {
          for (let j = 0; j < 6; j++) {
            const an = (j / 6) * Math.PI * 2 + 0.4, d = 70 + 170 * Math.sqrt(b), r = 28 * (1 - b) + 4;
            p.ell(256 + Math.cos(an) * d, 256 + Math.sin(an) * d + 40 * b * b, r, r, j % 2 ? "#e8f8ff" : rgba(col, 1), 4);
            p.ell(256 + Math.cos(an) * d - r * 0.3, 256 + Math.sin(an) * d + 40 * b * b - r * 0.3, r * 0.3, r * 0.3, "#ffffff", 0);
          }
        }, P, S * 1.3);
      }
    }
  }

  // ---------------- THE PELLET + THE CHOMP + THE CHEW SQUISH (3) ----------------
  if (id === 3) {
    const Tn = turnAt(id, t), A = packAt(id, t);
    if (Tn.pellet > 0 && Tn.pellet < 1 && A) {
      const B = mouthAt(id, t), u = Tn.pellet, e = u * u * (3 - 2 * u);
      const P: V3 = [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e + 0.2 * Math.sin(Math.PI * u) * (1 - u) ** 1.3,   /* (QA B6) the arc peaks early: the last frames come in from the side/below into the mouth, never down through the nose */ A[2] + (B[2] - A[2]) * e + 0.04 * Math.sin(Math.PI * u)];
      const [Pn, k] = toward(P, 0.06), spin = q(u, 9);
      card(`pellet|${spin}`, (p) => {
        p.ell(256, 256, 190, 150, EW_PAL.gum, 22, 0, 360, spin * 6);
        p.ell(256, 300, 150, 80, EW_PAL.gumDk, 0, 0, 360, spin * 6);
        p.ell(256, 256, 170, 132, EW_PAL.gum, 0, 0, 360, spin * 6);
        p.ell(196, 200, 54, 30, EW_PAL.gumHi, 0, 0, 360, -0.5);
      }, Pn, 0.07 * k);
    }
    // THE CHOMP: round puffs + sparks round a point just OUTSIDE his screen-right cheek
    if (f >= 407 && f < 418) {
      const u = (f - 407) / 11, a = headA(), [P, k] = toward(headPtAt(id, t, [1.45 * B_A, 0.3 * B_A]), 0.08);
      card(`chomp|${q(u)}`, (p) => {
        // a fan of round puffs flung OUT up/right/down (away from his face) + round yellow sparks beyond them
        const R = 105 + 70 * sm(u * 1.5);
        for (let j = 0; j < 5; j++) { const an = -1.25 + j * 0.62, r = (66 - 12 * (j % 2)) * (1 - 0.8 * u); puff(p, 170 + Math.cos(an) * R, 256 + Math.sin(an) * R * 1.15, r); }
        puff(p, 170, 256, 60 * (1 - u));
        for (let j = 0; j < 6; j++) { const an = -1.4 + j * 0.56, d = R * 1.5 + 20, r = 15 * (1 - u); p.ell(170 + Math.cos(an) * d, 256 + Math.sin(an) * d * 1.15, r, r, "#fff27a", 4); }
      }, P, 2.2 * a * k);
    }
    if (f >= 412) squish(cyc(f, 8), chewAt(id, t).on);
  }

  // ---------------- THE MEME BUBBLE + THE POP + THE POOF (5) ----------------
  if (id === 5) {
    const Me = memeAt(id, t), E = endAt(id, t), a = headA();
    if (Me.bubble > 0.01) {
      // the radius, capped so its top (lips - 0.5 R) stays below his eye line; the centre sinks as it grows
      const Rh = Math.min(BUBBLE_R / 0.22, 0.42) * Me.bubble, cy = 0.45 + 0.5 * Rh, [P, k] = toward(headPtAt(id, t, [0, cy * B_A]), 0.1), bq = q(Me.bubble, 36);
      card(`mbub|${bq}`, (p) => {
        const g = p.g, r = 236;
        const gr = g.createRadialGradient(200, 190, 20, 256, 256, r);
        gr.addColorStop(0, EW_PAL.gumHi); gr.addColorStop(0.55, EW_PAL.gum); gr.addColorStop(1, EW_PAL.gumDk);
        p.ell(256, 256, r, r, null, 14); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, r - 6, 0, Math.PI * 2); g.fill();
        p.ell(170, 160, 58, 34, "#ffffff", 0, 0, 360, -0.7); p.ell(222, 120, 14, 14, "#ffffff", 0);
        p.ell(340, 360, 70, 22, rgba("#ffffff", 0.35), 0, 0, 360, -0.8);
      }, P, 2 * Rh * a * k);
    }
    if (f >= 619 && f < 627) {
      // THE POP: the shreds start ON the bubble's rim and fly OUT sideways + down (never up over his eyes), shrinking; a thin white flash ring
      const u = (f - 619) / 8, Rh = Math.min(BUBBLE_R / 0.22, 0.42), [P, k] = toward(headPtAt(id, t, [0, (0.45 + 0.5 * Rh) * B_A]), 0.1);
      card(`mpop|${q(u)}`, (p) => {
        const px = 256 / 1.7, R = (1.02 + 0.5 * Math.sqrt(u)) * px;
        // the shreds fly OUT to both SIDES only (never up over his eyes, never down his chest), shrinking
        for (let j = 0; j < 8; j++) {
          const sd = j % 2 ? 1 : -1, row = Math.floor(j / 2), dx = (1.05 + 0.22 * (row % 2) + (0.6 + 0.15 * row) * Math.sqrt(u)) * px, dy = (-0.4 + 0.27 * row) * px * (1 + 0.8 * u), r = (30 - 5 * (row % 3)) * (1 - 0.7 * u);
          p.ell(256 + sd * dx, 256 + dy + 25 * u * u, r, r * 0.72, j % 3 ? EW_PAL.gum : EW_PAL.gumHi, 3.5, 0, 360, sd * (0.3 + row * 0.4));
        }
      }, P, 3.4 * a * k);
    }
    if (chewAt(id, t).on > 0.3 && f < 706) squish(cyc(f, 4), chewAt(id, t).on);
    const Sg = signAt(id, t);
    if (E.poof > 0.01 && E.poof < 0.999 && Sg) {
      const u = E.poof;
      card(`poof|${q(u)}`, (p) => {
        // one soft cloud: overlapping round puffs round a big centre puff, swelling then shrinking away
        const g = Math.sin(Math.PI * Math.min(1, u * 1.15)), d = 70 + 60 * u;
        for (let j = 0; j < 6; j++) { const an = (j / 6) * Math.PI * 2 + 0.3; puff(p, 256 + Math.cos(an) * d * 1.3, 256 + Math.sin(an) * d * 0.7, (62 + 10 * (j % 2)) * (0.45 + 0.55 * g)); }
        puff(p, 256, 256, 105 * (0.4 + 0.6 * g));
      }, at(Sg, 0, 0, 0.05), 0.55);
    }
  }
  return out;

  /** two small round puffs beside his jaw (just outside the face) right after each chew closes (ph 0 = shut) */
  function squish(ph: number, on: number) {
    if (on < 0.5 || ph > 0.4) return;
    const u = ph / 0.4, a = headA();
    for (const sd of [-1, 1]) {
      const [P, k] = toward(headPtAt(id, t, [sd * (1.32 + 0.3 * u) * B_A, (0.5 - 0.1 * u) * B_A]), 0.06);
      card(`squish|${q(u, 12)}`, (p) => { puff(p, 256, 300, 170 * (1 - 0.55 * u)); puff(p, 256 + sd * 90, 130, 90 * (1 - 0.6 * u)); }, P, 0.6 * a * k);
    }
  }
};
