// Vật phẩm rải trên đường: sao vàng, bình nitro, tia chớp, khiên, nam châm, cọc giao thông, vũng dầu.
// Chỗ đặt tính từ con số chung của trận nên máy nào cũng thấy giống nhau, không cần gửi qua mạng.
import * as T from 'three'; import { Gop, cau, tru, xuyen, bo, mieng, C } from './gop.js'; import { VL } from './vl.js'; import { bongVL } from './vat.js';
const PI = Math.PI, kep = (v, a, b) => v < a ? a : v > b ? b : v;
const ngau = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s), s ^= s + Math.imul(s ^ s >>> 7, 61 | s), ((s ^ s >>> 14) >>> 0) / 4294967296);
/** lai: bao nhiêu giây thì hiện lại. xau: thứ nên né */
export const VAT = {
  xu: { lai: 7, r: 1.7 }, binh: { ten: 'Bình nitro!', icon: 'nitro', mau: '#3aa0ff', lai: 6, r: 2 }, tia: { ten: 'Tăng tốc!', icon: 'set', mau: '#ffc81a', lai: 6, r: 2 }, khien: { ten: 'Có khiên!', icon: 'khien', mau: '#18d8c8', lai: 8, r: 2 }, nam: { ten: 'Hút sao vàng!', icon: 'namcham', mau: '#ff4aa8', lai: 8, r: 2 },
  coc: { lai: 9, r: 1.25, xau: 1 }, dau: { lai: 0, r: 1.9, xau: 1 },
};
export const SAO_DAY = 10;
/** Rải đồ quanh đường, chừa chỗ hộp quà, mũi tên tăng tốc và dốc bay */
export function raiDo(R, hat) {
  const r = ngau((hat ^ 0x51f1) | 1), N = R.N, W = R.W, ds = [], xa = (a, b) => Math.abs(((a - b) % N + N * 1.5) % N - N / 2), dem = (k, i, o) => ds.push({ id: ds.length, k, i: ((Math.round(i) % N) + N) % N, o: kep(o, -W * .8, W * .8), mat: 0 });
  const kin = (a, b) => { for (let i = a; i <= b; i++) { if (R.pad.some(p => xa(p.i + 2, i) < 5) || R.hop.some(h => xa(h.i, i) < 5)) return true; for (const d of R.doc) { const k = ((i - d) % N + N) % N; if (k < 24 || k > N - 5) return true; } } return false; };
  let tui = []; const boc = () => { if (!tui.length) { tui = ['xu', 'binh', 'xu', 'coc', 'xu', 'tia', 'dau', 'xu', 'khien', 'coc', 'xu', 'nam', 'xu', 'binh', 'dau', 'tia']; for (let i = tui.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[tui[i], tui[j]] = [tui[j], tui[i]]; } } return tui.pop(); };
  /* chừa đoạn trước vạch cho 10 xe xếp hàng */ for (let i = 20; i < N - 34;) { const dai = 13; if (kin(i, i + dai)) { i += 3; continue; } const k = boc(), o = (r() - .5) * W * 1.3, b = o > 0 ? -1 : 1;
    if (k === 'xu') { const d = (r() - .5) * W * .16; for (let j = 0; j < 6; j++) dem('xu', i + j * 2.4, o + d * j); }
    else if (k === 'coc') { for (let j = 0; j < 4; j++) dem('coc', i + 2 + j * 1.2, o + j * 1.7 * b * -1); for (let j = 0; j < 3; j++) dem('xu', i + 2 + j * 2.4, o + b * 4.4); }
    else if (k === 'dau') { dem('dau', i + 5, o); for (let j = 0; j < 3; j++) dem('xu', i + 3 + j * 2.4, o + b * 4.6); }
    else { dem(k, i + 9, o); for (let j = 0; j < 3; j++) dem('xu', i + j * 2.4, o); }
    i += dai + 4 + (r() * 6 | 0); }
  return ds;
}
const saoP = (a, b) => Array.from({ length: 10 }, (_, i) => { const g = i * PI / 5 + PI / 2, r = i % 2 ? b : a; return [Math.cos(g) * r, Math.sin(g) * r]; }), kh = {}, hinh = (k, f) => kh[k] ||= (() => { const g = new Gop(); f(g); return g.ra(); })();
const xuG = () => hinh('xu', g => g.them(tru(.66, .66, .14, 28), '#ffa400', 0, 0, 0, PI / 2).them(xuyen(.64, .1, 8, 28), '#e87400').them(mieng(saoP(.46, .2), .26), '#ffee70'));
const cocG = () => hinh('coc', g => g.them(bo(1.15, .12, 1.15, .04), '#23263a', 0, .07, 0).them(tru(.4, .5, .34, 18), '#ff6a14', 0, .3, 0).them(tru(.31, .4, .28, 18), '#ffffff', 0, .61, 0).them(tru(.22, .31, .3, 18), '#ff6a14', 0, .9, 0).them(tru(.15, .22, .22, 18), '#ffffff', 0, 1.16, 0).them(tru(.08, .15, .22, 18), '#ff6a14', 0, 1.38, 0));
const MON = {
  binh: g => g.them(tru(.36, .36, .86, 22), '#1f86ff').them(cau(20, 10), '#5ab4ff', 0, .43, 0, 0, 0, 0, .36, .24, .36).them(cau(20, 10), '#1262d8', 0, -.43, 0, 0, 0, 0, .36, .16, .36).them(tru(.375, .375, .26, 22), '#ffffff', 0, 0, 0).them(tru(.12, .14, .22, 12), '#ffd23a', 0, .72, 0).them(tru(.2, .2, .08, 12), '#ff4a3a', 0, .86, 0),
  tia: g => g.them(mieng([[.16, .85], [-.5, -.1], [-.06, -.1], [-.2, -.85], [.5, .16], [.08, .16], [.42, .85]], .26), '#ffd21f'),
  khien: g => g.them(mieng([[0, .8], [.64, .56], [.6, -.12], [.34, -.56], [0, -.82], [-.34, -.56], [-.6, -.12], [-.64, .56]], .2), '#12c4b8').them(mieng(saoP(.42, .18), .34), '#f2fffd'),
  nam: g => g.them(xuyen(.44, .17, 10, 22, PI), '#ff2e5a', 0, .1, 0).doi(tru(.17, .17, .42, 14), '#ff2e5a', .44, -.1, 0).doi(tru(.175, .175, .24, 14), '#ffffff', .44, -.42, 0),
};
const nhatVL = new T.MeshStandardMaterial({ vertexColors: true, metalness: .1, roughness: .5 });
let quangT, dauT; const giay = (z, f) => { const c = document.createElement('canvas'); c.width = c.height = z; f(c.getContext('2d', { willReadFrequently: true }), z); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const quangA = () => quangT ||= giay(256, (x, z) => { const g = x.createRadialGradient(z / 2, z / 2, 10, z / 2, z / 2, z / 2); g.addColorStop(0, '#ffffffb0'); g.addColorStop(.55, '#ffffff38'); g.addColorStop(.72, '#ffffffc0'); g.addColorStop(.8, '#ffffff30'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, z, z); });
const dauA = () => dauT ||= giay(512, (x, z) => { x.translate(z / 2, z / 2); const v = k => { x.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * PI * 2, r = z * .43 * k * (1 + .1 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 5 + 2) + .04 * Math.cos(a * 8)) * .84; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }; v(1); x.fillStyle = '#14101f'; x.fill(); v(1); x.lineWidth = 7; x.strokeStyle = '#4a3f70'; x.stroke();
  x.save(); v(.93); x.clip(); ['#7a4bff', '#2ac0ff', '#3af0a0', '#ffe04a', '#ff5aa0', '#7a4bff'].forEach((m, i) => { x.strokeStyle = m; x.globalAlpha = .5; x.lineWidth = 15; x.beginPath(); x.ellipse(-z * .06, -z * .02, z * (.09 + i * .034), z * (.06 + i * .026), .5, 0, 7); x.stroke(); }); x.globalAlpha = .75; x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-z * .16, -z * .19, z * .07, z * .022, -.5, 0, 7); x.fill(); x.restore(); for (const [a, b, r] of [[.38, .3, .03], [-.4, .28, .022], [.42, -.2, .02]]) { x.fillStyle = '#14101f'; x.beginPath(); x.arc(a * z, b * z, r * z, 0, 7); x.fill(); } });
const M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'), P = new T.Vector3(), Z = new T.Vector3(), AN = new T.Matrix4().makeScale(0, 0, 0);
/** Vẽ hết đồ trên đường. Sao và cọc vẽ gộp nên rất nhẹ */
export class VatDuong {
  constructor(S, R, ds) { this.S = S; this.ds = ds; const G = this.G = new T.Group(); S.add(G); const loc = k => ds.filter(d => d.k === k), gop = (g, m, L, bong) => { if (!L.length) return null; const q = new T.InstancedMesh(g, m, L.length); q.frustumCulled = false; q.castShadow = bong; L.forEach((_, i) => q.setMatrixAt(i, AN)); G.add(q); return q; };
    for (const d of ds) { const p = R.diem(d.i, d.o), a = R.diem(d.i - 1, d.o), b = R.diem(d.i + 1, d.o); Object.assign(d, { x: p.x, y: p.y, z: p.z, h: p.h, ng: -Math.atan2(b.y - a.y, 4) }); }
    this.xu = loc('xu'); this.coc = loc('coc'); this.mx = gop(xuG(), nhatVL, this.xu, false); this.mc = gop(cocG(), VL.nhe, this.coc, true); this.mon = []; this.bo2 = []; const mat = (d, r, m, y = .06) => { const q = new T.Mesh(this.tam ||= new T.PlaneGeometry(2, 2).rotateX(-PI / 2), m); q.scale.setScalar(r); q.position.set(d.x, d.y + y, d.z); q.rotation.set(d.ng, d.h, 0, 'YXZ'); G.add(q); return q; };
    const dv = new T.MeshBasicMaterial({ map: dauA(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), qv = {}, bv = {}; this.bo2.push(dv); for (const d of loc('dau')) d.m = mat(d, 2.5, dv, .05);
    for (const d of ds) if (MON[d.k]) { const m = VAT[d.k].mau, g = new T.Group(), q = new T.Mesh(hinh(d.k, MON[d.k]), nhatVL), b = new T.Mesh(this.tron ||= cau(26, 18), bv[d.k] ||= bongVL(m)); q.scale.setScalar(1.4); q.castShadow = true; b.scale.setScalar(1.72); b.renderOrder = 4; g.add(q, b); g.position.set(d.x, d.y + 1.35, d.z); G.add(g); d.g = g; d.q = q; d.v = mat(d, 2.4, qv[d.k] ||= new T.MeshBasicMaterial({ map: quangA(), color: C(m), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); this.mon.push(d); }
    this.bo2.push(...Object.values(qv), ...Object.values(bv)); }
  /** d.mat: giây còn lại trước khi hiện lại. d.an: vừa bị ăn, còn bay về xe. d.vo: cọc đang văng */
  ve(t, dt, cam) { const cx = cam.position.x, cz = cam.position.z, xa = d => (d.x - cx) ** 2 + (d.z - cz) ** 2 > 48400;
    if (this.mx) { this.xu.forEach((d, i) => { if (xa(d) || d.mat && !(d.an > 0)) { this.mx.setMatrixAt(i, AN); return; } let k = d.mat ? d.an / .22 : 1.3; P.set(d.x, d.y + 1.2 + Math.sin(t * 3 + d.id * .5) * .1, d.z); if (d.mat && d.xe) { d.an -= dt; P.lerp(Z.copy(d.xe).setY(d.xe.y + .9), 1 - Math.max(0, k)); k = Math.max(0, k) * .8 + .2; } E.set(0, t * 3.2 + d.id * .35, 0); this.mx.setMatrixAt(i, M4.compose(P, Q.setFromEuler(E), Z.setScalar(k))); }); this.mx.instanceMatrix.needsUpdate = true; }
    if (this.mc) { this.coc.forEach((d, i) => { if (d.vo) { const v = d.vo; v.t += dt; if (v.t > 1.3) { d.vo = null; this.mc.setMatrixAt(i, AN); return; } P.set(d.x + v.x * v.t, d.y + Math.max(0, v.y * v.t - 11 * v.t * v.t), d.z + v.z * v.t); E.set(v.t * 9, d.h + v.t * 4, v.t * 6); this.mc.setMatrixAt(i, M4.compose(P, Q.setFromEuler(E), Z.setScalar(1.12))); return; } if (d.mat || xa(d)) { this.mc.setMatrixAt(i, AN); return; } E.set(d.ng, d.h, 0); this.mc.setMatrixAt(i, M4.compose(P.set(d.x, d.y, d.z), Q.setFromEuler(E), Z.setScalar(1.12))); }); this.mc.instanceMatrix.needsUpdate = true; }
    for (const d of this.mon) { const v = !d.mat && !xa(d); d.g.visible = d.v.visible = v; if (v) { d.q.rotation.y = t * 2 + d.id; d.g.position.y = d.y + 1.85 + Math.sin(t * 2.4 + d.id) * .13; } } }
  bo() { this.S.remove(this.G); this.mx?.dispose(); this.mc?.dispose(); for (const m of this.bo2) m.dispose(); this.tam?.dispose(); this.tron?.dispose(); }
}
