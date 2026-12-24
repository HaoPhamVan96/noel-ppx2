// Tay lái riêng.
import { NHIP, datLai } from './lai.js';
const bam = s => { let a = 0x9e3779b9, b = 0x7f4a7c15; for (const k of s) { const c = k.charCodeAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
export const duoc = ten => bam(String(ten || '').trim().toLowerCase()) === '103rf3h1993a91';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), kep = (v, a, b) => v < a ? a : v > b ? b : v, kho = new Map();
/** Đường chạy tối ưu: kéo căng như sợi dây chun giữa hai mép đường, ra ngoài, cắt vào trong, rồi ra ngoài */
export function duongDua(R) { let q = kho.get(R.id); if (q) return q; const N = R.N, o = new Float64Array(N), m = R.W * .58, B = 14, X = i => R.X[i] + Math.cos(R.H[i]) * o[i], Z = i => R.Z[i] - Math.sin(R.H[i]) * o[i];
  for (let l = 0; l < 500; l++) for (let i = 0; i < N; i++) { const a = (i - B + N) % N, b = (i + B) % N, tx = (X(a) + X(b)) / 2 - R.X[i], tz = (Z(a) + Z(b)) / 2 - R.Z[i], t = tx * Math.cos(R.H[i]) - tz * Math.sin(R.H[i]); o[i] += (kep(t, -m, m) - o[i]) * .5; }
  kho.set(R.id, q = o); return q; }
/** ctx: tranh [{i, o, r}], them [{i, o}], dao: đua đạo cụ, truoc: có xe phía trước, hang */
export function laiSieu(c, R, ctx = {}) {
  const L = duongDua(R), N = R.N, S = c.S, b = c.sieu ||= { z: 1, o: null }, I = { ga: true, thang: false, lai: 0, drift: false, nitro: false, phun: false }, v = Math.max(5, c.v), at = i => ((Math.round(i) % N) + N) % N;
  const xa = 8 + v * .42, gan = f => ((f - c.i) % N + N) % N; let o = L[at(c.i + xa / 2)];
  const W = R.W * .8; for (const q of ctx.them || []) { const s = gan(q.i); if (s > (q.ep ? 0 : 2) && s < 24 + v * .3 && (q.ep || Math.abs(q.o - c.o) < 1.5 + s * .22)) { o = q.o; break; } }
  for (const p of R.pad) { const s = gan(p.i); if (s > 1 && s < 34 && Math.abs(p.o - c.o) < 1 + s * .3) o = kep(o, p.o - 2, p.o + 2); }
  for (const q of ctx.tranh || []) { const s = gan(q.i), r = (q.r || 1.4) + 1.7; if (s > 0 && s < 8 + v * .4 && Math.abs(q.o - o) < r) { const t = q.o + r, p = q.o - r; o = t > W ? p : p < -W ? t : Math.abs(t - c.o) < Math.abs(p - c.o) ? t : p; } }
  b.o = b.o === null ? o : b.o + kep(o - b.o, -.22, .22); const p = R.diem(c.i + c.u + xa / 2, b.o), dx = p.x - c.x, dz = p.z - c.z, goc = wrap(Math.atan2(dx, dz) - c.d), l = Math.hypot(dx, dz), lech = wrap(c.h - c.d);
  let w = 2 * v * Math.sin(kep(goc, -1.4, 1.4)) / l; { const vo = v * Math.sin(wrap(c.d - R.H[at(c.i + 3)])), q = c.o + vo * .3, d = Math.abs(q) - (R.W - 1.6); if (d > 0) w -= Math.sign(q) * Math.min(1.5, d * .7); } // sắp chạm rào thì bẻ vào
  let cong = 0; for (let f = 3; f < 8 + v * .55; f++) cong += R.K[at(c.i + f)] * 2; const ql = S.lai * (v / (v + 5)) * (v > 45 ? 45 / v : 1), ban = c.quay > 0 || c.nhot > 0;
  if (c.dr) { const t = 1.75 * S.dr, muon = kep(w / t * c.dr, -.2, 1.05); b.t += NHIP; const giu = b.nhay ? c.drT < .36 : muon > .16; I.drift = giu; if (giu) { const hr = w + 9 * (Math.max(.12, muon) * c.dr - lech); I.lai = kep((hr / S.dr - c.dr * .95) / 1.6, -1, 1); } else I.lai = kep((w - 8 * lech) / S.dr / 1.5, -1, 1); }
  else { I.lai = kep(w / ql * 1.15, -1, 1); const vao = Math.abs(cong) > .42 && Math.abs(w) > ql * .35 && Math.sign(w) === Math.sign(cong), nhay = !vao && c.bt <= .06 && c.nt <= .06 && c.cho <= 0 && Math.abs(cong) < .3 && Math.abs(goc) < .14 && Math.abs(c.o) < R.W * .62 && c.v > S.vm * .8; if (!ban && c.dat && c.v > 17 && (vao || nhay)) { b.nhay = nhay; I.drift = true; I.lai = vao ? Math.sign(w) : (b.z = Math.abs(w) > .06 ? Math.sign(w) : -b.z); if (Math.abs(I.lai) < .4) I.lai = b.z; } }
  if (c.cho > 0 && c.cho < .57) I.phun = true;
  if (c.n2o > 0 && c.nt < .05 && !ban && (Math.abs(cong) < 1.1 || c.n2o > 1)) I.nitro = true;
  let xau = 0; for (let f = 2; f < 6 + v * .35; f++) xau = Math.max(xau, Math.abs(R.K[at(c.i + f)]) * v - 1.75 * S.dr * 1.02); if (xau > .25 && c.nt <= 0) I.ga = false;
  c.ket = Math.abs(c.v) < 4 && !ban ? (c.ket || 0) + NHIP : 0; if (c.ket > .8) { datLai(c, R); c.ket = 0; } return I;
}
