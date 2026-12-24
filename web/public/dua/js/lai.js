// Cách lái: drift, nitro, đụng rào, bay dốc, đạo cụ. Chạy theo nhịp cố định 1/60 giây, không dính phần vẽ.
import { XE, DAO, DAO_IDS } from './data.js';
export const NHIP = 1 / 60, KMH = 5.3; const PI = Math.PI, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), kep = (v, a, b) => v < a ? a : v > b ? b : v, dan = (a, b, k) => a + (b - a) * (1 - Math.exp(-k * NHIP));
export const thongSo = xe => { const s = XE[xe].so; return { vm: 41 + s[0] * .42, gt: 16 + s[1] * 1.15, lai: 1.02 + s[2] * .035, dr: 1 + (s[3] - 6.5) * .05, day: .3 + s[3] * .021, nm: 1.27 + s[4] * .012, nt: 2.5 + s[4] * .1 }; };
/** Xe mới đứng ở vạch xuất phát, chỗ thứ k */
export function taoXe(R, k, xe) { const s = -4 - Math.floor(k / 2) * 3.4 - (k % 2) * 1.4, p = R.diem(s, (k % 2 ? -1 : 1) * R.W * .42); return { k, xe, S: thongSo(xe), x: p.x, z: p.z, y: p.y, h: p.h, d: p.h, v: 0, vy: 0, dat: true, i: p.i, u: 0, o: 0, tien: s, dr: 0, drT: 0, ga: 0, n2o: 0, nt: 0, bt: 0, cho: 0, lai: 0, xong: 0, dao: [], quay: 0, nhot: 0, giat: 0, cham: 0, muc: 0, khien: 0, hut: 0, mien: 0, ngh: 0, nguoc: 0, ket: 0, he: 1, nhe: 1, day: 0, dauTien: s, bay: 0 }; }
/** Một nhịp. I = {ga, thang, lai(-1 phải..1 trái), drift, nitro(vừa bấm), phun(vừa bấm)}. su(tên) báo tiếng và hiệu ứng */
export function buoc(c, R, I, su = () => {}, item = false) {
  const S = c.S, dt = NHIP; for (const k of ['nt', 'bt', 'cho', 'giat', 'cham', 'muc', 'khien', 'hut', 'mien']) if (c[k] > 0) c[k] = Math.max(0, c[k] - dt);
  if (c.nhot > 0) { c.nhot -= dt; c.v = dan(c.v, 3, 5); c.bay = dan(c.bay, 2.4, 4); if (c.nhot <= 0) { c.mien = 1.5; su('vo'); } } else c.bay = dan(c.bay, 0, 9);
  if (c.quay > 0) { c.quay -= dt; c.v = dan(c.v, 5, 2.6); c.dr = 0; if (c.quay <= 0) c.mien = 1.5; }
  const mat = c.quay > 0 || c.nhot > 0, lai = mat ? 0 : I.lai; c.lai = dan(c.lai, lai, 11);
  // ----- drift -----
  if (!c.dr && I.drift && c.dat && Math.abs(lai) > .3 && c.v > 15 && !mat) { c.dr = Math.sign(lai); c.drT = 0; c.xa = 0; su('drift'); }
  let lech = wrap(c.h - c.d);
  if (c.dr) { c.drT += dt; const giu = I.drift && !c.xa; if (!I.drift) c.xa = 1; const quay = giu ? c.dr * .95 + c.lai * 1.6 : c.lai * 1.5; c.h += quay * S.dr * dt; lech = kep(wrap(c.h - c.d), -1.12, 1.12); c.h = c.d + lech; const k = (giu ? 1.75 : 3.9) * S.dr; c.d += lech * (1 - Math.exp(-k * dt)); lech = wrap(c.h - c.d); c.v -= c.v * .17 * Math.abs(lech) * dt;
    if (!item && c.dat) { c.ga += Math.min(1, Math.abs(lech) * 1.25) * (c.v / 42) * S.day * dt; }
    if (c.xa && Math.abs(lech) < .14 || c.v < 9 || c.dr * lech < -.12) { if (c.drT > .32 && c.v > 14) { c.cho = .6; su('hetdrift'); } c.dr = 0; } }
  else { const v = c.v, ql = S.lai * (v / (v + 5)) * (v > 45 ? 45 / v : 1); c.h += c.lai * ql * dt * (I.thang && v < 1 ? -.6 : 1); c.d += wrap(c.h - c.d) * (1 - Math.exp(-13 * dt)); if (Math.abs(wrap(c.h - c.d)) > 1.5) c.d = c.h; }
  if (c.ga >= 1) { if (c.n2o < 2) { c.n2o++; c.ga = 0; su('day'); } else c.ga = 1; }
  // ----- nitro và phun nhỏ -----
  if (I.nitro && !mat && c.n2o > 0 && c.nt < .5) { c.n2o--; c.nt = S.nt; su('nitro'); }
  if (I.phun && c.cho > 0 && !mat) { c.cho = 0; c.bt = .75; c.v += 4.5; c.ga = Math.min(1, c.ga + .04); su('phun'); }
  // ----- ga, thắng -----
  let vm = S.vm * c.he, a = S.gt; if (c.nt > 0) { vm *= S.nm; a *= 2.3; } if (c.bt > 0) { vm *= 1.16; a *= 1.7; } if (c.hut > 0) { vm *= 1.22; a *= 1.8; } if (c.cham > 0) vm *= .62; if (c.giat > 0) vm *= .5;
  if (!mat) { if (I.ga || c.nt > 0) c.v += c.v < vm ? a * (1 - (c.v / vm) ** 1.6) * dt : 0; else c.v -= c.v * .35 * dt; if (I.thang) c.v = c.v > .5 ? c.v - 34 * dt : Math.max(-9, c.v - 12 * dt); } if (c.v > vm) c.v -= (c.v - vm) * 1.5 * dt; if (c.v < 0 && !I.thang) c.v = Math.min(0, c.v + 20 * dt);
  // ----- di chuyển -----
  const cx = c.x, cz = c.z; c.x += Math.sin(c.d) * c.v * dt; c.z += Math.cos(c.d) * c.v * dt; if (c.day) { const h = R.H[c.i]; c.x += Math.cos(h) * c.day * dt; c.z -= Math.sin(h) * c.day * dt; } const ci = c.i; c.i = R.gan(c.i, c.x, c.z); const l = R.lech(c.i, c.x, c.z); c.o = l.o; c.u = l.u; const du = ((c.i - ci + R.N * 1.5) % R.N) - R.N / 2, tu = c.tien; c.tienI = (c.tienI ?? Math.round(c.tien)) + du; c.tien = c.tienI + kep(c.u, -.6, .6);
  // ----- rào hai bên -----
  const W = R.W - 1.05; if (Math.abs(c.o) > W) { const b = Math.sign(c.o), h = R.H[c.i], qua = Math.abs(c.o) - W; c.x -= Math.cos(h) * b * qua; c.z += Math.sin(h) * b * qua; c.o = b * W; const ra = wrap(c.d - h), n = Math.sin(ra) * b; if (n > 0 && c.v > 0) { const m = c.v * n; c.v *= 1 - Math.min(.55, n * .62); const cung = Math.cos(ra) >= 0 ? h : h + PI; c.d = cung - b * Math.min(.14, .03 + n * .12) * (Math.cos(ra) >= 0 ? 1 : -1); c.h = c.d + wrap(c.h - c.d) * .35; if (m > 5) su('dung', m); if (m > 9) c.dr = 0; } else if (c.v < 0) c.v *= .8; }
  // ----- lên dốc, bay -----
  const g = R.cao(c.i, c.u); if (c.dat) { const cao = g - c.y; if (cao < -.55) { c.dat = false; c.vy = Math.max(c.vy, 0) + 1.5; c.tb = 0; su('bay'); } else { c.vy = kep(cao / dt, -14, 9); c.y = g; } } if (!c.dat) { c.tb = (c.tb || 0) + dt; c.vy -= 21 * (c.nhe || 1) * dt; c.y += c.vy * dt; if (c.y <= g) { c.y = g; c.dat = true; c.vy = 0; if (c.tb > .45) { su('dap'); if (!item) c.ga = Math.min(1, c.ga + .08); } } }
  for (const p of R.pad) { const q = ((c.i - p.i) % R.N + R.N) % R.N; if (q < 4 && Math.abs(c.o - p.o) < 3 && c.dat && c.bt < .5) { c.bt = 1.1; c.v += 6; su('pad'); } }
  c.nguoc = c.v > 4 && Math.cos(wrap(c.d - R.H[c.i])) < -.3 ? c.nguoc + dt : 0; return tu;
}
/** Bỏ lại giữa đường khi kẹt */
export const datLai = (c, R) => { const p = R.diem(c.i, 0); Object.assign(c, { x: p.x, z: p.z, y: p.y, h: p.h, d: p.h, v: 8, dr: 0, vy: 0, dat: true, quay: 0, nhot: 0, mien: 2, ket: 0 }); };
/** Hai xe chạm nhau: mỗi máy chỉ đẩy xe của mình */
export function chamXe(c, q, su = () => {}) { const dx = c.x - q.x, dz = c.z - q.z, l = Math.hypot(dx, dz); if (l > 2.5 || l < .01 || Math.abs(c.y - q.y) > 2) return; const s = (2.5 - l) * .32, sau = -(dx * Math.sin(c.d) + dz * Math.cos(c.d)) / l; c.x += dx / l * s; c.z += dz / l * s; if (sau > .6 && c.v > q.v) c.v += (q.v - c.v) * .05; if (c.v > 12 && !(c.va > 0)) { c.va = .5; su('cham'); } }
/** Bị trúng đạo cụ. Trả về false nếu đỡ được */
export function dinh(c, k, su = () => {}) { if (c.xong) return false; if (c.khien > 0 && k !== 'muc') { c.khien = 0; c.mien = 1; su('do'); return false; } if (c.mien > 0 && k !== 'muc') return false;
  if (k === 'tenlua' || k === 'chuoi') { c.quay = 1.15; c.vy = k === 'tenlua' ? 7 : 3; c.dat = false; c.tb = 0; } else if (k === 'bong') c.nhot = 2.1; else if (k === 'muc') c.muc = 4.5; else if (k === 'set') { c.giat = 2.6; c.nt = c.bt = 0; } else if (k === 'ufo') c.cham = 3.2; su('trung', k); return true; }
export const bocDao = (hang, n, r = Math.random) => { const h = n < 2 ? 0 : Math.round((hang - 1) / (n - 1) * 5), L = DAO_IDS.map(k => DAO[k].hang[h]); let x = r() * L.reduce((a, b) => a + b); for (let i = 0; i < L.length; i++) if ((x -= L[i]) < 0) return DAO_IDS[i]; return 'nitro'; };

/** Xe q có đang húc xe c không. Trả về 2: húc bằng nitro (văng xoay), 1: tông mạnh (hất sang bên), 0: không. Máy của xe bị húc tự tính */
export function biHuc(c, q) { if (c.xong || q.xong || c.mien > 0 || c.quay > 0 || c.nhot > 0 || q.quay > 0 || q.nhot > 0 || Math.abs(c.y - q.y) > 1.8) return 0; const dx = c.x - q.x, dz = c.z - q.z, l = Math.hypot(dx, dz); if (l > 3.2 || l < .01) return 0; const toi = (Math.sin(q.d) * q.v * dx + Math.cos(q.d) * q.v * dz) / l, lui = (Math.sin(c.d) * c.v * dx + Math.cos(c.d) * c.v * dz) / l, lao = toi - lui; if (toi < 4 || toi < -lui) return 0; /* chỉ xe lao vào mới tính là húc */ if (q.nt > 0 && !(c.nt > 0) && lao > 2.5) return 2; return lao > 7 ? 1 : 0; }

// ---------- máy tự lái ----------
export function maiLai(c, R, lv, ctx = {}) {
  const b = c.may ||= { o: (Math.random() - .5) * R.W * .8, t: 0, r: Math.random() }; b.t -= NHIP; if (b.t < 0) { b.t = 1.5 + Math.random() * 2.5; b.o = (Math.random() - .5) * R.W * (lv > 2 ? .8 : 1.2); }
  const nhin = 5 + c.v * .27, at = f => ((c.i + f) % R.N + R.N) % R.N; let cong = 0, tuyet = 0; for (let f = 2; f < 11 + c.v * .16; f++) { const k = R.K[at(f)]; if (Math.abs(k) > Math.abs(cong)) cong = k; tuyet += k; }
  let o = kep(b.o * .5 + Math.sign(cong) * Math.min(1, Math.abs(cong) * 26) * R.W * .25, -R.W * .5, R.W * .5); for (const q of ctx.tranh || []) { const s = ((q.i - c.i) % R.N + R.N) % R.N; if (s < 16 && s > 0 && Math.abs(q.o - o) < 2.6) o = kep(q.o + (o > q.o ? 3.2 : -3.2), -R.W * .75, R.W * .75); }
  const p = R.diem(c.i + c.u + nhin / 2, o), goc = wrap(Math.atan2(p.x - c.x, p.z - c.z) - c.d), can = 1 / Math.max(.001, Math.abs(cong)), I = { ga: true, thang: false, lai: 0, drift: false, nitro: false, phun: false };
  const dung = wrap(Math.atan2(p.x - c.x, p.z - c.z) - c.h); I.lai = kep(c.dr ? goc * 2.6 : dung * 3.2, -1, 1);
  const canDrift = c.v / can > c.S.lai * .8 && c.v > 24 && lv > 1; if (!c.dr) { if (canDrift && Math.abs(goc) > .16 && Math.sign(goc) === Math.sign(cong)) { I.drift = true; I.lai = Math.sign(cong); } } else { const lech = wrap(c.h - c.d); I.drift = goc * c.dr > .1 && Math.abs(lech) < .7; if (goc * c.dr < 0) I.lai = -c.dr; }
  if (c.v / can > c.S.lai * (lv > 1 ? 1.5 : 1.02) && c.v > 25) { I.ga = false; I.thang = c.v / can > c.S.lai * (lv > 1 ? 1.9 : 1.3); }
  if (c.cho > 0 && c.cho < .45 && Math.random() < [0, .01, .05, .2][lv]) I.phun = true; if (c.n2o > 0 && Math.abs(tuyet) < .3 && !c.dr && c.nt <= 0 && Math.random() < .03) I.nitro = true;
  c.ket = Math.abs(c.v) < 4 && !c.quay && !c.nhot ? c.ket + NHIP : 0; if (c.ket > 1.6) datLai(c, R); return I;
}
