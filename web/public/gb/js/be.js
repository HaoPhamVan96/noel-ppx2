// Nhân vật chibi: đầu to, tóc nhiều lọn, mắt long lanh, quần áo riêng từng bé. Mỗi bé ghép từ vài mảnh vẽ sẵn nên chạy nhẹ.
import { mau, NHUOM, VE_MU, hao2, hat } from './ro.js'; import { VE_KINH, VE_CANH } from './do.js'; import { khoTam, danTam, doHop, bongVien } from './tam.js'; import { veCam, quangCam, laNem } from './cam.js';
const TAU = Math.PI * 2, PI = Math.PI, VIEN = '#43202f', DA = ['#fff3e6', '#ffe0c8', '#f2ab8a'];
const hex = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }, mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const sg = (k, t = .4) => mix(k, '#ffffff', t), toi = (k, t = .3) => mix(k, '#4a1648', t);
/** Viền cùng tông với màu tô, đậm hơn, cho mềm mắt */
const vien = k => mix(k, '#2c0a22', .8), st = (c, f, w, s) => { if (f) { c.fillStyle = f; c.fill(); } if (w) { c.lineWidth = w * .95; c.strokeStyle = s || (f && (f.vien || (typeof f === 'string' && f[0] === '#' && f.length < 8 && vien(f)))) || VIEN; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
export const E = (c, x, y, rx, ry, f, w = 1.7, r = 0, s) => { c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, TAU); st(c, f, w, s); };
export const D = (c, p, f, w = 1.7, s, mo) => { c.beginPath(); p.forEach((a, i) => a.length === 2 ? c[i ? 'lineTo' : 'moveTo'](...a) : a.length === 4 ? c.quadraticCurveTo(...a) : c.bezierCurveTo(...a)); if (!mo) c.closePath(); st(c, f, w, s); };
export const cau = (c, x, y, r, k, a = .36, b = .34) => { const g = c.createRadialGradient(x - r * .3, y - r * .42, r * .08, x, y, r * 1.12); g.addColorStop(0, sg(k, a)); g.addColorStop(.48, k); g.addColorStop(1, toi(k, b)); g.vien = vien(k); return g; };
export const doc = (c, y0, y1, ...k) => { const g = c.createLinearGradient(0, y0, 0, y1); k.forEach((q, i) => g.addColorStop(i / (k.length - 1), q)); g.vien = vien(k[k.length >> 1]); return g; };

/** toc: màu tóc, mat: màu mắt, kt: kiểu tóc, nu: bé gái, ao: kiểu áo (0 áo khoác, 1 váy, 2 áo giáp), cao: tới đỉnh tóc */
const BE = {
  oc: { toc: '#8a5230', mat: '#3f9a34', kt: 'roi', ao: 2, cao: 88 }, lau: { toc: '#f2432e', mat: '#f07a14', kt: 'nhon', ao: 0, cao: 92 }, den: { toc: '#c9a6ff', mat: '#8a4ae0', kt: 'xoan', nu: 1, ao: 1, cao: 86 }, cua: { toc: '#2f7fe0', mat: '#1f8ad8', kt: 'nhon', ao: 0, cao: 92 },
  xich: { toc: '#ffcf4a', mat: '#e83f8a', kt: 'duoi', nu: 1, ao: 1, cao: 88 }, trau: { toc: '#4a4a8a', mat: '#4a62d8', kt: 'roi', ao: 2, cao: 90 }, koi: { toc: '#37c0dc', mat: '#1f9ad0', kt: 'dai', nu: 1, ao: 1, cao: 84 }, kem: { toc: '#bfe6ff', mat: '#2f7ae8', kt: 'bui', ao: 0, cao: 86 },
  sat: { toc: '#3a2c52', mat: '#e83a5a', kt: 'cot', ao: 0, cao: 90 }, voi: { toc: '#b8784a', mat: '#4a86d0', kt: 'bui', ao: 2, cao: 86 }, ong: { toc: '#ff9a3a', mat: '#c0621a', kt: 'bun', nu: 1, ao: 1, cao: 88, bay: 1 }, santa: { toc: '#e88a3c', mat: '#2f9a52', kt: 'bim', nu: 1, ao: 1, cao: 84 },
};
export const TIM = (c, x, y, s) => { c.beginPath(); c.moveTo(x, y + s); c.bezierCurveTo(x - s * 1.9, y - s * .4, x - s * .8, y - s * 1.6, x, y - s * .5); c.bezierCurveTo(x + s * .8, y - s * 1.6, x + s * 1.9, y - s * .4, x, y + s); c.fill(); };
export const SAO = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
/** Hoạ tiết vải theo skin, vẽ trong vùng đang cắt */
function vai(c, K, x0, y0, x1, y1) { const h = K.h; if (!h) return; c.save(); c.globalAlpha = .8; const o = (dx, dy, f) => { for (let y = y0, j = 0; y < y1; y += dy, j++) for (let x = x0 + (j % 2) * dx / 2; x < x1; x += dx) f(x, y, j); }; c.fillStyle = K.c;
  if (h === 'soc' || h === 'keo') { c.fillStyle = h === 'keo' ? '#fff' : K.c; for (let x = x0 - 30; x < x1 + 10; x += 12) { c.beginPath(); c.moveTo(x, y1); c.lineTo(x + 5, y1); c.lineTo(x + 25, y0); c.lineTo(x + 20, y0); c.fill(); } }
  else if (h === 'caro') { for (let y = y0, j = 0; y < y1; y += 5, j++) for (let x = x0 + (j % 2) * 5; x < x1; x += 10) c.fillRect(x, y, 5, 5); } else if (h === 'sao') { o(13, 10, (x, y) => SAO(c, x, y, 3.2)); } else if (h === 'hoa') { o(13, 11, (x, y) => { for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(i * 1.257) * 2, y + Math.sin(i * 1.257) * 2, 1.5, 0, TAU); c.fill(); } }); }
  else if (h === 'manh') o(12, 10, (x, y) => TIM(c, x, y, 2.3)); else if (h === 'ran' || h === 'ri') { o(14, 9, (x, y, j) => { c.fillStyle = j % 2 ? K.b : toi(K.a, .35); c.beginPath(); c.ellipse(x, y, 5, 3, j, 0, TAU); c.fill(); }); } else if (h === 'luoi') { c.strokeStyle = K.c; c.lineWidth = 1.2; o(9, 6, (x, y) => { c.beginPath(); c.arc(x, y, 4.5, 0, PI); c.stroke(); }); } else { c.fillStyle = K.g; o(10, 8, (x, y) => { c.beginPath(); c.arc(x, y, 1.7, 0, TAU); c.fill(); }); }
  c.restore(); }
const bongHut = (c, x, y, rx, ry, r = -.5) => { c.globalAlpha = .5; E(c, x, y, rx, ry, '#fff', 0, r); c.globalAlpha = 1; };

// ---------- tóc: gốc toạ độ ở giữa đầu ----------
/** Nối các điểm trũng và ngọn xen kẽ thành lọn tóc cong */
const lon = (c, P, b = .16) => { c.beginPath(); c.moveTo(...P[0]); for (let i = 0; i < P.length; i++) { const [x, y] = P[i], [u, v] = P[(i + 1) % P.length], s = (i % 2 ? .7 : -1) * b; c.quadraticCurveTo((x + u) / 2 - (v - y) * s, (y + v) / 2 + (u - x) * s, u, v); } c.closePath(); };
const MAI = { // mái: đi từ thái dương phải về thái dương trái, trũng và ngọn xen kẽ
  a: [[19, 1], [18.5, 11], [15.5, -6], [11.5, -.5], [7.5, -8], [2.5, 2.5], [-2.5, -8], [-9, 2], [-10.5, -6], [-15, 12]],
  b: [[19, 1], [19, 12], [16, -7], [14, -2], [10, -9], [-1, 1], [-3, -8], [-11, 5], [-12, -5], [-16, 13]],
};
const NGOAI = { // đường ngoài: từ trái vòng qua đỉnh sang phải
  nhon: [[-17, 6], [-28, 13], [-20, 0], [-36, -3], [-22, -9], [-37, -21], [-19, -20], [-25, -39], [-8, -27], [-1, -46], [8, -27], [25, -40], [18, -19], [35, -22], [21, -7], [30, 3]],
  roi: [[-17, 7], [-24, 14], [-20, 2], [-31, 3], [-22, -8], [-32, -16], [-19, -20], [-21, -33], [-7, -27], [-4, -38], [5, -28], [17, -36], [15, -22], [29, -25], [20, -9], [28, -3]],
  cot: [[-17, 7], [-22, 13], [-20, 1], [-27, -4], [-21, -11], [-25, -21], [-15, -22], [-12, -31], [-3, -27], [6, -35], [10, -26], [22, -30], [18, -16], [27, -14], [20, -4], [25, 4]],
};
/** Tô khối tóc vừa dựng: chuyển màu, sợi tóc, vệt sáng, viền */
function toTa(c, k, P, y0 = -32, y1 = 14) { c.fillStyle = doc(c, y0, y1, sg(k, .24), k, toi(k, .34)); c.fill(); c.save(); c.clip(); c.lineCap = 'round';
  c.strokeStyle = toi(k, .34); c.globalAlpha = .55; c.lineWidth = 1.1; for (const [x, y] of P) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x * .72, y - 9, x * .35, -21); c.stroke(); }
  c.globalAlpha = .92; c.strokeStyle = sg(k, .72); c.lineWidth = 3.2; c.lineCap = 'butt'; c.setLineDash([9, 2.6, 4, 2.6]); c.beginPath(); c.moveTo(-17, -9); c.quadraticCurveTo(-2, -25, 17, -12); c.stroke(); c.setLineDash([]); c.globalAlpha = .35; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-14, -14); c.quadraticCurveTo(-2, -28, 14, -17); c.stroke(); c.restore(); }
const vomNu = [[-18, 14], [-31, -12, -19, -30, 1, -30], [21, -30, 28, -12, 20.5, 13]];
/** Tóc phủ trước. xep: đang đội mũ kín nên ép ngọn tóc xuống */
function tocTruoc(c, K, B, xep) { const k = B.toc, ep = p => xep && p[1] < -16 ? [p[0] * .82, -16 + (p[1] + 16) * .4] : p;
  if (NGOAI[B.kt]) { const P = [...NGOAI[B.kt].map(ep), ...MAI[B.kt === 'roi' ? 'b' : 'a']]; lon(c, P); toTa(c, k, P.filter((_, i) => i % 2 === 0)); lon(c, P); st(c, null, 1.8, vien(k)); }
  else { const M = B.kt === 'bui' ? [[17, 4, 16, -7], [9, -1, 0, 2.5], [2, -4, 1, -9], [-5, -1, -11, 5], [-11, -2, -11, -6], [-16, 5, -18, 14]] : [[18.5, 4, 16.5, -6], [14, -1, 10.5, 1], [9.5, -4, 7.5, -9], [5, 0, -1, 2], [-2, -4, -3, -9], [-7, 0, -11, 4], [-11.5, -2, -11, -7], [-15.5, 4, -18, 14]], ve = () => { c.beginPath(); c.moveTo(-18, 14); c.bezierCurveTo(-31, -12, -19, -30, 1, -30); c.bezierCurveTo(21, -30, 28, -12, 20.5, 13); for (const q of M) c.quadraticCurveTo(...q); c.closePath(); };
    if (B.kt === 'bui' && !xep) for (const [x, y, u, v] of [[-6, -27, -14, -40], [2, -28, 3, -43], [9, -26, 19, -37]]) { D(c, [[x - 5, y + 4], [x - 6, y - 6, u, v], [x + 5, y - 5, x + 6, y + 4]], doc(c, -42, -22, sg(k, .4), k)); }
    if (B.kt === 'xoan') for (const [x, y, r] of [[-20, -10, 9], [-15, -22, 9.5], [-3, -28, 10], [10, -26, 9.5], [20, -16, 8.5], [23, -3, 7], [-23, 4, 8]]) if (!xep || y > -20) E(c, x, y, r, r, cau(c, x, y, r, k, .55, .16));
    ve(); toTa(c, k, [[16.5, -6], [7.5, -9], [-3, -9], [-11, -7]]); ve(); st(c, null, 1.8, vien(k)); }
  if (B.kt === 'dai' || B.kt === 'duoi') { D(c, [[19.5, 4], [24, 16, 19, 27], [15.5, 18, 17, 6]], doc(c, 0, 28, k, toi(k, .2))); D(c, [[-17, 6], [-22, 18, -15, 29], [-10.5, 18, -13.5, 6]], doc(c, 0, 28, k, toi(k, .2))); } }
/** Tóc phía sau đầu */
function tocSau(c, K, B) { const k = toi(B.toc, .16), g = doc(c, -20, 48, B.toc, toi(B.toc, .34));
  if (B.kt === 'dai') { D(c, [[-19, -14], [-36, 10, -30, 34], [-34, 40, -38, 42], [-28, 46, -23, 40], [-22, 48, -26, 53], [-14, 52, -11, 42], [-6, 47, -7, 50], [2, 44, 2, 30], [20, 20, 20, -10]], g); for (const [x, u] of [[-24, -29], [-17, -21], [-9, -11]]) D(c, [[x, 2], [u - 4, 22, u + 1, 40]], null, 1.2, toi(B.toc, .4), 1); }
  else if (B.kt === 'duoi') for (const s of [-1, 1]) { const f = s < 0 ? 1 : .8; c.save(); c.translate(s < 0 ? -19 : 20, -13); c.scale(s < 0 ? -f : f, f); D(c, [[0, -4], [20, -12, 25, 10], [27, 26, 17, 42], [18, 32, 14, 30], [12, 38, 6, 40], [11, 24, 6, 14], [3, 8, 0, 6]], g); D(c, [[7, 0], [19, 6, 16, 30]], null, 1.3, toi(B.toc, .4), 1); D(c, [[5, -3], [14, -2, 18, 6]], null, 2.4, sg(B.toc, .7), 1); c.restore(); }
  else if (B.kt === 'xoan') { for (const [x, y, r] of [[-25, 12, 9], [-23, 25, 9.5], [-13, 34, 9], [23, 10, 7.5], [22, 21, 7]]) E(c, x, y, r, r, cau(c, x, y, r, k, .4, .2)); E(c, -4, 14, 21, 18, k, 0); }
  else if (B.kt === 'bui') D(c, [[-19, -12], [-29, 8, -22, 18], [-12, 22, -4, 16], [20, 14, 20, -10]], g);
  else if (B.kt === 'cot') { D(c, [[-12, -20], [-34, -36, -44, -16], [-50, 4, -40, 24], [-40, 12, -35, 8], [-34, 14, -28, 16], [-32, 0, -26, -8], [-20, -12, -12, -10]], g); D(c, [[-18, -21], [-36, -26, -40, -6]], null, 2.2, sg(B.toc, .4), 1); D(c, [[-19, -23], [-22, -13], [-16, -10], [-13, -20]], K.c); }
  else if (B.kt === 'bun') { D(c, [[-19, -12], [-27, 6, -21, 16], [18, 16, 20, -10]], g); }
  else if (B.kt === 'bim') { D(c, [[-19, -12], [-27, 6, -20, 14], [18, 14, 20, -10]], g); for (const [x, y, r] of [[-22, 12, 6.5], [-25, 21, 6.2], [-24, 30, 5.6]]) D(c, [[x - r, y - r * .6], [x, y - r * 1.3, x + r, y - r * .6], [x + r * .7, y + r, x, y + r * 1.1], [x - r * .9, y + r * .8, x - r, y - r * .6]], cau(c, x, y, r, B.toc)); E(c, -23.5, 35.5, 4.2, 2.6, K.c); D(c, [[-27, 37], [-29, 45, -23, 46], [-19, 44, -20, 37]], B.toc); }
  else D(c, [[-18, -10], [-28, 8, -19, 17], [-12, 19, -8, 14], [18, 12, 19, -8]], g); }
/** Đồ cài tóc riêng: tai, sừng, nơ, kính */
const CAI = {
  oc(c, K) { D(c, [[-20, -10], [0, -25, 20, -13]], null, 6.4, VIEN, 1); D(c, [[-20, -10], [0, -25, 20, -13]], null, 3.4, '#6b4a3a', 1); for (const [x, y] of [[-5, -20], [9, -20]]) { E(c, x, y, 7, 6.2, '#ffd35a'); E(c, x, y, 4.8, 4.1, doc(c, -25, -15, '#d8fff0', '#4ac08a'), 1.2); E(c, x - 1.6, y - 1.6, 1.5, 1, '#fff', 0, -.5); } },
  lau(c, K) { for (const s of [-1, 1]) D(c, [[s * 11 - 4, -24], [s * 17, -38, s * 13, -49], [s * 27, -38, s * 11 + 6, -20]], doc(c, -48, -20, '#fff0b0', '#f0a02a')); },
  den(c, K) { for (const s of [-1, 1]) { c.save(); c.translate(s * 19 + 1, -13); c.scale(s, 1); D(c, [[-4, -5], [9, -13, 11, 0], [11, 10, 1, 8], [6, 4, 4, 0], [2, -2, -3, 3]], doc(c, -10, 10, '#ffe9b8', '#d09a5a')); c.restore(); } D(c, [[8, -30], [2, -21], [6.5, -21], [4, -13], [13, -23], [8.5, -23.5], [12, -30]], '#ffe04a', 1.5); },
  cua(c, K) { D(c, [[-21, -7], [0, -20, 21, -10], [21, -3.5], [0, -13, -20, -.5]], doc(c, -18, -2, sg(K.a, .25), K.a)); D(c, [[-20, -4], [-31, -8, -35, 0], [-28, -1, -20, 0]], K.a); D(c, [[-20, -2], [-29, 2, -30, 10], [-24, 5, -19, 1]], K.a); E(c, 3, -13.2, 3.6, 3.2, '#ffe04a', 1.4); },
  xich(c, K) { for (const [x, r] of [[-9, -.22], [6, .16]]) { c.save(); c.translate(x, -25); c.rotate(r); D(c, [[-5, 3], [-9, -20, 0, -29], [9, -20, 5, 3]], '#fff'); D(c, [[-2.4, 0], [-4.5, -17, 0, -23], [4.5, -17, 2.4, 0]], '#ffb0cc', 0); c.restore(); } for (const [x, y] of [[-19, -14], [20, -14]]) { D(c, [[x, y], [x - 8, y - 7, x - 9, y + 1], [x - 7, y + 6, x, y]], K.c, 1.5); D(c, [[x, y], [x + 8, y - 7, x + 9, y + 1], [x + 7, y + 6, x, y]], K.c, 1.5); E(c, x, y, 2.4, 2.4, '#fff', 1.4); } },
  trau(c, K) { for (const s of [-1, 1]) { D(c, [[s * 13, -23], [s * 30, -23, s * 30, -42], [s * 39, -20, s * 17, -13]], doc(c, -42, -14, '#fffbe8', '#cfa56a')); D(c, [[s * 17, -25], [s * 21, -16]], null, 3, K.c, 1); } },
  koi(c, K) { D(c, [[-13, -22], [-24, -34, -34, -28], [-29, -22, -31, -15], [-21, -14, -13, -18]], doc(c, -33, -14, sg(K.a, .5), K.a)); for (const y of [-27, -20]) D(c, [[-15, -20], [-28, y]], null, 1.1, toi(K.a, .25), 1); for (let i = 0; i < 5; i++) E(c, -13 + Math.cos(i * 1.257) * 4, -20 + Math.sin(i * 1.257) * 4, 3.2, 3.2, '#fff', 1.2); E(c, -13, -20, 2.4, 2.4, '#ffd23a', 1); },
  kem(c, K) { D(c, [[-20, 0], [-24, -34, 1, -34], [24, -34, 21, -2]], null, 5.6, VIEN, 1); D(c, [[-20, 0], [-24, -34, 1, -34], [24, -34, 21, -2]], null, 2.8, K.a, 1); E(c, -18, 3, 7, 8.6, cau(c, -18, 3, 8, K.a)); E(c, -18, 3, 3.6, 5, K.c, 1.3); },
  sat(c, K, B) { for (const [x, s] of [[-12, -1], [12, 1]]) { D(c, [[x - 8, -19], [x + s * 5 - 2, -35, x + s * 6, -39], [x + 9, -28, x + 8, -18]], B.toc); D(c, [[x - 3.6, -21], [x + s * 5, -32], [x + 4.6, -20]], '#ff9ab4', 0); } D(c, [[-20, -6], [0, -17, 20, -8], [20, -2.5], [0, -11, -19, 0]], '#3a3550'); D(c, [[-1, -14.4], [9, -13.4], [9, -7.8], [-1, -8.6]], '#dfe8f5', 1.4); },
  voi(c, K) { D(c, [[-20, -5], [-24, -31, 1, -31], [23, -31, 21, -8], [0, -19, -20, -5]], doc(c, -31, -6, sg(K.a, .3), K.a)); D(c, [[-20, -5], [0, -19, 21, -8]], null, 5, '#fff3dc', 1); D(c, [[-20, -5], [0, -19, 21, -8]], null, 1, toi('#fff3dc', .3), 1); for (const s of [-1, 1]) E(c, s * 21, -3, s < 0 ? 8 : 5.6, 9.6, cau(c, s * 21, -3, 10, K.a), 1.7, s * .25); E(c, -21, -2, 4.4, 5.8, K.b, 0, -.25); },
  ong(c, K, B) { for (const [x, u, v] of [[-5, -12, -44], [7, 15, -43]]) { D(c, [[x, -28], [x - 1, -38, u, v]], null, 2.6, VIEN, 1); E(c, u, v, 3.6, 3.6, '#ffe04a', 1.5); } for (const x of [-18, 19]) { E(c, x, -24, 8.6, 8.2, cau(c, x, -24, 9, B.toc, .55)); D(c, [[x - 5, -26], [x, -30, x + 5, -25]], null, 1.2, toi(B.toc, .35), 1); D(c, [[x - 6, -17], [x, -14, x + 6, -17]], null, 3, K.b, 1); } },
  santa(c, K) { D(c, [[-20, -11], [-19, -34, 4, -35], [-14, -44, -33, -20], [-29, -16, -26, -17], [-24, -14, -20, -11]], doc(c, -42, -8, sg(K.a, .25), K.a, toi(K.a, .2))); D(c, [[-21, -10], [-20, -36, 3, -35], [20, -33, 21, -12]], doc(c, -36, -8, sg(K.a, .25), K.a, toi(K.a, .2))); D(c, [[-23, -8], [-1, -27, 23, -11], [24, -17, 20, -18], [0, -32, -20, -16], [-26, -14, -23, -8]], '#fff'); E(c, -31, -17, 5.4, 5.4, '#fff'); D(c, [[13, -18], [18, -26, 21, -19], [17, -16, 13, -18]], '#3fae5a', 1.3); E(c, 12.5, -18, 2.1, 2.1, '#ff3b4e', 1.1); },
};
/** Mặt không tóc */
function matDa(c) { E(c, -16.5, 4, 4, 4.8, DA[1]); D(c, [[-17, -6], [-19, 8, -11, 17, 2, 17.6], [14, 17.4, 20, 8, 18.5, -6], [16, -23, -14, -23, -17, -6]], cau(c, 1, 2, 19, DA[1], .5, .12)); c.globalAlpha = .55; for (const x of [-10, 15.4]) E(c, x, 10, 3.8, 2.2, '#ff8a94', 0); c.globalAlpha = .8; for (const x of [-11.4, -9, 14.2, 16.4]) D(c, [[x, 11], [x + 1, 9]], null, .8, '#f0607a', 1); c.globalAlpha = 1; }
/** Mắt, chân mày, miệng. k: w mở, n nhắm, d đau, x gục, c gồng */
function mat(c, B, k) { const m = B.mat; for (const [x, rx, q] of [[-4.6, 5.8, -1], [11, 5, 1]]) { const y = 3;
    if (k === 'x') { D(c, [[x - 3.4, y - 3], [x + 3.4, y + 3.6]], null, 2.1, VIEN, 1); D(c, [[x + 3.4, y - 3], [x - 3.4, y + 3.6]], null, 2.1, VIEN, 1); continue; }
    if (k === 'd') { D(c, [[x + q * 3.8, y - 3.4], [x - q * 3, y], [x + q * 3.8, y + 3.4]], null, 2.2, VIEN, 1); continue; }
    if (k === 'n') { D(c, [[x - 4.4, y], [x, y + 4, x + 4.4, y]], null, 2.1, VIEN, 1); continue; }
    const ry = k === 'c' ? 6 : 7.9; c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.clip(); E(c, x + .4, y + .6, rx * .88, 7.6, mix(m, '#1c0618', .78), 0); E(c, x + .4, y + .8, rx * .74, 6.6, doc(c, y - 5, y + 7, mix(m, '#1c0618', .6), m, sg(m, .5)), 0); E(c, x + .4, y - .2, rx * .4, 3.4, '#1a0716', 0); E(c, x + .4, y + 5.4, rx * .5, 1.7, sg(m, .75), 0); c.fillStyle = '#2a0f2a55'; c.fillRect(x - 8, y - 9, 16, 3.4); c.restore();
    E(c, x - 1.5, y - 2.7, 2.3, 2.7, '#fff', 0); E(c, x + 2.3, y + 2.7, 1.2, 1.3, '#fff', 0);
    D(c, [[x - rx - .2, y - 1.6], [x - rx * .7, y - ry - 1.6, x + .4, y - ry - .7], [x + rx * .9, y - ry - .8, x + rx + .2, y - 1.4]], null, 3, '#2a0c20', 1); if (B.nu) { D(c, [[x + q * rx, y - 2.6], [x + q * (rx + 2.6), y - 4.4]], null, 1.5, VIEN, 1); D(c, [[x + q * rx * .8, y - 5], [x + q * (rx + 1.6), y - 7.2]], null, 1.4, VIEN, 1); } D(c, [[x - rx * .5, y + ry], [x, y + ry + .7, x + rx * .6, y + ry - .2]], null, .8, '#d0808c', 1);
    if (k === 'c') D(c, [[x + q * 4.8, y - 10.6], [x - q * 4, y - 7.4]], null, 2, toi(B.toc, .45), 1); else D(c, [[x - 3.8, y - 9.6], [x, y - 11.4, x + 3.8, y - 9.8]], null, 1.5, toi(B.toc, .45), 1); }
  if (k === 'x') D(c, [[1, 13.6], [3.6, 11.4, 6, 13.6]], null, 1.7, VIEN, 1); else if (k === 'd') E(c, 3.6, 12.8, 2.8, 2.6, '#b8304e', 1.4); else if (k === 'c') { D(c, [[.2, 11.2], [7.4, 11.2], [6.6, 14.2], [1, 14.2]], '#fff', 1.4); D(c, [[3.8, 11.2], [3.8, 14.2]], null, .8, VIEN, 1); } else if (B.nu) D(c, [[1.2, 11.4], [3.6, 13.6, 6, 11.4]], '#d8485e', 1.4); else { D(c, [[.2, 10.8], [4, 12, 7.6, 10.6], [6.8, 15.2, 3.8, 15.2], [1, 15, .2, 10.8]], '#c0304e', 1.4); E(c, 3.9, 14, 1.9, .9, '#ff94a4', 0); } }

// ---------- phần sau lưng ----------
const choang = (c, a, b) => { D(c, [[-7, -31], [-27, -22, -31, -4], [-25, -7, -22, -2], [-17, -7, -13, -1], [-8, -6, 2, -5], [6, -31]], doc(c, -31, 0, a, toi(a, .28))); D(c, [[-12, -27], [-21, -18, -23, -5]], null, 1.2, toi(a, .45), 1); D(c, [[-31, -4], [-25, -7, -22, -2], [-17, -7, -13, -1], [-8, -6, 2, -5]], null, 2.2, b, 1); };
const khan = (c, k) => { D(c, [[-6, -31], [-22, -36, -40, -24], [-37, -22, -38, -17], [-22, -26, -7, -25]], doc(c, -34, -18, sg(k, .15), k)); D(c, [[-6, -29], [-20, -24, -33, -9], [-29, -9, -27, -5], [-16, -18, -4, -23]], doc(c, -29, -6, k, toi(k, .25))); };
const LUNG = {
  oc(c, K) { E(c, -12, -19, 16, 16.5, cau(c, -12, -19, 17, K.a, .4, .35)); E(c, -12, -19, 12.4, 12.8, cau(c, -12, -19, 13, K.c, .4, .3), 1.3); c.strokeStyle = toi(K.c, .45); c.lineWidth = 1.3; for (const [x, y] of [[-20, -23], [-19, -12], [-11, -29], [-11, -17]]) { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(x + Math.cos(i * 1.047) * 5, y + Math.sin(i * 1.047) * 5); c.closePath(); c.stroke(); } bongHut(c, -18, -28, 4.6, 2.2); },
  lau(c, K) { choang(c, K.a, '#ffcf4a'); }, den(c, K) { E(c, -18, -13, 6.4, 6, cau(c, -18, -13, 7, '#ffffff', .8, .12)); }, cua(c, K) { khan(c, K.c); },
  xich(c, K) { for (const x of [-17, -8]) { D(c, [[x - 5, -12], [x - 5, -28], [x - 4, -36, x, -38], [x + 4, -36, x + 5, -28], [x + 5, -12]], doc(c, -38, -10, '#fff', K.a)); D(c, [[x - 5, -29], [x - 4, -36, x, -38], [x + 4, -36, x + 5, -29]], K.c, 1.5); D(c, [[x - 3.6, -12], [x - 5, -7], [x + 5, -7], [x + 3.6, -12]], '#7a708a', 1.4); } },
  trau(c, K) { khan(c, K.c); }, koi(c, K) { D(c, [[-6, -16], [-24, -20, -36, -5], [-30, -6, -28, 1], [-18, -12, -5, -10]], doc(c, -18, 0, sg(K.c, .4), K.c)); D(c, [[-6, -14], [-19, -10, -23, 0], [-17, -1, -14, 1], [-11, -7, -4, -9]], doc(c, -14, 0, '#fff', sg(K.a, .5))); },
  kem(c, K) { D(c, [[-8, -31], [-25, -31, -25, -17], [-25, -5, -8, -6]], cau(c, -17, -18, 14, K.c)); D(c, [[-24, -17], [-10, -17]], null, 1.4, toi(K.c, .4), 1); E(c, -17, -13, 3.4, 2.8, '#fff', 1.2); },
  sat(c, K) { khan(c, K.c); D(c, [[-20, -40], [8, -10]], null, 5, VIEN, 1); D(c, [[-20, -40], [8, -10]], null, 2.4, '#8a7ac8', 1); D(c, [[-12, -36], [-17, -29]], null, 3.4, '#ffd23a', 1); },
  voi(c, K) { D(c, [[-8, -30], [-24, -31, -25, -18], [-25, -7, -8, -7]], cau(c, -17, -19, 14, '#c88a54')); D(c, [[-25, -20], [-16, -14, -8, -20]], null, 1.5, '#7a4a2a', 1); E(c, -16, -15.5, 2.4, 2.4, '#ffd23a', 1.2); },
  ong(c, K) { D(c, [[-10, -17], [-25, -14], [-10, -7]], K.b); }, santa(c, K) { E(c, -18, -20, 15, 15.5, cau(c, -18, -20, 16, '#c88a54')); D(c, [[-22, -34], [-11, -34]], null, 4.4, VIEN, 1); D(c, [[-22, -34], [-11, -34]], null, 2.4, K.c, 1); c.fillStyle = '#ffe04a'; SAO(c, -20, -17, 5); },
};
// ---------- thân ----------
const chan = (c, K, id) => { const B = BE[id], u = K.c === K.a ? K.g : K.c;
  if (B.nu) { D(c, [[-4.4, -30], [4.4, -30], [3.9, -7], [-3.7, -7]], doc(c, -30, -7, toi(DA[1], .12), DA[1], DA[1]), 1.6); D(c, [[-4.2, -17], [4.2, -17], [3.9, -7], [-3.7, -7]], '#fff', 1.4); D(c, [[-4.1, -14.6], [4.1, -14.6]], null, 1.7, K.c, 1); }
  else { D(c, [[-6, -30], [6, -30], [5.4, -7], [-5.4, -7]], doc(c, -30, -7, toi(K.b, .3), K.b, toi(K.b, .22)), 1.7); D(c, [[-1, -15], [3, -14]], null, 1, toi(K.b, .45), 1); }
  D(c, [[-5.6, -10.4], [5.2, -10.4], [5.4, -6, 10.4, -5.4], [13, .8, 8.6, 1], [-4.8, 1], [-7, -2, -5.6, -10.4]], doc(c, -11, 1, sg(u, .4), u, toi(u, .3))); D(c, [[-5.8, -10], [5.4, -10]], null, 4.6, vien(u), 1); D(c, [[-5.8, -10], [5.4, -10]], null, 2.8, sg(u, .75), 1); D(c, [[-4.8, .5], [9.4, .5]], null, 1.8, toi(u, .55), 1); bongHut(c, 7, -3.4, 2.4, 1.1, .3); };
const tay = (c, K) => { E(c, 0, 0, 4.8, 4.4, cau(c, 0, 0, 5, DA[1], .5, .15)); D(c, [[1.4, -2.6], [2.4, 0, 1.2, 2.6]], null, .9, '#c87a66', 1); };
function than(c, K, id) { const B = BE[id], vang = '#ffcf3a';
  if (B.ao === 1) { D(c, [[-11, -18], [-20, -8, -20.5, -5.5], [-15, -1.6, -10, -4.6], [-5, -.6, 0, -4], [5, -.6, 10, -4.6], [15, -1.8, 20, -6], [18, -10, 11, -18]], '#fff'); c.beginPath(); c.moveTo(-10, -20); c.quadraticCurveTo(-19, -10, -19, -7.6); c.quadraticCurveTo(-14, -4, -9.6, -7); c.quadraticCurveTo(-5, -3.4, 0, -6.6); c.quadraticCurveTo(5, -3.4, 9.6, -7); c.quadraticCurveTo(14, -4.4, 18.6, -8); c.quadraticCurveTo(17, -12, 10, -20); c.closePath(); c.fillStyle = doc(c, -20, -4, sg(K.a, .2), K.a, toi(K.a, .16)); c.fill(); c.save(); c.clip(); vai(c, K, -20, -22, 20, -2); if (id === 'ong') { c.fillStyle = K.b; c.fillRect(-20, -13, 40, 3.6); } c.restore(); st(c, null, 1.7, vien(K.a)); for (const x of [-6, 2, 8]) D(c, [[x * .7, -18], [x * 1.3, -8]], null, 1, toi(K.a, .35), 1); }
  const thanP = () => { c.beginPath(); c.moveTo(-8, -32.5); c.quadraticCurveTo(-13.4, -30, -13, -22); if (B.ao === 1) { c.lineTo(-10.6, -17); c.quadraticCurveTo(0, -14.6, 10.6, -17); } else { c.quadraticCurveTo(-13.6, -13, -14.6, -9.4); c.quadraticCurveTo(-7, -6.6, 0, -8); c.quadraticCurveTo(8, -6.6, 14.4, -9.4); } c.lineTo(12.6, -22); c.quadraticCurveTo(13, -30, 8, -32.5); c.closePath(); };
  thanP(); c.fillStyle = doc(c, -32, -8, sg(K.a, .22), K.a, toi(K.a, .22)); c.fill(); c.save(); c.clip(); vai(c, K, -16, -34, 16, -6);
  if (B.ao === 0) { D(c, [[1, -34], [3, -20, 1.6, -5], [9.4, -5], [11.6, -20, 9, -34]], doc(c, -32, -8, sg(K.b, .3), K.b), 1.4); D(c, [[1.4, -28], [9.8, -28]], null, 1, toi(K.b, .3), 1); }
  if (B.ao === 1) { D(c, [[0, -34], [5, -25], [11, -34]], '#fff', 1.3); c.fillStyle = K.c; TIM(c, 5, -23.6, 2.7); }
  if (B.ao === 2) { D(c, [[-12, -30], [5, -34, 14, -29], [14, -19, 4.5, -15.6], [-7, -17, -12, -30]], doc(c, -32, -15, '#fff', sg(K.b, .1), toi(K.b, .2)), 1.6); D(c, [[4.6, -31], [4.6, -16]], null, 1.2, toi(K.b, .4), 1); E(c, 4.6, -24, 3.4, 3.4, K.c, 1.4); E(c, 3.6, -25, 1, .8, '#fff', 0); }
  c.restore(); thanP(); st(c, null, 1.8, vien(K.a));
  if (B.ao !== 1) { D(c, [[-13.6, -13.6], [0, -10.6, 13.6, -13.6]], null, 5.6, VIEN, 1); D(c, [[-13.6, -13.6], [0, -10.6, 13.6, -13.6]], null, 2.9, '#8a5230', 1); D(c, [[2, -15.4], [8.4, -15.8], [8.6, -9.6], [2.2, -9.2]], vang, 1.5); } else { D(c, [[-10.8, -17.6], [0, -14.8, 10.8, -17.6]], null, 5, VIEN, 1); D(c, [[-10.8, -17.6], [0, -14.8, 10.8, -17.6]], null, 2.6, K.c, 1); }
  if (id === 'kem' || id === 'santa') for (let i = 0; i < 6; i++) E(c, -10 + i * 4.3, -31 + Math.sin(i / 5 * PI) * 2.4, 3.5, 3.2, '#fff', 1.2); else if (id === 'sat' || id === 'trau' || id === 'cua') D(c, [[-10, -34], [0, -29, 12, -34], [12, -28], [1, -23.6, -10.6, -28]], doc(c, -34, -24, sg(K.c, .25), K.c)); else if (id === 'lau') { D(c, [[-9, -34], [-1, -29], [-6, -24], [-13, -30]], '#ffcf4a', 1.5); D(c, [[11, -34], [8, -28.6], [12, -25], [14, -31]], '#ffcf4a', 1.5); } }

// ---------- súng cầm tay: gốc ở tay cầm, nòng quay phải ----------
function sung(c, K, id) { const G = (y0, y1, k) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, sg(k, .65)); g.addColorStop(.35, k); g.addColorStop(1, toi(k, .38)); return g; }, B = (x, y, w, h, r, k, l = 2.2) => { c.beginPath(); c.roundRect(x, y, w, h, r); st(c, G(y, y + h, k), l); }, kieu = { oc: 0, voi: 0, santa: 0, trau: 0, xich: 1, lau: 1, cua: 1, sat: 1, den: 2, koi: 2, kem: 2, ong: 2 }[id], m = K.c === K.a ? K.g : K.c;
  D(c, [[-4, 3], [3, 3], [1, 12], [-6, 11]], G(3, 12, '#a8683a'), 2);
  if (kieu === 0) { E(c, -8, -2, 9, 9.5, G(-11, 8, m)); B(-8, -10, 32, 17, 5, m); B(2, -11.5, 5, 20, 2, '#ffd84a', 1.8); B(20, -13, 9, 23, 4, '#ffd84a'); E(c, 28.6, -1.5, 2.6, 8, '#5a2440', 1.4); }
  else if (kieu === 1) { D(c, [[-20, -9], [-12, -5], [-12, 4], [-20, 8]], G(-9, 8, '#ffd84a'), 2); B(-13, -7, 40, 13, 6, m); B(-3, -13, 11, 7, 2.5, '#ffd84a', 1.8); B(12, -8.5, 5, 16, 2, '#fff', 1.8); D(c, [[25, -9.5], [36, -11.5], [36, 10.5], [25, 8.5]], G(-11, 10, '#ffd84a'), 2.2); E(c, 35.6, -.5, 2.4, 9, '#5a2440', 1.4); }
  else { E(c, -5, -3, 11, 10, G(-13, 7, m)); E(c, -5, -3, 5.4, 5.4, G(-9, 3, K.g === m ? '#ffffff' : K.g), 1.8); B(4, -7, 19, 10, 4, '#fff'); for (const x of [9, 15]) B(x, -8, 3, 12, 1.4, m, 1.5); E(c, 27, -2, 7.6, 7.6, cau(c, 27, -2, 8, K.g, .7, .15)); E(c, 30, -2, 3.2, 4.4, '#ffffffcc', 0); }
  c.globalAlpha = .6; c.beginPath(); c.roundRect(-6, -7.5, 24, 2.4, 1.2); c.fillStyle = '#fff'; c.fill(); c.globalAlpha = 1; }

const kho = khoTam(); let S = 4; // độ nét của mảnh, chọn theo cỡ thật trên màn hình
export const netCho = z => { z *= 1.5; return z <= 1.5 ? 1.5 : z <= 2 ? 2 : z <= 3 ? 3 : z <= 4 ? 4 : z <= 6 ? 6 : 8; }, net = c => { const m = c.getTransform(); return netCho(Math.hypot(m.a, m.b)); };
let LOP = 0; const P = 2.2, R = 1.1, DAM = '#26091d'; // LOP = 1: đang vẽ lượt viền đậm bao quanh cả người
/** Ảnh vẽ sẵn của một mảnh, cắt vừa khít */
const manh = (id, sk, ten, x, y, w, h, f) => { const k = id + sk + ten, co = kho(k + (LOP ? '~@' : '@') + S); if (co) return co; const ve = c => f(c, mau(id, sk), id), [X, Y, A, B] = doHop(k, x, y, w, h, ve), p = LOP ? P : 0;
  const m = kho(k + (LOP ? '~@' : '@') + S, (A + p * 2) * S, (B + p * 2) * S, c => { const v = q => { q.scale(S, S); q.translate(p - X, p - Y); ve(q); }; LOP ? bongVien(c, (A + p * 2) * S, (B + p * 2) * S, S, R, DAM, v) : v(c); }); m.o = [X - p, Y - p, m.w / S, m.h / S]; return m; };
const dan = (c, m) => danTam(c, m, ...m.o);
/** Mũ kín thì ép tóc và cất đồ cài tóc. Số là độ cao đặt mũ */
const KIN = { noel: -20, la: -19, vuong: -23, cong: -18, phu: -19, tiec: -24, meo: -22, quy: -21 }, HO = { halo: -34, nghe: -17, ninja: -17, wifi: -28 };
const canhTay = (c, x, y, u, v, k) => { const vi = LOP ? DAM : vien(k); const mx = (x + u) / 2 - 3, my = Math.max(y, v) + 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, u, v); c.lineCap = 'round'; c.lineWidth = LOP ? 9.8 + R * 2 : 9.8; c.strokeStyle = vi; c.stroke(); if (LOP) return; c.lineWidth = 6.8; c.strokeStyle = k; c.stroke(); };

/** Thân được nâng lên một đoạn N cho thấy rõ chân */
const N = 13;
/** Vẽ một bé, gốc toạ độ ở giữa chân, mặt quay phải. o: {t,a(rad),seed,look,hurt,charge,dead,roll,recoil,vk vũ khí đang cầm,cap cấp cường hoá} */
export function drawChar(c, id, o) { S = o?.net || net(c); if (c.globalAlpha > .98 && !o?.mo) { LOP = 1; try { ve(c, id, o); } finally { LOP = 0; } } ve(c, id, o); }
/** Vẽ sẵn các mảnh của một bé vào bộ nhớ, để lúc đánh không bị khựng */
export const SO_DANG = 5;
export function chuanBi(id, o, S1, i) { const v = document.createElement('canvas'); v.width = v.height = 4; const c = v.getContext('2d'); drawChar(c, id, { ...o, net: S1, ...[{ t: 1 }, { t: 1, hurt: 1 }, { t: 1, charge: .5 }, { t: 1, dead: 1 }, { t: .02, seed: 0 }][i] }); }
const TINH = new Set(['noel', 'la', 'vuong', 'meo', 'quy', 'cong', 'tiec', 'phu']);
function ve(c, id, o) {
  o = { t: 0, a: .7, seed: 0, look: [], roll: 0, recoil: 0, charge: 0, ...o }; const [sk = 'goc', mu = 'khong', hq = 'khong', , kt = 'goc', mt = 'goc', ki = 'khong', cn = 'khong'] = o.look || [], B = { ...BE[id], ...(kt !== 'goc' && { kt }), ...(mt !== 'goc' && { toc: NHUOM[mt][1] }) }, song = !o.dead, t = o.t + o.seed * 1.3, K = mau(id, sk), buoc = o.roll * .16, di = Math.min(1, Math.abs(Math.sin(buoc)) * 2), tho = song ? Math.sin(t * 2.6) : 0, nhun = tho * .8 - Math.abs(Math.sin(buoc)) * 3 * di, xep = mu in KIN || id === 'voi' || id === 'santa';
  const tk = B.kt + B.toc, dau = (ten, f) => manh(id, sk, ten + tk, -56, -62, 112, 120, (q, K) => f(q, K, B));
  c.save(); if (B.bay && song) { if (!LOP) { c.globalAlpha *= .22; E(c, 0, 0, 17, 3.6, '#2a1024', 0); c.globalAlpha /= .22; } c.translate(0, -6 + Math.sin(t * 3) * 2.2); } if (!song) { c.translate(0, 2); c.rotate(-.12); }
  if (song && !LOP) { const g = c.globalAlpha; if (o.gon) c.globalAlpha = g * .5; hao2(c, hq, t, false, 95); c.globalAlpha = g; }
  if (VE_CANH[cn]) for (const s of [1, -1]) { c.save(); c.translate(s < 0 ? -10 : 10, -27 - N + nhun * .5); const v = song ? Math.sin(t * 3.4) : -1; c.rotate(s * (v * .1 + (s > 0 ? .16 : 0))); const z = (s < 0 ? 1.28 : 1.1) * ({ la: 1.12, bang: 1.12, may: 1.2, ga: 1.25 }[cn] || 1) * (o.gon ? .8 : 1); c.scale(s * z * (.92 + v * .08), z); dan(c, manh('', '', 'canh' + cn, -6, -50, 66, 82, VE_CANH[cn])); c.restore(); }
  else if (B.bay && !LOP) for (const s of [0, 1]) { c.save(); c.translate(-8, -27 - N); c.rotate(-2.4 - s * .55 + (song ? Math.sin(t * 40 + s) * .28 : .5)); c.globalAlpha *= .8; E(c, 15, 0, 16 - s * 3, 7.4, '#e4f8ff', 1.5); E(c, 17, -1.6, 9, 2.6, '#ffffffaa', 0); c.restore(); }
  const uon = song ? -(o.a - .7) * .1 : .2, vaoDau = f => { c.save(); c.translate(1, -48 - N + nhun + (song ? 0 : 3)); c.translate(0, 17); c.rotate(uon); { const z = (o.gon ? 1.08 : .95) * (o.dau || 1); c.scale(z, z); } c.translate(0, -17); f(); c.restore(); };
  c.save(); c.translate(0, nhun * .5 - N); c.rotate(song ? Math.sin(t * 2.1) * .04 : 0); dan(c, manh(id, sk, 'lung', -46, -46, 60, 52, LUNG[id])); c.restore();
  vaoDau(() => { c.rotate(song ? Math.sin(t * 2.2 - .8) * .03 : .06); dan(c, dau('sau', tocSau)); });
  for (const [x, s] of [[-7, 0], [5, PI]]) { const g = Math.sin(buoc + s); c.save(); c.translate(x + g * 5 * di, -1 - Math.max(0, Math.cos(buoc + s)) * 5 * di); c.rotate(-g * .3 * di); dan(c, manh(id, sk, 'chan', -9, -32, 24, 36, chan)); c.restore(); }
  /* tay và súng: tay sau, thân, đầu, súng, tay trước */
  const goc = song ? o.a : -.5, lui = -o.recoil * 8 - o.charge * 4, tx = 14, ty = -19.5 - N + nhun * .6, cs = Math.cos(goc), sn = Math.sin(goc), ban = (x, y) => [tx + (x + lui) * cs + y * sn, ty - (x + lui) * sn + y * cs], ao = B.nu ? sg(K.a, .25) : toi(K.a, .06);
  const nem = laNem(o.vk), [hx1, hy1, hx2, hy2] = nem ? [27, 7, 11, 8] : [13, 6, -3, 7]; if (o.cap > 2 && o.vk && song && !LOP && !o.gon) { c.save(); c.translate(tx, ty); c.rotate(-goc); quangCam(c, o.vk, t, o.cap); c.restore(); } canhTay(c, 8, -27 - N + nhun * .5, ...ban(hx1, hy1), toi(ao, .2));
  c.save(); c.translate(0, nhun * .5 - N); c.scale(1 + tho * .012, 1 - tho * .014); dan(c, manh(id, sk, 'than', -23, -38, 46, 42, than)); c.restore();
  vaoDau(() => { dan(c, manh('', '', 'da', -24, -24, 48, 46, matDa)); const k = o.dead ? 'x' : o.hurt ? 'd' : o.charge > .05 ? 'c' : (t + o.seed) % 3.7 < .13 ? 'n' : 'w'; if (!LOP && (B.nu || k !== 'c')) dan(c, manh(id, 'm' + B.toc, k, -14, -14, 36, 34, q => mat(q, B, k)));
    dan(c, dau(xep ? 'toc2' : 'toc', (q, k, i) => tocTruoc(q, k, i, xep))); if (VE_KINH[ki]) dan(c, manh('', '', 'kinh' + ki, -24, -14, 48, 38, VE_KINH[ki])); if (!LOP && !B.nu && k === 'c') dan(c, manh(id, 'm' + B.toc, k, -14, -14, 36, 34, q => mat(q, B, k)));
    if (!(mu in KIN)) dan(c, dau('cai', (q, k, B) => CAI[id](q, k, B))); if (VE_MU[mu] && (!LOP || TINH.has(mu))) { c.save(); c.translate(0, KIN[mu] ?? HO[mu]); c.scale(1.42, 1.36); c.rotate(-.05); if (TINH.has(mu)) dan(c, manh('', '', 'mu' + mu, -40, -42, 84, 60, VE_MU[mu])); else VE_MU[mu](c, t); c.restore(); } });
  c.save(); c.translate(tx, ty); c.rotate(-goc); c.translate(lui, 0); if (o.charge && song) c.translate(Math.sin(t * 70) * .8 * o.charge, Math.cos(t * 61) * .8 * o.charge); if (o.vk) { c.save(); { const z = o.gon ? .84 : .94; c.scale(z, z); } veCam(c, o.vk, t, o.gon ? 0 : o.cap, S, LOP ? DAM : ''); c.restore(); } else { c.save(); c.scale(1.08, 1.08); dan(c, manh(id, sk, 'sung', -24, -18, 64, 36, sung)); c.restore(); } c.save(); c.translate(hx1, hy1); dan(c, manh(id, sk, 'tay', -7, -7, 14, 14, tay)); c.restore();
  if (o.charge && song && !LOP) { const u = o.charge; hat(c, 48, -1, 18 + 34 * u + Math.sin(t * 40) * 4, K.g, .7); hat(c, 48, -1, 8 + 9 * u, '#ffffff', .8); for (let i = 0; i < 6; i++) { const q = (t * 2.3 + i / 6) % 1, a = i * 1.7 + 1; hat(c, 44 + Math.cos(a) * (1 - q) * 40, Math.sin(a) * (1 - q) * 40, 9 * q + 3, K.g, q); } } c.restore();
  { const [x, y] = ban(hx2, hy2); canhTay(c, -8, -27 - N + nhun * .5, x, y, ao); c.save(); c.translate(x, y); c.rotate(-goc); dan(c, manh(id, sk, 'tay', -7, -7, 14, 14, tay)); c.restore(); }
  if (LOP) return void c.restore();
  if (o.hurt && song) { c.globalCompositeOperation = 'lighter'; c.globalAlpha *= .4; vaoDau(() => dan(c, manh('', '', 'da', -24, -24, 48, 46, matDa))); c.globalAlpha /= .4; c.globalCompositeOperation = 'source-over'; }
  if (!song) for (let i = 0; i < 3; i++) { const a = t * 2.4 + i * TAU / 3; c.fillStyle = '#ffd84a'; c.save(); c.translate(-4 + Math.cos(a) * 24, -90 + Math.sin(a) * 6); SAO(c, 0, 0, 5.5); c.lineWidth = 1.6; c.strokeStyle = VIEN; c.stroke(); c.restore(); }
  if (song && sk === 'lua') for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; hat(c, -20 + i * 14 + Math.sin(t * 3 + i) * 4, -20 - q * 64, 9 * (1 - q) + 2, '#ff8a2a', 1 - q); }
  if (song && sk === 'bang') for (let i = 0; i < 3; i++) { const q = (t * .9 + i * .37) % 1, s = Math.sin(q * PI) * 14; hat(c, [-22, 18, 2][i], [-54, -36, -76][i], s, '#dffaff', .9); }
  if (song && !o.gon) hao2(c, hq, t, true, 95); c.restore();
}
/** Chiều cao, để đặt tên và thanh máu */
export const cao = id => BE[id].cao + 10;
