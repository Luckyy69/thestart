// OWNER: lead. THE MIRROR as a picture effect (story foldAt). Mode 1: the right half of the picture IS the left half, mirrored; "turn" = the two halves change places round the middle axis (one tinted warm, one cool, so you can follow them) and everything is exactly as before.
// Mode 2: the left half swings over the middle like a page and closes over the right half. Labels and captions are drawn after this: no word is ever mirrored.
import { Uniform } from "three";
import { Effect, BlendFunction } from "postprocessing";
const FRAG = `uniform float uMode, uTurn, uGap, uFold, uTint; const float W = 0.28125, Dc = 1.5;
vec3 at( float s, float h ){ return texture2D( inputBuffer, vec2( 0.5 - clamp( abs( s ), 0.0, W ) / ( 2.0 * W ), clamp( h, -0.5, 0.5 ) + 0.5 ) ).rgb; }
vec3 back( vec2 p ){ vec2 q = floor( ( p + vec2( 0.0, 0.5 ) ) / 0.1406 ); float c = mod( q.x + q.y, 2.0 ); return mix( vec3( 0.42, 0.24, 0.78 ), vec3( 0.36, 0.19, 0.7 ), c ) * ( 1.15 - 0.5 * length( p ) ); }
void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
  vec2 p = vec2( ( uv.x - 0.5 ) * 2.0 * W, uv.y - 0.5 ); vec3 c = inputColor.rgb;
  if ( uMode > 0.5 && uMode < 1.5 ) {
    float th = uTurn * 3.14159265, zo = 1.0 + 0.3 * sin( th ) + uGap * 2.0; vec2 q = p * zo; float den = Dc * cos( th ) - q.x * sin( th ), s = abs( den ) < 1e-4 ? 9.0 : q.x * Dc / den, k = ( Dc + s * sin( th ) ) / Dc, h = q.y * k, g = uGap, a = abs( s ) - g; 
    float aa = 0.0012; vec2 bq = p / 1.08; vec3 b0 = at( bq.x, bq.y ) * 0.4 + at( bq.x + 0.006, bq.y ) * 0.3 + at( bq.x, bq.y + 0.006 ) * 0.3, b = mix( b0, back( p ), 0.55 ); 
    if ( k > 0.05 ) { vec3 o = at( max( a, 0.0 ), h ); vec3 ti = s < 0.0 ? vec3( 1.22, 0.98, 0.62 ) : vec3( 0.66, 0.92, 1.3 ); o = mix( o, o * ti, uTint ); o *= 1.0 - 0.35 * sin( th ) * step( 0.0, s ) * 0.6; float m = smoothstep( -aa, aa, W - max( a, 0.0 ) ) * smoothstep( -aa, aa, 0.5 - abs( h ) ) * ( g > 0.0005 ? smoothstep( -aa, aa, a ) : 1.0 ); float e = g > 0.0005 ? smoothstep( 0.005, 0.0035, abs( a ) ) : 0.0; o = mix( o, vec3( 1.0, 0.86, 0.4 ), e ); b = mix( b, o, m ); }
    c = b;
  } else if ( uMode > 1.5 ) {
    float ph = 3.14159265 * ( 1.0 - uFold ), den = Dc * cos( ph ) + p.x * sin( ph ), s = abs( den ) < 1e-4 ? -1.0 : p.x * Dc / den, k = ( Dc - s * sin( ph ) ) / Dc, h = p.y * k;
    if ( uFold > 0.999 ) c = at( p.x, p.y ); else if ( uFold > 0.001 ) { if ( p.x > 0.0 ) c *= 1.0 - 0.4 * smoothstep( 0.0, 1.0, uFold ) * smoothstep( W, 0.0, p.x ); if ( s > 0.0 && s < W && abs( h ) < 0.5 && k > 0.05 ) { c = at( s, h ) * ( 1.0 - 0.28 * sin( ph ) ); c = mix( c, vec3( 1.0, 0.84, 0.35 ), smoothstep( W - 0.007, W - 0.005, s ) ); } }
  }
  outputColor = vec4( c, inputColor.a ); }`;
export class FoldEffect extends Effect {
  constructor() { super("LrFold", FRAG, { blendFunction: BlendFunction.NORMAL, uniforms: new Map([["uMode", new Uniform(0)], ["uTurn", new Uniform(0)], ["uGap", new Uniform(0)], ["uFold", new Uniform(0)], ["uTint", new Uniform(0)]]) }); }
  set(o: { mode: number; turn: number; gap: number; fold: number; tint: number }) { const u = this.uniforms; u.get("uMode")!.value = o.mode; u.get("uTurn")!.value = o.turn; u.get("uGap")!.value = o.gap; u.get("uFold")!.value = o.fold; u.get("uTint")!.value = o.tint; }
}
