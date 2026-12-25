// Nhân vật đặc biệt BacNV10: da sáng, tóc đen xoăn phồng, mày ngang, môi đầy, áo khoác be cổ sọc mở khoá, sơ mi caro đen, quần sẫm, giày trắng.
// Mượn khung người có sẵn, còn nét mặt, tóc và áo quần đều vẽ bằng code.
import * as T from 'three'; import { vaiAnh, nep, nho } from './do_dua.js'; import { Z, giay, muot, nhan, dom, hai, net, vai } from './tuan.js'; import { Gop, cau } from './gop.js'; import { VL } from './vl.js';
const DA = '#fff1e6', BE = '#b9a48c', BED = '#a08b74', TOI = '#23242b', SOC = '#c4b196', TOC = '#1a181d', PI = Math.PI;
function mat(img) {
  const W = 1024, [c, x] = giay(W); x.drawImage(img, 0, 0, W, W); nhan(x, W, DA);
  dom(x, 512, 765, 130, 34, '#f5d8c5ff'); dom(x, 512, 650, 26, 46, '#f8decaff'); // xoá miệng và mũi cũ
  hai(x, W, x => {
    dom(x, 395, 470, 52, 20, '#f7dcc9ff'); dom(x, 318, 668, 84, 44, '#f4907a38'); dom(x, 240, 830, 170, 100, '#b8755018');
    x.lineCap = 'round'; x.strokeStyle = '#b87a5e'; x.lineWidth = 5; x.beginPath(); x.moveTo(468, 664); x.quadraticCurveTo(454, 688, 478, 696); x.stroke(); dom(x, 490, 694, 12, 6, '#7a4838c0'); dom(x, 462, 640, 16, 40, '#d8a08430'); // cánh mũi
    x.fillStyle = '#2a2326'; x.beginPath(); x.moveTo(446, 460); x.quadraticCurveTo(396, 434, 328, 428); x.quadraticCurveTo(270, 426, 228, 462); x.quadraticCurveTo(288, 446, 340, 452); x.quadraticCurveTo(396, 460, 438, 484); x.quadraticCurveTo(452, 476, 446, 460); x.closePath(); x.fill(); // mày ngang, gọn
    x.strokeStyle = '#c08a70'; x.lineWidth = 4; x.beginPath(); x.moveTo(410, 520); x.quadraticCurveTo(340, 484, 262, 518); x.stroke(); // mí mắt
    x.fillStyle = TOC; x.beginPath(); x.moveTo(0, 175); x.lineTo(210, 175); x.quadraticCurveTo(118, 230, 106, 330); x.quadraticCurveTo(92, 400, 94, 480); x.lineTo(80, 510); x.lineTo(66, 480); x.lineTo(46, 520); x.lineTo(0, 500); x.fill(); // tóc mai
  });
  dom(x, 498, 640, 11, 40, '#d08c6a2c'); dom(x, 516, 648, 9, 34, '#fff4e6a0'); dom(x, 512, 697, 17, 5, '#b87a5eb0'); dom(x, 512, 728, 60, 9, '#8a6a6024'); // mũi, ria mờ
  // môi đầy, cười nhẹ
  x.fillStyle = '#dc8a80'; x.beginPath(); x.moveTo(430, 742); x.quadraticCurveTo(476, 732, 498, 738); x.quadraticCurveTo(512, 745, 526, 738); x.quadraticCurveTo(548, 732, 594, 742); x.quadraticCurveTo(512, 796, 430, 742); x.fill(); x.fillStyle = '#ec9f94'; x.beginPath(); x.moveTo(446, 754); x.quadraticCurveTo(512, 784, 578, 754); x.quadraticCurveTo(554, 804, 512, 804); x.quadraticCurveTo(470, 804, 446, 754); x.fill(); dom(x, 512, 782, 34, 7, '#ffd8cec0');
  x.strokeStyle = '#8e4640'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(416, 730); x.quadraticCurveTo(462, 768, 512, 768); x.quadraticCurveTo(562, 768, 608, 730); x.stroke(); dom(x, 512, 820, 40, 7, '#c0886c50');
  return vaiAnh(c);
}
/** Vải gân dọc của áo khoác */
const gan = (x, a, b, w, h, m = BE, d = '#a9947c', buoc = 14) => { x.fillStyle = m; x.fillRect(a * Z, b * Z, w * Z, h * Z); x.fillStyle = d; for (let i = a * Z; i < (a + w) * Z; i += buoc) x.fillRect(i, b * Z, 4, h * Z); };
const caro = (x, a, b, w, h) => { x.save(); x.beginPath(); x.rect(a * Z, b * Z, w * Z, h * Z); x.clip(); x.fillStyle = '#2b2d36'; x.fillRect(a * Z, b * Z, w * Z, h * Z); const o = 150; for (let i = Math.floor(a * Z / o) * o; i < (a + w) * Z; i += o) { x.fillStyle = '#5b606e88'; x.fillRect(i + 26, b * Z, 62, h * Z); x.fillStyle = '#0f1016a0'; x.fillRect(i + 108, b * Z, 12, h * Z); } for (let j = Math.floor(b * Z / o) * o; j < (b + h) * Z; j += o) { x.fillStyle = '#5b606e88'; x.fillRect(a * Z, j + 26, w * Z, 62); x.fillStyle = '#0f1016a0'; x.fillRect(a * Z, j + 108, w * Z, 12); } x.restore(); };
function ao(img) {
  const [c, x] = giay(Z); gan(x, 0, 0, 1, 1); caro(x, .3, 0, .4, .34);  // cổ sơ mi
  // sơ mi trong, lộ ra giữa hai vạt áo khoác
  const mep = [[.448, .3], [.444, .42], [.438, .55], [.434, .7], [.436, .84], [.44, .95]]; x.save(); x.beginPath(); mep.forEach(([a, b]) => x.lineTo(a * Z, b * Z)); [...mep].reverse().forEach(([a, b]) => x.lineTo((1 - a) * Z, b * Z)); x.clip(); caro(x, .4, .28, .2, .72); net(x, '#14151b', 5, [.482, .4], [.482, 1]); net(x, '#7c8190', 3, [.518, .4], [.518, 1]); const sh = x.createLinearGradient(.43 * Z, 0, .57 * Z, 0); sh.addColorStop(0, '#0a0a10b0'); sh.addColorStop(.28, '#0a0a1000'); sh.addColorStop(.72, '#0a0a1000'); sh.addColorStop(1, '#0a0a10b0'); x.fillStyle = sh; x.fillRect(.4 * Z, .28 * Z, .2 * Z, .72 * Z); x.restore();
  for (const y of [.47, .56, .65, .74, .83]) { x.fillStyle = '#0c0d12'; x.strokeStyle = '#8d93a3'; x.lineWidth = 4; x.beginPath(); x.arc(.5 * Z, y * Z, 12, 0, 7); x.fill(); x.stroke(); }
  hai(x, Z, x => { // khoá kéo, túi xéo, bo gấu
    net(x, '#8b7862', 26, ...mep.map(([a, b]) => [a - .008, b])); net(x, '#eef1f6', 13, ...mep); x.setLineDash([7, 7]); net(x, '#7c8494', 13, ...mep); x.setLineDash([]); net(x, '#7e6c57', 5, ...mep.map(([a, b]) => [a - .02, b]));
    net(x, '#7e6c57', 16, [.375, .66], [.35, .79]); net(x, '#d8c6ae', 4, [.381, .66], [.356, .79]); net(x, '#8b7862', 5, [.335, .37], [.33, .5], [.335, .87]);
  });
  for (const [a, w] of [[0, .438], [.562, .438]]) { gan(x, a, .872, w, .07, '#8f7b65', '#77654f', 20); net(x, '#6f5d49', 6, [a, .872], [a + w, .872]); }
  nep(img, [[.05, .36, .36, .64, .17, .22], [.41, .5, .18, .5, .17, .16], [.59, .36, .36, .64, .17, .22], [0, 0, .33, .36, .86, .8], [.67, 0, .33, .36, .86, .8]], x); return vaiAnh(c);
}
function than(img) {
  const [c, x] = giay(Z); x.drawImage(img, 0, 0, Z, Z); const D = x.getImageData(0, 0, Z, Z), d = D.data, r = [1, 241 / 255, 230 / 255]; for (let i = 0; i < d.length; i += 4) if (d[i] > 120) for (let j = 0; j < 3; j++) d[i + j] *= r[j]; x.putImageData(D, 0, 0);
  x.fillStyle = TOC; x.fillRect(.375 * Z, .775 * Z, .25 * Z, .225 * Z); hai(x, Z, x => { gan(x, 0, 0, .238, .462, BE, '#a9947c', 12); for (const [y, m] of [[.4, TOI], [.413, SOC], [.422, TOI], [.434, SOC], [.443, TOI]]) { x.fillStyle = m; x.fillRect(0, y * Z, .238 * Z, .022 * Z); } net(x, '#6f5d49', 6, [0, .4], [.238, .4]); const g = x.createLinearGradient(0, 0, .238 * Z, 0); g.addColorStop(0, '#5a493860'); g.addColorStop(.3, '#5a493800'); g.addColorStop(.7, '#5a493800'); g.addColorStop(1, '#5a493860'); x.fillStyle = g; x.fillRect(0, 0, .238 * Z, .462 * Z); for (const [y, h] of [[.2, .02], [.235, .014], [.27, .018]]) { x.fillStyle = '#6f5d4930'; x.beginPath(); x.ellipse(.12 * Z, y * Z, .1 * Z, h * .4 * Z, .12, 0, 7); x.fill(); } });
  return vaiAnh(c);
}
/** Tên chất liệu -> { an: giấu đi, map: vải mới, nhuom: màu nhuộm } */
export function vaiBac(ten, im, toc) {
  if (toc) return /HairBack/.test(ten) ? { nhuom: TOC } : { an: 1 }; if (/Brow|Eyelash|Accessory/.test(ten)) return { an: 1 }; if (/Eyeline/.test(ten)) return { nhuom: '#1c1412' }; if (/EyeIris/.test(ten)) return { nhuom: '#6e4630' };
  if (/Face_00_SKIN/.test(ten)) return { map: nho('bac-mat', () => mat(im)) }; if (/Body/.test(ten)) return { map: nho('bac-than', () => than(im)) }; if (/Tops/.test(ten)) return { map: nho('bac-ao', () => ao(im)) }; if (/Bottoms/.test(ten)) return { map: nho('bac-quan', () => vai(im, [66, 70, 84], 1024, 1)) }; if (/Shoes/.test(ten)) return { map: nho('bac-giay', () => vai(im, [226, 228, 234], 512)) }; return {};
}
/** Nắn khuôn: mặt thon hơn TuanTP, mũi hơi to, mí hơi sụp, áo khoác phồng, bo gấu ôm lại */
const daNan = new Map();
export function nanBac(goc) { goc.traverse(m => { if (!m.isMesh || /HAIR_0/.test(m.material.name)) return; const g0 = m.geometry; if (daNan.has(g0)) { m.geometry = daNan.get(g0); return; } const g = g0.clone(), p = g.attributes.position, uv = g.attributes.uv, ten = m.material.name, dau = /FACE|EYE|Face_|HairBack/.test(ten);
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.abs(x);
    if (dau || y > 1.66 && a < .12) { const ham = Math.exp(-(((y - 1.665) / .04) ** 2)), truoc = muot(.04, -.03, z); if (z < 0) { const me = (1 - muot(.004, .03, Math.abs(a - .042))) * (1 - muot(.018, .036, Math.abs(y - 1.727))); y = 1.727 + (y - 1.727) * (1 - (y > 1.727 ? .16 : .04) * me); const mu = (1 - muot(.012, .034, a)) * (1 - muot(.012, .03, Math.abs(y - 1.694))); x *= 1 + mu * .62; } x *= 1.035 + ham * .2 * truoc; }
    if (/Tops/.test(ten) && a > .165) { const dy = y - 1.512, dz = z + .012, r = Math.hypot(dy, dz) || 1, t = muot(.17, .27, a), r2 = r + (Math.min(r, .058) - r) * t; y = 1.512 + dy / r * r2; z = -.012 + dz / r * r2; }
    else if (/Tops/.test(ten) && y < 1.46) { const k = 1 + .085 * muot(1.46, 1.36, y) * muot(1.0, 1.06, y); x *= k; z = .0 + z * (k + .02); }
    else if (/Body/.test(ten) && uv && a > .2 && a < .56 && (uv.getX(i) < .238 || uv.getX(i) > .762) && uv.getY(i) < .45) { const v = uv.getY(i), k = 1 + (.46 * muot(.24, .3, a) + .1 * Math.sin(a * 90) * muot(.26, .34, a)) * (1 - muot(.36, .4, v) * .55); y = 1.512 + (y - 1.512) * k; z = -.012 + (z + .012) * k; }
    p.setXYZ(i, x, y, z); }
  daNan.set(g0, g); m.geometry = g; }); }
const boc = g => { const m = new T.Mesh(g, VL.mem), v = new T.Mesh(g, VL.vien), G = new T.Group(); m.castShadow = true; m.frustumCulled = v.frustumCulled = false; G.add(m, v); G.rotation.y = PI; return G; };
/** Lọn tóc: ống thon dần theo đường cong */
const lon = (G, m, P, r) => { const n = 6, k = 4, c = new T.CatmullRomCurve3(P.map(p => new T.Vector3(...p))), g = new T.TubeGeometry(c, n, 1, k), p = g.attributes.position; for (let i = 0; i <= n; i++) { const o = c.getPointAt(i / n), t = i / n, R = r * (1 - t ** 2.4 * .82) * (.8 + .2 * Math.min(1, t * 4)); for (let j = 0; j <= k; j++) { const q = i * (k + 1) + j; p.setXYZ(q, o.x + (p.getX(q) - o.x) * R, o.y + (p.getY(q) - o.y) * R, o.z + (p.getZ(q) - o.z) * R); } } G.them(g, m); };
let toc0, co0;
/** Tóc xoăn phồng: một khối lót và nhiều lọn xoắn toả ra quanh đầu */
export function tocXoan() {
  toc0 ||= (() => { const G = new Gop(), S = cau(26, 18); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, MAU = [TOC, '#211e24', '#2b272e', '#1a181d', '#38333c'];
    G.them(S, TOC, 0, .178, -.022, 0, 0, 0, .138, .098, .128).them(S, TOC, 0, .12, -.045, 0, 0, 0, .122, .1, .1);
    const V = T.Vector3, tam = new V(0, .14, -.018); let dem = 0; const N = 620; for (let i = 0; i < N; i++) { const y = 1 - (i + .5) / N * 1.6, h = Math.sqrt(1 - y * y), a = i * 2.39996 + r() * .4, d = new V(Math.sin(a) * h, y, Math.cos(a) * h);
      const san = d.z > .3 ? .2 : d.z > -.1 ? -.02 - (d.z < .1 ? .1 : 0) : -.42; if (d.y < san) continue; dem++; const ben = 1 - Math.max(0, d.y), goc = tam.clone().add(new V(d.x * .116, d.y * .1, d.z * .112)), dai = (.034 + r() * .03) * (d.y > .1 ? 1.12 : .62), u = new V(-d.z, r() - .5, d.x).normalize(), w = d.clone().cross(u).normalize(), xo = r() < .5 ? 1 : -1, R = .009 + r() * .008, P = [], g0 = r() * 7; for (let j = 0; j <= 5; j++) { const t = j / 5, g = xo * t * 6 + g0, q = goc.clone().addScaledVector(d, dai * Math.sin(Math.min(1, t * 1.1) * PI / 2)).addScaledVector(u, Math.cos(g) * R * t * 1.5).addScaledVector(w, Math.sin(g) * R * t * 1.5); q.y -= t * t * ben * .012; P.push(q.toArray()); } lon(G, MAU[r() * MAU.length | 0], P, .0105 + r() * .004); }
    // mái lưa thưa trước trán, hai bên thái dương ngắn dần
    for (let i = 0; i < 46; i++) { const u = r() * 2 - 1, a = u * 1.45, X = Math.sin(a), K = Math.cos(a), xa = Math.abs(u), h = .165 - xa ** 2 * .004 + r() * .012, l = (.04 + r() * .03) * (1 - xa * .3), k = r() < .5 ? 1 : -1, e = .1 + r() * .012; lon(G, MAU[r() * MAU.length | 0], [[X * .104, h + .02, K * .092 - .004], [X * (e + .018), h + .008, K * (e + .014)], [X * (e + .022) + k * .008, h - l * .4, K * (e + .016)], [X * (e + .016) - k * .005, h - l * .8, K * (e + .01)], [X * (e + .012) + k * .006, h - l * 1.05, K * (e + .004)]], .0085 + r() * .0035); }
    const g = G.ra(), p = g.attributes.position, q = g.attributes.normal, v = new T.Vector3(), n = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(tam).normalize(); n.fromBufferAttribute(q, i).multiplyScalar(.55).add(v.multiplyScalar(.75)).normalize(); q.setXYZ(i, n.x, n.y, n.z); } /* bóng đổ theo cả khối tóc cho mềm */ return g; })(); return boc(toc0);
}
/** Cổ áo khoác dựng, đen sọc be, mở phía trước. Gắn vào ngực, y tính từ chân cổ */
export function coAo() {
  co0 ||= (() => { const G = new Gop(), n = 34, H = [[0, TOI], [.3, SOC], [.42, TOI], [.62, SOC], [.74, TOI], [1.0]]; const d = (a, t, l) => { const tr = Math.max(0, Math.cos(a)), sau = Math.max(0, -Math.cos(a)), cao = .05 - tr * .014, R = .086 + tr * .012 - sau * .012 - t * .008 + l; return [Math.sin(a) * R * 1.08, t * cao - tr ** 1.4 * .078 + sau * .004, Math.cos(a) * R - .006 + tr * .012]; };
    for (let k = 0; k < H.length - 1; k++) for (const [l, f] of [[.006, 0], [-.002, 1]]) { const V = [], I = []; for (let i = 0; i <= n; i++) { const a = .52 + (PI * 2 - 1.04) * i / n; V.push(...d(a, H[k][0], l), ...d(a, H[k + 1][0], l)); } for (let i = 0; i < n; i++) { const a = i * 2; f ? I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); G.them(g, H[k][1]); }
    return G.ra(); })(); return boc(co0);
}
