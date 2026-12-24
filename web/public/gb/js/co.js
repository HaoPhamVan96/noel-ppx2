// Bộ cọ mềm: khối tròn, viền cùng tông, bóng nhuộm màu, sáng từ trên trái. Mọi hình nhân vật, vũ khí, đồ đều vẽ bằng bộ này.
export const TAU = Math.PI * 2, PI = Math.PI;
const hx = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
export const tron = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const sang = (k, t = .4) => tron(k, '#fffdf4', t);
const kP = new Map(); export const P = s => { if (typeof s !== 'string') return s; let p = kP.get(s); if (!p) kP.set(s, p = new Path2D(s)); return p; };
export const doc = (c, y0, y1, ...k) => { const g = c.createLinearGradient(0, y0, 0, y1); k.forEach((q, i) => g.addColorStop(i / (k.length - 1), q)); return g; };
export const ngang = (c, x0, x1, ...k) => { const g = c.createLinearGradient(x0, 0, x1, 0); k.forEach((q, i) => g.addColorStop(i / (k.length - 1), q)); return g; };
export const toa = (c, x, y, r, ...k) => { const g = c.createRadialGradient(x, y, 0, x, y, r); k.forEach((q, i) => g.addColorStop(i / (k.length - 1), q)); return g; };
export const tai = (c, x, y, r, z, f) => { c.save(); c.translate(x, y); c.rotate(r); Array.isArray(z) ? c.scale(...z) : c.scale(z, z); f(c); c.restore(); };
export const saoLap = (c, x, y, r, k = '#fff') => { c.save(); c.translate(x, y); c.fillStyle = k; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * PI / 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a + PI / 4) * r * .2, Math.sin(a + PI / 4) * r * .2); } c.closePath(); c.fill(); c.restore(); };
/** viền: cùng tông với màu nền, ngả ấm; bóng ngả hồng tím chứ không xám */
const so = k => [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)); /* bóng đổi theo màu: vàng ngả cam, đỏ ngả hồng sẫm, còn lại ngả tím */
const dich = k => { const [r, g, b] = so(k); return r > 190 && g > 130 && b < 170 ? '#f0683a' : r > 190 && g < 150 && b < 190 ? '#c81e6a' : g > r && g > b ? '#1f7a8a' : '#6a34c8'; };
export const vien = k => tron(k, dich(k) === '#f0683a' ? '#7a2414' : '#4a1244', .68), toi = (k, t = .3) => tron(k, dich(k), t);
/** đường khép kín trơn đi qua các điểm */
export function tron_(p, s = 1) { const q = new Path2D(), n = p.length; q.moveTo(...p[0]); for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], e = p[(i + 2) % n], k = s / 6; q.bezierCurveTo(b[0] + (d[0] - a[0]) * k, b[1] + (d[1] - a[1]) * k, d[0] - (e[0] - b[0]) * k, d[1] - (e[1] - b[1]) * k, ...d); } q.closePath(); return q; }
const lay = d => Array.isArray(d) ? tron_(d) : P(d);
/** G: một khối mềm. o: f màu tô, m độ dày bóng, w viền, kv, kb màu bóng, net đường viền riêng, s=0 không ánh sáng, trong */
export function G(c, d, k, o = {}) {
  const p = lay(d), m = o.m ?? 20; c.save(); c.lineJoin = c.lineCap = 'round'; c.fillStyle = o.f || k; c.fill(p); c.save(); c.clip(p); o.trong?.(c);
  if (m) { c.strokeStyle = o.kb || toi(k, .5); c.globalAlpha = .075; c.translate(-m * .2, -m * .26); for (const w of [1.7, 1.5, 1.3, 1.1, .92, .74, .56, .4, .26]) { c.lineWidth = m * w; c.stroke(p); } c.translate(m * .2, m * .26); if (o.s !== 0) { c.strokeStyle = '#fffdf0'; c.globalAlpha = .1; c.translate(m * .1, m * .14); for (const w of [.7, .56, .42, .3, .18]) { c.lineWidth = m * w; c.stroke(p); } } } c.restore();
  if (o.w !== 0) { c.lineWidth = o.w || 3; c.strokeStyle = o.kv || vien(k); c.stroke(o.net ? P(o.net) : p); } c.restore();
}
export const N = (c, d, k, w = 2.4, a = 1) => { c.save(); c.globalAlpha *= a; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = k; c.lineWidth = w; c.stroke(P(d)); c.restore(); };
export const E = (c, x, y, rx, ry, k, r = 0, a = 1) => { c.save(); c.globalAlpha *= a; c.fillStyle = k; c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, TAU); c.fill(); c.restore(); };
/** đốm bóng loáng kiểu kẹo */
export const loang = (c, x, y, rx, ry, r = -.5, a = .8) => { E(c, x, y, rx, ry, '#fff', r, a); E(c, x + Math.cos(r) * rx * 1.75, y + Math.sin(r) * rx * 1.75, ry * .8, ry * .8, '#fff', 0, a * .9); };
/** cầu, viên tròn */
export const cau = (c, x, y, rx, ry, k, o = {}) => { G(c, `M${x - rx} ${y} C${x - rx} ${y - ry * 1.33} ${x + rx} ${y - ry * 1.33} ${x + rx} ${y} C${x + rx} ${y + ry * 1.33} ${x - rx} ${y + ry * 1.33} ${x - rx} ${y}Z`, k, { m: Math.min(rx, ry) * .8, ...o }); };
/** múi tóc mập, ngọn tròn: gốc a–b, ngọn t, w bụng, r bo ngọn */
export function mui(a, b, t, w, r = 7, cong = 0) {
  const gx = (a[0] + b[0]) / 2, gy = (a[1] + b[1]) / 2, dx = t[0] - gx, dy = t[1] - gy, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = uy, ny = -ux, s = Math.sign((a[0] - gx) * nx + (a[1] - gy) * ny) || 1, A = (u, v) => `${(gx + ux * l * u + nx * v * s + nx * cong * Math.sin(u * PI)).toFixed(1)} ${(gy + uy * l * u + ny * v * s + ny * cong * Math.sin(u * PI)).toFixed(1)}`;
  const m = `M${a[0]} ${a[1]} C${A(.3, w * 1.05)} ${A(.72, w * .86)} ${A(.95, r * .9)} C${A(1.03, r * .3)} ${A(1.03, -r * .3)} ${A(.95, -r * .9)} C${A(.72, -w * .86)} ${A(.3, -w * 1.05)} ${b[0]} ${b[1]}`; return { net: m, d: m + 'Z' };
}
export function toc(c, a, b, t, w, k, o = {}) { const q = mui(a, b, t, w, o.r, o.cong), kn = o.ngon || toi(k, .16); const g = c.createLinearGradient((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ...t); g.addColorStop(0, k); g.addColorStop(.42, k); if (o.giua) g.addColorStop(.72, o.giua); g.addColorStop(1, kn); G(c, q.d, k, { f: o.f || g, trong: o.trong, m: o.m ?? w * .62, net: o.kin ? q.d : q.net, w: o.w ?? 2.6, kv: o.kv || vien(k), s: o.s }); }
/** ống mập (tay, chân, đuôi): a → d qua b */
export function ong(c, a, b, d, w1, w2, k, o = {}) { const L = [], R = [], n = 14; for (let i = 0; i <= n; i++) { const t = i / n, q = 1 - t, x = q * q * a[0] + 2 * q * t * b[0] + t * t * d[0], y = q * q * a[1] + 2 * q * t * b[1] + t * t * d[1], u = 2 * q * (b[0] - a[0]) + 2 * t * (d[0] - b[0]), v = 2 * q * (b[1] - a[1]) + 2 * t * (d[1] - b[1]), l = Math.hypot(u, v) || 1, w = (w1 + (w2 - w1) * t) / 2; L.push([x + v / l * w, y - u / l * w]); R.push([x - v / l * w, y + u / l * w]); } const e = (p, u, w) => [-.8, 0, .8].map(z => [p[0] + Math.cos(u + z) * w / 2, p[1] + Math.sin(u + z) * w / 2]); const g0 = Math.atan2(a[1] - b[1], a[0] - b[0]), g1 = Math.atan2(d[1] - b[1], d[0] - b[0]); const pts = [...L.filter((_, i) => i % 3 === 0 || i === n), ...e(d, g1, w2), ...R.reverse().filter((_, i) => i % 3 === 0 || i === n), ...e(a, g0, w1)]; G(c, pts, k, { m: Math.min(w1, w2) * .8, ...o }); }
