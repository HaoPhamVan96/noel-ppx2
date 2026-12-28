import { G, VMAX, biKhoa } from '../chung/data.js';
import { H } from '../chung/terrain.js';
import { fireWeapon } from './weapons.js';
import { BIEN, DAI } from '../chung/bien.js';
import { TRANG } from '../chung/vui.js';

const DT = 1 / 60, BODY = 28, WINDK = 5.5;
/** Bán kính thân và tâm người, boss to hơn nhiều */
const than = p => p.r || (p.to ? 44 : BODY), tam = p => p.r ? p.y - p.r + 2 : p.y - (p.to ? 42 : 26);
const r1 = v => Math.round(v * 2) / 2;

/** Mô phỏng trọn một phát bắn; trả về dòng thời gian để client phát lại. */
export class Sim {
  constructor(terrain, players, wind, owner, { mult = 1, nhe = 1, hoi = 1.5, bang = false, dan = false, bien = null, luat = '', vat = [] } = {}) {
    this.luat = luat || ''; this.g = luat === 'trang' ? TRANG : 1; this.vat = vat.map(v => ({ ...v })); this.trungV = []; // luật của vòng này, hộp quà và gà trên bản đồ
    this.bien = bien; // vật treo giữa bản đồ: { k, x, y, r, den: {x, y} }, den là chỗ đạn bị ném tới
    this.T = terrain; this.P = players; this.wind = wind; this.owner = owner; this.mult = mult; this.nhe = nhe; this.hoi = hoi; this.bang = bang; this.dan = dan;
    this.t = 0; this.pr = []; this.q = []; this.events = []; this.tracks = []; this.ops = []; this.dealt = {}; this.booms = [];
  }
  static view(p) { return { id: p.id, team: p.team, x: p.x, y: p.y, hp: p.hp, alive: p.alive, def: p.def, maxHp: p.maxHp, shield: p.shield, hu: [], hong: (p.hu || []).includes('giap'), mien: !!p.mien, mienKhoa: !!p.mienKhoa, an: p.an || 0, r: p.r || 0, to: p.to || 0, kvx: 0, vy: 0 }; }
  ev(e, o = {}) { this.events.push({ t: +this.t.toFixed(3), e, ...o }); }
  /** Hẹn giờ, nhớ đúng nòng súng của loạt đang bắn */
  after(s, fn) { const L = this.launch; this.q.push({ t: this.t + s, fn: () => { this.launch = L; fn(); } }); }
  dig(x, y, r) { if (this.P.some(p => p.r && p.alive && Math.hypot(p.x - x, p.y - y) < p.r + r + 26)) return; /* đất dưới chân boss không đào được */
    if (this.P.some(p => p.r)) { // phó bản: hố nhỏ hơn và luôn còn một lớp đá đáy, để cả đội không bị rơi hết
      r *= .65; for (let q = -1; q <= 1; q++) { const X = Math.round(x + q * r * .8); let b = H - 1; while (b > 0 && !this.T.solid(X, b)) b--; if (b > 0) r = Math.min(r, b - 60 - y); } if (r < 8) return; }
    const o = [0, Math.round(x), Math.round(y), Math.round(r)]; this.T.op(o); this.ops.push(o); this.ev('op', { o }); }
  grow(x, y, h) { const o = [1, Math.round(x), Math.round(y), Math.round(h)]; this.T.op(o); this.ops.push(o); this.ev('op', { o });
    for (const p of this.P) if (p.alive && !p.r && Math.abs(p.x - x) < 14) { let c = 0; while (this.T.solid(p.x, p.y - 1) && c++ < 220) p.y--; p.lift = true; } }

  spawn(o) {
    const p = { grav: 1, wind: 1, rad: 5, ax: 0, dmg: 100, r: 40, c: 32, arm: 0, own: .4, age: 0, ttl: 14, ...o };
    p.bx = p.x; p.by = p.y; p.d0 = p.dmg; p.tr = { k: p.k, t0: +this.t.toFixed(3), p: [r1(p.x), r1(p.y)] }; p.n = 0;
    p.lot = p.age === 0 && p.vy > 400; // đồ rơi thẳng từ trên trời của chiêu gọi thì lọt qua vật treo
    this.tracks.push(p.tr); this.pr.push(p); return p;
  }
  aimFrom(p, f, deg) {
    const tl = this.T.tilt(p.x, p.y), a = deg * Math.PI / 180, ang = f > 0 ? a + tl : Math.PI - a + tl;
    const h = p.r || 34, d = p.r ? p.r + 14 : 46; return { ang, x: p.x - h * Math.sin(tl) + Math.cos(ang) * d, y: p.y - h * Math.cos(tl) - Math.sin(ang) * d };
  }
  shoot(p, f, deg, pow, key, { n = 1, tia = false } = {}) {
    const go = lech => {
      const m = this.aimFrom(p, f, deg + lech);
      this.launch = (o, da = 0, ps = 1) => { const a = m.ang + da * Math.PI / 180, v = VMAX * Math.max(.05, pow) * ps; this.ev('fire', { x: r1(m.x), y: r1(m.y), k: o.k });
        return this.spawn({ dan: this.dan, dir: Math.cos(m.ang) >= 0 ? 1 : -1, x: m.x, y: m.y, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, ...o }); };
      fireWeapon(this, key);
    };
    const loat = () => { for (const l of tia ? [0, -6, 6] : [0]) go(l); }; loat(); for (let i = 1; i < n; i++) this.after(i * .75, () => { if (p.alive) loat(); });
    return this.run();
  }
  end(p) { if (p.dead) return; p.dead = true; p.tr.p.push(r1(p.x), r1(p.y)); p.tr.t1 = +(this.t).toFixed(3); }
  explode(p) { this.end(p); this.boom(p.x, p.y, p); if (p.also) p.also(this, p); }
  boom(x, y, { dmg, r, c = r * .85, k = 'shell', push = 40, burn, chill, hu, up = 0, heal = 0 }) {
    this.ev('boom', { x: r1(x), y: r1(y), r, k }); this.booms.push([x, y]);
    if (this.vat.length) this.chamVat(x, y, r * .8); if (c > 0) this.dig(x, y, c);
    for (const p of this.P) { if (!p.alive) continue;
      const dx = p.x - x, dy = tam(p) + 2 - y, d = Math.max(0, Math.hypot(dx, dy) - than(p)); if (d > r) continue;
      const f = 1 - .6 * d / r; if (heal && p.team === this.owner.team) { this.heal(p, heal * f * this.hoi); continue; } this.hurt(p, dmg * f);
      const s = dx >= 0 ? 1 : -1; if (!p.r) p.kvx += s * push * this.nhe * f * (Math.abs(dx) < 3 ? .3 : 1); if (!p.r && (push > 60 || up)) p.vy = -(push * .7 + up) * f;
      if (burn && p.alive) { p.burn = Math.max(p.burn || 0, burn); this.ev('status', { who: p.id, s: 'burn' }); }
      if (hu && p.alive && !p.shield && p.team !== this.owner.team && !p.hu.includes(hu) && !(p.mienKhoa && biKhoa([hu]))) { p.hu.push(hu); this.ev('status', { who: p.id, s: hu }); }
      if (this.bang && p.alive && !p.shield && !p.mien && p.team !== this.owner.team && !p.hu.includes('bang')) { p.hu.push('bang'); this.ev('status', { who: p.id, s: 'bang' }); }
      if (chill && p.alive) { p.chill = true; this.ev('status', { who: p.id, s: 'chill' }); }
    }
  }
  /** Đạn hoặc vụ nổ chạm hộp quà, chạm gà */
  chamVat(x, y, r) { for (const v of this.vat) if (!v.vo && Math.hypot(v.x - x, v.y - 16 - y) < r + 26) { v.vo = 1; this.trungV.push(v); this.ev('vat', { id: v.id, k: v.k, x: v.x, y: v.y - 16 }); } }
  heal(p, v) { v = Math.min(Math.round(v), p.maxHp - p.hp); if (!p.alive || v <= 0) return; p.hp += v; this.ev('heal', { who: p.id, v, hp: p.hp }); }
  hurt(p, v) {
    if (!p.alive) return;
    if (p.team === this.owner.team) v *= .5;
    v = Math.max(1, Math.round(v * this.mult * (1 - p.def) * (p.shield ? .5 : 1) * (p.hong ? 1.25 : 1))); p.hp = Math.max(0, p.hp - v);
    this.dealt[p.id] = (this.dealt[p.id] || 0) + v; this.ev('dmg', { who: p.id, v, hp: p.hp });
    if (p.hp <= 0) this.die(p, 'ko');
  }
  die(p, how) { p.alive = false; p.hp = 0; this.ev('die', { who: p.id, how, x: r1(p.x), y: r1(p.y) }); }
  nearestFoe(x, y) { let b = null, bd = 1e9; for (const p of this.P) if (p.alive && !p.an && p.team !== this.owner.team) { const d = Math.hypot(p.x - x, tam(p) - y); if (d < bd) { bd = d; b = p; } } return b; }
  /** Bẻ lái về địch gần nhất, chỉ khi địch cách viên đạn dưới xa. Trả về true nếu có bẻ */
  steer(p, rate, xa = 1e9) {
    const e = this.nearestFoe(p.x, p.y); if (!e || Math.hypot(e.x - p.x, tam(e) - p.y) > xa) return false; const v = Math.hypot(p.vx, p.vy), a = Math.atan2(p.vy, p.vx), b = Math.atan2(tam(e) - p.y, e.x - p.x);
    let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const m = rate * DT, n = a + Math.max(-m, Math.min(m, d)); p.vx = Math.cos(n) * v; p.vy = Math.sin(n) * v; return true;
  }
  /** Vận tốc để rơi đúng (x, y) sau T giây */
  nem(p, x, y, T) { return [(x - p.bx) / T, (y - p.by) / T - G * this.g * p.grav * T / 2]; }
  /** Cắt đường bay cũ, nối đường mới ở chỗ khác, để bên xem không vẽ vệt ngang màn */
  nhay(p, x, y) { p.tr.p.push(r1(p.x), r1(p.y)); p.tr.t1 = +this.t.toFixed(3); p.x = p.bx = x; p.y = p.by = y; p.tr = { k: p.k, t0: +this.t.toFixed(3), p: [r1(x), r1(y)] }; p.n = 0; this.tracks.push(p.tr); }
  /** Viên đạn chạm vào vật treo thì bị nó đưa đi. Mỗi viên chỉ bị một lần */
  chamCuc(p) {
    const b = this.bien, loai = BIEN[b.k].loai, D = DAI[loai], i = this.soCuc = (this.soCuc || 0) + 1, { x, y } = b.den; this.daBien = true; p.lot = true;
    b.xa ??= x + (Math.random() - .5) * 180; b.cao ??= Math.max(-300, y - 330);
    if (!(this.t - this.cucAt < 1)) { this.cucAt = this.t; this.ev('bien', { x: b.x, y: b.y, k: b.k, d: D, x2: r1(loai === 'cong' ? b.xa : x), y2: r1(loai === 'cong' ? b.cao : y), h: x >= b.x ? 1 : -1 }); }
    Object.assign(p, { bat: { loai, t: 0, D, x: x + (i % 2 ? 1 : -1) * (i >> 1) * 16, y, X: b.x, Y: b.y, g: Math.atan2(p.y - b.y, p.x - b.x), r: Math.hypot(p.x - b.x, p.y - b.y), xa: b.xa + (i % 5 - 2) * 14, cao: b.cao }, helix: null, dan: false, ax: 0, wind: 0, ghost: false, roi: true, ttl: p.ttl + 4 });
  }
  /** Một bước của viên đạn đang bị giữ. Trả về true nếu bước này đã tự di chuyển xong */
  stepBat(p) {
    const b = p.bat, T = b.t += DT;
    if (b.loai !== 'thoi') { // quay quanh vật rồi bị ném đi, hoặc bị nuốt vào cổng
      const D = b.loai === 'cong' ? .3 : b.D, u = Math.min(1, T / D), g = b.g + T * (b.loai === 'hut' ? 9 : 14), r = b.r * (b.loai === 'cong' ? 1 - u : 1 - .35 * Math.sin(u * Math.PI));
      p.x = p.bx = b.X + Math.cos(g) * r; p.y = p.by = b.Y + Math.sin(g) * r; if (++p.n % 2 === 0) p.tr.p.push(r1(p.x), r1(p.y));
      if (u >= 1) { p.bat = null; if (b.loai === 'cong') { this.nhay(p, b.xa, b.cao); [p.vx, p.vy] = this.nem(p, b.x, b.y, .75); } else [p.vx, p.vy] = this.nem(p, b.x, b.y, 1.15 + Math.abs(b.x - p.x) / 2200); } return true; }
    const [vx, vy] = this.nem(p, b.x, b.y, Math.max(.35, 1.7 - T)), k = Math.min(1, DT * 5); p.vx += (vx - p.vx) * k; p.vy += (vy - p.vy) * k; if (T > b.D) p.bat = null; return false;
  }
  stepProj(p) {
    p.age += DT; if (p.bat && this.stepBat(p)) return; if (p.giam) p.dmg = p.d0 * Math.max(.5, Math.min(1, 1 - (p.age - .6) * .45)); if (p.step && !p.bat) p.step(this, p); if (p.dead) return;
    if (p.dan && !p.roll && p.age > .3) { const e = this.nearestFoe(p.x, p.y); if (e && Math.hypot(e.x - p.x, tam(e) - p.y) < 430) { p.grav = .15; p.wind = 0; this.steer(p, 5); } }
    const ox = p.x, oy = p.y;
    p.vx += (p.ax + this.wind.x * WINDK * p.wind) * DT; p.vy += (G * this.g * p.grav + this.wind.y * WINDK * p.wind) * DT;
    p.bx += p.vx * DT; p.by += p.vy * DT; let nx = p.bx, ny = p.by;
    if (p.helix) { const v = Math.hypot(p.vx, p.vy) || 1, o = p.helix.a * Math.min(1, p.age * 2.5) * Math.sin(p.age * p.helix.w + p.helix.ph); nx += -p.vy / v * o; ny += p.vx / v * o; }
    if (p.roll) { // lăn theo mặt đất
      let y = Math.round(oy), climb = 0; while (this.T.solid(nx, y + p.rad - 1) && climb++ < 14) y--; 
      if (climb >= 14) { p.x = ox; return this.explode(p); }
      if (this.T.solid(nx, y + p.rad)) p.vy = 0; else { let d = Math.max(1, Math.round(p.vy * DT)); while (d-- > 0 && !this.T.solid(nx, y + p.rad)) y++; }
      ny = p.by = y; if (p.age > p.rollEnd) { p.x = nx; p.y = ny; return this.explode(p); }
    }
    const n = Math.max(1, Math.ceil(Math.hypot(nx - ox, ny - oy) / 4));
    for (let i = 1; i <= n; i++) {
      const x = p.x = ox + (nx - ox) * i / n, y = p.y = oy + (ny - oy) * i / n; if (this.vat.length) this.chamVat(x, y, p.rad);
      if (this.bien && !p.lot && !p.roll && !p.dig && Math.hypot(x - this.bien.x, y - this.bien.y) < this.bien.r + p.rad) { p.bx = x; p.by = y; return this.chamCuc(p); }
      for (const q of this.P) { if (!q.alive || (q.id === this.owner.id && p.age < p.own) || (p.seen && p.seen[q.id]) || Math.hypot(q.x - x, tam(q) - y) > than(q) + p.rad) continue;
        if (p.pierce) { (p.seen ||= {})[q.id] = 1; this.boom(q.x, tam(q) + 2, p); continue; }
        return p.onHit ? p.onHit(this, p, q) : this.explode(p); }
      if (!p.ghost && !p.roll && p.age > p.arm && this.T.solid(x, y)) { if (this.luat === 'nay' && p.grav > .3 && !p.pierce && !p.bat && (p.conNay ??= 2) > 0) { p.conNay--; this.bounce(p, .74); this.ev('bounce', { x: r1(p.x), y: r1(p.y) }); return; } return p.onHit ? p.onHit(this, p, null) : this.explode(p); }
    }
    // Đạn chỉ hết khi rơi khỏi đáy, vì gió có thể thổi nó quay lại. Thứ bay thẳng không rơi thì hết khi ra xa hẳn màn hình
    if (p.y > H + 60 || (p.grav ? p.x < -1600 || p.x > this.T.W + 1600 : p.x < -420 || p.x > this.T.W + 420 || p.y < -900)) return this.end(p); if (p.age > p.ttl) return p.no ? this.explode(p) : this.end(p);
    if (++p.n % 2 === 0) p.tr.p.push(r1(p.x), r1(p.y));
  }
  bounce(p, k) { // phản xạ theo pháp tuyến mặt đất
    let gx = 0, gy = 0; for (let a = 0; a < 16; a++) { const c = Math.cos(a * Math.PI / 8), s = Math.sin(a * Math.PI / 8); if (this.T.solid(p.x + c * 9, p.y + s * 9)) { gx -= c; gy -= s; } }
    const l = Math.hypot(gx, gy); if (l < .1) { gx = 0; gy = -1; } else { gx /= l; gy /= l; }
    const d = p.vx * gx + p.vy * gy; if (d < 0) { p.vx = (p.vx - 2 * d * gx) * k; p.vy = (p.vy - 2 * d * gy) * k; }
    let c = 0; while (this.T.solid(p.x, p.y) && c++ < 40) { p.x += gx; p.y += gy; } p.bx = p.x; p.by = p.y;
  }
  stepPlayer(p) {
    if (!p.alive || p.r) return false; const g = this.T.solid(p.x, p.y);
    if (g && Math.abs(p.kvx) < 12 && p.vy >= 0 && !p.lift) { p.kvx = 0; p.vy = 0; if (p.tr) { p.tr.p.push(r1(p.x), p.y); p.tr.t1 = +this.t.toFixed(3); p.tr = null; } return false; }
    p.lift = false; if (!p.tr) { p.tr = { who: p.id, t0: +this.t.toFixed(3), p: [r1(p.x), p.y] }; p.tn = 0; this.tracks.push(p.tr); }
    if (p.kvx) { const nx = p.x + p.kvx * DT; let y = p.y, c = 0; while (this.T.solid(nx, y - 1) && c++ < 7) y--; if (c >= 7) p.kvx = 0; else { p.x = nx; p.y = y; } }
    if (p.vy < 0) { let d = Math.round(-p.vy * DT); while (d-- > 0 && !this.T.solid(p.x, p.y - 50)) p.y--; p.vy += 900 * DT; }
    else if (!this.T.solid(p.x, p.y)) { p.vy += 900 * DT; let d = Math.max(1, Math.round(p.vy * DT)); while (d-- > 0 && !this.T.solid(p.x, p.y)) p.y++; }
    else { p.vy = 0; p.kvx *= .86; }
    if (p.y > H + 30) { this.die(p, 'fall'); p.tr.p.push(r1(p.x), p.y); p.tr.t1 = +this.t.toFixed(3); p.tr = null; return false; }
    if (++p.tn % 2 === 0) p.tr.p.push(r1(p.x), p.y); return true;
  }
  run(max = 22) {
    let busy = true;
    while (busy && this.t < max) {
      this.t += DT;
      for (let i = 0; i < this.q.length;) if (this.q[i].t <= this.t) this.q.splice(i, 1)[0].fn(); else i++;
      for (const p of [...this.pr]) if (!p.dead) this.stepProj(p);
      this.pr = this.pr.filter(p => !p.dead); busy = this.pr.length > 0 || this.q.length > 0;
      for (const p of this.P) if (this.stepPlayer(p)) busy = true;
    }
    for (const p of this.pr) this.end(p); for (const p of this.P) if (p.tr) { p.tr.t1 = this.t; p.tr = null; }
    for (const p of this.P) { p.x = Math.round(p.x); } this.dur = this.t; return this;
  }
}
