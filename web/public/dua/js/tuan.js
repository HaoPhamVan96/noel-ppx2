// Nhân vật đặc biệt TuanTP: mặt tròn, da ngăm, mày đậm, mắt híp cười, tóc ngắn, mũ lưỡi trai đen, áo sơ mi kem sọc, dây đeo thẻ.
// Mượn khung người có sẵn, còn nét mặt, áo quần và mũ đều vẽ bằng code.
import { vaiAnh, nep, nho } from './do_dua.js';
export const Z = 2048, giay = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
const DA = '#edc3a2', KEM = '#fbf7e8', SOC = '#e2dcc0', XANH = '#1f2c5c'; export const muot = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const nhan = (x, W, m) => { x.globalCompositeOperation = 'multiply'; x.fillStyle = m; x.fillRect(0, 0, W, W); x.globalCompositeOperation = 'source-over'; };
/** Đốm màu mềm, dùng để đánh khối cho mặt */
export const dom = (x, X, Y, rx, ry, m, goc = 0) => { x.save(); x.translate(X, Y); x.rotate(goc); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, m); g.addColorStop(.45, m); g.addColorStop(1, m.slice(0, 7) + '00'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); };
export const hai = (x, W, f) => { for (const s of [0, 1]) { x.save(); if (s) { x.translate(W, 0); x.scale(-1, 1); } f(x, s); x.restore(); } };
function mat(img) {
  const W = 1024, [c, x] = giay(W); x.drawImage(img, 0, 0, W, W); nhan(x, W, DA);
  dom(x, 512, 765, 130, 34, '#e3b08cff'); dom(x, 512, 650, 26, 46, '#e6b48fff'); // xoá miệng và mũi cũ
  hai(x, W, x => {
    dom(x, 395, 470, 52, 20, '#e4b28eff'); dom(x, 318, 662, 92, 50, '#f08a6a50'); dom(x, 250, 830, 170, 110, '#a8694a20'); // xoá nét nhăn mày, má hồng, quai hàm
    x.lineCap = 'round'; x.strokeStyle = '#a5684c'; x.lineWidth = 5; x.beginPath(); x.moveTo(476, 672); x.quadraticCurveTo(468, 688, 484, 692); x.stroke(); // cánh mũi
    x.fillStyle = '#241a17'; x.beginPath(); x.moveTo(446, 462); x.quadraticCurveTo(400, 420, 330, 420); x.quadraticCurveTo(276, 422, 236, 456); x.quadraticCurveTo(300, 438, 350, 444); x.quadraticCurveTo(410, 450, 440, 484); x.quadraticCurveTo(452, 478, 446, 462); x.closePath(); x.fill(); // mày rậm
  });
  hai(x, W, x => { x.fillStyle = '#332a2c'; x.beginPath(); x.moveTo(0, 175); x.lineTo(245, 175); x.quadraticCurveTo(130, 230, 122, 330); x.quadraticCurveTo(100, 420, 104, 540); x.lineTo(84, 575); x.lineTo(70, 530); x.lineTo(48, 590); x.lineTo(0, 560); x.fill(); }); // tóc mai
  dom(x, 498, 640, 12, 42, '#b9785830'); dom(x, 516, 648, 9, 34, '#ffe3c890'); dom(x, 512, 696, 17, 5, '#a5684cb0'); // mũi
  // miệng cười
  x.beginPath(); x.moveTo(440, 748); x.quadraticCurveTo(512, 766, 584, 748); x.quadraticCurveTo(566, 796, 512, 798); x.quadraticCurveTo(458, 796, 440, 748); x.closePath(); x.fillStyle = '#8c3a38'; x.fill(); x.save(); x.clip(); x.fillStyle = '#fffdf8'; x.beginPath(); x.moveTo(436, 740); x.quadraticCurveTo(512, 762, 588, 740); x.lineTo(582, 764); x.quadraticCurveTo(512, 782, 442, 764); x.fill(); dom(x, 512, 800, 40, 16, '#e88880ff'); x.restore();
  x.strokeStyle = '#8a4a3a'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(428, 743); x.quadraticCurveTo(512, 768, 596, 743); x.stroke(); x.lineWidth = 3; x.beginPath(); x.moveTo(444, 756); x.quadraticCurveTo(460, 796, 512, 798); x.quadraticCurveTo(564, 796, 580, 756); x.stroke();
  return vaiAnh(c);
}
const soc = (x, a, b, w, h, buoc = 30) => { x.fillStyle = KEM; x.fillRect(a * Z, b * Z, w * Z, h * Z); x.fillStyle = SOC; for (let i = a * Z; i < (a + w) * Z; i += buoc) x.fillRect(i, b * Z, 8, h * Z); };
export const net = (x, m, w, ...P) => { x.strokeStyle = m; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath(); P.forEach(([a, b]) => x.lineTo(a * Z, b * Z)); x.stroke(); };
function ao(img) {
  const [c, x] = giay(Z); soc(x, 0, 0, 1, 1);
  hai(x, Z, x => { net(x, '#b9b18e', 5, [.415, .36], [.40, .50], [.40, .62]); net(x, XANH, 40, [.424, .19], [.436, .36], [.5, .66]); net(x, '#4d63ad', 5, [.424, .19], [.436, .36], [.5, .66]); });
  net(x, '#c9c19c', 5, [.482, .42], [.482, 1]); net(x, '#c9c19c', 5, [.518, .42], [.518, 1]); for (const y of [.5, .58, .85, .93]) { x.fillStyle = '#fffdf3'; x.strokeStyle = '#a79f7d'; x.lineWidth = 4; x.beginPath(); x.arc(.5 * Z, y * Z, 11, 0, 7); x.fill(); x.stroke(); }
  x.fillStyle = '#ece5cb'; x.fillRect(.585 * Z, .535 * Z, .085 * Z, .1 * Z); net(x, '#b3ab88', 5, [.585, .535], [.67, .535], [.67, .622], [.6275, .64], [.585, .622], [.585, .535]); net(x, '#b3ab88', 4, [.585, .553], [.67, .553]); // túi áo
  x.fillStyle = '#c8ccd8'; x.fillRect(.489 * Z, .65 * Z, .022 * Z, .02 * Z); x.fillStyle = '#ffffff'; x.strokeStyle = '#5b6687'; x.lineWidth = 5; x.beginPath(); x.roundRect(.452 * Z, .67 * Z, .096 * Z, .15 * Z, 14); x.fill(); x.stroke(); // thẻ tên
  x.fillStyle = '#ff7a1a'; x.fillRect(.455 * Z, .674 * Z, .09 * Z, .03 * Z); x.fillStyle = '#fff'; x.font = "italic 900 44px 'Exo 2',Arial"; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PPX2', .5 * Z, .69 * Z); x.fillStyle = '#edc3a2'; x.beginPath(); x.arc(.5 * Z, .744 * Z, 36, 0, 7); x.fill(); x.fillStyle = '#2a2c33'; x.beginPath(); x.arc(.5 * Z, .737 * Z, 38, Math.PI, 0); x.fill(); x.fillStyle = XANH; x.font = "900 36px 'Exo 2',Arial"; x.fillText('TuanTP', .5 * Z, .795 * Z);
  nep(img, [[.05, .36, .36, .64, .17, .22], [.41, .5, .18, .5, .17, .16], [.59, .36, .36, .64, .17, .22], [0, 0, .33, .36, .86, .8], [.67, 0, .33, .36, .86, .8]], x); return vaiAnh(c);
}
/** Da ngăm, tay áo dài có cổ tay cài nút */
function than(img) {
  const [c, x] = giay(Z); x.drawImage(img, 0, 0, Z, Z); const D = x.getImageData(0, 0, Z, Z), d = D.data, r = [237 / 255, 195 / 255, 162 / 255]; for (let i = 0; i < d.length; i += 4) if (d[i] > 120) for (let j = 0; j < 3; j++) d[i + j] *= r[j]; x.putImageData(D, 0, 0);
  x.fillStyle = '#332a2c'; x.fillRect(.375 * Z, .775 * Z, .25 * Z, .225 * Z); hai(x, Z, x => { soc(x, 0, 0, .238, .462, 26); x.fillStyle = '#e9e2c8'; x.fillRect(0, .41 * Z, .238 * Z, .052 * Z); net(x, '#b9b18e', 5, [0, .41], [.238, .41]); net(x, '#a79f7d', 7, [0, .461], [.238, .461]); for (const u of [.04, .118]) { x.fillStyle = '#fffdf3'; x.beginPath(); x.arc(u * Z, .436 * Z, 11, 0, 7); x.fill(); } const g = x.createLinearGradient(0, 0, .238 * Z, 0); g.addColorStop(0, '#8a7f6438'); g.addColorStop(.3, '#8a7f6400'); g.addColorStop(.7, '#8a7f6400'); g.addColorStop(1, '#8a7f6438'); x.fillStyle = g; x.fillRect(0, 0, .238 * Z, .462 * Z); });
  return vaiAnh(c);
}
/** Quần kaki, giày: giữ nếp sáng tối, thay màu */
export function vai(img, m, W, dai) { const [c, x] = giay(W); x.drawImage(img, 0, 0, W, W); const D = x.getImageData(0, 0, W, W), d = D.data; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 8) continue; const Y = Math.floor(i / 4 / W) / W, l = (d[i] * .3 + d[i + 1] * .55 + d[i + 2] * .15) / 255, k = Math.max(.72, Math.min(1.25, 1 + (l / .11 - 1) * .24)), q = dai && Y < .085 ? [52, 40, 36] : m; for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, q[j] * k); } x.putImageData(D, 0, 0); if (dai) { x.strokeStyle = '#5f555a66'; x.lineWidth = 3; for (const u of [.245, .755]) { x.beginPath(); x.moveTo(u * W, .1 * W); x.lineTo(u * W, W); x.stroke(); } } return vaiAnh(c); }
/** Tên chất liệu -> { an: giấu đi, map: vải mới, nhuom: màu nhuộm } */
export function vaiTuan(ten, im, toc) {
  if (toc) return /HairBack/.test(ten) ? { nhuom: '#332a2c' } : { an: 1 }; if (/Brow|Eyelash|Accessory/.test(ten)) return { an: 1 }; if (/Eyeline/.test(ten)) return { nhuom: '#1c1210' }; if (/EyeIris/.test(ten)) return { nhuom: '#8a5228' };
  if (/Face_00_SKIN/.test(ten)) return { map: nho('tuan-mat', () => mat(im)) }; if (/Body/.test(ten)) return { map: nho('tuan-than', () => than(im)) }; if (/Tops/.test(ten)) return { map: nho('tuan-ao', () => ao(im)) }; if (/Bottoms/.test(ten)) return { map: nho('tuan-quan', () => vai(im, [148, 134, 138], 1024, 1)) }; if (/Shoes/.test(ten)) return { map: nho('tuan-giay', () => vai(im, [84, 56, 42], 512)) }; return {};
}
/** Nắn khuôn mặt: má và hàm đầy hơn, mũi to hơn, mắt híp lại */
const daNan = new Map();
export function nanTuan(goc) { goc.traverse(m => { if (!m.isMesh || /HAIR_0/.test(m.material.name)) return; const g0 = m.geometry; if (daNan.has(g0)) { m.geometry = daNan.get(g0); return; } const g = g0.clone(), p = g.attributes.position, uv = g.attributes.uv, ten = m.material.name, dau = /FACE|EYE|Face_|HairBack/.test(ten);
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.abs(x), s = Math.sign(x);
    if (/HairBack/.test(ten)) { const k = 1 - .1 * muot(1.76, 1.81, y); x *= k; z = .01 + (z - .01) * k; }
    if (dau || y > 1.66 && a < .12) { const ham = Math.exp(-(((y - 1.668) / .042) ** 2)), truoc = muot(.04, -.03, z); if (z < 0) { const me = (1 - muot(.004, .03, Math.abs(a - .042))) * (1 - muot(.018, .036, Math.abs(y - 1.727))); y = 1.727 + (y - 1.727) * (1 - .14 * me); const mu = (1 - muot(.012, .034, a)) * (1 - muot(.012, .03, Math.abs(y - 1.694))); x *= 1 + mu * .6; } x *= 1.04 + ham * .18 * truoc; if (y < 1.66 && dau) y -= .002 * truoc; void s; }
    // tay áo ngắn của mẫu bó lại, tay dài phồng ra, thành một ống tay liền
    if (/Tops/.test(ten) && a > .165) { const dy = y - 1.512, dz = z + .012, r = Math.hypot(dy, dz) || 1, t = muot(.17, .27, a), r2 = r + (Math.min(r, .053) - r) * t; y = 1.512 + dy / r * r2; z = -.012 + dz / r * r2; }
    else if (/Body/.test(ten) && uv && a > .2 && a < .56 && (uv.getX(i) < .238 || uv.getX(i) > .762) && uv.getY(i) < .45) { const k = 1 + .32 * muot(.24, .3, a) * (1 - muot(.5, .55, a) * .55); y = 1.512 + (y - 1.512) * k; z = -.012 + (z + .012) * k; }
    p.setXYZ(i, x, y, z); }
  daNan.set(g0, g); m.geometry = g; }); }
