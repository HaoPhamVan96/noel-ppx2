// Đồ diện của các bé: skin, mũ, hào quang, vệt đạn
import { khiMat } from './mathinh.js';
const TAU = Math.PI * 2, S = 4, INK = '#4a2436';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const sang = (k, t) => mix(k, '#ffffff', t), toi = (k, t) => mix(k, '#06071a', t);

/** a giáp chính, b giáp phụ, c điểm nhấn, f khung, g ánh neon */
export const SKINS = {
  goc:   { name: 'Nguyên Bản' },
  neon:  { name: 'Hồng Cánh Sen', a: '#e8317f', b: '#3a2a7a', c: '#ffd34a', f: '#1c1a3a', g: '#3df2ff', h: 'mach' },
  bong:  { name: 'Bóng Đêm', a: '#2d3144', b: '#171a28', c: '#7b5cff', f: '#0f111c', g: '#6dff5a', h: 'soc' },
  vang:  { name: 'Hoàng Kim', a: '#f3b72e', b: '#7a3b12', c: '#fff1b8', f: '#3a1f10', g: '#ff5a3d', h: 'hoa' },
  noel:  { name: 'Đêm Noel', a: '#d8233a', b: '#f2f5fb', c: '#1f9a5b', f: '#3a1420', g: '#ffe27a', h: 'keo' },
  bang:  { name: 'Pha Lê', a: '#c9efff', b: '#5b9fe0', c: '#ffffff', f: '#26406e', g: '#7df9ff', h: 'manh' },
  lua:   { name: 'Lửa Hồng', a: '#4a2a34', b: '#24141f', c: '#ff8a1f', f: '#160c14', g: '#ff4a1a', h: 'nut' },
  linh:  { name: 'Rằn Ri', a: '#7d8a5a', b: '#4a4f3a', c: '#ff9b2e', f: '#23261c', g: '#ffd84a', h: 'ran' },
  hacker:{ name: 'Xanh Đen Chấm Bi', a: '#10231c', b: '#0a1512', c: '#29ff8a', f: '#060d0b', g: '#29ff8a', h: 'mach' },
  tong:  { name: 'Tổ Ong', a: '#ffb81f', b: '#23242e', c: '#ffffff', f: '#15161e', g: '#ffd84a', h: 'luoi' },
  cuc:   { name: 'Cực Quang', a: '#3c5bff', b: '#8a3cff', c: '#3dffc8', f: '#17184a', g: '#5affd0', h: 'soc' },
  kem:   { name: 'Kẹo Ngọt', a: '#ffb3d9', b: '#a8e6ff', c: '#fff2a8', f: '#6a5a9a', g: '#ff7ac4', h: 'sao' },
  ri:    { name: 'Nâu Bánh Quy', a: '#a8623a', b: '#6b6f78', c: '#d8c49a', f: '#33292a', g: '#ff9a3d', h: 'ri' },
  dua:   { name: 'Xe Đua', a: '#f5f7fa', b: '#e02b2b', c: '#1b1e28', f: '#23262f', g: '#ff3b3b', h: 'caro' },
  bien:  { name: 'Đáy Biển', a: '#0f6f8f', b: '#0b3558', c: '#ff8a5c', f: '#082238', g: '#4dfff0', h: 'luoi' },
  ma:    { name: 'Bóng Ma', a: '#d9dcf2', b: '#9aa0cc', c: '#6a5cff', f: '#3b3d66', g: '#b48cff', h: 'manh' },
  mau:   { name: 'Đỏ Rượu', a: '#8f1026', b: '#1d0f1a', c: '#ffcf5a', f: '#14080f', g: '#ff2e4d', h: 'nut' },
  ngan:  { name: 'Ngân Hà', a: '#2a1f6b', b: '#151038', c: '#ff8ae2', f: '#0c0a24', g: '#8ad4ff', h: 'sao' },
  la:    { name: 'Lá Non', a: '#3f9e4a', b: '#1d4a3a', c: '#ffe04a', f: '#12291f', g: '#b8ff3d', h: 'mach' },
  crom:  { name: 'Ngọc Trai', a: '#cfd6e6', b: '#8b94ad', c: '#ff4fa0', f: '#3d4358', g: '#ff4fa0', h: 'hoa' },
};
export const MU = { khong: 'Không', noel: 'Nón Noel', la: 'Nón Lá', vuong: 'Vương Miện', halo: 'Vòng Thiên Sứ', meo: 'Tai Mèo', quy: 'Sừng Quỷ', nghe: 'Tai Nghe Neon', cong: 'Mũ Công Trường', ninja: 'Băng Đô', tiec: 'Nón Sinh Nhật', phu: 'Mũ Phù Thuỷ', wifi: 'Bắt Wifi' };
export const HAO = { khong: 'Không', lua: 'Lửa', set: 'Tia Sét', tuyet: 'Tuyết Bay', sao: 'Bụi Sao', matran: 'Ma Trận', tim: 'Trái Tim', vong: 'Vòng Neon', canh: 'Cánh Ánh Sáng', khoi: 'Khói Tím', cauvong: 'Cầu Vồng' };
export const VET = { khong: ['Theo Súng'], xanh: ['Xanh Điện', '#3df2ff'], hong: ['Hồng', '#ff4fc0'], luc: ['Lục Độc', '#6dff5a'], vang: ['Vàng', '#ffd84a'], tim: ['Tím', '#9a5cff'], do: ['Đỏ', '#ff3b3b'], trang: ['Trắng', '#ffffff'], cauvong: ['Cầu Vồng', 0] };
export const TOC = { goc: 'Theo Nhân Vật', nhon: 'Dựng Nhọn', roi: 'Rối Bù', bui: 'Bồng Bềnh', bun: 'Ngắn Gọn', cot: 'Cột Đuôi Ngựa', duoi: 'Hai Đuôi', dai: 'Dài Thướt Tha', bim: 'Thắt Bím', xoan: 'Xoăn Tít' };
export const NHUOM = { goc: ['Màu Gốc'], den: ['Đen', '#3a3448'], nau: ['Nâu', '#8a5230'], vang: ['Vàng', '#ffcf4a'], bach: ['Bạch Kim', '#e4e8f4'], do: ['Đỏ', '#f0402e'], cam: ['Cam', '#ff9038'], hong: ['Hồng', '#ff8ac4'], tim: ['Tím', '#a87af0'], xanh: ['Xanh Dương', '#3f8ae8'], ngoc: ['Xanh Ngọc', '#37c8c8'], luc: ['Xanh Lá', '#6fc04a'] };
export const KINH = { khong: 'Không', tron: 'Kính Cận', den: 'Kính Râm', tim: 'Kính Trái Tim', mung: 'Kính Ngôi Sao', ba: 'Kính 3D', phi: 'Kính Phi Công', haitac: 'Bịt Mắt Hải Tặc', khau: 'Khẩu Trang' };
export const CANH = { khong: 'Không', thien: 'Cánh Thiên Thần', vang: 'Cánh Vàng', den: 'Cánh Quạ', doi: 'Cánh Dơi', rong: 'Cánh Rồng', buom: 'Cánh Bướm', la: 'Cánh Lá', bang: 'Cánh Băng', may: 'Cánh Máy', ga: 'Cánh Gà Con' };
const pk = o => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
/** Bộ dạng: [skin, mũ, hào quang, vệt đạn, kiểu tóc, màu tóc, kính, cánh] */
const LOAI = [SKINS, MU, HAO, VET, TOC, NHUOM, KINH, CANH], THUA = [.35, .4, .5, 0, .45, .45, .55, .35], GOC_L = ['goc', 'khong', 'khong', 'khong', 'goc', 'goc', 'khong', 'khong'];
export const boNgauNhien = () => LOAI.map((o, i) => Math.random() < THUA[i] ? GOC_L[i] : pk(o));
export const okLook = l => Array.isArray(l) && l.length === 8 && LOAI.every((o, i) => typeof l[i] === 'string' && Object.hasOwn(o, l[i]));
/** Bộ dạng lưu từ bản cũ chỉ có 4 món, thêm cho đủ */
export const duLook = l => Array.isArray(l) ? [...l, ...GOC_L.slice(l.length)] : l;
export const SKIN_IDS = Object.keys(SKINS);
const GOC = {
  oc:   { a: '#86cf4c', b: '#fff0bc', c: '#d08a44', f: '#4a2436', g: '#dcff7a' }, lau: { a: '#ff6a52', b: '#ffe4aa', c: '#ffb52e', f: '#4a2436', g: '#ff9a2e' },
  den:  { a: '#fff4ea', b: '#ffd9e6', c: '#ffcf3d', f: '#4a2436', g: '#ffe95a' }, cua: { a: '#ff8748', b: '#ffe9cc', c: '#ff5444', f: '#4a2436', g: '#5ae0ff' },
  xich: { a: '#ffa6ca', b: '#fff6fa', c: '#ff5a90', f: '#4a2436', g: '#ff9ad0' }, trau: { a: '#8a98d4', b: '#e4eafa', c: '#ff6262', f: '#4a2436', g: '#ff8a9a' },
  koi:  { a: '#ff9548', b: '#ffffff', c: '#3ab0ee', f: '#4a2436', g: '#6fdcff' }, sat:  { a: '#5a5282', b: '#ffcedc', c: '#ff4a68', f: '#4a2436', g: '#ff7ac0' }, voi: { a: '#a8c2ea', b: '#ffdce8', c: '#ffc85a', f: '#4a2436', g: '#8ae0ff' },
  ong:  { a: '#ffcf3a', b: '#6a4434', c: '#ff9a3a', f: '#4a2436', g: '#d8ff5a' }, santa: { a: '#ee3f52', b: '#ffffff', c: '#45b864', f: '#4a2436', g: '#8affa8' },
  kem: { a: '#4a7ad4', b: '#ffffff', c: '#ffb83a', f: '#4a2436', g: '#a8f0ff' },
};
export const mau = (id, skin) => { const s = SKINS[skin]; return s?.a ? { ...s } : { ...GOC[id] }; };

// ---------- mũ và hào quang ----------
const quang = {}; khiMat(() => { for (const k in quang) delete quang[k]; }); const hao = k => { if (quang[k]) return quang[k]; const v = document.createElement('canvas'); v.width = v.height = 64; const c = v.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, k); g.addColorStop(1, k + '00'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); return quang[k] = v; };
export const hat = (c, x, y, s, k, a = 1) => { const g = c.globalAlpha; c.globalAlpha = g * a; c.globalCompositeOperation = 'lighter'; c.drawImage(hao(k), x - s / 2, y - s / 2, s, s); c.globalCompositeOperation = 'source-over'; c.globalAlpha = g; };
const lap = (c, f, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } c.lineWidth = w; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); };
export const VE_MU = { // gốc: giữa đỉnh đầu
  noel(c) { const g = c.createLinearGradient(0, -22, 0, 0); g.addColorStop(0, '#ff5a5a'); g.addColorStop(1, '#b3142b'); c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(-10, -23, 3, -22); c.quadraticCurveTo(-12, -28, -23, -9); c.lineTo(-19, -7); c.quadraticCurveTo(-14, -14, -8, -14); c.moveTo(-13, 0); c.quadraticCurveTo(-10, -22, 2, -22); c.quadraticCurveTo(13, -14, 13, 0); c.closePath(); lap(c, g); c.beginPath(); c.roundRect(-15, -4, 31, 8, 4); lap(c, '#fff'); c.beginPath(); c.arc(-22, -7, 5, 0, TAU); lap(c, '#fff'); },
  la(c) { c.beginPath(); c.moveTo(-27, 3); c.lineTo(1, -20); c.lineTo(29, 3); c.quadraticCurveTo(1, 9, -27, 3); const g = c.createLinearGradient(-20, 0, 25, 0); g.addColorStop(0, '#f7e6b0'); g.addColorStop(1, '#b98a3c'); lap(c, g); c.lineWidth = .9; c.strokeStyle = 'rgba(90,60,20,.6)'; for (const x of [-15, -6, 4, 14]) { c.beginPath(); c.moveTo(1, -18); c.lineTo(x * 1.3, 4); c.stroke(); } },
  vuong(c) { c.beginPath(); c.moveTo(-13, 2); c.lineTo(-16, -13); c.lineTo(-7, -6); c.lineTo(0, -18); c.lineTo(8, -6); c.lineTo(17, -13); c.lineTo(14, 2); c.closePath(); const g = c.createLinearGradient(0, -18, 0, 2); g.addColorStop(0, '#fff2a8'); g.addColorStop(1, '#e0951a'); lap(c, g); for (const [x, k] of [[-7, '#ff3b5c'], [0, '#3df2ff'], [8, '#ff3b5c']]) { c.beginPath(); c.arc(x, -2, 2.2, 0, TAU); lap(c, k, 1); } },
  halo(c, t) { c.save(); c.translate(0, -13 + Math.sin(t * 2.5) * 1.6); hat(c, 0, 0, 56, '#ffe27a', .5); c.lineWidth = 4; c.strokeStyle = '#ffd84a'; c.beginPath(); c.ellipse(0, 0, 17, 4.6, 0, 0, TAU); c.stroke(); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke(); c.restore(); },
  meo(c) { for (const [x, s] of [[-10, -1], [11, 1]]) { c.beginPath(); c.moveTo(x - 7, 2); c.lineTo(x + s * 3, -16); c.lineTo(x + 7, 2); c.closePath(); lap(c, '#2b2540'); c.beginPath(); c.moveTo(x - 3.4, 0); c.lineTo(x + s * 2.4, -10); c.lineTo(x + 3.4, 0); c.closePath(); c.fillStyle = '#ff7ac4'; c.fill(); } },
  quy(c) { for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 5, 2); c.quadraticCurveTo(s * 10, -10, s * 20, -19); c.quadraticCurveTo(s * 21, -6, s * 14, 3); c.closePath(); const g = c.createLinearGradient(0, -18, 0, 2); g.addColorStop(0, '#ffcf5a'); g.addColorStop(.4, '#e02b4a'); g.addColorStop(1, '#5a0f24'); lap(c, g); } },
  nghe(c, t) { c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.arc(0, 8, 17, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#5a5f7a'; c.stroke(); const k = `hsl(${t * 90 % 360} 100% 62%)`; c.beginPath(); c.roundRect(-5, 3, 13, 17, 5); lap(c, '#23263a'); c.save(); c.lineWidth = 2.4; c.strokeStyle = k; c.beginPath(); c.arc(1.5, 11.5, 4, 0, TAU); c.stroke(); c.restore(); },
  cong(c) { c.beginPath(); c.arc(0, 1, 15, Math.PI, 0); c.closePath(); const g = c.createLinearGradient(-10, -14, 12, 2); g.addColorStop(0, '#fff27a'); g.addColorStop(1, '#e89a12'); lap(c, g); c.beginPath(); c.roundRect(-15, -1, 38, 5, 2.5); lap(c, '#ffc21f'); c.beginPath(); c.roundRect(-3, -17, 7, 17, 3); lap(c, '#ffe04a', 1.4); },
  ninja(c, t) { for (const k of [0, 1]) { c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(-24, 2 + Math.sin(t * 5 + k) * 5, -36, 4 + k * 8 + Math.sin(t * 5 + k + 1) * 7); c.lineTo(-34, 10 + k * 8 + Math.sin(t * 5 + k + 1) * 7); c.quadraticCurveTo(-22, 10, -13, 9); c.closePath(); lap(c, '#c4142f', 1.5); } c.beginPath(); c.moveTo(-15, 2); c.lineTo(18, 0); c.lineTo(18, 7); c.lineTo(-15, 9); c.closePath(); lap(c, '#ff2e4d'); c.beginPath(); c.roundRect(2, 1, 12, 6, 1.5); lap(c, '#dfe6f5', 1.2); },
  tiec(c) { c.beginPath(); c.moveTo(-10, 2); c.lineTo(2, -27); c.lineTo(13, 2); c.closePath(); lap(c, '#7b5cff'); c.save(); c.clip(); for (const [x, y, k] of [[-4, -4, '#ffd84a'], [4, -10, '#ff4fa0'], [6, 0, '#3df2ff'], [0, -17, '#6dff5a']]) { c.fillStyle = k; c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); } c.restore(); c.beginPath(); c.arc(2, -28, 4, 0, TAU); lap(c, '#ffd84a'); },
  phu(c) { c.beginPath(); c.ellipse(0, 1, 25, 5, -.05, 0, TAU); lap(c, '#2a1f55'); c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(-7, -18, -14, -32); c.quadraticCurveTo(6, -26, 13, -1); c.closePath(); const g = c.createLinearGradient(0, -30, 0, 0); g.addColorStop(0, '#6a4adf'); g.addColorStop(1, '#2a1f55'); lap(c, g); c.beginPath(); c.moveTo(-13, -6); c.lineTo(12, -7); c.lineTo(13, -1); c.lineTo(-13, 0); c.closePath(); lap(c, '#ff8a2e', 1.4); },
  wifi(c, t) { c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -14); c.stroke(); c.lineWidth = 1.8; c.strokeStyle = '#cfd6e6'; c.stroke(); c.save(); c.translate(0, -15); c.strokeStyle = '#3df2ff'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.globalAlpha = (t * 2.2 % 1) * 3 > i ? 1 : .22; c.beginPath(); c.arc(0, 0, 4 + i * 5, -2.3, -.84); c.stroke(); } c.globalAlpha = 1; c.fillStyle = '#ff3b5c'; c.beginPath(); c.arc(0, 0, 2.6, 0, TAU); c.fill(); c.restore(); },
};
export function hao2(c, id, t, truoc, h) { // hào quang: phần sau và phần trước người
  if (id === 'khong') return; const n = 9;
  if (id === 'canh' && !truoc) { for (const s of [1, .72]) { c.save(); c.translate(-10, -52); c.rotate(-.25 + Math.sin(t * 3) * .1); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { c.save(); c.rotate(-2.1 - i * .27); c.globalAlpha *= .55; const g = c.createLinearGradient(0, 0, 66 * s, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(.4, '#7de8ff'); g.addColorStop(1, '#7a5cff00'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(34 * s, -9, (70 - i * 5) * s, 0); c.quadraticCurveTo(34 * s, 5, 0, 2); c.fill(); c.restore(); } c.restore(); } return; }
  if (id === 'vong') { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 2; i++) { const y = -18 - i * 34 + Math.sin(t * 2 + i * 2) * 9; c.lineWidth = 3; c.strokeStyle = i ? '#ff4fc0' : '#3df2ff'; for (const [w, a] of [[6, .3], [2.4, 1]]) { c.lineWidth = w; c.globalAlpha = a; c.beginPath(); c.ellipse(0, y, 46, 11, 0, truoc ? 0 : Math.PI, truoc ? Math.PI : TAU); c.stroke(); } } c.restore(); return; }
  for (let i = 0; i < n; i++) { if ((i % 2 === 0) !== !!truoc) continue; const q = (t * (.45 + i % 3 * .16) + i / n) % 1, x = Math.sin(i * 2.4 + t * .6) * 38, e = Math.sin(q * Math.PI), y = -q * (h + 12);
    if (id === 'lua') hat(c, x * (1 - q * .4), y, 26 * (1 - q) + 6, i % 3 ? '#ff7a1f' : '#ffd04a', e * .8); else if (id === 'sao') hat(c, x * 1.2, y, 5 + 11 * e, ['#ffe27a', '#ffffff', '#8ad4ff'][i % 3], e); else if (id === 'khoi') { c.save(); c.globalAlpha *= .3 * e; c.fillStyle = i % 2 ? '#7a3cff' : '#c04aff'; c.beginPath(); c.arc(x, y * .8, 9 + q * 13, 0, TAU); c.fill(); c.restore(); }
    else if (id === 'cauvong') hat(c, Math.cos(t * 2.2 + i / n * TAU) * 46, -42 + Math.sin(t * 2.2 + i / n * TAU) * 40, 20, `#${['ff4a4a', 'ff9a3d', 'ffe04a', '5aff7a', '3df2ff', '4a7aff', 'a85cff', 'ff4fc0', 'ffffff'][i]}`, .8);
    else if (id === 'tuyet') { c.save(); c.translate(x * 1.25, -h * (1 - q)); c.rotate(t + i); c.globalAlpha *= e; c.strokeStyle = '#fff'; c.lineWidth = 1.3; for (let k = 0; k < 3; k++) { c.rotate(1.047); c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.stroke(); } c.restore(); } else if (id === 'tim') { c.save(); c.translate(x, y); const s = .5 + e * .6; c.scale(s, s); c.globalAlpha *= e; c.fillStyle = i % 2 ? '#ff4f8a' : '#ff9ac4'; c.beginPath(); c.moveTo(0, 5); c.bezierCurveTo(-11, -3, -5, -11, 0, -4); c.bezierCurveTo(5, -11, 11, -3, 0, 5); c.fill(); c.restore(); }
    else if (id === 'matran') { c.save(); c.globalAlpha *= e; c.fillStyle = q < .12 ? '#fff' : '#3dff8a'; c.font = '700 9px monospace'; c.fillText(String.fromCharCode(0x30a0 + ((i * 13 + Math.floor(t * 9)) % 80)), -42 + i * 10, -h * (1 - q)); c.restore(); }
    else if (id === 'set' && (t * 7 + i * 1.7) % 3 < .5) { c.save(); c.globalCompositeOperation = 'lighter'; const a = i * 2.1 + Math.floor(t * 7), x0 = Math.cos(a) * 34, y0 = -44 + Math.sin(a) * 40; for (const [w, k] of [[5, 'rgba(90,170,255,.45)'], [1.7, '#eaf6ff']]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); c.moveTo(x0, y0); for (let k = 1; k < 5; k++) c.lineTo(x0 + Math.cos(a + .5) * k * 7 + Math.sin(k * 9 + a) * 6, y0 + Math.sin(a + .5) * k * 7 + Math.cos(k * 7 + a) * 6); c.stroke(); } c.restore(); } }
}
