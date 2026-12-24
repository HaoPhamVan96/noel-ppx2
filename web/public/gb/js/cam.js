// Vũ khí cầm trên tay. Đồ ném thì cầm đúng món đó, súng thì mỗi loại một dáng riêng, đạn ló ra ở đầu nòng.
import { giu } from './mathinh.js';
import { GUNS, GUN_IDS, CAM_DO } from '../chung/data.js'; import { drawTinh } from './art.js'; import { hat } from './ro.js'; import { khoTam, danTam, bongVien } from './tam.js';
const TAU = Math.PI * 2;
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), tr = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const sg = (k, t = .5) => tr(k, '#ffffff', t), toi = (k, t = .35) => tr(k, '#3a1440', t), vien = k => tr(k, '#38102c', .74);
const G = (c, y0, y1, k) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, sg(k, .7)); g.addColorStop(.3, sg(k, .12)); g.addColorStop(.62, k); g.addColorStop(1, toi(k, .42)); return g; };
const to = (c, k, y0, y1, w = 1.8) => { c.fillStyle = G(c, y0, y1, k); c.fill(); c.lineWidth = w; c.lineJoin = 'round'; c.strokeStyle = vien(k); c.stroke(); };
const H = (c, x, y, w, h, r, k, l) => { c.beginPath(); c.roundRect(x, y, w, h, r); to(c, k, y, y + h, l); }, O = (c, x, y, a, b, k, l) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); to(c, k, y - b, y + b, l); }, P = (c, p, k, l) => { c.beginPath(); p.forEach((q, i) => q.length === 2 ? c[i ? 'lineTo' : 'moveTo'](...q) : c.quadraticCurveTo(...q)); c.closePath(); const Y = p.map(q => q.at(-1)); to(c, k, Math.min(...Y), Math.max(...Y), l); };
const VANG = '#ffcf3a', BAC = '#dfe8f6', GO = '#b8743c', DEN = '#55506e', bong = (c, x, y, w) => { c.globalAlpha = .75; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x, y, w, 2.2, 1.1); c.fill(); c.globalAlpha = 1; };
const tayCam = c => P(c, [[-5, 4], [4, 4], [2, 14], [-6, 13]], GO);
const DANG = {
  'Thẳng': (c, k) => { P(c, [[-24, -4], [-10, -6], [-10, 5], [-22, 12]], GO); tayCam(c); H(c, -12, -7, 30, 12, 4, k); H(c, 16, -4.5, 26, 6.5, 3, BAC); H(c, 38, -6.5, 7, 10.5, 2.5, VANG); H(c, -6, -15, 20, 7, 3.4, DEN); O(c, 13.5, -11.5, 2.4, 3.6, '#7fe0ff', 1.3); bong(c, -8, -4.6, 22); },
  'Xuyên': (c, k) => { O(c, -10, -1, 9, 10, k); tayCam(c); H(c, -10, -10, 28, 18, 6, k); for (const x of [-3, 5]) H(c, x, -11.5, 4.5, 21, 2, VANG, 1.4); P(c, [[17, -12], [26, -9], [26, 7], [17, 10]], BAC); bong(c, -7, -7, 20); },
  'Nổ': (c, k) => { O(c, -8, -2, 11, 12, k); tayCam(c); P(c, [[-6, -12], [24, -14], [24, 11], [-6, 8]], k); H(c, 21, -17, 9, 31, 4.5, VANG); O(c, 29.5, -1.5, 3, 11, '#5a2440', 1.3); H(c, 3, -13.6, 5, 24, 2, BAC, 1.4); bong(c, -4, -9.5, 20); },
  'Nảy': (c, k) => { tayCam(c); O(c, -2, -17, 9, 9, '#8fe6ff'); for (const [x, y, q] of [[-5, -16, '#ff6a8a'], [1, -19, '#ffd23a'], [2, -13.5, '#7bdc4a']]) O(c, x, y, 2.9, 2.9, q, 1); H(c, -13, -8, 34, 15, 7, k); H(c, 18, -11, 8, 21, 4, VANG); c.strokeStyle = vien('#dfe8f6'); c.lineWidth = 2; for (const x of [-6, -1, 4, 9]) { c.beginPath(); c.moveTo(x, -7); c.lineTo(x + 3, 6); c.stroke(); } bong(c, -8, -5.4, 22); },
  'Chùm': (c, k) => { O(c, -9, -1, 10, 11, k); tayCam(c); for (const y of [-11, -6, -1, 4]) H(c, 6, y, 30, 5.4, 2.4, y % 2 ? BAC : '#c4d0e6', 1.5); H(c, -4, -13, 14, 24, 5, k); H(c, 24, -13, 5, 24, 2, VANG, 1.5); O(c, -9, -1, 4.4, 4.8, VANG, 1.4); bong(c, -1, -10, 8); },
  'Tự lái': (c, k) => { P(c, [[-28, -14], [-18, -8], [-18, 6], [-28, 11]], VANG); tayCam(c); H(c, -21, -10, 48, 18, 8, k); H(c, 22, -13, 8, 24, 4, BAC); H(c, -4, -18, 11, 9, 3, DEN); O(c, 3, -13.5, 2.6, 2.6, '#ff5a6e', 1.2); for (const x of [-12, 14]) H(c, x, -10.6, 4, 19, 1.8, BAC, 1.3); bong(c, -14, -7, 30); },
  'Khống chế': (c, k) => { tayCam(c); O(c, -8, -2, 11, 11, k); O(c, -8, -2, 5.4, 5.4, '#c8fbff', 1.4); H(c, 1, -6, 20, 10, 4, BAC); for (const [x, r] of [[6, 9], [12, 8], [18, 7]]) O(c, x, -1, 2.3, r, k, 1.4); P(c, [[20, -13], [29, -9, 30, -1], [29, 7, 20, 11], [24, -1, 20, -13]], VANG); O(c, 27, -1, 4, 4, '#aef6ff', 1.3); },
  'Hỗ trợ': (c, k) => { O(c, -9, -1, 9, 10, '#ffffff'); tayCam(c); H(c, -10, -10, 34, 18, 7, '#ffffff'); H(c, 20, -12, 8, 22, 4, k); c.fillStyle = '#f0405e'; c.beginPath(); c.roundRect(1.5, -7, 4.5, 12, 1.4); c.roundRect(-2.2, -3.4, 12, 4.8, 1.4); c.fill(); },
};
const MAUS = ['#f0506a', '#3a9cf0', '#ff9a3a', '#7a6af0', '#3ec48a', '#f07ab8', '#36c4dc', '#9ad04a'];
/** Đồ to nhỏ khác nhau nên chỉnh cho vừa tay */
const CO = { gach: 1.9, dep: 1.8, noi: 1.5, tivi: 1.4, ro: 1.5, ga: 1.5, phim: 1.55, tra: 1.6, mam: 1.6, bua: 1.6, quat: 1.45, bon: 1.35, riu: 1.8, cung: 1.75, na: 2.1, dba: 1.6, luu: 1.9, chao: 1.75, tu: 1.55, thuoc: 1.8, phi: 1.9, bmr: 1.8, cvong: 1.65, sam: 1.65, tui: 1.55, mic: 1.6, ak: 1.55, thut: 1.6, riuda: 1.6, thuong: 1.4, guom: 1.5, nothan: 1.6, tre: 1.45, nathan: 1.75, phung: 1.45, longt: 1.4, hai: 1.55, holo: 1.75, traub: 1.6, riuma: 1.55 };
const GOC = { riu: .05, bua: .02, dep: 0, chao: 0 };
const kho = khoTam(), ve = (c, vk, S) => { c.scale(S, S); c.translate(40, 44); const g = GUNS[vk];
  if (CAM_DO.has(g.loai)) { c.save(); c.translate(27, 1); c.scale((CO[vk] || 1.6) * .7, (CO[vk] || 1.6) * .7); drawTinh(c, vk, GOC[vk] ?? .02); c.restore(); }
  else { c.save(); c.translate(g.loai === 'Thẳng' ? 45 : 31, g.loai === 'Thẳng' ? -1 : -1.5); c.scale(.92, .92); drawTinh(c, vk, GOC[vk] ?? .02); c.restore(); DANG[g.loai](c, MAUS[GUN_IDS.indexOf(vk) % 8]); }
}, anh = (vk, S, vien) => kho(vk + (vien ? '~' : '') + '@' + S, 100 * S, 80 * S, c => vien ? bongVien(c, 100 * S, 80 * S, S, 1.5, vien, q => ve(q, vk, S)) : ve(c, vk, S));
export const laNem = vk => CAM_DO.has(GUNS[vk]?.loai);
/** Màu hào quang theo cấp cường hoá */
export const mauRen = n => n >= 12 ? '#ffc83a' : n >= 9 ? '#c06aff' : n >= 6 ? '#4ab8ff' : n >= 3 ? '#6ae07a' : '';
/** Quầng sáng cường hoá, vẽ sau lưng nhân vật để không che mặt */
export function quangCam(c, vk, t, n) { const k = mauRen(n); if (!k) return; const nem = laNem(vk), x = nem ? 24 : 18, p = .8 + Math.sin(t * 4) * .2; hat(c, x + 4, -1, n >= 12 ? 62 : n >= 6 ? 50 : 40, k, p * (n >= 6 ? .6 : .4)); if (n >= 9) hat(c, x + 6, -1, 34, k, p * .7); }
/** Vẽ vũ khí vk, gốc ở tay cầm, nòng quay phải. n là cấp cường hoá */
export function veCam(c, vk, t, n = 0, S = 0, vien = '') { if (!S) { const m = c.getTransform(), z = Math.hypot(m.a, m.b) * 1.35; S = z <= 1.5 ? 1.5 : z <= 2 ? 2 : z <= 3 ? 3 : z <= 4 ? 4 : 6; } danTam(c, anh(vk, Math.min(6, S), vien), -40, -44, 100, 80); if (vien) return; const k = mauRen(n);
  if (n >= 6) for (let i = 0; i < (n >= 12 ? 5 : n >= 9 ? 3 : 1); i++) { const q = (t * .9 + i / 5) % 1, a = i * 2.4; hat(c, 24 + Math.cos(a) * 20, 6 - q * 30 + Math.sin(a) * 6, 15 * Math.sin(q * Math.PI), i % 2 ? '#ffffff' : k, 1); } }
/** Ảnh vũ khí cầm tay để đặt lên trang */
export function anhCam(vk, size = 60, n = 0) { const v = document.createElement('canvas'); v.width = v.height = size * 2; v.style.width = v.style.height = size + 'px'; return giu(v, c => { const s = size * 2 / (laNem(vk) ? 72 : 84); c.translate(size, size); c.scale(s, s); c.rotate(-.28); c.translate(laNem(vk) ? -24 : -12, laNem(vk) ? 3 : 1); quangCam(c, vk, 1.1, n); veCam(c, vk, 1.1, n); }); }
