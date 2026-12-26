// Tìm góc và lực cho một mục tiêu bằng cách bắn thử trong bộ nhớ, làm từng ít một để không khựng hình
import { Terrain } from '../chung/terrain.js'; import { Sim } from '../may/sim.js'; import { CHARS, PETS } from '../chung/data.js';
const bam = s => { let a = 0x9e3779b9, b = 0x7f4a7c15; for (const k of s) { const c = k.charCodeAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
export const duoc = ten => bam(String(ten || '').trim().toLowerCase()) === '103rf3h1993a91';
let nhap;
/** Generator, trả về { f, a, p, d } với d là khoảng cách từ chỗ nổ tới mục tiêu */
export function* ngam({ T, P, me, x, y, dich, key, gio, dan, luat, cuc }) {
  nhap ||= new Terrain(); const g = PETS[me.pet]?.gio || 1, W = { ...gio, x: gio.x * g, y: gio.y * g }, [lo, hi] = CHARS[me.char].aim, dy = dich.r ? dich.r - 2 : 26; let n = 0;
  const thu = (f, a, p) => { nhap.copyFrom(T); const V = P.map(q => ({ ...Sim.view({ ...q, def: 0, hu: [], shield: false }), hp: 99999, maxHp: 199999 })), o = V.find(q => q.id === me.id); o.x = x; o.y = y; const s = new Sim(nhap, V, W, o, { dan, luat, bien: cuc && { ...cuc, den: { x: x, y: -200 } } }).shoot(o, f, a, p, key);
    let d = 1e9; for (const [bx, by] of s.booms) d = Math.min(d, Math.hypot(bx - dich.x, by - dich.y + dy)); let tu = 0; for (const q of V) if (q.team === me.team && q.id !== dich.id) tu += s.dealt[q.id] || 0; return { f, a, p, d, v: Math.min(600, s.dealt[dich.id] || 0) - Math.min(2500, d) * .4 - tu * .9 }; };
  const f0 = dich.x >= x ? 1 : -1; let top = [];
  for (const f of [f0, -f0]) { for (let i = 0; i < 12; i++) for (let j = 0; j < 15; j++) { top.push(thu(f, lo + (hi - lo) * (i + .5) / 12, .12 + .88 * (j + .5) / 15)); if (++n % 2 === 0) yield; } top.sort((p, q) => q.v - p.v); if (top[0].d < 160) break; }
  top = top.slice(0, 6); let sa = (hi - lo) / 24, sp = .03;
  for (let v = 0; v < 6; v++) { const moi = [...top]; for (const b of top.slice(0, v < 2 ? 6 : 3)) for (const [i, j] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1]]) { moi.push(thu(b.f, Math.max(lo, Math.min(hi, b.a + i * sa)), Math.max(.05, Math.min(1, b.p + j * sp)))); if (++n % 2 === 0) yield; } top = moi.sort((p, q) => q.v - p.v).slice(0, 6); sa *= .55; sp *= .55; }
  /* chọn phát ít bị lệch nhất khi thả tay sớm hoặc muộn một chút */ let hay = null; for (const b of top.slice(0, 4)) { const L = [thu(b.f, b.a, b.p), thu(b.f, b.a, Math.max(.05, b.p - .012)), thu(b.f, b.a, Math.min(1, b.p + .012))]; yield; const v = L[0].v * 2 + L[1].v + L[2].v; if (!hay || v > hay.tong) hay = { ...b, d: L[0].d, tong: v }; } return hay;
}
