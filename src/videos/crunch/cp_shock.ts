// OWNER: lead. THE SHOCK RING of a crunch: a soft round ripple of air (a lens of light refraction) that runs outward from the mouth. No line: a wide smooth swell, a faint warm lift on its crest.
import { Effect, BlendFunction } from "postprocessing";
import { Uniform, Vector2 } from "three";
const FRAG = /* glsl */ `uniform vec2 uC; uniform float uR, uA, uW;
vec2 rel( vec2 uv ){ return ( uv - uC ) * vec2( resolution.x / resolution.y, 1.0 ); }
void mainUv( inout vec2 uv ){ vec2 d = rel( uv ); float l = length( d ), k = exp( - pow( ( l - uR ) / uW, 2.0 ) ); if ( l > 0.0001 ) uv -= ( d / l ) * k * uA * vec2( resolution.y / resolution.x, 1.0 ); }
void mainImage( const in vec4 c, const in vec2 uv, out vec4 o ){ float l = length( rel( uv ) ), k = exp( - pow( ( l - uR ) / uW, 2.0 ) ); o = vec4( c.rgb * ( 1.0 + 9.0 * uA * k ) + vec3( 1.0, 0.8, 0.45 ) * k * uA * 2.6, c.a ); }`;
export class ShockEffect extends Effect {
  constructor() { super("CpShock", FRAG, { blendFunction: BlendFunction.SRC, uniforms: new Map<string, Uniform>([["uC", new Uniform(new Vector2())], ["uR", new Uniform(0)], ["uA", new Uniform(0)], ["uW", new Uniform(0.05)]]) }); }
  set(x: number, y: number, r: number, a: number, w: number) { (this.uniforms.get("uC")!.value as Vector2).set(x, y); this.uniforms.get("uR")!.value = r; this.uniforms.get("uA")!.value = a; this.uniforms.get("uW")!.value = w; }
}
