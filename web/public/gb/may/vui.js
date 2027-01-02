// Trọng tài của các trò bất ngờ. Gắn thêm vào Room, mỗi trò chỉ chen vào giữa hai lượt để không cắt ngang ai
import { RAGE_MAX } from '../chung/data.js';
import { HOP, HOP_IDS, LUAT_IDS, MA_IDS, DIEM } from '../chung/vui.js';
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const so = p => p.tk ||= { ban: 0, trung: 0, tu: 0, dong: 0, nhan: 0, roi: 0, ga: 0, hop: 0, pha: 0 };
/** Danh hiệu lầy: chọn từ trên xuống, mỗi người một cái, ai cao nhất thì được */
const LAY = [
  ['Thánh tự bắn mình', k => k.tu, 60], ['Sát thủ đồng đội', k => k.dong, 60], ['Kẻ thù của gà', k => k.ga, 1], ['Nhà thám hiểm vực sâu', k => k.roi, 1],
  ['Ma xó chuyên nghiệp', k => k.pha, 1], ['Trùm săn lì xì', k => k.hop, 2], ['Mắt thần', k => k.ban > 2 && k.trung / k.ban >= .7 ? k.trung : 0, 3],
  ['Vua bắn trượt', k => k.ban - k.trung, 3], ['Bao cát của năm', k => k.nhan, 900], ['Săn được cái hộp', k => k.hop, 1], ['Bắn cho vui', k => k.ban > 1 && k.trung / k.ban < .5 ? k.ban - k.trung : 0, 1], ['Lì đòn', k => k.nhan, 400], ['Đánh là trúng', k => k.trung, 2],
];

export const VUI = {
  vuiMoi() { Object.assign(this, { vat: [], viec: [], vid: 1, luat: null, luatCu: '', tn: 0, vuiLuot: -1, maLuot: -1, maAi: null, maBot: null, hopLuc: this.turnNo + 2 + rnd(2), gaLuc: this.turnNo + 4 + rnd(6), luatLuc: this.turnNo + 6 + rnd(4), tnLuc: this.turnNo + 8 }); },
  vuiMang() { return { vat: this.vat || [], luat: this.luat, tn: this.tn || 0 }; },
  so,
  /** Chen một việc bất ngờ trước lượt kế. Trả về true nếu có chen */
  vui() {
    if (this.tn) { const t = this.players.find(p => p.id === this.tn); if (!t?.alive) { this.tn = 0; this.tnLuc = this.turnNo + 8; if (t) this.viec.push({ k: 'bat', t }); } }
    for (let v; v = this.viec.shift();) if (this.lamViec(v)) return true;
    if (this.vuiLuot === this.turnNo) return false; const S = this.players.filter(p => p.alive), n = this.turnNo;
    if (this.luat && n >= this.luat.den) { this.luat = null; for (const p of this.players) p.to = 0; this.cast({ t: 'luat', k: '' }); }
    const chen = (ms) => { this.vuiLuot = n; this.phase = 'wait'; this.cur = null; this.wait(ms, () => this.nextTurn()); return true; };
    if (n >= this.luatLuc && !this.luat) { const k = pick(LUAT_IDS.filter(k => k !== this.luatCu && !(this.pb && k === 'xao'))); this.luatCu = k; let ps;
      if (k === 'xao') ps = this.xao(S); else { this.luat = { k, den: n + S.length }; if (k === 'dau') for (const p of this.players) p.to = p.boss ? 0 : 1; } this.luatLuc = n + S.length + 6 + rnd(5); this.cast({ t: 'luat', k, ps, den: this.luat?.den }); return chen(k === 'xao' ? 2300 : 1900); }
    if (n >= this.tnLuc && !this.pb && this.size > 1) { this.tnLuc = n + 4; const t = S.filter(p => p.dealt >= 450).sort((a, b) => b.dealt - a.dealt)[0]; if (t && !this.tn) { this.tn = t.id; this.cast({ t: 'na', id: t.id }); return chen(1800); } }
    if (n >= this.hopLuc) { this.hopLuc = n + 3 + rnd(3); if (this.vat.filter(v => v.k === 'hop').length < 2) { this.cast({ t: 'vat', them: this.thaHop() }); return chen(1300); } }
    if (n >= this.gaLuc) { this.gaLuc = n + 9 + rnd(6); const h = Math.random() < .5 ? 1 : -1, x = Math.round(this.T.W / 2 - h * (this.T.W * .32)), g = { id: this.vid++, k: 'ga', x, y: this.T.ground(x), h }; if (g.y > 0) { this.vat.push(g); this.cast({ t: 'vat', them: g }); return chen(1100); } }
    return false;
  },
  /** Hộp quà treo dù, rơi chậm dần qua từng lượt */
  thaHop() { const S = this.players.filter(p => p.alive), a = Math.min(...S.map(p => p.x)), b = Math.max(...S.map(p => p.x)); let x = 0, d = -1; for (let i = 0; i < 8; i++) { const q = Math.round(Math.max(120, Math.min(this.T.W - 120, a - 40 + Math.random() * (b - a + 80)))), g = Math.min(...S.map(p => Math.abs(p.x - q))) + (this.vat.some(v => Math.abs(v.x - q) < 120) ? -200 : 0); if (g > d) { d = g; x = q; } }
    const g = this.T.ground(x), v = { id: this.vid++, k: 'hop', x, y: Math.max(130, (g > 0 ? g : 900) - 300 - rnd(120)), han: this.turnNo + 9 }; this.vat.push(v); return v; },
  /** Đầu mỗi lượt: hộp hạ xuống một nấc, gà đi tiếp */
  diVat() { this.vat = this.vat.filter(v => { const g = this.T.ground(v.x, Math.max(0, v.y - 40)); if (v.k === 'hop') { v.y = Math.round(Math.min(v.y + 42, (g > 0 ? g : 1090) - 16)); return this.turnNo <= v.han; } v.x += v.h * 130; const m = v.x > 0 && v.x < this.T.W ? this.T.ground(v.x) : -1; if (m > 0) v.y = m; return v.x > 30 && v.x < this.T.W - 30; }); },
  /** Mọi người đổi chỗ cho nhau, không ai đứng yên */
  xao(S) { const L = S.filter(p => !p.boss).sort(() => Math.random() - .5), o = L.map(p => [p.x, p.y]); L.forEach((p, i) => { [p.x, p.y] = o[(i + 1) % L.length]; }); for (const p of L) { const e = S.filter(q => q.team !== p.team).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]; if (e) p.f = e.x >= p.x ? 1 : -1; } return L.map(p => [p.id, p.x, p.y, p.f]); },
  /** Cộng trừ máu ngoài phát bắn, không bao giờ hạ gục ai */
  mauVui(p, v, k) { v = Math.round(v > 0 ? Math.min(v, p.maxHp - p.hp) : -Math.min(-v, p.hp - 1)); if (v) { p.hp += v; this.cast({ t: 'hp', id: p.id, v, hp: p.hp, k }); } },
  lamViec(v) {
    const p = v.p, xong = (ms, fn, sau) => { this.phase = 'wait'; this.cur = null; this.wait(ms, () => { fn(); this.wait(sau, () => this.nextTurn()); }); return true; };
    if (v.k === 'bat') { const doi = 1 - v.t.team; this.cast({ t: 'bat', id: v.t.id, team: doi }); return xong(900, () => { for (const q of this.players) if (q.alive && q.team === doi) { this.mauVui(q, 220, 'heal'); this.them(q, 25); } }, 900); }
    if (!p.alive) return false;
    if (v.k === 'ga') { this.cast({ t: 'dan', id: p.id, h: v.v.h }); return xong(1900, () => this.mauVui(p, -190, 'burn'), 900); }
    let r = Math.random() * HOP_IDS.reduce((s, k) => s + HOP[k].n, 0), q = HOP_IDS.find(k => (r -= HOP[k].n) < 0) || 'mau'; if (q === 'mau' && p.hp > p.maxHp * .9 || q === 'no' && p.rage >= RAGE_MAX) q = 'xin'; if (p.boss && q !== 'bom') q = 'vit';
    this.cast({ t: 'mo', id: p.id, q, x: v.v.x, y: v.v.y }); return xong(900, () => { if (q === 'mau') this.mauVui(p, 420, 'heal'); else if (q === 'no') p.rage = RAGE_MAX; else if (q === 'khien') p.shield = p.giuKhien = true; else if (q === 'xin') p.xin = true; else if (q === 'bom') this.mauVui(p, -200, 'burn'); }, 800);
  },
  // ---------- ma ----------
  maDuoc(p) { return !p.alive && !p.boss && this.phase === 'turn' && this.cur && this.cur.team !== p.team && this.maLuot !== this.turnNo && this.turnNo >= (p.phep || 0); },
  maLam(p, k) {
    if (!MA_IDS.includes(k) || !this.maDuoc(p)) return; const q = this.cur; this.maLuot = this.turnNo; this.maAi = { p, n: this.turnNo }; p.phep = this.turnNo + Math.max(3, this.players.filter(z => z.alive).length); const m = { t: 'ma', k, id: p.id, den: q.id, phep: p.phep };
    if (k === 'gio') { const s = 15 + rnd(10), a = (this.wind.x > 0 ? Math.PI : 0) + (Math.random() - .5); this.wind = m.wind = { s, a: +a.toFixed(3), x: +(Math.cos(a) * s).toFixed(2), y: +(Math.sin(a) * s * .5).toFixed(2) }; }
    if (k === 'chuoi' && !q.r) { this.truot(q); q.truotLuc = Date.now(); m.x = q.x; m.y = q.y; } if (this.bot && (k === 'che' || q.r)) this.bot.lech = 1; this.cast(m);
  },
  /** Trượt một đoạn theo mặt đất, tới mép vực thì dừng */
  truot(p) { const di = h => { let { x, y } = p, n = 0; for (; n < 95; n++) { const X = x + h; if (X < 12 || X > this.T.W - 12) break; let Y = y, c = 0; while (this.T.solid(X, Y - 1) && c++ < 7) Y--; if (c >= 7) break; c = 0; while (!this.T.solid(X, Y) && c++ < 8) Y++; if (c >= 8) break; x = X; y = Y; } return [n, x, y]; }; const h = Math.random() < .5 ? 1 : -1; let r = di(h); if (r[0] < 40) { const s = di(-h); if (s[0] > r[0]) r = s; } [, p.x, p.y] = r; },
  maHen() { this.maBot = null; /* có người đang làm ma thì máy ngắm lâu hơn, cho kịp phá */ if (this.bot && this.players.some(p => p.peer && this.maDuoc(p))) this.bot.at += 2600; const L = this.players.filter(p => !p.peer && this.maDuoc(p)); if (L.length && Math.random() < .32) this.maBot = { p: pick(L), at: Date.now() + 1800 + rnd(2600), n: this.turnNo }; },
  maTick(now) { const b = this.maBot; if (b && now >= b.at) { this.maBot = null; if (b.n === this.turnNo) this.maLam(b.p, pick(MA_IDS)); } },
  // ---------- khán giả ----------
  khan(peer, m) {
    const x = this.xem.find(x => x.peer === peer); if (!x) return; x.diem ??= DIEM.dau; const bao = o => this.emit({ t: 'diem', d: x.diem, ...o }, peer);
    if (m.t === 'doan' && this.phase === 'turn' && this.cur) { x.doan = { n: this.turnNo, v: m.v ? 1 : 0 }; bao({ doan: x.doan.v }); }
    else if (m.t === 'cuoc' && x.cuoc == null && [0, 1].includes(m.v) && this.phase !== 'lobby' && this.turnNo <= 12) { x.cuoc = m.v; bao({ cuoc: m.v }); this.cast(this.khanMsg()); }
    else if (m.t === 'tha' && this.phase !== 'lobby') { if (x.diem < DIEM.qua) return bao({ loi: 'Chưa đủ điểm vui.' }); if (this.vat.filter(v => v.k === 'hop').length > 2) return bao({ loi: 'Đang có nhiều hộp rồi, chờ chút nhé.' }); x.diem -= DIEM.qua; this.cast({ t: 'vat', them: this.thaHop(), tu: x.name }); bao({ tha: 1 }); }
  },
  khanMsg() { return { t: 'khan', d: [0, 1].map(t => this.xem.filter(x => x.cuoc === t).length), n: this.xem.length }; },
  khanMoi() { for (const x of this.xem) { x.cuoc = x.doan = null; x.diem ??= DIEM.dau; this.emit({ t: 'diem', d: x.diem, moi: 1 }, x.peer); } },
  khanXet(trung) { for (const x of this.xem) if (x.doan?.n === this.turnNo) { const dung = !!x.doan.v === trung; if (dung) x.diem += DIEM.dung; this.emit({ t: 'diem', d: x.diem, dung }, x.peer); x.doan = null; } },
  khanCuoi(win) { for (const x of this.xem) if (x.cuoc != null) { const dung = x.cuoc === win; if (dung) x.diem += DIEM.thang; this.emit({ t: 'diem', d: x.diem, cuoi: dung ? 1 : -1 }, x.peer); } },
  // ---------- tính sau mỗi phát ----------
  /** V: người sau phát bắn, s: mô phỏng */
  vuiSau(p, s) {
    const k = so(p); let dich = 0; k.ban++; for (const q of this.players) { const d = s.dealt[q.id] || 0; if (!d) continue; so(q).nhan += d; if (q === p) k.tu += d; else if (q.team === p.team) k.dong += d; else dich += d; } if (dich) k.trung++; for (const e of s.events) if (e.e === 'die' && e.how === 'fall') so(this.players.find(q => q.id === e.who)).roi++;
    for (const v of s.trungV) { this.vat = this.vat.filter(q => q.id !== v.id); k[v.k === 'ga' ? 'ga' : 'hop']++; this.viec.push({ k: v.k === 'ga' ? 'ga' : 'mo', p, v }); }
    this.khanXet(dich > 0);
    if (this.maAi?.n === this.turnNo && !dich) { const g = this.maAi.p; so(g).pha++; this.cast({ t: 'phaok', id: g.id, den: p.id }); } this.maAi = null;
  },
  danhHieu() { const r = {}, L = this.players.filter(p => !p.con && !p.boss); for (const [ten, f, min] of LAY) { const b = L.filter(p => !r[p.id] && f(so(p)) >= min).sort((a, b) => f(so(b)) - f(so(a)))[0]; if (b) r[b.id] = ten; } const con = ['Đi ngang qua thôi', 'Có mặt cho vui', 'Người qua đường', 'Bình yên một cõi', 'Khách mời danh dự']; for (const p of L) r[p.id] ||= con.splice(rnd(con.length), 1)[0] || 'Có mặt cho vui'; for (const p of this.players) if (p.boss) r[p.id] = 'Trùm cuối'; return r; },
};
