// Ánh sáng và ảnh phản chiếu trên sơn xe
import * as T from 'three'; import { C } from './gop.js';
let env = null, nghe = null; const canhDung = new Map();
/** Card màn hình khởi động lại thì ảnh phản chiếu mất, phải dựng lại cho mọi cảnh đang mở */
export function ngheMat(r) { if (nghe) return; nghe = r; r.domElement.addEventListener('webglcontextrestored', () => { env = null; for (const [s, f] of canhDung) s.environment = f(); }); }
export const nhoCanh = (s, f) => { canhDung.set(s, f); return s.environment = f(); }, quenCanh = s => canhDung.delete(s);
export function anhPhan(r, tren = '#8fc4ff', duoi = '#38405a') { const s = new T.Scene(), m = (g, c, k, ...p) => { const q = new T.Mesh(g, new T.MeshBasicMaterial({ color: C(c).multiplyScalar(k), side: T.DoubleSide })); q.position.set(...p); s.add(q); return q; };
  const t = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.ShaderMaterial({ side: T.BackSide, uniforms: { a: { value: C(tren) }, b: { value: C(duoi) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying vec3 p;void main(){float y=p.y;vec3 c=y>0.?mix(vec3(.8,.9,1.),a*.55,smoothstep(0.,.45,y)):b*(1.+y*.5);gl_FragColor=vec4(c,1.);}' })); s.add(t); const P = new T.PlaneGeometry(1, 1);
  for (const x of [-5, 0, 5]) { const q = m(P, '#ffffff', 5, x, 9, 0); q.scale.set(1.6, 16, 1); q.rotation.x = Math.PI / 2; } for (const a of [0, 1.3, 2.6, 3.9, 5.2]) { const q = m(P, '#ffffff', 2.4, Math.sin(a) * 12, 2.6, Math.cos(a) * 12); q.scale.set(4, 3, 1); q.lookAt(0, 1, 0); }
  const p = new T.PMREMGenerator(r), e = p.fromScene(s, .02).texture; p.dispose(); return e; }
export function moiTruong(r, s) { ngheMat(r); nhoCanh(s, () => env ||= anhPhan(r)); s.environmentIntensity = .8; const n = new T.DirectionalLight('#fff4e0', 2.1); n.position.set(4, 8, 6); const h = new T.HemisphereLight('#dfeaff', '#6a78a8', .7); s.add(n, h); return { nang: n, troi: h }; }
