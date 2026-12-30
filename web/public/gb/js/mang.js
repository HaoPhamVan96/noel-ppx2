// Nối các máy với nhau. Chủ phòng chạy trọng tài (Room), máy khác gửi lệnh và nhận kết quả.
// Bình thường đi qua Firebase của trang Noel. Thêm ?may vào link thì chỉ nối các tab trên cùng một máy (để thử).
import { Room, maKhoa } from '../may/room.js';
const rid = () => Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7), THU = new URLSearchParams(location.search).has('may');

// ---------- đường truyền: mỗi phòng là một bảng khoá -> {p, s} ----------
let fb = null; const nap = s => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = () => no(Error('Không tải được ' + s)); document.head.append(e); });
const firebaseOn = () => fb ||= (async () => {
  if (!self.firebase) for (const n of ['app', 'auth', 'database']) await nap(`https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`);
  if (!firebase.apps.length) await nap(/\.web\.app$/.test(location.host) ? '/__/firebase/init.js' : 'https://noel-ppx2-9561.web.app/__/firebase/init.js');
  const uid = (await firebase.auth().signInAnonymously()).user.uid;
  if (!self.CHO) await nap('../cho.js?v=1'); if (!await CHO.giu(firebase.database(), uid)) throw Error('Chưa nối được máy chủ'); // có ghế mới vào, xem cho.js
  // vào thẳng Gunbound, chưa đặt tên ở trang Noel: lấy tên trong game để bảng người online có tên
  const ten = firebase.database().ref('names/' + uid), tg = document.getElementById('name')?.value.trim().slice(0, 24); if (tg) ten.once('value').then(s => s.exists() || ten.set(tg)).catch(() => {});
  return { db: firebase.database(), uid };
})().catch(e => { fb = null; throw e; });

async function moFirebase(name, cb, doi) {
  const { db, uid } = await firebaseOn(), base = db.ref('rooms/' + name), mine = new Map(), f = s => cb(s.key, s.val()), g = s => { const v = mine.get(s.key); /* kết nối cũ đóng muộn xoá nhầm ô của mình: ghi lại */ if (v && Date.now() - (v.lai || 0) > 3000) { Object.defineProperty(v, 'lai', { value: Date.now(), writable: true }); base.child(s.key).set(v).catch(() => {}); } cb(s.key, null); }; let dut = false, tung = false;
  const con = db.ref('.info/connected'), up = s => { if (!s.val()) { dut = true; if (tung) doi?.(0); return; } const lai = dut && tung; tung = true; if (dut) { dut = false; for (const [k, v] of mine) { base.child(k).onDisconnect().remove(); base.child(k).set(v).catch(() => {}); } } if (lai) doi?.(1); };
  con.on('value', up); base.on('child_added', f); base.on('child_changed', f); base.on('child_removed', g);
  return { set(k, p, s) { const v = { by: uid, p }; if (s) v.s = s; if (!mine.has(k)) base.child(k).onDisconnect().remove(); mine.set(k, v); return base.child(k).set(v).catch(e => console.warn('Không gửi được', e.message)); },
    del(k) { if (mine.delete(k)) { base.child(k).onDisconnect().cancel(); base.child(k).remove().catch(() => {}); } },
    leave() { con.off('value', up); base.off('child_added', f); base.off('child_changed', f); base.off('child_removed', g); for (const k of [...mine.keys()]) this.del(k); } };
}
async function moMay(name, cb, doi) { // các tab cùng máy
  const bc = new BroadcastChannel('gb/' + name), mine = new Map(); let tat = 0; const say = o => tat || setTimeout(() => { try { bc.postMessage(o); } catch { } }, 45 + Math.random() * 40);
  bc.onmessage = ({ data: d }) => { if (tat) return; if (d.hi) for (const [k, v] of mine) say({ k, v }); else cb(d.k, d.v); }; say({ hi: 1 });
  const del = k => { if (mine.delete(k)) bc.postMessage({ k, v: null }); }, bye = () => { for (const k of [...mine.keys()]) del(k); }; addEventListener('pagehide', bye);
  return { set(k, p, s) { const v = { p, s }; mine.set(k, v); say({ k, v }); }, del, /** giả rớt mạng để thử */ rot() { for (const k of mine.keys()) bc.postMessage({ k, v: null }); tat = 1; doi?.(0); }, noi() { tat = 0; for (const [k, v] of mine) say({ k, v }); say({ hi: 1 }); doi?.(1); }, leave() { bye(); removeEventListener('pagehide', bye); setTimeout(() => bc.close(), 300); } };
}
const mo = (n, cb, doi) => (THU ? moMay : moFirebase)('gb2-' + n, cb, doi);

// ---------- phòng ----------
const VONG = 24, MAX = 4300; // số ô thư xoay vòng, cỡ tối đa mỗi ô
export class Mang {
  constructor(nhan, kh) { this.nhan = nhan; this.kh = kh; /* mã của tab này và của máy này, để nhận lại ghế cũ */ this.peer = rid(); this.rooms = new Map(); this.ph = null; this.sanh = null; }
  // ----- sảnh -----
  async vaoSanh() { if (this.sanh) return this.veSanh(); this.sanh = await mo('sanh', (k, v) => { if (v) { try { this.rooms.set(k, JSON.parse(v.p)); } catch { } } else this.rooms.delete(k); this.veSanh(); }); this.khai(); this.veSanh(); }
  veSanh() { clearTimeout(this.tv); this.tv = setTimeout(() => this.nhan({ t: 'rooms', rooms: [...this.rooms.values()].filter(r => r.c && !r.a && r.h > 0), online: this.rooms.size + (this.rooms.has(this.peer) ? 0 : 1) }), 80); }
  khai() { if (!this.sanh) return; const r = this.ph?.R, s = JSON.stringify(r && !this.ph.solo ? r.info() : { o: 1 }); if (s !== this.dk) { this.dk = s; this.sanh.set(this.peer, s); } }
  // ----- vào phòng -----
  async tao(opt, u, solo) { const code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join(''), mk = maKhoa(code, opt.pass), ph = this.moi(code, { ...u, mk }); ph.pass = opt.pass || ''; ph.solo = solo;
    ph.R = new Room(code, { ...opt, mk }, (m, to) => this.phat(ph, m, to), () => this.khai()); ph.R.solo = !!solo; if (!solo) { await this.noi(ph); if (this.ph !== ph) return; }
    ph.R.on(this.peer, { t: 'join', ...ph.u }); return ph; }
  async noi(ph) { const net = await mo(ph.code, (k, v) => this.den(ph, k, v), on => this.doiMang(ph, on)); if (this.ph !== ph) return net.leave(); ph.net = net; ph.on = 1; if (ph.R) net.set('c-' + this.peer, JSON.stringify({ n: ph.u.name, q: [] })); this.nhip(ph); }
  /** Đường mạng của máy này đứt hoặc nối lại. Nối lại thì xin vào đúng ghế cũ */
  doiMang(ph, on) { if (this.ph !== ph || !ph.net) return; ph.on = on; ph.im = 0; this.nhan({ t: 'mang', on }); if (on) this.thoai?.lai(); if (on && !ph.R) this.xinVao(ph); }
  xinVao(ph) { ph.next = null; ph.buf.clear(); this.lenh(ph, { t: 'join', ...ph.u, xem: ph.xem }); this.hen(ph); }
  /** Không ai trả lời: còn giữ được trận dở thì tự dựng lại, không thì báo phòng đã đóng */
  hen(ph) { clearTimeout(ph.han); ph.han = setTimeout(() => { if (this.ph !== ph || ph.next || ph.R) return; const d = ph.du || this.anh(ph); if (d && ph.on) return this.dung(ph, d); this.roi(); this.nhan({ t: 'hong', m: 'Phòng này không còn nữa.' }); }, ph.du ? 5000 : 8000); }
  async vao(code, u, xem, du, pass = '') { const ph = this.moi(code, { ...u, mk: maKhoa(code, pass) }); ph.pass = pass; ph.xem = xem; ph.du = du; await this.noi(ph); if (this.ph === ph) this.xinVao(ph); }
  /** Ảnh chụp trận đang đánh, đủ để dựng lại nếu trang bị tải lại */
  anh(ph) { return ph.start && ph.turn && ph.room?.phase === 'play' ? { code: ph.code, solo: ph.solo ? 1 : 0, peer: this.peer, ep: ph.ep, room: ph.room, start: { ...ph.start, ops: [] }, turn: ph.turn, ops: ph.ops, daBan: !!ph.daBan, luc: Date.now() } : null; }
  /** Dựng lại trận từ ảnh chụp, mình làm chủ phòng, ai chưa vào lại thì máy đánh thay */
  dung(ph, d) { ph.du = null; ph.ep = Math.max(ph.ep, d.ep || 1) + 1; ph.seq = 0; ph.out = []; ph.last = new Map(); ph.next = null; ph.buf.clear(); const room = { ...d.room, players: d.room.players.map(p => ({ ...p, peer: p.peer === d.peer ? this.peer : 0 })) };
    if (!room.players.some(p => p.peer)) { this.roi(); return this.nhan({ t: 'hong', m: 'Trận này đã kết thúc.' }); }
    ph.R = Room.tiep({ room, start: d.start, turn: d.turn, ops: [...d.ops], cu: '', daBan: d.daBan, live: () => ({}) }, this.peer, (m, to) => this.phat(ph, m, to), () => this.khai()); ph.R.solo = !!ph.solo; ph.R.on(this.peer, { t: 'join', ...ph.u }); this.donNguoi(ph, new Set()); this.khai(); }
  /** Đang xem mà muốn chơi: xin ghế ngay trong phòng, không cần thoát ra */
  /** Chủ phòng đặt, đổi hoặc bỏ mật khẩu */
  datPass(p) { const ph = this.ph; if (!ph?.R) return; ph.pass = p; ph.u.mk = maKhoa(ph.code, p); this.gui({ t: 'set', mk: ph.u.mk }); }
  ngoi(u) { const ph = this.ph; if (!ph) return; ph.xem = 0; ph.u = { ...ph.u, ...u }; this.gui({ t: 'join', ...ph.u }); }
  choiTiep(d, u) { if (!d.solo) return this.vao(d.code, u, 0, d); const ph = this.moi(d.code, u); ph.solo = true; this.dung(ph, d); }
  /** Chủ phòng mới nhận những người đang có mặt. Ai đang xin vào thì xử lý đúng lời xin của họ */
  donNguoi(ph, quen) { for (const [p, v] of Object.entries(ph.tho || {})) { let q = [], n = 'Khách'; try { ({ q, n } = JSON.parse(v.p)); } catch { } if (!quen.has(p) && q.some(x => x[1].t === 'join')) this.lenhDen(ph, p, v); else { ph.last.set(p, q.at(-1)?.[0] || 0); ph.R.join(p, { name: n, xem: !quen.has(p) }, 1); } } }
  moi(code, u) { this.roi(); this.ph = { code, u: { ...u, kh: this.kh }, seq: 0, out: [], q: [], cmd: Math.round(performance.now()) /* số lệnh luôn tăng, ra rồi vào lại phòng cũ thì chủ phòng không tưởng là lệnh cũ */, buf: new Map(), c: new Set(), last: new Map(), ep: 1, room: null, start: null, turn: null, ops: [] }; this.ph.u.lan = this.ph.cmd; this.ph.u.rg = 2; /* đời của trang: 2 là mỗi người hai vũ khí */ this.thoai?.moi(this.ph); return this.ph; }
  roi() { const ph = this.ph; if (!ph) return; this.thoai?.roi(); this.ph = null; if (ph.R && !ph.solo) { ph.R.gone(this.peer); this.day(ph); } ph.R?.destroy(); clearInterval(ph.iv); clearTimeout(ph.han); clearTimeout(ph.tk); ph.net?.leave(); this.khai(); }
  gui(m) { const ph = this.ph; if (!ph) return; if (ph.R) ph.R.on(this.peer, m); else this.lenh(ph, m); }
  lenh(ph, m) { const q = ph.q, l = q.at(-1); if (l && l[1].t === m.t && (m.t === 'aim' || m.t === 'pos' || m.t === 'do' || m.t === 'cam')) q.pop(); q.push([++ph.cmd, m]); while (q.length > 8 || JSON.stringify(q).length > 1700) q.shift();
    if (!ph.cho) ph.cho = setTimeout(() => { ph.cho = 0; if (this.ph === ph) ph.net.set('c-' + this.peer, JSON.stringify({ n: ph.u.name, q })); }, 50); }
  // ----- phát tin (chủ phòng) -----
  phat(ph, m, to) { if (!to || to === this.peer) { const s = structuredClone(m); queueMicrotask(() => this.ph === ph && this.xuLy(ph, s)); } if (to === this.peer || ph.solo || !ph.c.size) return;
    if (m.t === 'pos' || m.t === 'aim') { const i = ph.out.findLastIndex(o => o[1].t === m.t && o[1].id === m.id); if (i >= 0 && !ph.out.slice(i).some(o => o[1].t === 'shot' || o[1].t === 'turn')) ph.out.splice(i, 1); } ph.out.push([to || 0, structuredClone(m)]); }
  day(ph) { const o = ph.out; if (!o.length || !ph.net) return; ph.out = []; let g = [], len = 0; const xa = () => { if (g.length) this.o(ph, { m: g }); g = []; len = 0; };
    for (const it of o) { const s = JSON.stringify(it), n = s.length; if (n > MAX) { xa(); const id = ++ph.seq; const parts = []; for (let i = 0; i < s.length;) { let e = Math.min(s.length, i + MAX); while (JSON.stringify(s.slice(i, e)).length > MAX + 200) e -= 300; parts.push(s.slice(i, e)); i = e; } ph.seq = id - 1; parts.forEach((d, i) => this.o(ph, { c: [i, parts.length], d })); continue; } if (len + n > MAX) xa(); g.push(it); len += n + 1; } xa(); }
  o(ph, v) { const n = ++ph.seq; ph.net.set(`h-${this.peer}-${n % VONG}`, '1', JSON.stringify({ n, e: ph.ep, ...v })); }
  nhip(ph) { ph.iv = setInterval(() => { this.canh(ph); if (ph.R) this.day(ph); else if (ph.next && ph.buf.size && ph.tre && Date.now() - ph.tre > 1800) { ph.tre = 0; this.xinVao(ph); } }, 70); }
  /** Chủ phòng im quá lâu (máy treo, máy ngủ) thì người kế tiếp lên thay. Chính máy mình vừa ngủ dậy thì chờ thêm */
  canh(ph) { const t = Date.now(), ngu = t - (ph.nhipCu || t) > 2500; ph.nhipCu = t; if (ph.R || !ph.im || !ph.on) return; if (ngu) ph.im = Math.max(ph.im, t + 9000); if (t > ph.im && ph.next) { ph.im = 0; ph.c.delete(ph.chu); if (ph.tho) delete ph.tho[ph.chu]; this.thay(ph); } }
  // ----- nhận -----
  den(ph, k, v) {
    if (this.ph !== ph) return; const [loai, peer] = k.split('-'); if (loai === 'm' || loai === 'v') return this.thoai?.den(ph, k, v);
    if (loai === 'c') { if (peer === this.peer) return; if (v) { ph.c.add(peer); if (ph.R) this.lenhDen(ph, peer, v); else ph.tho = { ...ph.tho, [peer]: v }; } else { ph.c.delete(peer); if (ph.tho) delete ph.tho[peer]; if (ph.R) { if (!ph.R.who(peer) && !ph.R.xem.some(x => x.peer === peer)) return; ph.R.gone(peer); } else if (peer === ph.chu) this.thay(ph); } return; }
    if (loai !== 'h' || !v?.s || peer === this.peer) return; let o; try { o = JSON.parse(v.s); } catch { return; }
    if (ph.R) { if (o.e > ph.ep || o.e === ph.ep && peer < this.peer) { ph.R.destroy(); ph.R = null; ph.ep = o.e; ph.next = null; ph.chu = peer; this.xinVao(ph); } return; } // người khác đã lên làm chủ
    if (o.e < ph.ep) return; if (o.e > ph.ep || (ph.chu && ph.chu !== peer)) { ph.ep = o.e; ph.next = null; ph.buf.clear(); } ph.chu = peer; ph.buf.set(o.n, o); this.doc(ph);
  }
  doc(ph) {
    if (!ph.next) { const s = [...ph.buf.values()].filter(o => o.m?.some(x => x[0] === this.peer && (x[1].t === 'me' || x[1].t === 'sai' && x[1].r === ph.u.lan))).sort((a, b) => b.n - a.n)[0]; if (!s) return; ph.next = s.n; ph.dau = s.n; clearTimeout(ph.han); }
    for (let o; o = ph.buf.get(ph.next);) { ph.buf.delete(ph.next++); ph.tre = 0; let list = o.m; if (o.c) { if (!o.c[0]) ph.gop = ''; ph.gop += o.d; if (o.c[0] < o.c[1] - 1) continue; list = [JSON.parse(ph.gop)]; }
      let bo = o.n === ph.dau; for (const [to, m] of list) { if (bo && !(to === this.peer && (m.t === 'me' || m.t === 'sai'))) continue; bo = false; if (!to || to === this.peer) this.xuLy(ph, m); if (this.ph !== ph) return; } }
    for (const n of ph.buf.keys()) if (n < ph.next) ph.buf.delete(n); if (ph.buf.size && !ph.tre) ph.tre = Date.now();
  }
  lenhDen(ph, peer, v) { let o; try { o = JSON.parse(v.p); } catch { return; } let l = ph.last.get(peer) || 0; for (const [n, m] of o.q || []) if (n > l) { l = n; ph.last.set(peer, n); ph.R.on(peer, m); } }
  /** Giữ lại đủ dữ liệu để có thể lên làm chủ phòng khi cần */
  xuLy(ph, m) { if (m.t === 'sai' && m.r !== ph.u.lan) return; const g = Date.now(); if (m.t === 'turn') { ph.im = g + m.left + 7000; ph.daBan = false; } else if (m.t === 'shot') { ph.im = g + (m.dur + (m.tre || 0)) * 1000 + 9000; ph.daBan = true; } else if (m.t === 'start') ph.im = g + (m.turn?.left || 4000) + 12000; else if (m.t === 'skip') { ph.daBan = true; ph.im = Math.max(ph.im || 0, g + 9000); } else if (['mo', 'dan', 'bat', 'luat', 'na', 'vat', 'troi'].includes(m.t)) ph.im = Math.max(ph.im || 0, g + 10000); else if (m.t === 'over') { ph.im = 0; ph.start = ph.turn = null; this.luu?.(null); }
    if (m.t === 'room') ph.room = m; else if (m.t === 'start') { ph.start = m; ph.turn = m.turn; ph.ops = [...m.ops]; } else if (m.t === 'turn') ph.turn = m; else if (m.t === 'shot') { for (const e of m.ev) if (e.e === 'op') ph.ops.push(e.o); } else if (m.t === 'kicked' || m.t === 'sai') { this.roi(); } else if (m.t === 'me' && !ph.solo) { ph.trong = 1; this.thoai?.co(ph); /* được vào phòng rồi mới nối tiếng */ } this.nhan(m); if (m.t === 'turn' && this.ph === ph && !ph.xem) this.luu?.(this.anh(ph)); }
  thay(ph) { clearTimeout(ph.tk); ph.tk = setTimeout(() => { if (this.ph !== ph || ph.R || ph.c.has(ph.chu)) return; const cu = ph.chu, ds = (ph.room?.players || []).map(p => p.peer).filter(p => p && p !== cu && (p === this.peer || ph.c.has(p)));
      if (!ds.length) { this.roi(); return this.nhan({ t: 'hong', m: 'Chủ phòng đã rời đi.' }); } if (ds[0] !== this.peer) { ph.tk = setTimeout(() => { if (this.ph !== ph || ph.chu !== cu || ph.R) return; ph.c.delete(ds[0]); if (ph.tho) delete ph.tho[ds[0]]; this.thay(ph); }, 5000); return; } if (!ph.on) return;
      ph.ep++; ph.seq = 0; ph.out = []; ph.last = new Map(); this.song?.();
      ph.R = Room.tiep({ room: ph.room, start: ph.start, turn: ph.turn, ops: ph.ops, cu, daBan: ph.daBan, live: id => this.song?.(id) || {} }, this.peer, (m, to) => this.phat(ph, m, to), () => this.khai());
      ph.R.join(this.peer, ph.u); this.donNguoi(ph, new Set(ds)); this.khai(); }, 900); }
}
// Đồng hồ riêng để trọng tài vẫn chạy khi chủ phòng chuyển sang tab khác
export function dongHo(m) { try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' }))); w.onmessage = () => { if (document.hidden) { const p = m.ph; if (p?.R) { p.R.nhip(); if (!p.solo) m.day(p); } } }; } catch { } }
