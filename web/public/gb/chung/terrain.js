// Địa hình dạng bitmask. Chỉ dùng phép tính số học thuần để server và mọi trình duyệt sinh ra giống hệt nhau.
export const W = 2200, H = 1200; // W: bề rộng chuẩn. Trận đông người thì rộng hơn, bề rộng thật nằm ở Terrain.W
/** Bề rộng bản đồ theo tổng số người trong trận. Luôn chia hết cho 11 để bản đồ nhỏ không lệch */
export const rongTran = n => 2640 + 198 * Math.max(0, Math.min(10, n) - 2);

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function noise1(seed) {
  const r = rng(seed), v = new Float64Array(512); for (let i = 0; i < 512; i++) v[i] = r();
  const n = x => { const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f); return v[i & 511] * (1 - s) + v[(i + 1) & 511] * s; };
  return (x, oct = 3) => { let a = 1, s = 0, t = 0; for (let o = 0; o < oct; o++) { s += n(x + o * 37.7) * a; t += a; a *= .5; x *= 2; } return s / t * 2 - 1; };
}

export class Terrain {
  constructor(w = W) { this.W = w; this.m = new Uint8Array(w * H); }
  copyFrom(t) { if (this.W !== t.W) { this.W = t.W; this.m = new Uint8Array(t.m.length); } this.m.set(t.m); return this; }
  solid(x, y) { const W = this.W; x = Math.floor(x); y = Math.floor(y); return x >= 0 && x < W && y >= 0 && y < H && this.m[y * W + x] !== 0; }
  /** y đầu tiên có đất tính từ y trở xuống, -1 nếu là vực */
  ground(x, y = 0) { const W = this.W; x = Math.floor(x); if (x < 0 || x >= W) return -1; for (let i = Math.max(0, Math.floor(y)); i < H; i++) if (this.m[i * W + x]) return i; return -1; }
  circle(cx, cy, r, v) {
    const W = this.W, y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r));
    for (let y = y0; y <= y1; y++) { const dy = y - cy, q = r * r - dy * dy; if (q < 0) continue; const d = Math.sqrt(q);
      this.m.fill(v, y * W + Math.max(0, Math.ceil(cx - d)), y * W + Math.min(W - 1, Math.floor(cx + d)) + 1); }
  }
  /** op: [0,x,y,r] khoét tròn | [1,x,y,h] mọc thân tre cao h từ y */
  op(o) { const W = this.W;
    if (o[0] === 0) this.circle(o[1], o[2], o[3], 0);
    else for (let x = o[1] - 8; x <= o[1] + 8; x++) for (let y = o[2] - o[3]; y < o[2] + 20; y++)
      if (x >= 0 && x < W && y >= 0 && y < H && !this.m[y * W + x]) this.m[y * W + x] = 2;
  }
  /** Độ dốc mặt đất (rad), dương = dốc lên về bên phải */
  tilt(x, y) {
    const s = dx => { for (let i = -20; i < 26; i++) if (this.solid(x + dx, y + i)) return i; return 26; };
    const t = Math.atan2(s(-14) - s(14), 28); return Math.max(-.7, Math.min(.7, t));
  }
  /** Số đo viết theo bề rộng chuẩn, bản đồ rộng hơn thì đảo giãn ngang theo. t0: đảo thêm, đã đúng số đo thật */
  island(cx, hw, top, depth, nz, seedOff = 0, t0 = 0) {
    const W = this.W, k = t0 ? 1 : W / 2200; cx *= k; hw *= k;
    for (let x = Math.max(0, Math.ceil(cx - hw)); x <= Math.min(W - 1, cx + hw); x++) {
      const u = Math.abs(x - cx) / hw, e = 1 - u * u, t = Math.round(top(x / k, u) + (k > 1 ? 9 * nz(x / 70 + 21, 2) : 0) + (u > .9 ? (u - .9) * (u - .9) * 3000 : 0));
      const b = Math.round(t + depth * Math.sqrt(Math.max(0, e)) * (.82 + .22 * nz(x / 60 + seedOff, 3)) + 10 * nz(x / 11 + 9, 1));
      for (let y = Math.max(0, t); y < Math.min(H, b); y++) this.m[y * W + x] = 1;
    }
  }
  generate(map, seed) {
    const W = this.W, k = W / 2200; this.m.fill(0); const n = noise1(seed), r = rng(seed ^ 77), bump = (x, c, w) => { const u = (x - c) / w; return u * u < 1 ? (1 - u * u) * (1 - u * u) : 0; };
    if (map === 'dongco') {
      this.island(1100, 1030, x => 770 + 60 * n(x / 260) - 120 * bump(x, 1100, 280) - 90 * bump(x, 380, 230) - 90 * bump(x, 1820, 230), 420, n);
      this.island(1100, 130, x => 430 + 10 * n(x / 40), 84, n, 2);
    } else if (map === 'dua') {
      this.island(480, 430, x => 760 + 34 * n(x / 180) - 110 * bump(x, 300, 260), 340, n);
      this.island(1720, 430, x => 760 + 34 * n(x / 180 + 50) - 110 * bump(x, 1900, 260), 340, n, 7);
      this.island(1100, 130, x => 800 + 12 * n(x / 50) - 50 * bump(x, 1100, 90), 250, n, 3);
      this.island(800, 86, x => 520 + 8 * n(x / 40), 66, n, 4); this.island(1400, 86, x => 520 + 8 * n(x / 40 + 9), 66, n, 5);
    } else if (map === 'keo') {
      this.island(1100, 1020, x => { const u = Math.abs(x - 1100); return 800 + 26 * n(x / 200) - (u < 300 ? 84 : 0) - (u < 205 ? 84 : 0) - (u < 112 ? 84 : 0) - 70 * bump(x, 330, 220) - 70 * bump(x, 1870, 220); }, 400, n);
      this.island(620, 80, x => 500 + 8 * n(x / 40), 60, n, 4); this.island(1580, 80, x => 500 + 8 * n(x / 40 + 9), 60, n, 5);
    } else if (map === 'nam') {
      this.island(1100, 1010, x => 830 + 44 * n(x / 150) - 130 * bump(x, 200, 240) - 130 * bump(x, 2000, 240) - 60 * bump(x, 1100, 160), 380, n);
      for (const [cx, hw, y] of [[600, 150, 590], [1600, 150, 590], [1100, 180, 470]]) this.island(cx, hw, x => { const u = (x - cx) / hw; return y - 62 * (1 - u * u); }, 58, n, cx);
    } else if (map === 'lau') {
      this.island(400, 340, x => 690 + 12 * n(x / 90) + (x < 300 ? -56 : 0) + (x > 560 ? 40 : 0), 380, n);
      this.island(1800, 340, x => 690 + 12 * n(x / 90 + 40) + (x > 1900 ? -56 : 0) + (x < 1640 ? 40 : 0), 380, n, 9);
      this.island(1100, 210, x => 610 + 10 * n(x / 60) - 50 * bump(x, 1100, 120), 420, n, 4);
      for (const [a, b] of [[690, 930], [1270, 1510]].map(q => q.map(v => Math.round(v * k)))) for (let x = a; x <= b; x++) { const u = (x - (a + b) / 2) / ((b - a) / 2), y = Math.round(640 + 60 * u * u); for (let i = 0; i < 26; i++) this.m[(y + i) * W + x] = 1; }
    } else if (map === 'lang') {
      this.island(1100, 1020, x => 790 + 40 * n(x / 190) - 150 * bump(x, 480, 300) - 150 * bump(x, 1720, 300) + 50 * bump(x, 1100, 260), 410, n);
      this.island(1100, 150, x => 480 + 10 * n(x / 50), 86, n, 6);
    } else if (map === 'vinh') {
      this.island(390, 330, x => 700 + 60 * n(x / 190) - 150 * bump(x, 250, 170), 340, n);
      this.island(1100, 260, x => 640 + 40 * n(x / 130 + 40) - 190 * bump(x, 1100 + (r() > 2 ? 1 : 0), 150), 420, n, 5);
      this.island(1810, 330, x => 700 + 60 * n(x / 190 + 80) - 150 * bump(x, 1950, 170), 340, n, 11);
      this.island(735, 78, x => 470 + 10 * n(x / 40), 70, n); this.island(1465, 78, x => 470 + 10 * n(x / 40 + 9), 70, n);
    } else if (map === 'ruong') {
      this.island(1100, 1030, x => { const h = 660 + 130 * n(x / 420 + 3) + 60 * bump(x, 1100, 400), q = 44, k = Math.floor(h / q), f = h / q - k;
        return (k + (f < .72 ? f * .12 : .0864 + (f - .72) * 3.263)) * q; }, 420, n);
    } else if (map === 'pho') {
      this.island(480, 420, x => 720 + 40 * n(x / 200) - 60 * bump(x, 300, 200), 330, n);
      this.island(1720, 420, x => 720 + 40 * n(x / 200 + 50) - 60 * bump(x, 1900, 200), 330, n, 7);
      this.island(1100, 235, x => 780 + 22 * n(x / 90), 230, n, 3);
      for (let x = Math.round(760 * k); x <= 1440 * k; x++) { const u = (x / k - 1100) / 340, y = Math.round(500 + 80 * u * u); for (let i = 0; i < 40; i++) this.m[(y + i) * W + x] = 1;
        }
    } else if (map === 'noel') {
      this.island(455, 420, x => 700 + 46 * n(x / 170) - 120 * bump(x, 250, 210) - 40 * bump(x, 640, 120), 360, n);
      this.island(1745, 420, x => 700 + 46 * n(x / 170 + 60) - 120 * bump(x, 1950, 210) - 40 * bump(x, 1560, 120), 360, n, 9);
      this.island(1100, 175, x => 700 + 16 * n(x / 60) - 90 * bump(x, 1100, 120), 300, n, 4);
      this.island(800, 92, x => 470 + 10 * n(x / 40), 66, n); this.island(1400, 92, x => 470 + 10 * n(x / 40 + 9), 66, n);
    } else if (map === 'bang') {
      this.island(1100, 1020, x => { const u = Math.abs(x - 1100) / 1000; return 830 - 330 * u * u * (1.6 - .6 * u) + 46 * n(x / 120) + 16 * n(x / 34 + 20); }, 400, n);
      this.island(820, 110, x => 500 + 12 * n(x / 40), 80, n); this.island(1380, 110, x => 500 + 12 * n(x / 40 + 30), 80, n);
    } else {
      this.island(1100, 1000, x => 770 + 42 * n(x / 170) - 340 * bump(x, 1100, 330) + 170 * bump(x, 1100, 105) - 60 * bump(x, 260, 200) - 60 * bump(x, 1940, 200), 400, n);
      this.island(560, 95, x => 470 + 10 * n(x / 40), 70, n); this.island(1640, 95, x => 470 + 10 * n(x / 40 + 9), 70, n);
    }
    /* bản đồ rộng thì có thêm vài đảo bay nhỏ, tránh vật treo ở giữa và không che đầu đảo khác */
    for (let i = 0, c = Math.round((k - 1) * 7); i < c; i++) for (let z = 0; z < 40; z++) { const hw = 84 + r() * 44, x = 240 + r() * (W - 480), y = 430 + r() * 150; if (Math.abs(x - W / 2) < 330) continue; let ok = true;
      for (let q = x - hw - 80; ok && q <= x + hw + 80; q += 16) for (let p = y - 170; p < y + 215; p += 12) if (this.solid(q, p)) { ok = false; break; }
      if (ok) { this.island(x, hw, q => y + 9 * n(q / 40 + i * 13), 64, n, 20 + i, 1); break; } }
    return this;
  }
  /** Chỗ bằng phẳng nhất tìm được trong khoảng lo tới hi, bên trên là trời trống */
  tim(lo, hi, rand, n = 45) { let best = null;
    for (let k = 0; k < n; k++) { const x = Math.round(lo + (hi - lo) * rand()), y = this.ground(x); if (y < 0) continue;
      const wide = [-30, 30].every(d => { const g = this.ground(x + d, y - 60); return g > 0 && g < y + 70; }), s = Math.abs(this.tilt(x, y)) + (wide ? 0 : 2) + (Math.abs(x - this.W / 2) < 120 && y < 520 ? 1 : 0) /* ngay dưới vật treo */; if (!best || s < best.s) best = { x, y, s }; if (s < .3) break; }
    return best; }
  /** Đánh với boss: cả đội đứng nửa trái (side 0), boss nửa phải (side 1) */
  spawns(side, count, rand) {
    const k = this.W / 2200, r = count > 4 ? 60 : 0, lo = (side ? 1240 - r : 140 - r) * k, hi = (side ? 2060 + r : 960 + r) * k, seg = (hi - lo) / count, out = [];
    for (let i = 0; i < count; i++) { const l = r ? .3 : .15; out.push(this.tim(lo + seg * (i + l), lo + seg * (i + 1 - l), rand, 60) || this.tim(lo, hi, rand, 200) || { x: side ? 1800 : 400, y: 700 }); }
    return out;
  }
  /** Đánh nhau: mỗi đội đứng theo nhóm gần nhau, nhóm địch cách xa hơn, không ai lọt giữa địch.
      Nhóm nào bên nào, cao thấp, xa gần thì ngẫu nhiên. doi: đội của từng người. Trả về chỗ đứng cùng thứ tự */
  raiCho(doi, rand) {
    const n = doi.length, W = this.W, lo = 130, dai = W - 260, tron = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
    const A = tron(doi.map((_, i) => i).filter(i => !doi[i])), B = tron(doi.map((_, i) => i).filter(i => doi[i])); if (rand() < .5) [A, B].forEach(L => L.reverse());
    /* hai nửa, hoặc một đội ôm hai đầu còn đội kia đứng giữa. Nhóm nào cũng từ hai người trở lên */
    let nhom; const kep = [[A, B], [B, A]].filter(([x]) => x.length > 3), k = rand();
    if (kep.length && k < .55) { const [x, y] = kep[Math.floor(rand() * kep.length)], c = 2 + Math.floor(rand() * (x.length - 3)); nhom = [x.slice(0, c), y, x.slice(c)]; } else nhom = rand() < .5 ? [A, B] : [B, A];
    const L = nhom.flat(), g = []; for (let i = 1; i < n; i++) g.push(doi[L[i]] === doi[L[i - 1]] ? .75 + rand() * .5 : 2.1 + rand() * .7);
    const r0 = n < 3 ? 1.5 : .5, du = .3 + rand() * r0, cuoi = .3 + rand() * r0, dv = dai / (g.reduce((a, b) => a + b, 0) + du + cuoi), out = [], cho = []; let x = lo + du * dv;
    for (let i = 0; i < n; i++) { if (i) x += g[i - 1] * dv; const d = Math.min(90, dv * .22), hep = Math.max(150, dv * .5);
      let q = this.tim(Math.max(lo, x - d), Math.min(W - lo, x + d), rand, 60); if (!q || q.s > .4) { const r = this.tim(Math.max(lo, x - hep), Math.min(W - lo, x + hep), rand, 160); if (r && (!q || r.s < q.s)) q = r; } /* hai người không đứng đè lên nhau */ const xa = p => p && cho.every(c => Math.abs(c.x - p.x) >= 130); for (let z = 1; z < 30 && !xa(q); z++) q = this.tim(Math.max(lo, x - hep * (1 + z * .15)), Math.min(W - lo, x + hep * (1 + z * .15)), rand, 30) || q; cho.push(q || this.tim(lo, W - lo, rand, 400)); }
    cho.sort((a, b) => a.x - b.x); L.forEach((ai, i) => { out[ai] = cho[i]; }); return out;
  }
}
