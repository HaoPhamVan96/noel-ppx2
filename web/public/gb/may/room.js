// Trọng tài của một phòng. Chạy ngay trong trình duyệt của chủ phòng, không cần máy chủ riêng.
// emit(m, peer?) gửi tin cho mọi người, hoặc cho riêng một người.
import { CHARS, CHAR_IDS, ITEMS, HU, SUP_IDS, TL, GAN, khacNhau, tinhDo, biKhoa, MAPS, MAP_IDS, TURN_SEC, RAGE_MAX, POW0, PETS, okPet, tlMax, kit, okBag, okSup, okTb, chiSo, mixDo, okNc, NC0, okBt, suc, BOSS, mauBoss } from '../chung/data.js';
import { Terrain, rongTran, rng } from '../chung/terrain.js';
import { Sim } from './sim.js';
import { think } from './bot.js';
import { goi } from '../chung/goi.js';
import { cucBien, LA, LA_ROI, LA_DAI } from '../chung/bien.js';
import { okLook, boNgauNhien } from '../js/ro.js';
import { VUI } from './vui.js';
import { SOI } from './soi.js';

const pick = a => a[Math.floor(Math.random() * a.length)], TICK = 33, TU_LUC = 1.7, GIU = 120000; // GIU: giữ ghế cho người rớt mạng
const BOTS = ['Máy Tèo', 'Máy Tí', 'Máy Mít', 'Máy Bưởi', 'Máy Ổi', 'Máy Mận', 'Máy Sóc', 'Máy Bông', 'Máy Na', 'Máy Cóc'];
/** Mã nhận ra người cũ, đã băm nên gửi cho cả phòng cũng không ai dùng lại được */
const bam = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (const k of String(s)) { const c = k.charCodeAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
const maCua = m => Array.isArray(m.kh) && m.kh.length === 2 && m.kh.every(k => typeof k === 'string' && k.length > 7) ? m.kh.map(bam) : null, MAY = ' (máy)';
/** Mật khẩu phòng không gửi thẳng, chỉ gửi mã đã trộn với mã phòng */
export const maKhoa = (code, p) => { p = String(p ?? '').trim(); return p ? bam(`${code}:${p}`) : ''; };
const okKhoa = k => typeof k === 'string' && k.length < 24;
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, n);

export class Room {
  constructor(code, { name, size, map, turn, kin, pb, mk, vk, chia }, emit, onChange = () => {}) {
    Object.assign(this, { code, name, size, map, kin: !!kin, mk: okKhoa(mk) ? mk : '', pb: Object.hasOwn(BOSS, pb) ? pb : '', turnSec: turn || TURN_SEC, vk: vk === 'rand' ? 'rand' : 'tu', chia: chia === 'rand' ? 'rand' : 'tu', /* vk: vũ khí và đồ tự chọn hay ngẫu nhiên, chia: chia đội tự chọn hay ngẫu nhiên */ emit, onChange, players: [], xem: [], phase: 'lobby', timer: null, nextId: 1, ops: [], trungCuc: 0, laLuc: 5 });
  }
  info() { return { c: this.code, n: this.name, h: this.humans(), k: this.players.length, x: this.cho(), m: this.map, b: this.pb, p: this.phase === 'lobby' ? 0 : 1, a: this.kin ? 1 : 0, l: this.mk ? 1 : 0, v: this.xem.length }; }
  /** Tổng số chỗ ngồi. Phó bản chỉ có một đội */
  cho() { return this.size * (this.pb ? 1 : 2); }
  send(p, m) { if (p.peer) this.emit(m, p.peer); }
  cast(m) { this.emit(m); }
  sync() { this.cast(this.lobbyMsg()); this.onChange(); }
  lobbyMsg() { return { t: 'room', vb: 2, vk: this.vk, chia: this.chia, code: this.code, name: this.name, size: this.size, map: this.map, turn: this.turnSec, kin: this.kin, mk: this.mk, pb: this.pb, phase: this.phase === 'lobby' ? 'lobby' : 'play', xem: this.xem.length,
    players: this.players.map(p => ({ id: p.id, peer: p.peer || 0, ma: p.ma || 0, mat: p.mat ? 1 : 0, name: p.name + (p.mat ? MAY : ''), team: p.team, char: p.char, bag: p.bag, sup: p.sup, pet: p.pet, tb: p.tb, nc: p.nc, bt: p.bt, boss: p.boss || '', con: p.con || 0, r: p.r || 0, look: p.look, ok: p.host || !p.peer || !!p.ok, host: !!p.host, bot: p.bot || 0, soi: p.soi || 0, hack: p.peer && p.hack || '', nghi: p.peer && p.nghi || '', tin: p.tin || 0 })) }; }
  chat(from, m, sys) { this.cast({ t: 'chat', from: from?.name, team: from?.team ?? 2, id: from?.id, m, sys }); }
  count(t) { return this.players.filter(p => p.team === t).length; }
  humans() { return this.players.filter(p => p.peer).length; }
  who(peer) { return this.players.find(p => p.peer === peer); }

  // ---------- vào, ra ----------
  add(u, team = this.pb || this.count(0) <= this.count(1) ? 0 : 1) {
    const M = mixDo(), p = { id: this.nextId++, peer: u.peer || null, name: u.name, bot: u.bot || 0, team, char: u.char || pick(CHAR_IDS.filter(c => !this.players.some(q => q.char === c))), bag: okBag(u.bag) ? u.bag : M.bag, sup: okSup(u.sup) ? u.sup : M.sup, pet: okPet(u.pet) ? u.pet : M.pet, tb: okTb(u.tb) ? u.tb : M.tb, nc: okNc(u.nc) ? u.nc : M.nc, bt: okBt(u.bt) ? u.bt : [1 + Math.floor(Math.random() * 20), 'tan'], look: okLook(u.look) ? u.look : boNgauNhien(), ok: false, ma: u.ma || null, mat: 0, host: !!u.peer && !this.players.some(q => q.host) };
    this.players.push(p); return p;
  }
  addBot(team, lvl) { if (this.phase === 'lobby' && this.count(team) < this.size) this.add({ name: BOTS.find(n => !this.players.some(p => p.name === n)) || 'Máy', bot: Math.max(this.pb ? 2 : 1, [1, 2, 3].includes(lvl) ? lvl : 2) }, team); }
  fill(lvl = 2) { for (const t of this.pb ? [0] : [0, 1]) while (this.count(t) < this.size) this.addBot(t, lvl); }
  /** Người mới: ngồi ghế trống, không có thì thay một máy, hết chỗ thì xem */
  join(peer, m, quen) {
    const name = clean(m.name, 16) || 'Khách', ma = maCua(m); let p = this.who(peer);
    // Phòng có mật khẩu: ai đã ở trong phòng, hoặc có ghế trong trận đang đánh thì khỏi hỏi lại
    if (this.mk && !quen && !p && m.mk !== this.mk && !this.xem.some(x => x.peer === peer) && !(this.phase !== 'lobby' && this.gheCu(ma))) return this.emit({ t: 'sai', code: this.code, co: m.mk ? 1 : 0, r: m.lan }, peer);
    // Một trình duyệt chỉ ngồi một ghế. Đúng tab đó vừa tải lại thì nhận lại ghế, tab khác thì không cho ngồi thêm
    const doi = !p && !m.xem && ma && this.players.find(q => q.peer && q.ma?.[1] === ma[1]);
    if (doi && (doi.host || doi.ma[0] !== ma[0])) return this.emit({ t: 'sai', code: this.code, tab: 1, r: m.lan }, peer);
    if (doi) { this.emit({ t: 'kicked', tab: 1 }, doi.peer); if (this.phase === 'lobby') { Object.assign(doi, { peer, name, ma }); this.mac(doi, m); this.emit({ t: 'me', id: doi.id, code: this.code }, peer); return this.sync(); } }
    if (!p && !m.xem && this.phase !== 'lobby' && (p = this.gheCu(ma))) return this.veGhe(p, peer, name, ma);
    if (!p) {
      const char = Object.hasOwn(CHARS, m.char) ? m.char : null, cuX = this.xem.find(x => x.peer === peer); this.xem = this.xem.filter(x => x.peer !== peer);
      if (this.phase === 'lobby' && !m.xem && this.players.length < this.cho()) p = this.add({ ...m, peer, name, char, bot: 0, ma });
      else { const h = t => this.players.filter(q => q.team === t && q.peer).length, b = this.players.filter(q => !q.peer && !q.boss && !(q.mat && Date.now() - q.mat < GIU) && (this.phase === 'lobby' || q.alive)).sort((a, b) => h(a.team) - h(b.team) || (b.hp || 0) - (a.hp || 0))[0];
        if (b && !m.xem) { p = b; Object.assign(p, { peer, name, ma, mat: 0, bot: 0, host: !this.players.some(q => q.host) }); if (this.phase === 'lobby') this.mac(p, m); else if (okLook(m.look)) p.look = m.look; if (okBt(m.bt)) p.bt = m.bt; p.ok = false; } else this.xem.push({ ...cuX, peer, name, ma: m.xem ? null : ma }); }
      if (!p) this.emit({ t: 'diem', d: this.xem.at(-1).diem ??= 20, moi: 1 }, peer);
      this.emit({ t: 'me', id: p ? p.id : -1, code: this.code }, peer); this.sync(); this.chat(null, p ? `${name} vào phòng` : `${name} vào xem`, 1);
    } else { this.emit({ t: 'me', id: p.id, code: this.code }, peer); this.emit(this.lobbyMsg(), peer); }
    if (this.phase !== 'lobby') this.emit(this.startMsg(), peer);
  }
  /** Ghế của người này trong trận: cùng tab thì lấy lại ngay, cùng máy thì chỉ lấy ghế đang trống */
  gheCu(ma) { return ma && (this.players.find(p => p.ma?.[0] === ma[0]) || this.players.find(p => !p.peer && p.ma?.[1] === ma[1])) || null; }
  /** Người rớt mạng quay lại: trả đúng nhân vật, máu và đồ đang có. Đang tới lượt thì được tự bắn tiếp */
  veGhe(p, peer, name, ma) {
    this.xem = this.xem.filter(x => x.peer !== peer); Object.assign(p, { peer, name, ma, mat: 0, bot: 0, host: p.host || !this.players.some(q => q.host) }); const luot = this.cur === p && this.phase === 'turn' && !this.bot?.charged;
    if (luot) { this.bot = null; this.deadline = Math.max(this.deadline, Date.now() + 12000); }
    this.emit({ t: 'me', id: p.id, code: this.code }, peer); this.sync(); this.emit(this.startMsg(), peer); if (luot) this.cast(this.turnMsg()); this.chat(null, `${name} đã vào lại trận`, 1);
  }
  /** Mặc đồ mới cho một người, món nào sai thì bỏ qua */
  mac(p, m) { if (Object.hasOwn(CHARS, m.char)) p.char = m.char; for (const [k, ok] of [['bag', okBag], ['sup', okSup], ['pet', okPet], ['tb', okTb], ['nc', okNc], ['bt', okBt], ['look', okLook]]) if (ok(m[k])) p[k] = m[k]; }
  gone(peer) {
    const x = this.xem.find(x => x.peer === peer); if (x) { this.xem = this.xem.filter(q => q !== x); return this.sync(); }
    const p = this.who(peer); if (!p) return; const name = p.name; p.peer = null; p.dir = 0; p.hack = p.nghi = ''; p.tin = 0; /* máy đánh thay thì không bị chặn, người đó quay lại thì chặn tiếp */
    if (p.host) { p.host = false; const n = this.players.find(q => q.peer); if (n) n.host = true; }
    if (this.phase === 'lobby') this.players = this.players.filter(q => q !== p); else { p.bot = 2; p.mat = Date.now(); if (this.cur === p && this.phase === 'turn') this.bot = { at: Date.now() + 600, g: think(this, p) }; }
    this.chat(null, `${name} rời phòng${this.phase === 'lobby' ? '' : ', máy đánh thay. Vào lại là chơi tiếp'}`, 1); this.sync();
    if (p.mat) { const x = this.xem.find(x => x.ma && x.ma[1] === p.ma?.[1]); if (x) this.veGhe(p, x.peer, x.name, x.ma); }
  }
  on(peer, m) {
    if (m.t === 'join') { /* trang cũ mang 4 vũ khí và vẽ bản đồ cỡ khác, không chơi chung được */ if (!(m.rg >= 2)) return this.emit({ t: 'hong', m: 'Game có bản mới. Bạn tải lại trang (F5) rồi vào lại nhé.' }, peer); this.join(peer, m); return this.soiVao(peer, m); } const p = this.who(peer);
    if (m.t === 'chat') { const s = clean(m.m, 120), f = p || this.xem.find(x => x.peer === peer); if (s && f) this.chat(f, s); return; }
    if (!p) return this.khan(peer, m); if (m.t === 'hack') return this.lenhSoi(p, m); if (m.t === 'ma') return p.hack ? undefined : this.maLam(p, m.k); const H = p.host && this.phase === 'lobby', L = this.phase === 'lobby', turn = this.phase === 'turn' && this.cur === p && !this.bot;
    if (m.t === 'char' && L && Object.hasOwn(CHARS, m.c)) { p.char = m.c; this.sync(); }
    else if (m.t === 'do' && L) { this.mac(p, m); this.sync(); }
    else if (m.t === 'ok' && L) { p.ok = !!m.v; this.sync(); }
    else if (m.t === 'team' && L && !this.pb && [0, 1].includes(m.v) && p.team !== m.v) { if (this.count(m.v) >= this.size) { const b = this.players.find(q => q.team === m.v && !q.peer); if (!b) return this.send(p, { t: 'err', m: 'Đội bên kia đã đủ người.' }); b.team = p.team; } p.team = m.v; this.sync(); }
    else if (m.t === 'set' && H) { if (m.map === 'rand' || Object.hasOwn(MAPS, m.map)) this.map = m.map; if ([15, 25, 40].includes(m.turn)) this.turnSec = m.turn; if (['tu', 'rand'].includes(m.vk)) this.vk = m.vk; if (['tu', 'rand'].includes(m.chia)) this.chia = m.chia; if ('kin' in m) this.kin = !!m.kin; if (okKhoa(m.mk) && m.mk !== this.mk) { this.mk = m.mk; this.chat(null, m.mk ? 'Chủ phòng đã đặt mật khẩu' : 'Chủ phòng đã bỏ mật khẩu, ai cũng vào được', 1); }
      if (m.pb === '' && this.pb) this.pb = ''; else if (typeof m.pb === 'string' && Object.hasOwn(BOSS, m.pb)) { if (this.humans() > this.size) return this.send(p, { t: 'err', m: 'Phó bản chỉ có một đội. Bạn tăng số người lên trước nhé.' }); this.pb = m.pb; for (const q of this.players) q.team = 0; while (this.players.length > this.size) this.players.splice(this.players.findLastIndex(q => !q.peer), 1); }
      if ([1, 2, 3, 4, 5].includes(m.size)) { for (const t of [0, 1]) while (this.count(t) > m.size) { const b = this.players.findLast(q => q.team === t && !q.peer); if (!b) return this.send(p, { t: 'err', m: 'Đang có nhiều người hơn số chỗ mới.' }); this.players.splice(this.players.indexOf(b), 1); } this.size = m.size; } this.sync(); }
    else if (m.t === 'addbot' && H) { this.addBot(this.pb ? 0 : m.v, m.lvl); this.sync(); } else if (m.t === 'fill' && H) { this.fill(m.lvl); this.sync(); }
    else if (m.t === 'kick' && H) { const q = this.players.find(q => q.id === m.id); if (!q || q === p) return; if (q.peer) this.send(q, { t: 'kicked' }); this.players = this.players.filter(z => z !== q); this.sync(); }
    else if (m.t === 'start' && H) this.start(m.lvl);
    else if (m.t === 'pos' && turn) this.setPos(p, m); else if (m.t === 'cam' && turn && Number.isInteger(m.w)) this.cast({ t: 'cam', id: p.id, w: m.w }); else if (m.t === 'aim' && turn && Number.isFinite(m.a)) { p.a = m.a; this.cast({ t: 'aim', id: p.id, a: m.a }); }
    else if (m.t === 'charge' && turn) { if (m.on) p.napLuc = Date.now(); this.cast({ t: 'charge', id: p.id, on: m.on ? 1 : 0 }); } else if (m.t === 'item' && turn) this.useItem(p, m.k);
    else if (m.t === 'bo' && turn) { this.tru(p); p.delay += 300; p.nay = []; this.cast({ t: 'skip', id: p.id, bo: 1 }); this.phase = 'wait'; this.wait(500, () => this.nextTurn()); }
    else if (m.t === 'fire' && turn) { const l = this.soiBan(p, m); if (l) return this.chanBan(p, l); this.setPos(p, m); this.fire(p, m.a, m.p, m.w); }
  }

  // ---------- trận ----------
  start(lvl = 2) {
    const cho = this.players.filter(p => p.peer && !p.host && !p.ok); if (cho.length) return this.send(this.players.find(p => p.host), { t: 'err', m: `Chưa sẵn sàng: ${cho.map(p => p.name).join(', ')}` });
    if (this.chia === 'rand' && !this.pb) this.chiaDoi(); if (this.pb) this.thaBoss(lvl); else if (!this.count(0) || !this.count(1)) this.fill(lvl);
    this.mapId = this.map === 'rand' ? this.pb ? BOSS[this.pb].map : pick(MAP_IDS) : this.map; this.seed = Math.floor(Math.random() * 1e9); if (this.vk === 'rand') this.boNgau(); const so = this.pb ? this.count(0) : this.players.length; this.T = new Terrain(rongTran(so)).generate(this.mapId, this.seed); this.ops = []; this.turnNo = 0; this.cur = null; this.giong = false; this.trungCuc = 0; this.laLuc = 3 + Math.floor(Math.random() * 4); this.giuGio = false;
    const r = rng(this.seed + 5);
    const rai = this.pb ? null : this.T.raiCho(this.players.map(p => p.team), r), dung = new Map(rai?.map((s, i) => [this.players[i], s]));
    for (const t of [0, 1]) { const ps = this.players.filter(p => p.team === t), sp = rai ? ps.map(p => dung.get(p)) : this.T.spawns(t, ps.length, r);
      ps.forEach((p, i) => { const c = CHARS[p.char], hp = p.boss ? p.con ? 260 : mauBoss(this.count(0), p.lvl) : Math.round(c.hp + chiSo(p).mau); Object.assign(p, { x: sp[i].x, y: sp[i].y, f: t ? -1 : 1, a: 45, hp, maxHp: hp, gau: !p.boss && p.tb[3] === 'gau', gian: false, chan: false, alive: true, delay: Math.random() * 60 + (p.peer ? 0 : 60), rage: p.tb[3] === 'keo' ? 45 : 0, shield: !p.boss && p.tb[3] === 'khien', burn: 0, burnN: 0, chill: false, hu: [], nay: [], docN: 0,
        items: Object.fromEntries(p.sup.map(k => [k, 0])), pcd: 0, tk: null, phep: 0, xin: false, to: 0, giuKhien: false, tl: tlMax(p), an: 0, mien: false, dealt: 0, kills: 0, dung: new Set(), move: 0, fx: {} }); p.def = this.giap(p); }); }
    if (rai) for (const p of this.players) { const e = this.players.filter(q => q.team !== p.team).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]; if (e) p.f = e.x >= p.x ? 1 : -1; } /* quay mặt về phía địch gần nhất */
    this.vuiMoi(); this.khanMoi(); this.soiMoi(); this.phase = 'intro'; this.rollWind(true); this.sync(); this.cast(this.startMsg()); this.wait(2600, () => this.nextTurn()); this.run();
  }
  /** Chia đội ngẫu nhiên: người thật chia đều hai bên trước, rồi tới máy */
  chiaDoi() { const tron = a => a.map(p => [Math.random(), p]).sort((x, y) => x[0] - y[0]).map(z => z[1]), dem = [0, 0]; for (const p of [...tron(this.players.filter(p => p.peer)), ...tron(this.players.filter(p => !p.peer))]) { const t = dem[0] === dem[1] ? +(Math.random() < .5) : dem[0] < dem[1] ? 0 : 1; p.team = t; dem[t]++; } }
  /** Mỗi người nhận một bộ vũ khí và đồ ngẫu nhiên cho riêng trận này. Đồ tự chọn cất vào goc, hết trận trả lại */
  boNgau() { for (const p of this.players) if (!p.boss) { p.goc ||= { bag: p.bag, sup: p.sup, pet: p.pet, tb: p.tb, nc: p.nc }; const { bag, sup, pet, tb, nc } = mixDo(); Object.assign(p, { bag, sup, pet, tb, nc }); } }
  /** Boss và hai bé con ra trận, hết trận thì đi */
  thaBoss(lvl) { const B = BOSS[this.pb], l = [1, 2, 3].includes(lvl) ? lvl : 2; this.players = this.players.filter(p => !p.boss);
    for (const con of [1, 0, 1]) { const p = this.add({ name: con ? B.con : B.name, bot: con ? 1 : l, char: 'voi', tb: ['trang', 'trang', 'trang', 'nuoc'], pet: 'dua', bt: [con ? 5 : 60, 'tan'] }, 1); Object.assign(p, { boss: this.pb, con, lvl: l, r: con ? 0 : B.r }); } }
  run() { clearInterval(this.timer); this.timer = setInterval(() => this.nhip(), TICK); }
  nhip() { if (this.phase === 'lobby') return; try { this.tick(); } catch (e) { console.error('Lỗi trong phòng', e); this.finish(-1); } }
  pub(p) { return { id: p.id, name: p.name + (p.mat ? MAY : ''), team: p.team, char: p.char, bag: p.bag, sup: p.sup, pet: p.pet, tb: p.tb, nc: p.nc, bt: p.bt, boss: p.boss || '', con: p.con || 0, r: p.r || 0, look: p.look, bot: p.bot, x: p.x, y: p.y, f: p.f, a: Math.round(p.a * 10) / 10, hp: p.hp, maxHp: p.maxHp, alive: p.alive, rage: Math.round(p.rage), shield: p.shield, burn: p.burnN > 0, bn: [p.burn, p.burnN], chill: p.chill, hu: [...new Set([...p.nay, ...p.hu])], docN: p.docN, an: p.an, tl: p.tl, items: p.items, pcd: p.pcd, delay: Math.round(p.delay), dealt: p.dealt, kills: p.kills, phep: p.phep || 0, xin: p.xin ? 1 : 0, to: p.to || 0 }; }
  startMsg() { return { t: 'start', map: this.mapId, seed: this.seed, w: this.T.W, ops: this.ops, ...this.vuiMang(), wind: this.wind, players: this.players.map(p => this.pub(p)), turn: this.phase === 'turn' ? this.turnMsg() : null }; }
  turnMsg() { return { t: 'turn', id: this.cur.id, n: this.turnNo, ...this.vuiMang(), wind: this.wind, left: Math.max(0, this.deadline - Date.now()), total: this.turnSec * 1000, move: this.cur.move, order: this.order(), mult: this.mult(), players: this.players.map(p => { const o = this.pub(p); delete o.bag; delete o.sup; delete o.pet; delete o.tb; delete o.nc; delete o.bt; delete o.look; delete o.maxHp; return o; }) }; }
  order() { const v = this.players.filter(p => p.alive).map(p => ({ id: p.id, d: p.delay })), out = []; if (this.cur?.alive) { out.push(this.cur.id); v.find(q => q.id === this.cur.id).d += 600; }
    const dai = Math.max(8, v.length); while (out.length < dai && v.length) { v.sort((a, b) => a.d - b.d); out.push(v[0].id); v[0].d += 620; } return out; }
  mult() { return this.turnNo > 45 ? 2 : this.turnNo > 28 ? 1.5 : 1; }
  rollWind(force) { if (!force && Math.random() < .55) return; const s = Math.round(Math.random() ** 1.3 * 24), a = Math.random() * Math.PI * 2; this.wind = { s, a: +a.toFixed(3), x: +(Math.cos(a) * s).toFixed(2), y: +(Math.sin(a) * s * .5).toFixed(2) }; }
  wait(ms, fn) { this.nextAt = Date.now() + ms; this.nextFn = fn; }
  /** Chuyện lạ của bản đồ, xen giữa hai lượt. Không bao giờ hạ gục ai, chỉ làm trận đổi chiều */
  troi() {
    const L = LA[this.mapId], ai = this.players.find(p => p.id === this.trungCuc && p.alive), xau = L?.kieu === 'roi' || L?.kieu === 'gio'; this.trungCuc = 0; if (!L || (xau ? !ai : this.turnNo < this.laLuc)) return false; this.laLuc = this.turnNo + 5 + Math.floor(Math.random() * 4); this.phase = 'wait'; this.cur = null;
    const S = this.players.filter(p => p.alive), nguoi = S.filter(p => !p.boss), m = { t: 'troi', k: this.mapId, h: Math.random() < .5 ? -1 : 1, p: [] };
    if (L.kieu === 'roi') { for (const h of [-1, 1]) { const x = Math.max(20, Math.min(this.T.W - 20, Math.round(ai.x + h * (20 + Math.random() * 100)))), y = this.T.ground(x); if (y > 0) m.p.push([x, y]); } }
    else if (L.kieu === 'qua') { const p = pick(nguoi.length ? nguoi : S); m.p.push([p.x, p.y]); m.id = p.id; } else if (L.kieu === 'gio') { const s = 17 + Math.floor(Math.random() * 8), a = (m.h > 0 ? 0 : Math.PI) + (Math.random() - .5) * .9; this.wind = { s, a: +a.toFixed(3), x: +(Math.cos(a) * s).toFixed(2), y: +(Math.sin(a) * s * .5).toFixed(2) }; this.giuGio = true; m.wind = this.wind; }
    if (L.kieu === 'roi' && !m.p.length) return false; this.cast(m);
    const mau = (p, v, k) => { v = v > 0 ? Math.min(v, p.maxHp - p.hp) : -Math.min(-v, p.hp - 1); if (v) { p.hp += v; this.cast({ t: 'hp', id: p.id, v, hp: p.hp, k }); } };
    this.wait(LA_ROI * 1000, () => { if (L.kieu === 'hoi') for (const p of nguoi) mau(p, 160, 'heal'); else if (L.kieu === 'no') for (const p of nguoi) this.them(p, 25); else if (L.kieu === 'qua') { const p = this.players.find(p => p.id === m.id); mau(p, 300, 'heal'); this.them(p, 30); }
      else if (L.kieu === 'roi') for (const p of S) for (const [x, y] of m.p) { const d = Math.hypot(p.x - x, p.y - y) - (p.r || 0); if (d > 78) continue; mau(p, -Math.round(150 * (1 - .5 * Math.max(0, d) / 78) * (1 - (p.def || 0)) * (p.shield ? .5 : 1)), 'burn'); if (p.r || p.hp < 260) continue; if (L.doc) p.docN = 2; if (L.lanh) p.chill = true; if (L.chay) { p.burn = 35; p.burnN = 2; } }
      this.wait((LA_DAI - LA_ROI) * 1000, () => this.nextTurn()); }); return true;
  }
  nextTurn() {
    if (this.checkEnd() || this.vui() || this.vuiLuot !== this.turnNo && this.troi()) return;
    { const b = this.players.find(p => p.r); if (b && !b.alive) for (const q of this.players) if (q.con && q.alive) { q.alive = false; q.hp = 0; this.cast({ t: 'ko', id: q.id }); } if (this.checkEnd()) return; if (b && !b.gian && b.hp < b.maxHp * .5) { b.gian = true; b.rage = RAGE_MAX; this.cast({ t: 'gian', id: b.id }); } }
    if (this.pb && this.turnNo > 30 + 12 * this.count(0)) { /* phó bản kéo dài quá thì giông nổi lên, ai cũng mất máu, để trận luôn có kết thúc */
      if (!this.giong) { this.giong = true; this.chat(null, 'Giông nổi lên, mỗi lượt ai cũng mất máu!', 1); } for (const q of this.players) if (q.alive) { const v = Math.min(q.hp, Math.round(q.maxHp * .07)); q.hp -= v; this.cast({ t: 'hp', id: q.id, v: -v, hp: q.hp, k: 'burn' }); if (q.hp <= 0) { q.alive = false; this.cast({ t: 'ko', id: q.id }); } } if (this.checkEnd()) return; }
    const p = this.players.filter(p => p.alive).sort((a, b) => a.delay - b.delay)[0], base = p.delay; for (const q of this.players) q.delay -= base;
    this.cur = p; this.turnNo++; this.diVat(); p.shield = p.giuKhien; p.giuKhien = false; p.chan = !p.boss && !!PETS[p.pet].chan; p.tl = tlMax(p); p.pcd = Math.max(0, p.pcd - 1); for (const k in p.items) p.items[k] = Math.max(0, p.items[k] - 1); p.dung = new Set(); p.fx = {}; p.an = Math.max(0, p.an - 1); p.nay = p.hu; p.hu = []; p.mienKhoa = !!biKhoa(p.nay); /* vừa bị khoá thì không bị khoá tiếp lượt kế */ p.move = p.r || p.nay.includes('dinh') ? 0 : Math.round(this.di(p) * (p.chill ? .3 : 1)); p.chill = false; this.them(p, 17); if (this.giuGio) this.giuGio = false; else this.rollWind();
    if (p.burnN > 0 || p.docN > 0) { const v = Math.min((p.burnN-- > 0 ? Math.round(p.burn * 1.6) : 0) + (p.docN-- > 0 ? 55 : 0), p.hp); p.burnN = Math.max(0, p.burnN); p.docN = Math.max(0, p.docN); p.hp -= v; this.cast({ t: 'hp', id: p.id, v: -v, hp: p.hp, k: 'burn' }); if (p.hp <= 0) { p.alive = false; this.cast({ t: 'ko', id: p.id }); this.phase = 'wait'; return this.wait(1500, () => this.nextTurn()); } }
    const hoi = p.boss ? 0 : (PETS[p.pet].hoi || 0) + (chiSo(p).bo === 'tim' ? 35 : 0) + (p.gau && p.hp < p.maxHp * .35 ? (p.gau = false, 300) : 0); if (hoi && p.hp < p.maxHp) { const v = Math.min(hoi, p.maxHp - p.hp); p.hp += v; this.cast({ t: 'hp', id: p.id, v, hp: p.hp, k: 'heal' }); }
    if (p.r) p.nay = p.nay.filter(k => k !== 'bang'); if (p.nay.includes('bang')) { p.nay = []; p.mien = true; p.delay += 520; this.cast({ t: 'skip', id: p.id, bang: 1 }); this.phase = 'wait'; return this.wait(1300, () => this.nextTurn()); }
    p.mien = false; if (p.hack && p.peer) return this.boQua(p); this.batDau(p);
  }
  batDau(p) { /* địch gần nhất đứng ngoài tầm bắn thì lượt này đi được xa gấp ba */ if (p.move && Math.min(...this.players.filter(q => q.alive && q.team !== p.team).map(q => Math.abs(q.x - p.x))) > 2250) p.move *= 3; this.phase = 'turn'; this.began = Date.now(); this.deadline = this.began + this.turnSec * 1000; this.cast(this.turnMsg()); this.bot = p.peer ? null : { at: Date.now() + 700, g: think(this, p) }; this.maHen(); }
  checkEnd() { const a = [0, 1].map(t => this.players.some(p => p.team === t && p.alive)); if (a[0] && a[1]) return false; this.finish(a[0] ? 0 : a[1] ? 1 : -1); return true; }
  finish(win) {
    clearInterval(this.timer); this.timer = null; this.phase = 'lobby'; this.cur = null; this.nextFn = null; this.bot = null; const boss = this.pb, lay = this.danhHieu(); this.khanCuoi(win); for (const p of this.players) p.ok = false;
    this.cast({ t: 'over', win, pb: boss, stats: this.players.filter(p => !p.con).map(p => ({ id: p.id, name: p.name, team: p.team, char: p.char, look: p.look, bag: p.bag, nc: p.nc, bt: p.bt, boss: p.boss || '', dealt: p.dealt || 0, kills: p.kills || 0, lay: lay[p.id] || '', pha: p.tk?.pha || 0 })).sort((a, b) => b.dealt - a.dealt) }); this.players = this.players.filter(p => !p.boss && !p.mat); for (const p of this.players) if (p.goc) { Object.assign(p, p.goc); p.goc = null; } this.sync();
  }
  tick() {
    const now = Date.now();
    if (this.nextFn) { if (now < this.nextAt) return; const f = this.nextFn; this.nextFn = null; return f(); }
    if (this.phase !== 'turn') return; const p = this.cur; this.maTick(now);
    if (this.bot) { if (now < this.bot.at) return; const b = this.bot;
      if (!b.plan) { const t = performance.now(); let r; do r = b.g.next(); while (!r.done && performance.now() - t < 7); if (r.done) { b.plan = r.value; b.at = now + 250; p.f = r.value.f; this.cast({ t: 'pos', id: p.id, x: p.x, y: p.y, f: p.f, m: p.move }); this.cast({ t: 'aim', id: p.id, a: +b.plan.a.toFixed(1) }); this.cast({ t: 'cam', id: p.id, w: b.plan.w }); } return; }
      if (b.plan.items.length) { b.at = now + 480; return this.useItem(p, b.plan.items.shift()); }
      p.a = b.plan.a; if (!b.charged) { b.charged = true; b.at = now + 300 + 1300 * b.plan.p; return this.cast({ t: 'charge', id: p.id, on: 1 }); }
      const l = b.lech ? (Math.random() < .5 ? -1 : 1) : 0; /* bị ma che mắt thì bắn lệch */ return this.fire(p, b.plan.a + l * (4 + Math.random() * 6), b.plan.p + l * (.03 + Math.random() * .05), b.plan.w); }
    if (now > this.deadline + 1500) { this.tru(p); p.delay += 520; p.nay = []; this.cast({ t: 'skip', id: p.id }); this.phase = 'wait'; this.wait(700, () => this.nextTurn()); }
  }
  /** Máy người chơi tự đi cho mượt, trọng tài kiểm tra lại quãng đường và chỗ đứng */
  setPos(p, m) {
    if (![m.x, m.y].every(Number.isInteger) || Date.now() - (p.truotLuc || 0) < 350) return; if (m.f === 1 || m.f === -1) p.f = m.f; const d = Math.abs(m.x - p.x);
    if (d && d <= p.move + 1 && m.x > 5 && m.x < this.T.W - 5 && this.T.solid(m.x, m.y) && !this.T.solid(m.x, m.y - 6)) { p.x = m.x; p.y = m.y; p.move = Math.max(0, Math.min(p.move - d, m.m | 0)); }
    this.cast({ t: 'pos', id: p.id, x: p.x, y: p.y, f: p.f, m: p.move });
  }
  /** Quãng đường đi mỗi lượt và phần máu được giảm, tính cả thú cưng với trang bị */
  di(p) { const C = chiSo(p); return CHARS[p.char].move * (PETS[p.pet].di || 1) * (1 + C.nhanh / 100) * (C.bo === 'gio' ? 1.25 : 1); }
  giap(p) { if (p.boss) return p.con ? 0 : .06; const C = chiSo(p); return CHARS[p.char].def + (PETS[p.pet].thu || 0) + C.thu / 100 + (C.bo === 'da' && p.hp < p.maxHp * .3 ? .12 : 0); }
  /** Boss mạnh yếu theo độ khó, còn nửa máu thì nổi giận */
  manh(p) { return !p.boss ? 1 : [0, .32, .52, .78][p.lvl] * (p.con ? .45 : 1) * (p.gian ? 1.2 : 1); }
  /** Tăng nộ, có tính thú cưng */
  them(p, v) { p.rage = Math.min(RAGE_MAX, p.rage + v * (PETS[p.pet].no || 1)); }
  /** Dùng nhiều đồ thì lượt sau tới chậm hơn */
  tru(p) { p.delay += Math.max(0, tlMax(p) - p.tl) * .8; }
  /** Gió mà đạn của p chịu, thú Diều Giấy làm nhẹ đi */
  gio(p) { const g = PETS[p.pet].gio; return g ? { ...this.wind, x: this.wind.x * g, y: this.wind.y * g } : this.wind; }
  /** Chiêu của thú cưng: tốn thể lực, dùng xong chờ vài lượt */
  thu(p) {
    const S = PETS[p.pet].chieu, loi = m => this.send(p, { t: 'err', m }), doi = this.players.filter(q => q.alive && q.team === p.team); { const h = biKhoa(p.nay); if (h) return loi(`Đang bị ${HU[h].name.toLowerCase()}, thú cưng không ra chiêu được.`); }
    const bao = (on, them) => this.cast({ t: 'thu', id: p.id, on, pcd: p.pcd, tl: p.tl, fx: Object.keys(p.fx), rage: Math.round(p.rage), wind: this.wind, move: p.move, ...them });
    if (p.fx.thu) { delete p.fx.thu; p.tl += S.tl; p.pcd = 0; return bao(0); }
    if (p.pcd > 0) return loi(`Thú cưng còn nghỉ ${p.pcd} lượt.`); if (p.tl < S.tl) return loi('Không đủ thể lực.');
    if (p.pet === 'trong' && p.rage >= RAGE_MAX) return loi('Nộ đang đầy.'); p.tl -= S.tl; p.pcd = S.cd - (p.tb[3] === 'sach' ? 1 : 0); let them;
    switch (p.pet) {
      case 'soi': case 'may': p.fx.thu = true; break;
      case 'dua': for (const q of doi) q.shield = true; them = { khien: doi.map(q => q.id) }; break;
      case 'suong': for (const q of doi) { q.burnN = q.docN = 0; q.chill = false; const v = Math.min(200, q.maxHp - q.hp); if (v > 0) { q.hp += v; this.cast({ t: 'hp', id: q.id, v, hp: q.hp, k: 'heal' }); } } them = { sach: doi.map(q => q.id) }; break;
      case 'pin': p.tl += 100; break; case 'trong': p.rage = Math.min(RAGE_MAX, p.rage + 40); break;
      case 'dieu': this.wind = { ...this.wind, s: 0, x: 0, y: 0 }; break;
      case 'banh': if (!p.nay.includes('dinh')) p.move = Math.round(this.di(p)); }
    bao(1, them);
  }
  useItem(p, k) {
    if (k === 'thu') return this.cur === p && this.phase === 'turn' ? this.thu(p) : undefined;
    const I = Object.hasOwn(ITEMS, k) && ITEMS[k], loi = m => this.send(p, { t: 'err', m }); if (this.cur !== p || this.phase !== 'turn' || !I) return; { const h = biKhoa(p.nay); if (h) return loi(`Đang bị ${HU[h].name.toLowerCase()}, không dùng được đồ.`); }
    const bo = q => { delete p.fx[q]; p.tl += ITEMS[q].tl; if (ITEMS[q].cd) p.items[q] = 0; }, xong = on => this.cast({ t: 'item', id: p.id, k, on, items: p.items, tl: p.tl, fx: Object.keys(p.fx), rage: Math.round(p.rage), wind: this.wind });
    if (p.fx[k]) { bo(k); return xong(0); }
    if (I.cd && p.items[k] > 0) return loi(`Món này còn chờ ${p.items[k]} lượt.`); if (p.dung.has(k)) return loi('Món này mỗi lượt dùng một lần.');
    const ra = khacNhau(k, Object.keys(p.fx)); if (p.tl + ra.reduce((s, q) => s + ITEMS[q].tl, 0) < I.tl) return loi('Không đủ thể lực.');
    if (k === 'mau' && p.hp >= p.maxHp) return loi('Máu đang đầy.'); if (k === 'no' && p.rage >= RAGE_MAX) return loi('Nộ đang đầy.');
    ra.forEach(bo); p.tl -= I.tl; if (I.cd) p.items[k] = I.cd - (p.tb[3] === 'sach' ? 1 : 0);
    if (GAN.has(k)) p.fx[k] = true; else { p.dung.add(k);
      if (k === 'mau' || k === 'nhom') for (const q of k === 'mau' ? [p] : this.players.filter(q => q.alive && q.team === p.team)) { const v = Math.min(k === 'mau' ? 500 : 300, q.maxHp - q.hp); if (v > 0) { q.hp += v; this.cast({ t: 'hp', id: q.id, v, hp: q.hp, k: 'heal' }); } }
      else if (k === 'khien') p.shield = true; else if (k === 'an') p.an = 2; else if (k === 'no') p.rage = Math.min(RAGE_MAX, p.rage + 50); else if (k === 'gio') this.rollWind(true); }
    xong(1);
  }
  /** Vật treo của bản đồ, kèm chỗ đạn sẽ bị ném tới nếu chạm: người bắn, một người bất kỳ, hoặc chỗ trống */
  chonBien(p) { const c = cucBien(this.mapId, this.seed, this.T.W); if (!c) return null; const L = this.players.filter(q => q.alive), r = Math.random(), q = r < .3 ? p : r < .8 ? pick(L) : null, x = q ? q.x : 120 + Math.random() * (this.T.W - 240);
    return { ...c, den: { x, y: q ? q.y - (q.r || 26) : Math.max(300, this.T.ground(Math.round(x))) } }; }
  fire(p, a, pow, w) {
    const K = kit(p); if (this.cur !== p || this.phase !== 'turn' || !Number.isFinite(a) || !Number.isFinite(pow) || !K[w]) return;
    const C = CHARS[p.char]; if (w >= POW0 && (p.rage < RAGE_MAX || biKhoa(p.nay))) w -= POW0;
    a = Math.max(C.aim[0], Math.min(C.aim[1], a)); pow = Math.max(.03, Math.min(1, pow)); p.a = a; if (p.nay.includes('choang')) a += (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 4); this.phase = 'shot'; this.bot = null; const plane = !!p.fx.plane, big = w >= POW0 && !plane, fx = Object.keys(p.fx), D = tinhDo(fx, big), bang = !!p.fx.bang;
    for (const q of this.players) q.def = this.giap(q); const C2 = chiSo(p), bk = !plane && Math.random() * 100 < C2.may, sau = p.delay;
    const V = this.players.map(Sim.view), me = V.find(v => v.id === p.id);
    const pet = PETS[p.pet], ru = p.fx.thu && p.pet === 'may' && !plane, he = this.mult() * D.he * this.manh(p) * (1 + (C2.cong + (w >= 0 && !p.boss ? suc(p.nc?.[w % POW0] || 0) : 0)) / 100) * (big && C2.bo === 'lua' ? 1.12 : 1) * (bk ? C2.bo === 'la' ? 1.8 : 1.5 : 1) * (big ? 1 : pet.suc || 1) * (p.fx.thu && p.pet === 'soi' ? 1.6 : 1) * (p.nay.includes('yeu') ? .67 : 1) * (p.xin ? 1.5 : 1), s = new Sim(this.T, V, this.gio(p), me, { mult: Number.isFinite(he) ? he : 1, nhe: (this.turnNo <= this.players.length ? .4 : 1) * (D.n > 1 || D.tia ? .45 : 1), hoi: D.he * 1.5, bang, dan: !!p.fx.dan, bien: plane ? null : this.chonBien(p), luat: plane ? '' : this.luat?.k, vat: this.vat }).shoot(me, p.f, a, pow, plane ? 'plane' : K[w].key, D);
    this.soiTrung(p, s, plane); if (s.daBien) this.trungCuc = p.id; this.ops.push(...s.ops); p.nay = []; if (big) p.rage = 0; this.tru(p); p.delay += (plane ? 450 : K[w].delay) + (Date.now() - this.began) / 1000 * 6; p.delay = sau + (p.delay - sau) * (1 - Math.min(40, C2.nhanh) / 100) * (p.r ? [1, 1, .72, .56, .46][this.count(0)] : p.con ? 1.5 : 1);
    for (const v of V) { const q = this.players.find(q => q.id === v.id), d = s.dealt[v.id] || 0; if (q.alive && !v.alive && q.team !== p.team) p.kills++;
      if (ru && d && v.alive && !v.shield && !v.mienKhoa && q.team !== p.team && !v.hu.includes('choang')) { v.hu.push('choang'); s.ev('status', { who: q.id, s: 'choang' }); }
      if (d && q.team !== p.team) { p.dealt += d; if (!big) this.them(p, d / 26); } if (d) this.them(q, d / 20); if (v.mat) q.rage = Math.max(0, q.rage - v.mat); if (q.shield && !v.shield) q.shield = false;
      q.x = v.x; q.y = v.y; q.hp = v.hp; q.alive = v.alive; if (v.burn) { q.burn = v.burn; q.burnN = 2; } if (v.chill) q.chill = true; if (d) { q.an = 0; if (!bang) q.hu = q.hu.filter(k => k !== 'bang'); } if (v.hu.length && q.chan && q.alive) { q.chan = false; const bo = v.hu.shift(); s.events = s.events.filter(e => !(e.e === 'status' && e.who === q.id && e.s === bo)); s.ev('chan', { who: q.id }); } for (const k of v.hu) if (k === 'doc') q.docN = 3; else if (!q.hu.includes(k)) q.hu.push(k); }
    p.xin = false; /* tung POW thì cả màn dừng lại một nhịp để tụ lực */ const tre = big ? TU_LUC : 0; this.cast({ t: 'shot', id: p.id, tre, bk: bk ? 1 : 0, fx: big ? fx.filter(k => !['x2', 'x3', 'tia'].includes(k)) : fx, w: plane ? -1 : w, a: +a.toFixed(1), f: p.f, p: +pow.toFixed(3), dur: +s.dur.toFixed(2), tracks: goi(s.tracks), ev: s.events }); this.vuiSau(p, s); this.wait((s.dur + tre) * 1000 + 1100, () => this.nextTurn());
  }
  /** Chủ phòng cũ rời đi: người tiếp theo dựng lại phòng từ những gì máy mình đang giữ */
  static tiep(s, me, emit, onChange) {
    const { room, start, turn, ops } = s, r = new Room(room.code, room, emit, onChange); r.nextId = 1 + Math.max(0, ...room.players.map(p => p.id));
    r.players = room.players.filter(p => room.phase !== 'lobby' || p.peer !== s.cu).map(p => ({ ...p, peer: p.peer && p.peer !== s.cu ? p.peer : null, host: p.peer === me, mat: p.mat ? Date.now() : 0, name: p.mat && p.name.endsWith(MAY) ? p.name.slice(0, -MAY.length) : p.name }));
    for (const p of r.players) if (p.hack && p.ma) (r.den ||= new Map()).set(p.ma[1], p.hack);
    for (const p of r.players) if (!p.peer && !p.bot) { p.bot = 2; p.mat = Date.now(); }
    if (room.phase === 'lobby' || !start) { if (room.phase !== 'lobby') r.phase = 'lobby'; return r; }
    r.mapId = start.map; r.seed = start.seed; r.ops = ops; r.T = new Terrain(start.w).generate(start.map, start.seed); for (const o of ops) r.T.op(o); r.wind = turn?.wind || start.wind; r.turnNo = turn?.n || 0; r.laLuc = r.turnNo + 3 + Math.floor(Math.random() * 4); r.trungCuc = 0;
    for (const p of r.players) { const a = start.players.find(q => q.id === p.id), b = turn?.players.find(q => q.id === p.id), l = s.live(p.id); Object.assign(p, { ...a, ...b, ...l, id: p.id, name: p.name, bot: p.bot, peer: p.peer, bag: p.bag, sup: p.sup, pet: okPet(p.pet) ? p.pet : 'soi', tb: okTb(p.tb) ? p.tb : ['trang', 'trang', 'trang', 'nuoc'], nc: okNc(p.nc) ? p.nc : NC0, lvl: p.bot || 2, look: p.look, gau: false, fx: {}, dung: new Set(), mien: false, mienKhoa: false, move: 0, nay: [] }); p.def = r.giap(p); [p.burn, p.burnN] = (b || a).bn; if (!p.alive) p.hp = 0; if (p.id === turn?.id && s.daBan !== false) p.delay += 560; }
    r.vuiMoi(); r.vat = (turn?.vat || start.vat || []).map(v => ({ ...v })); r.vid = 1 + Math.max(0, ...r.vat.map(v => v.id)); r.luat = turn?.luat || null; r.tn = turn?.tn || 0;
    r.phase = 'wait'; r.wait(900, () => r.nextTurn()); r.run(); return r;
  }
  destroy() { clearInterval(this.timer); }
}
Object.assign(Room.prototype, VUI, SOI);
