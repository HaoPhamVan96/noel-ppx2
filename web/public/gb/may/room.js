// Trọng tài của một phòng. Chạy ngay trong trình duyệt của chủ phòng, không cần máy chủ riêng.
// emit(m, peer?) gửi tin cho mọi người, hoặc cho riêng một người.
import { CHARS, CHAR_IDS, ITEMS, ITEM_IDS, MAPS, MAP_IDS, TURN_SEC, RAGE_MAX, POW0, kit, okBag, okPow, randBag, randPow } from '../chung/data.js';
import { Terrain, W, rng } from '../chung/terrain.js';
import { Sim } from './sim.js';
import { think } from './bot.js';
import { goi } from '../chung/goi.js';
import { okLook, boNgauNhien } from '../js/ro.js';

const pick = a => a[Math.floor(Math.random() * a.length)], TICK = 33;
const BOTS = ['Máy Tèo', 'Máy Tí', 'Máy Mít', 'Máy Bưởi', 'Máy Ổi', 'Máy Mận', 'Máy Sóc', 'Máy Bông'];
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, n);

export class Room {
  constructor(code, { name, size, map, turn, kin }, emit, onChange = () => {}) {
    Object.assign(this, { code, name, size, map, kin: !!kin, turnSec: turn || TURN_SEC, emit, onChange, players: [], xem: [], phase: 'lobby', timer: null, nextId: 1, ops: [] });
  }
  info() { return { c: this.code, n: this.name, h: this.humans(), k: this.players.length, x: this.size * 2, m: this.map, p: this.phase === 'lobby' ? 0 : 1, a: this.kin ? 1 : 0, v: this.xem.length }; }
  send(p, m) { if (p.peer) this.emit(m, p.peer); }
  cast(m) { this.emit(m); }
  sync() { this.cast(this.lobbyMsg()); this.onChange(); }
  lobbyMsg() { return { t: 'room', code: this.code, name: this.name, size: this.size, map: this.map, turn: this.turnSec, kin: this.kin, phase: this.phase === 'lobby' ? 'lobby' : 'play', xem: this.xem.length,
    players: this.players.map(p => ({ id: p.id, peer: p.peer || 0, name: p.name, team: p.team, char: p.char, bag: p.bag, pows: p.pows, look: p.look, ok: p.host || !p.peer || !!p.ok, host: !!p.host, bot: p.bot || 0 })) }; }
  chat(from, m, sys) { this.cast({ t: 'chat', from: from?.name, team: from?.team ?? 2, id: from?.id, m, sys }); }
  count(t) { return this.players.filter(p => p.team === t).length; }
  humans() { return this.players.filter(p => p.peer).length; }
  who(peer) { return this.players.find(p => p.peer === peer); }

  // ---------- vào, ra ----------
  add(u, team = this.count(0) <= this.count(1) ? 0 : 1) {
    const p = { id: this.nextId++, peer: u.peer || null, name: u.name, bot: u.bot || 0, team, char: u.char || pick(CHAR_IDS.filter(c => !this.players.some(q => q.char === c))), bag: okBag(u.bag) ? u.bag : randBag(), pows: okPow(u.pows) ? u.pows : randPow(), look: okLook(u.look) ? u.look : boNgauNhien(), ok: false, host: !!u.peer && !this.players.some(q => q.host) };
    this.players.push(p); return p;
  }
  addBot(team, lvl) { if (this.phase === 'lobby' && this.count(team) < this.size) this.add({ name: BOTS.find(n => !this.players.some(p => p.name === n)) || 'Máy', bot: [1, 2, 3].includes(lvl) ? lvl : 2 }, team); }
  fill(lvl = 2) { for (const t of [0, 1]) while (this.count(t) < this.size) this.addBot(t, lvl); }
  /** Người mới: ngồi ghế trống, không có thì thay một máy, hết chỗ thì xem */
  join(peer, m) {
    const name = clean(m.name, 16) || 'Khách'; let p = this.who(peer);
    if (!p) {
      const char = Object.hasOwn(CHARS, m.char) ? m.char : null; this.xem = this.xem.filter(x => x.peer !== peer);
      if (this.phase === 'lobby' && this.players.length < this.size * 2) p = this.add({ peer, name, char, bag: m.bag, pows: m.pows, look: m.look });
      else { const h = t => this.players.filter(q => q.team === t && q.peer).length, b = this.players.filter(q => !q.peer && (this.phase === 'lobby' || q.alive)).sort((a, b) => h(a.team) - h(b.team) || (b.hp || 0) - (a.hp || 0))[0];
        if (b && !m.xem) { p = b; Object.assign(p, { peer, name, bot: 0, host: !this.players.some(q => q.host) }); if (this.phase === 'lobby') { if (char) p.char = char; if (okBag(m.bag)) p.bag = m.bag; if (okPow(m.pows)) p.pows = m.pows; } if (okLook(m.look)) p.look = m.look; p.ok = false; } else this.xem.push({ peer, name }); }
      this.emit({ t: 'me', id: p ? p.id : -1, code: this.code }, peer); this.sync(); this.chat(null, p ? `${name} vào phòng` : `${name} vào xem`, 1);
    } else { this.emit({ t: 'me', id: p.id, code: this.code }, peer); this.emit(this.lobbyMsg(), peer); }
    if (this.phase !== 'lobby') this.emit(this.startMsg(), peer);
  }
  gone(peer) {
    const x = this.xem.find(x => x.peer === peer); if (x) { this.xem = this.xem.filter(q => q !== x); return this.sync(); }
    const p = this.who(peer); if (!p) return; const name = p.name; p.peer = null; p.dir = 0;
    if (p.host) { p.host = false; const n = this.players.find(q => q.peer); if (n) n.host = true; }
    if (this.phase === 'lobby') this.players = this.players.filter(q => q !== p); else { p.bot = 2; p.name = BOTS.find(n => !this.players.some(q => q.name === n)) || 'Máy'; if (this.cur === p && this.phase === 'turn') this.bot = { at: Date.now() + 600, g: think(this, p) }; }
    this.chat(null, `${name} rời phòng${this.phase === 'lobby' ? '' : ', máy đánh thay'}`, 1); this.sync();
  }
  on(peer, m) {
    if (m.t === 'join') return this.join(peer, m); const p = this.who(peer);
    if (m.t === 'chat') { const s = clean(m.m, 120), f = p || this.xem.find(x => x.peer === peer); if (s && f) this.chat(f, s); return; }
    if (!p) return; const H = p.host && this.phase === 'lobby', L = this.phase === 'lobby', turn = this.phase === 'turn' && this.cur === p && !this.bot;
    if (m.t === 'char' && L && Object.hasOwn(CHARS, m.c)) { p.char = m.c; this.sync(); }
    else if (m.t === 'do' && L) { if (Object.hasOwn(CHARS, m.char)) p.char = m.char; if (okBag(m.bag)) p.bag = m.bag; if (okPow(m.pows)) p.pows = m.pows; if (okLook(m.look)) p.look = m.look; this.sync(); }
    else if (m.t === 'ok' && L) { p.ok = !!m.v; this.sync(); }
    else if (m.t === 'team' && L && [0, 1].includes(m.v) && p.team !== m.v) { if (this.count(m.v) >= this.size) { const b = this.players.find(q => q.team === m.v && !q.peer); if (!b) return this.send(p, { t: 'err', m: 'Đội bên kia đã đủ người.' }); b.team = p.team; } p.team = m.v; this.sync(); }
    else if (m.t === 'set' && H) { if (m.map === 'rand' || Object.hasOwn(MAPS, m.map)) this.map = m.map; if ([15, 25, 40].includes(m.turn)) this.turnSec = m.turn; if ('kin' in m) this.kin = !!m.kin;
      if ([1, 2, 3, 4].includes(m.size)) { for (const t of [0, 1]) while (this.count(t) > m.size) { const b = this.players.findLast(q => q.team === t && !q.peer); if (!b) return this.send(p, { t: 'err', m: 'Đang có nhiều người hơn số chỗ mới.' }); this.players.splice(this.players.indexOf(b), 1); } this.size = m.size; } this.sync(); }
    else if (m.t === 'addbot' && H) { this.addBot(m.v, m.lvl); this.sync(); } else if (m.t === 'fill' && H) { this.fill(m.lvl); this.sync(); }
    else if (m.t === 'kick' && H) { const q = this.players.find(q => q.id === m.id); if (!q || q === p) return; if (q.peer) this.send(q, { t: 'kicked' }); this.players = this.players.filter(z => z !== q); this.sync(); }
    else if (m.t === 'start' && H) this.start(m.lvl);
    else if (m.t === 'pos' && turn) this.setPos(p, m); else if (m.t === 'aim' && turn && Number.isFinite(m.a)) { p.a = m.a; this.cast({ t: 'aim', id: p.id, a: m.a }); }
    else if (m.t === 'charge' && turn) this.cast({ t: 'charge', id: p.id, on: m.on ? 1 : 0 }); else if (m.t === 'item' && turn) this.useItem(p, m.k);
    else if (m.t === 'bo' && turn) { p.delay += 300; p.nay = []; this.cast({ t: 'skip', id: p.id, bo: 1 }); this.phase = 'wait'; this.wait(500, () => this.nextTurn()); }
    else if (m.t === 'fire' && turn) { this.setPos(p, m); this.fire(p, m.a, m.p, m.w); }
  }

  // ---------- trận ----------
  start(lvl = 2) {
    const cho = this.players.filter(p => p.peer && !p.host && !p.ok); if (cho.length) return this.send(this.players.find(p => p.host), { t: 'err', m: `Chưa sẵn sàng: ${cho.map(p => p.name).join(', ')}` });
    if (!this.count(0) || !this.count(1)) this.fill(lvl);
    this.mapId = this.map === 'rand' ? pick(MAP_IDS) : this.map; this.seed = Math.floor(Math.random() * 1e9); this.T = new Terrain().generate(this.mapId, this.seed); this.ops = []; this.turnNo = 0; this.cur = null;
    const r = rng(this.seed + 5);
    for (const t of [0, 1]) { const ps = this.players.filter(p => p.team === t), sp = this.T.spawns(t, ps.length, r);
      ps.forEach((p, i) => { const c = CHARS[p.char]; Object.assign(p, { x: sp[i].x, y: sp[i].y, f: t ? -1 : 1, a: 45, hp: c.hp, maxHp: c.hp, def: c.def, alive: true, delay: Math.random() * 60 + (p.peer ? 0 : 60), rage: 0, shield: false, burn: 0, burnN: 0, chill: false, hu: [], nay: [], docN: 0,
        items: Object.fromEntries(ITEM_IDS.map(k => [k, ITEMS[k].n])), dealt: 0, kills: 0, used: null, move: 0, fx: {} }); }); }
    this.phase = 'intro'; this.rollWind(true); this.sync(); this.cast(this.startMsg()); this.wait(2600, () => this.nextTurn()); this.run();
  }
  run() { clearInterval(this.timer); this.timer = setInterval(() => this.nhip(), TICK); }
  nhip() { if (this.phase === 'lobby') return; try { this.tick(); } catch (e) { console.error('Lỗi trong phòng', e); this.finish(-1); } }
  pub(p) { return { id: p.id, name: p.name, team: p.team, char: p.char, bag: p.bag, pows: p.pows, look: p.look, bot: p.bot, x: p.x, y: p.y, f: p.f, a: Math.round(p.a * 10) / 10, hp: p.hp, maxHp: p.maxHp, alive: p.alive, rage: Math.round(p.rage), shield: p.shield, burn: p.burnN > 0, bn: [p.burn, p.burnN], chill: p.chill, hu: [...new Set([...p.nay, ...p.hu])], docN: p.docN, items: p.items, delay: Math.round(p.delay), dealt: p.dealt, kills: p.kills }; }
  startMsg() { return { t: 'start', map: this.mapId, seed: this.seed, ops: this.ops, wind: this.wind, players: this.players.map(p => this.pub(p)), turn: this.phase === 'turn' ? this.turnMsg() : null }; }
  turnMsg() { return { t: 'turn', id: this.cur.id, n: this.turnNo, wind: this.wind, left: Math.max(0, this.deadline - Date.now()), total: this.turnSec * 1000, move: this.cur.move, order: this.order(), mult: this.mult(), players: this.players.map(p => { const o = this.pub(p); delete o.bag; delete o.pows; delete o.look; delete o.maxHp; return o; }) }; }
  order() { const v = this.players.filter(p => p.alive).map(p => ({ id: p.id, d: p.delay })), out = []; if (this.cur?.alive) { out.push(this.cur.id); v.find(q => q.id === this.cur.id).d += 600; }
    while (out.length < 8 && v.length) { v.sort((a, b) => a.d - b.d); out.push(v[0].id); v[0].d += 620; } return out; }
  mult() { return this.turnNo > 45 ? 2 : this.turnNo > 28 ? 1.5 : 1; }
  rollWind(force) { if (!force && Math.random() < .55) return; const s = Math.round(Math.random() ** 1.3 * 24), a = Math.random() * Math.PI * 2; this.wind = { s, a: +a.toFixed(3), x: +(Math.cos(a) * s).toFixed(2), y: +(Math.sin(a) * s * .5).toFixed(2) }; }
  wait(ms, fn) { this.nextAt = Date.now() + ms; this.nextFn = fn; }
  nextTurn() {
    if (this.checkEnd()) return;
    const p = this.players.filter(p => p.alive).sort((a, b) => a.delay - b.delay)[0], base = p.delay; for (const q of this.players) q.delay -= base;
    this.cur = p; this.turnNo++; p.shield = false; p.used = null; p.fx = {}; p.nay = p.hu; p.hu = []; p.move = p.nay.includes('dinh') ? 0 : Math.round(CHARS[p.char].move * (p.chill ? .3 : 1)); p.chill = false; p.rage = Math.min(RAGE_MAX, p.rage + 17); this.rollWind();
    if (p.burnN > 0 || p.docN > 0) { const v = Math.min((p.burnN-- > 0 ? p.burn : 0) + (p.docN-- > 0 ? 34 : 0), p.hp); p.burnN = Math.max(0, p.burnN); p.docN = Math.max(0, p.docN); p.hp -= v; this.cast({ t: 'hp', id: p.id, v: -v, hp: p.hp, k: 'burn' }); if (p.hp <= 0) { p.alive = false; this.cast({ t: 'ko', id: p.id }); this.phase = 'wait'; return this.wait(1500, () => this.nextTurn()); } }
    this.batDau(p);
  }
  batDau(p) { this.phase = 'turn'; this.began = Date.now(); this.deadline = this.began + this.turnSec * 1000; this.cast(this.turnMsg()); this.bot = p.peer ? null : { at: Date.now() + 700, g: think(this, p) }; }
  checkEnd() { const a = [0, 1].map(t => this.players.some(p => p.team === t && p.alive)); if (a[0] && a[1]) return false; this.finish(a[0] ? 0 : a[1] ? 1 : -1); return true; }
  finish(win) {
    clearInterval(this.timer); this.timer = null; this.phase = 'lobby'; this.cur = null; this.nextFn = null; this.bot = null; for (const p of this.players) p.ok = false;
    this.cast({ t: 'over', win, stats: this.players.map(p => ({ id: p.id, name: p.name, team: p.team, char: p.char, look: p.look, dealt: p.dealt || 0, kills: p.kills || 0 })).sort((a, b) => b.dealt - a.dealt) }); this.sync();
  }
  tick() {
    const now = Date.now();
    if (this.nextFn) { if (now < this.nextAt) return; const f = this.nextFn; this.nextFn = null; return f(); }
    if (this.phase !== 'turn') return; const p = this.cur;
    if (this.bot) { if (now < this.bot.at) return; const b = this.bot;
      if (!b.plan) { const t = performance.now(); let r; do r = b.g.next(); while (!r.done && performance.now() - t < 7); if (r.done) { b.plan = r.value; b.at = now + 250; p.f = r.value.f; this.cast({ t: 'pos', id: p.id, x: p.x, y: p.y, f: p.f, m: p.move }); this.cast({ t: 'aim', id: p.id, a: +b.plan.a.toFixed(1) }); } return; }
      if (b.plan.item && !b.did) { b.did = true; b.at = now + 700; return this.useItem(p, b.plan.item); }
      p.a = b.plan.a; if (!b.charged) { b.charged = true; b.at = now + 300 + 1300 * b.plan.p; return this.cast({ t: 'charge', id: p.id, on: 1 }); }
      return this.fire(p, b.plan.a, b.plan.p, b.plan.w); }
    if (now > this.deadline + 1500) { p.delay += 520; p.nay = []; this.cast({ t: 'skip', id: p.id }); this.phase = 'wait'; this.wait(700, () => this.nextTurn()); }
  }
  /** Máy người chơi tự đi cho mượt, trọng tài kiểm tra lại quãng đường và chỗ đứng */
  setPos(p, m) {
    if (![m.x, m.y].every(Number.isInteger)) return; if (m.f === 1 || m.f === -1) p.f = m.f; const d = Math.abs(m.x - p.x);
    if (d && d <= p.move + 1 && m.x > 5 && m.x < W - 5 && this.T.solid(m.x, m.y) && !this.T.solid(m.x, m.y - 6)) { p.x = m.x; p.y = m.y; p.move = Math.max(0, Math.min(p.move - d, m.m | 0)); }
    this.cast({ t: 'pos', id: p.id, x: p.x, y: p.y, f: p.f, m: p.move });
  }
  useItem(p, k) {
    if (this.cur !== p || this.phase !== 'turn' || p.used || !Object.hasOwn(ITEMS, k) || !p.items[k]) return; if (p.nay.includes('cam')) return this.send(p, { t: 'err', m: 'Đang bị cấm chiêu.' });
    p.items[k]--; p.used = k; p.delay += ITEMS[k].delay;
    if (k === 'heal') { const v = Math.min(260, p.maxHp - p.hp); p.hp += v; this.cast({ t: 'hp', id: p.id, v, hp: p.hp, k: 'heal' }); }
    else if (k === 'shield') p.shield = true; else if (k === 'wind') this.rollWind(true); else p.fx[k] = true;
    this.cast({ t: 'item', id: p.id, k, left: p.items[k], wind: this.wind });
  }
  fire(p, a, pow, w) {
    const K = kit(p); if (this.cur !== p || this.phase !== 'turn' || !Number.isFinite(a) || !Number.isFinite(pow) || !K[w]) return;
    const C = CHARS[p.char]; if (w >= POW0 && (p.rage < RAGE_MAX || p.nay.includes('cam'))) w = 0;
    a = Math.max(C.aim[0], Math.min(C.aim[1], a)); pow = Math.max(.03, Math.min(1, pow)); p.a = a; if (p.nay.includes('choang')) a += (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 4); this.phase = 'shot'; this.bot = null; const plane = !!p.fx.plane, big = w >= POW0 && !plane;
    const V = this.players.map(Sim.view), me = V.find(v => v.id === p.id);
    const s = new Sim(this.T, V, this.wind, me, { mult: this.mult() * (p.fx.power ? 1.4 : 1) * (p.nay.includes('yeu') ? .67 : 1), nhe: this.turnNo <= this.players.length ? .4 : 1 }).shoot(me, p.f, a, pow, plane ? 'plane' : K[w].key, p.fx.dual && !big && !plane);
    this.ops.push(...s.ops); p.nay = []; if (big) p.rage = 0; p.delay += (plane ? 450 : K[w].delay) + (Date.now() - this.began) / 1000 * 6;
    for (const v of V) { const q = this.players.find(q => q.id === v.id), d = s.dealt[v.id] || 0; if (q.alive && !v.alive && q.team !== p.team) p.kills++;
      if (d && q.team !== p.team) { p.dealt += d; if (!big) p.rage = Math.min(RAGE_MAX, p.rage + d / 14); } if (d) q.rage = Math.min(RAGE_MAX, q.rage + d / 12); if (v.mat) q.rage = Math.max(0, q.rage - v.mat); if (q.shield && !v.shield) q.shield = false;
      q.x = v.x; q.y = v.y; q.hp = v.hp; q.alive = v.alive; if (v.burn) { q.burn = v.burn; q.burnN = 2; } if (v.chill) q.chill = true; for (const k of v.hu) if (k === 'doc') q.docN = 3; else if (!q.hu.includes(k)) q.hu.push(k); }
    this.cast({ t: 'shot', id: p.id, w: plane ? -1 : w, a: +a.toFixed(1), f: p.f, p: +pow.toFixed(3), dur: +s.dur.toFixed(2), tracks: goi(s.tracks), ev: s.events }); this.wait(s.dur * 1000 + 1100, () => this.nextTurn());
  }
  /** Chủ phòng cũ rời đi: người tiếp theo dựng lại phòng từ những gì máy mình đang giữ */
  static tiep(s, me, emit, onChange) {
    const { room, start, turn, ops } = s, r = new Room(room.code, room, emit, onChange); r.nextId = 1 + Math.max(0, ...room.players.map(p => p.id));
    r.players = room.players.filter(p => room.phase !== 'lobby' || p.peer !== s.cu).map(p => ({ ...p, peer: p.peer && p.peer !== s.cu ? p.peer : null, host: p.peer === me }));
    for (const p of r.players) if (!p.peer && !p.bot) { p.bot = 2; p.name = BOTS.find(n => !r.players.some(q => q.name === n)) || 'Máy'; }
    if (room.phase === 'lobby' || !start) { if (room.phase !== 'lobby') r.phase = 'lobby'; return r; }
    r.mapId = start.map; r.seed = start.seed; r.ops = ops; r.T = new Terrain().generate(start.map, start.seed); for (const o of ops) r.T.op(o); r.wind = turn?.wind || start.wind; r.turnNo = turn?.n || 0;
    for (const p of r.players) { const a = start.players.find(q => q.id === p.id), b = turn?.players.find(q => q.id === p.id), l = s.live(p.id); Object.assign(p, { ...a, ...b, ...l, id: p.id, name: p.name, bot: p.bot, peer: p.peer, bag: p.bag, pows: p.pows, look: p.look, def: CHARS[p.char].def, fx: {}, used: null, move: 0, nay: [] }); [p.burn, p.burnN] = (b || a).bn; if (p.id === turn?.id) p.delay += 560; }
    r.phase = 'wait'; r.wait(900, () => r.nextTurn()); r.run(); return r;
  }
  destroy() { clearInterval(this.timer); }
}
