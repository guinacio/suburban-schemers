// The bad camera. One pass per monitor: lens, bloom, sensor smear, white balance, scanlines, noise, tape damage.
import { Color, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector4, WebGLRenderTarget } from 'three';

export const RW = 352, RH = 264; // CIF-ish, squared up to 4:3

export const target = (w, h, samples = 4) => new WebGLRenderTarget(w, h, { type: HalfFloatType, samples, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });

const vert = `varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const frag = `
precision highp float;
varying vec2 v;
uniform sampler2D tex; uniform vec4 sub; uniform vec2 px, res; uniform vec3 lift, tint; uniform float chroma, gain, warp, wind, dir, blur, bad, seed, time, tape, line, off, round, mono;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 at(vec2 p, float l){ return textureLod(tex, sub.xy + clamp(p, .002, .998) * sub.zw, l).rgb; }
void main(){
  // rounded tube corner, drawn in real pixels
  vec2 q = abs(v - .5) * px - px * .5 + round; float edge = length(max(q, 0.)) - round; float mask = clamp(.5 - edge, 0., 1.); if (mask <= 0.) discard;
  vec2 c = v - .5; float r2 = dot(c, c);
  vec2 p = .5 + c * (1. + warp * (r2 - .5)); // barrel, scaled so that the corners stay filled
  // tape damage, only while winding
  float row = floor(p.y * res.y), w = wind;
  if (w > .003) {
    float band = fract(tape * .9 * dir + seed), d = abs(p.y - band), b2 = abs(p.y - fract(band * 1.7 + .43));
    float tear = smoothstep(.085, 0., d) + .6 * smoothstep(.05, 0., b2);
    p.x += w * (tear * (h1(floor(p.y * 60.) + floor(time * 30.)) - .3) * .30 + (h1(row * .37 + floor(time * 24.)) - .5) * .014 + .02 * sin(p.y * 9. + time * 20.));
    p.y += w * .012 * sin(time * 31. + seed * 9.);
  }
  vec3 a = at(p, 0.);
  if (blur > .001) { a *= .2; for (int i = 1; i < 9; i++) { float o = (float(i) - 4.5) / 4.5 * blur; a += at(p + vec2(o, 0.), 1.5) * .1; } }
  else { vec2 e = vec2(1.1 / res.x, 0.); a = mix(a, .5 * (at(p - e, 0.) + at(p + e, 0.)), .28 * bad); } // cheap cable
  // bloom out of the mip chain, and the vertical smear of a CCD looking at a lamp
  vec3 b = vec3(0.); vec2 t = 3.2 / res;
  b += at(p + t * vec2(1., 1.), 2.5) + at(p + t * vec2(-1., 1.), 2.5) + at(p + t * vec2(1., -1.), 2.5) + at(p - t, 2.5);
  b += (at(p + t * vec2(3.4, 0.), 4.) + at(p - t * vec2(3.4, 0.), 4.) + at(p + t * vec2(0., 3.4), 4.) + at(p - t * vec2(0., 3.4), 4.));
  b = max(b * .125 - .42, 0.);
  float sm = 0.; for (int i = 0; i < 5; i++) sm += max(dot(at(vec2(p.x, .1 + float(i) * .2), 3.), vec3(.333)) - 1.3, 0.);
  vec3 x = a + b * .9 + sm * .035 * bad;
  x *= gain; x = x / (1. + x * .32); x = pow(max(x, 0.), vec3(1. / 2.2));
  float Y = dot(x, vec3(.3, .59, .11));
  // every camera has its own idea of white
  vec3 duo = mix(lift, tint, smoothstep(0., 1., Y)); duo = mix(duo, vec3(1.), smoothstep(.86, 1.12, Y) * .75);
  vec3 col = mix(duo, x * mix(vec3(1.), tint * 1.15, .55) + lift * .35 * (1. - Y), chroma);
  col = mix(x, col, bad); if (mono > 0.) col = mix(col, vec3(Y), mono);
  if (w > .003) { float s = smoothstep(.06, 0., abs(p.y - fract(tape * .9 * dir + seed))); float g = h2(vec2(row * 1.7, floor(p.x * 90.) + floor(time * 60.))); col = mix(col, vec3(dot(col, vec3(.333))) * 1.08, w * .45); col += w * s * step(.45, g) * .55; col += w * step(.9965, h2(vec2(floor(p.x * 26.) + floor(time * 50.), row))) * .5; }
  float n = h2(gl_FragCoord.xy * .77 + vec2(floor(time * 15.) * 7.3 + seed * 91., seed * 31.)) - .5;
  col += n * (.10 * (1. - Y * .7) + w * .12) * mix(.35, 1., bad);
  col *= 1. - line * (.5 + .5 * cos(gl_FragCoord.y * 6.2832 / LINEPX));
  col *= 1. - bad * r2 * .62;
  col = mix(col, vec3(.045, .05, .055) + n * .04, off);
  gl_FragColor = vec4(col, mask);
}`;

export class Wall {
  constructor(linePx) {
    this.scene = new Scene(); this.cam = new OrthographicCamera(0, 1, 0, 1, -10, 10); this.geo = new PlaneGeometry(1, 1); this.linePx = linePx; this.quads = [];
  }
  quad(tex, look, seed) {
    const mat = new ShaderMaterial({
      vertexShader: vert, fragmentShader: frag.replace('LINEPX', this.linePx.toFixed(1)), transparent: true, depthTest: false, depthWrite: false, uniforms: {
        tex: { value: tex }, sub: { value: new Vector4(0, 0, 1, 1) }, px: { value: new Vector2(320, 240) }, res: { value: new Vector2(RW, RH) }, lift: { value: new Color().setRGB(...look.lift) }, tint: { value: new Color().setRGB(...look.tint) },
        chroma: { value: look.chroma ?? .4 }, gain: { value: look.gain ?? 1 }, warp: { value: look.warp ?? .16 }, wind: { value: 0 }, dir: { value: 1 }, blur: { value: 0 }, bad: { value: 1 }, seed: { value: seed }, time: { value: 0 }, tape: { value: 0 }, line: { value: .1 }, off: { value: 0 }, round: { value: 5 }, mono: { value: look.mono || 0 },
      },
    });
    const m = new Mesh(this.geo, mat); m.frustumCulled = false; this.scene.add(m); this.quads.push(m); m.u = mat.uniforms; return m;
  }
  size(w, h) { const c = this.cam; c.left = 0; c.right = w; c.top = 0; c.bottom = -h; c.updateProjectionMatrix(); }
  place(m, x, y, w, h, dpr) { m.position.set(x + w / 2, -(y + h / 2), 0); m.scale.set(w, h, 1); m.u.px.value.set(w * dpr, h * dpr); m.u.round.value = Math.min(w, h) * .022 * dpr; }
}
