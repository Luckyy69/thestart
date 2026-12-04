// OWNER: agent b (interior). THE MACHINES (pure functions of (id, t); place = SHOTS[id - 1].place):
//   HQ (shots 2, 3, 5):
//   THE CONSOLE (CONSOLE_L, CONSOLE_W x CONSOLE_D, the panel slanting up from CONSOLE_Y; controls face +z): a chunky retro control desk
//     (rounded steel, rivets, little toggle switches + blinking LEDs (frame-pair, slow), a tiny joystick) with THE TWO BIG BUTTONS:
//     NEWBTN_L (green "NEW") + SEENBTN_L (amber "SEEN IT!"), radius BTN_R, big arcade domes on chrome bezels (fx_port drawBtn is THE
//     picture: a crisp Dyn face canvas or a dome + a decal; the WORDS ON THEM >= 6 % of the frame height in C2console). SEEN IT! is
//     PRESSED by the officer's elbow (hqAt.press: the dome sinks 2 cm) and LIGHTS amber (hqAt.seen, emissive <= 1.2, coloured, never
//     white). THE TICKET PRINTER (PRINTER_L, the console's screen-right end block: a slot + a little paper roll window): the "SEEN IT!"
//     ticket (fx_port drawTicket) rises OUT of the top slot on hqAt.ticket (64-80), then leans forward a little and hangs there
//     (ticketAt). THE MONITOR (MONITOR_L, MONITOR_W x MONITOR_H, on the front wall above the console): a chunky CRT-style wall
//     screen "NOW SHOWING": a painted picture of THE STREET CORNER (what BEAN sees: the corner building in the low sun), scanlines.
//   THE ALARM LAMP (ALARM_L, above the archive doorway): a big red rotating-beacon dome WITH A FACE (two dot eyes + a little mouth on
//     the dome: sheepish on hqAt.sheep, a weak droopy "wee-oo" turn on hqAt.lamp; lit only on hqAt.lamp, red emissive <= 1.2).
//   THE FALSE ALARM SIGN (FASIGN_L when down, FASIGN_W x FASIGN_H, hinged at its top edge from a ceiling bar on two rods): folded
//     FLAT (edge-on: unreadable) until 271, FLIPS DOWN on hqAt.sign (271-279, a little overshoot swing): a lightbox sign "FALSE ALARM"
//     (red letters on cream, letters >= 6 % of the frame height in C5wide), lit softly once down. Not readable before 271.
//   THE FILING CABINETS (CAB_X0 .. CAB_X1, fronts at CAB_Z, height CAB_H): 4-5 tall wooden/steel cabinets, rows of drawers with brass
//     handles + little label cards (symbols / a few doodles, no readable words), THE HERO DRAWER (DRAWER_L, DRAWER_W x DRAWER_H: its
//     label card = a tiny picture of the NEW MOMENT's smiling face) slides OUT +z by DRAWER_OUT * hqAt.drawer (226-234): the inside is
//     EMPTY (a bare wooden box, a single dust bunny, cobweb corner: it must READ as empty from C5drawer); export drawerHandle (the
//     clerk's palm).
//   LAB (shots 6, 7):
//   THE SCANNER (SCANNER_L, the bore centre at BORE_Y, GANTRY_R, bore axis yawed SCANNER_YAW): a big friendly white DONUT gantry on a
//     plinth (soft panel lines, a little control panel with a couple of lights, NO brand), a glowing cyan RING light inside the bore
//     (lit on labAt.screen), the padded BED on a pedestal sticking out of the bore toward camera-left to BED_END_L; the bed slides INTO
//     the bore on labAt.bed (446-472) carrying the volunteer (export bedEnd: his seat point).
//   THE VENETIAN BLINDS (the window WIN_L on the screen-left wall): slats in a neat stack at the top until 432, DROP on labAt.blinds
//     (432-440, a little bounce): closed slats (tilted shut) cover the window: the sun is gone (lightfx's shafts shrink with them).
//     A cord the scientist yanks (labAt.yank) hangs at the window's camera-side edge.
//   THE SCAN SCREEN (SCREEN_L, SCREEN_W x SCREEN_H, a big wall display with a thin bezel): before 438 dark glossy glass (a faint
//     reflection, nothing readable: no spoiler); on labAt.screen it powers up (a scanline sweep, 438-452) to THE BRAIN SCAN: a cartoon
//     brain in SIDE VIEW (front to screen-LEFT), deep-blue + cyan scan colours, a slow scan sweep line (labAt.scan), a grid + crosshair
//     ticks; THE MEMORY AREA at SCAN_MEM_UV (the hippocampus, deep + low) outlined + LABELLED "MEMORY" (>= 6 % of the frame height in
//     C7screen) stays DARK (a dim navy, a tiny nightcap shape, still: it is NOT glitching); THE FRONTAL LOBE at SCAN_FRONT_UV lights
//     up HOT on labAt.front (562-576: orange -> white-gold, bloom-safe emissive <= 1.2, a few bright pixels of activity). A crisp Dyn
//     canvas (<= 2048), redrawn only when its state changes. export screenPt.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
// Builders: body_hq.ts (Console + buttons + printer + monitor, AlarmLamp, FaSign, Cabinets + hero drawer), body_lab.ts (Scanner +
// bed, Blinds + cord, ScanScreen), body_art.ts (the painted pictures). Everything here is a pure function of (id, t).
import * as THREE from "three";
import { SHOTS, HQ, LAB, V3, Place, NEWBTN_L, SEENBTN_L, MONITOR_L, ALARM_L, FASIGN_L, SCANNER_L, BORE_Y, SCREEN_L, HQ_FRONT, hqAt, labAt, scanPt } from "./story";
import { applyDbg } from "./body_kit";
import { Console, AlarmLamp, FaSign, Cabinets, ticketLocal, signFlip, heroPose } from "./body_hq";
import { Scanner, Blinds, ScanScreen, bedSeatLocal, cordLocal } from "./body_lab";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the two big console buttons' dome centres (world) */
export const BTN_AT: Record<"new" | "seen", V3> = { new: at(HQ, ...NEWBTN_L), seen: at(HQ, ...SEENBTN_L) };
/** the printed ticket's centre (world) at (id, t): it rises out of the printer's TOP slot on hqAt.ticket (64-80), then leans
 *  forward a little and hangs there (shots 3, 5) */
export const ticketAt = (id: number, t: number): V3 => at(HQ, ...ticketLocal(id, t));
/** the monitor's centre (world, on its glass) */
export const MONITOR_AT: V3 = at(HQ, MONITOR_L[0], MONITOR_L[1], HQ_FRONT + 0.224);
/** the alarm lamp's dome centre (world) */
export const ALARM_AT: V3 = at(HQ, ...ALARM_L);
/** the FALSE ALARM sign's centre when down (world) + its flip angle at (id, t) (0 = folded flat under the bar, face up .. PI/2 =
 *  hanging down facing +z; includes the overshoot + a small damped swing) */
export const SIGN_AT: V3 = at(HQ, ...FASIGN_L);
export const signAngle = (id: number, t: number) => signFlip(id, t);
/** the hero drawer's front centre (world) at (id, t) (out by DRAWER_OUT * hqAt.drawer; once out it sags nose-down ~14 deg so the
 *  camera sees it is EMPTY) + its brass cup pull (the clerk's palm) */
export const drawerAt = (id: number, t: number): V3 => at(HQ, ...heroPose(id, t).front);
export const drawerHandle = (id: number, t: number): V3 => {
  const P = heroPose(id, t), c = Math.cos(P.a), s = Math.sin(P.a);
  return at(HQ, P.front[0], P.front[1] - 0.045 * c - 0.03 * s, P.front[2] - 0.045 * s + 0.03 * c);
};
/** the scanner's bore centre (world) + the volunteer's seat on the bed end at (id, t) (slides into the bore on labAt.bed) */
export const BORE_AT: V3 = at(LAB, SCANNER_L[0], BORE_Y, SCANNER_L[2]);
export const bedEnd = (id: number, t: number): V3 => at(LAB, ...bedSeatLocal(labAt(id, t).bed));
/** the blinds' pull-cord tassel (world) at (id, t): it jerks down on labAt.yank (NEW: for the scientist's yank, see the report) */
export const cordAt = (id: number, t: number): V3 => at(LAB, ...cordLocal(id, t));
/** the scan screen's centre (world) + a scan-picture uv -> world point on its face */
export const SCREEN_AT: V3 = at(LAB, ...SCREEN_L);
export const screenPt = (u: number, v: number): V3 => at(LAB, ...scanPt(u, v));

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), hq: new THREE.Group(), lab: new THREE.Group(), front: new THREE.Group() };
  private console = new Console(); private lamp = new AlarmLamp(); private sign = new FaSign(); private cabs = new Cabinets();
  private scanner = new Scanner(); private blinds = new Blinds(); private screen = new ScanScreen();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.hq.position.set(...HQ); G.lab.position.set(...LAB);
    G.hq.add(this.console.root, this.lamp.root, this.sign.root, this.cabs.root);
    G.lab.add(this.scanner.root, this.blinds.root, this.screen.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") { this.console.update(id, t, f); this.lamp.update(id, t, f); this.sign.update(id, t); this.cabs.update(id, t); }
    if (place === "lab") { this.scanner.update(id, t, f); this.blinds.update(id, t); this.screen.update(id, t, f); }
  }
}
