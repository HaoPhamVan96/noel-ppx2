// Gom các mảnh vẽ sẵn vào vài tấm ảnh lớn. Card hình chỉ phải giữ ít tấm nên vẽ nhanh hơn nhiều so với hàng trăm ảnh rời.
const T = 2048, TOI_DA = 6; let tam = [], x = 0, y = 0, hang = 0, ban = 0;
const moi = () => { if (tam.length >= TOI_DA) { tam = []; ban++; } const v = document.createElement('canvas'); v.width = v.height = T; tam.push(v); x = y = hang = 0; return v; };
/** Bộ nhớ mảnh: lay(khoá, rộng, cao, vẽ). vẽ nhận bút đã đặt gốc ở góc trên trái của mảnh. Tấm đầy thì bỏ hết và vẽ lại dần */
export function khoTam() { let kho = new Map(), cua = ban; return (k, w, h, f) => { if (cua !== ban) { kho = new Map(); cua = ban; } let m = kho.get(k); if (m) return m; w = Math.ceil(w); h = Math.ceil(h);
  let v = tam[tam.length - 1] || moi(); if (x + w + 2 > T) { x = 0; y += hang; hang = 0; } if (y + h + 2 > T) { v = moi(); if (cua !== ban) { kho = new Map(); cua = ban; } }
  m = { cv: v, x: x + 1, y: y + 1, w, h }; x += w + 2; hang = Math.max(hang, h + 2); const c = v.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, m.x, m.y); c.beginPath(); c.rect(0, 0, w, h); c.clip(); f(c); c.restore(); kho.set(k, m); return m; }; }
export const danTam = (c, m, x, y, w, h) => c.drawImage(m.cv, m.x, m.y, m.w, m.h, x, y, w, h);
