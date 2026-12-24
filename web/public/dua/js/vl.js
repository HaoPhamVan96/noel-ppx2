// Chất liệu dùng chung
import * as T from 'three'; import { C } from './gop.js'; import { LUA } from './data.js';
const bac = (() => { const t = new T.DataTexture(new Uint8Array([150, 150, 150, 255, 214, 214, 214, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1); t.minFilter = t.magFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
export const VL = {
  son: new T.MeshPhysicalMaterial({ vertexColors: true, metalness: .42, roughness: .36, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1.1, side: T.DoubleSide }),
  toi: new T.MeshStandardMaterial({ vertexColors: true, metalness: .45, roughness: .42 }), sang: new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  kinh: new T.MeshStandardMaterial({ color: '#a9e2ff', transparent: true, opacity: .32, metalness: .3, roughness: .05, side: T.DoubleSide, depthWrite: false }),
  mem: null, toc: null, nhe: new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 }),
  bac };
export const ANH = { huong: { value: new T.Vector3(.45, .75, .6).normalize() }, sang: { value: new T.Color('#ffffff') }, toi: { value: new T.Color(.74, .62, .8) } };
export const anime = (o = {}) => { const m = new T.ShaderMaterial({ vertexColors: !o.mat, fog: true, defines: { ...(o.mat ? { ANH: 1 } : {}), ...(o.mat && !o.toc && !o.vien && o.nhuom === undefined ? { PHANG: 1 } : {}), ...(o.vien ? { VIEN: 1 } : {}), ...(o.map ? { VAI: 1 } : {}), ...(o.toc ? { TOC: 1 } : {}) }, side: o.vien ? T.BackSide : T.FrontSide, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), huong: ANH.huong, sang: ANH.sang, toi: ANH.toi, map: { value: o.map || null }, nhuom: { value: new T.Color(o.nhuom || '#ffffff') }, kn: { value: o.nhuom ? 1 : 0 } },
  vertexShader: `#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 n, w, v; varying vec2 u; void main() {
#include <color_vertex>
#include <beginnormal_vertex>
#include <begin_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
u = uv; w = normalize(mat3(modelMatrix) * objectNormal); n = normalize(normalMatrix * objectNormal);
#ifdef VIEN
float xa = -(modelViewMatrix * vec4(transformed, 1.)).z; transformed += objectNormal * clamp(xa * .0008, .0011, .009);
#endif
vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
  fragmentShader: `#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
uniform vec3 huong, sang, toi; uniform sampler2D map; uniform vec3 nhuom; uniform float kn;
#ifdef CAT
uniform float cat;
#endif
varying vec3 n, w, v; varying vec2 u; void main() { vec3 N = normalize(n), W = normalize(w);
#ifdef ANH
vec4 ct = texture2D(map, u, -.7); vec3 c = ct.rgb;
#ifdef CAT
#ifdef TRON
if (ct.a < .01) discard;
#else
ct.a = clamp((ct.a - cat) / max(fwidth(ct.a), .001) + .5, 0., 1.); if (ct.a <= 0.) discard;
#endif
#endif
#ifdef MATT
if (kn > 0.) { float g = pow(dot(c, vec3(.3, .55, .15)), .4545); c = mix(nhuom * vec3(.1, .1, .16), nhuom * 1.05, smoothstep(.18, .62, g)); c = mix(c, vec3(1.), smoothstep(.72, .95, g) * .8); } else
#endif
if (kn > 0.) { float g = pow(dot(c, vec3(.3, .55, .15)), .4545); vec3 t2 = nhuom * vec3(.42, .34, .52); c = mix(t2, nhuom, smoothstep(.35, .86, g)); c = mix(c, c * 1.12 + .1, smoothstep(.86, 1., g) * .7); }
#else
vec3 c = vColor;
#ifdef VAI
c *= texture2D(map, u).rgb;
#endif
#endif
#ifdef VIEN
c = c * c * .3 + c * .06 + vec3(.012, .005, .016);
#else
float d = dot(W, huong); 
#ifdef ANH
float s = smoothstep(-.16, .2, d);
#else
float s = smoothstep(-.06, .03, d);
#endif
if (!gl_FrontFacing) { N = -N; }
vec3 m = mix(toi, vec3(1.), s) * mix(vec3(.93, .9, .97), vec3(1.), smoothstep(.3, .5, d));
#ifdef PHANG
m = mix(vec3(.95, .87, .89), vec3(1.), smoothstep(-.55, .25, d));
#endif
c *= m * sang;
#ifdef TOC
float k = smoothstep(.38, .46, N.y) * (1. - smoothstep(.6, .68, N.y)); c = mix(c, c * 1.25 + .14, k * .75 * s);
#endif
float r = pow(1. - max(0., dot(N, normalize(v))), 3.); c += sang * r * .16 * s;
#endif
gl_FragColor = vec4(c, 1.);
#if defined(CAT)
gl_FragColor.a = ct.a;
#endif
#include <colorspace_fragment>
#include <fog_fragment>
}` }); return m; };
VL.mem = anime(); VL.toc = anime({ toc: 1 }); VL.vien = anime({ vien: 1 });
const PI = Math.PI;
import { non } from "./gop.js";
const vetSangT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d', { willReadFrequently: true }), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#ffffff66'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })(); export { vetSangT as vetSang };
/** Ngọn lửa nitro */
export const luaGeo = (() => { const g = new T.ConeGeometry(.2, 1, 28, 10, true); g.translate(0, .5, 0); g.rotateX(-PI / 2); return g; })();
export const luaVL = k => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { a: { value: C(LUA[k][1]) }, b: { value: C(LUA[k][2]) }, t: { value: 0 }, c: { value: k === 'cau' ? 1 : 0 } }, vertexShader: 'uniform float t;varying float d;varying vec3 n,v;void main(){vec3 p=position;d=-p.z;p.xy*=1.+.22*sin(d*16.-t*42.)*d;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(p,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: `uniform vec3 a,b;uniform float t,c;varying float d;varying vec3 n,v;void main(){float f=abs(dot(normalize(n),v));float s=pow(f,1.3);float k=s*pow(max(0.,1.-d),.8)*(.85+.15*sin(d*26.-t*50.));vec3 h=mix(b,a,smoothstep(.3,.75,f));h=mix(h,vec3(1.),smoothstep(.55,1.,f)*(1.-smoothstep(.0,.5,d)));if(c>.5)h=mix(.55+.45*cos(6.28*(d*1.4-t*2.+vec3(0.,.33,.67))),vec3(1.),smoothstep(.7,1.,f)*(1.-d));k=min(1.,k*1.5);gl_FragColor=vec4(h*k*1.35,k*.96);
#include <colorspace_fragment>
}` });

/** Khói và tia lửa khi drift: chấm tròn mềm, màu theo cấp drift */
export function khoiDrift(ds) { const P = [], K = [], Z = []; for (const [x, y, z, r, m, a] of ds) { P.push(x, y, z); const c = C(m); K.push(c.r, c.g, c.b, a); Z.push(r); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('mau', new T.Float32BufferAttribute(K, 4)); g.setAttribute('co', new T.Float32BufferAttribute(Z, 1)); const p = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 900 } }, vertexShader: 'attribute vec4 mau;attribute float co;uniform float h;varying vec4 k;void main(){k=mau;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=co*h/-q.z;gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec4 k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=k.a>1.?smoothstep(1.,.1,d)*1.:smoothstep(1.,.25,d)*k.a;gl_FragColor=vec4(k.a>1.?mix(k.rgb,vec3(1.),smoothstep(.55,.0,d))*1.6:k.rgb,a);\n#include <colorspace_fragment>\n}' })); p.frustumCulled = false; return p; }
