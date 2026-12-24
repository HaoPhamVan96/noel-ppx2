// Gom các mảnh vẽ sẵn vào vài tấm ảnh lớn. Card hình chỉ phải giữ ít tấm nên vẽ nhanh hơn nhiều so với hàng trăm ảnh rời.
import { khiMat, theo } from './mathinh.js';
const T = 2048, TOI_DA = 8; let tam = [], x = 0, y = 0, hang = 0, ban = 0;
khiMat(() => { tam = []; ban++; x = y = hang = 0; }); const moi = () => { if (tam.length >= TOI_DA) { tam = []; ban++; } const v = document.createElement('canvas'); v.width = v.height = T; theo(v); tam.push(v); x = y = hang = 0; return v; };
/** Bộ nhớ mảnh: lay(khoá, rộng, cao, vẽ). vẽ nhận bút đã đặt gốc ở góc trên trái của mảnh. Tấm đầy thì bỏ hết và vẽ lại dần */
export function khoTam() { let kho = new Map(), cua = ban; return (k, w, h, f) => { if (cua !== ban) { kho = new Map(); cua = ban; } let m = kho.get(k); if (m || !f) return m; w = Math.ceil(w); h = Math.ceil(h);
  let v = tam[tam.length - 1] || moi(); if (x + w + 2 > T) { x = 0; y += hang; hang = 0; } if (y + h + 2 > T) { v = moi(); if (cua !== ban) { kho = new Map(); cua = ban; } }
  m = { cv: v, x: x + 1, y: y + 1, w, h }; x += w + 2; hang = Math.max(hang, h + 2); const c = v.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, m.x, m.y); c.beginPath(); c.rect(0, 0, w, h); c.clip(); f(c); c.restore(); kho.set(k, m); return m; }; }
export const danTam = (c, m, x, y, w, h) => c.drawImage(m.cv, m.x, m.y, m.w, m.h, x, y, w, h);
const vai = (w, h, o) => { const v = document.createElement('canvas'); v.width = Math.max(1, w); v.height = Math.max(1, h); return [v, v.getContext('2d', o)]; };
const hop = new Map();
/** Đo khung vừa khít của một mảnh, đo một lần rồi nhớ. Mảnh gọn thì đỡ tốn bộ nhớ card hình */
export function doHop(k, x, y, w, h, ve) { let b = hop.get(k); if (b) return b; const [v, c] = vai(w, h, { willReadFrequently: true }); c.translate(-x, -y); ve(c); const d = c.getImageData(0, 0, v.width, v.height).data; let a = w, e = h, m = -1, n = -1;
  for (let j = 0, i = 3; j < h; j++) for (let q = 0; q < w; q++, i += 4) if (d[i] > 2) { if (q < a) a = q; if (q > m) m = q; if (j < e) e = j; if (j > n) n = j; }
  b = m < 0 ? [x, y, 1, 1] : [x + Math.max(0, a - 1), y + Math.max(0, e - 1), 0, 0]; if (m >= 0) { b[2] = Math.min(x + w, x + m + 2) - b[0]; b[3] = Math.min(y + h, y + n + 2) - b[1]; } hop.set(k, b); return b; }
/** Bóng viền đậm của một mảnh: nở mảnh ra một đoạn r rồi tô một màu. Vẽ hết bóng viền trước, mảnh thật sau, thì cả người có một đường viền liền */
export function bongVien(c, w, h, S, r, k, ve) { const [v, q] = vai(Math.ceil(w), Math.ceil(h)), [u, p] = vai(v.width, v.height); ve(q); for (let i = 0; i < 16; i++) p.drawImage(v, Math.cos(i * Math.PI / 8) * r * S, Math.sin(i * Math.PI / 8) * r * S); p.globalCompositeOperation = 'source-in'; p.fillStyle = k; p.fillRect(0, 0, u.width, u.height); c.drawImage(u, 0, 0); }
