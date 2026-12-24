// Đồ diện của các bé: skin, mũ, hào quang, vệt đạn
import { khiMat } from './mathinh.js';
const TAU = Math.PI * 2;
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
export const MU = { khong: 'Không', noel: 'Nón Noel', la: 'Nón Lá', vuong: 'Vương Miện', halo: 'Vòng Thiên Sứ', meo: 'Tai Mèo', quy: 'Sừng Quỷ', nghe: 'Tai Nghe Neon', cong: 'Mũ Công Trường', ninja: 'Băng Đô', tiec: 'Nón Sinh Nhật', phu: 'Mũ Phù Thuỷ', wifi: 'Bắt Wifi', dau: 'Nón Dâu Tây' };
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
/** a áo chính, b phần phụ, c điểm nhấn, g ánh sáng, giay giày, gang găng (bỏ trống là tay trần), tay màu ống tay */
const GOC = {
  oc:   { a: '#6fcf6a', b: '#fff0b8', c: '#ff9a4a', g: '#dcff7a', giay: '#e8924a' }, lau: { a: '#ff6a4a', b: '#ffe39a', c: '#ff9a2e', g: '#ff9a2e', giay: '#ffb52e', gang: '#ffd23f' },
  den:  { a: '#8a6cf5', b: '#fff6e8', c: '#ffd83f', g: '#ffe95a', giay: '#7a5cf0', tay: '#fff6e8' }, cua: { a: '#4a6ee0', b: '#ffffff', c: '#ff5f48', g: '#5ae0ff', giay: '#8a5230', gang: '#ff7a58', tay: '#ffffff' },
  xich: { a: '#ff8fbd', b: '#ffffff', c: '#ffc93c', g: '#ff9ad0', giay: '#ffffff', gang: '#ffffff' }, trau: { a: '#5f70d4', b: '#ffd9a0', c: '#ff6262', g: '#ffb84a', giay: '#d08050', gang: '#ffe0b8' },
  koi:  { a: '#ffffff', b: '#4ac4f0', c: '#ff8a5a', g: '#6fdcff', giay: '#ff8a5a' }, kem: { a: '#4a7ce0', b: '#ffffff', c: '#ff7a9a', g: '#a8f0ff', giay: '#ffb03a', gang: '#ffb03a' },
  sat:  { a: '#4e4686', b: '#ffcedc', c: '#ff5d84', g: '#ff7ac0', giay: '#ff5d84', gang: '#ff5d84' }, voi: { a: '#8fb0f0', b: '#fff0d8', c: '#ff8a6a', g: '#8ae0ff', giay: '#ffcf5a', gang: '#c4d6f8' },
  ong:  { a: '#ffcf3a', b: '#fff2cc', c: '#ff9a3a', g: '#ffe05a', giay: '#6a3e2c' }, santa: { a: '#ff4f5e', b: '#ffffff', c: '#3fbe6a', g: '#8affa8', giay: '#6a3e2c', gang: '#ffffff' },
};
export const mau = (id, skin) => { const s = SKINS[skin]; return s?.a ? { ...s, giay: s.c, gang: GOC[id].gang ? s.b : undefined } : { ...GOC[id] }; };

// ---------- mũ và hào quang ----------
const quang = {}; khiMat(() => { for (const k in quang) delete quang[k]; }); const hao = k => { if (quang[k]) return quang[k]; const v = document.createElement('canvas'); v.width = v.height = 64; const c = v.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, k); g.addColorStop(1, k + '00'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); return quang[k] = v; };
export const hat = (c, x, y, s, k, a = 1) => { const g = c.globalAlpha; c.globalAlpha = g * a; c.globalCompositeOperation = 'lighter'; c.drawImage(hao(k), x - s / 2, y - s / 2, s, s); c.globalCompositeOperation = 'source-over'; c.globalAlpha = g; };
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
