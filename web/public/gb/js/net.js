// Bút vẽ nét dùng cho boss và các toà nhà
const TAU = Math.PI * 2, PI = Math.PI, VIEN = '#43202f', DA = ['#fff3e6', '#ffe0c8', '#f2ab8a'];
const hex = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }, mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const sg = (k, t = .4) => mix(k, '#ffffff', t), toi = (k, t = .3) => mix(k, '#4a1648', t);
/** Viền cùng tông với màu tô, đậm hơn, cho mềm mắt */
const vien = k => mix(k, '#2c0a22', .8), st = (c, f, w, s) => { if (f) { c.fillStyle = f; c.fill(); } if (w) { c.lineWidth = w * .95; c.strokeStyle = s || (f && (f.vien || (typeof f === 'string' && f[0] === '#' && f.length < 8 && vien(f)))) || VIEN; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
export const E = (c, x, y, rx, ry, f, w = 1.7, r = 0, s) => { c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, TAU); st(c, f, w, s); };
export const D = (c, p, f, w = 1.7, s, mo) => { c.beginPath(); p.forEach((a, i) => a.length === 2 ? c[i ? 'lineTo' : 'moveTo'](...a) : a.length === 4 ? c.quadraticCurveTo(...a) : c.bezierCurveTo(...a)); if (!mo) c.closePath(); st(c, f, w, s); };
export const cau = (c, x, y, r, k, a = .36, b = .34) => { const g = c.createRadialGradient(x - r * .3, y - r * .42, r * .08, x, y, r * 1.12); g.addColorStop(0, sg(k, a)); g.addColorStop(.48, k); g.addColorStop(1, toi(k, b)); g.vien = vien(k); return g; };
export const doc = (c, y0, y1, ...k) => { const g = c.createLinearGradient(0, y0, 0, y1); k.forEach((q, i) => g.addColorStop(i / (k.length - 1), q)); g.vien = vien(k[k.length >> 1]); return g; };
export const TIM = (c, x, y, s) => { c.beginPath(); c.moveTo(x, y + s); c.bezierCurveTo(x - s * 1.9, y - s * .4, x - s * .8, y - s * 1.6, x, y - s * .5); c.bezierCurveTo(x + s * .8, y - s * 1.6, x + s * 1.9, y - s * .4, x, y + s); c.fill(); };
export const SAO = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
