// Nối các máy với nhau. Chủ phòng chạy trọng tài (Room), máy khác gửi lệnh và nhận kết quả.
// Bình thường đi qua Firebase của trang Noel. Thêm ?may vào link thì chỉ nối các tab trên cùng một máy (để thử).
import { Room } from '../may/room.js';
const rid = () => Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7), THU = new URLSearchParams(location.search).has('may');

// ---------- đường truyền: mỗi phòng là một bảng khoá -> {p, s} ----------
let fb = null; const nap = s => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = () => no(Error('Không tải được ' + s)); document.head.append(e); });
const firebaseOn = () => fb ||= (async () => {
  if (!self.firebase) for (const n of ['app', 'auth', 'database']) await nap(`https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`);
  if (!firebase.apps.length) await nap(/\.web\.app$/.test(location.host) ? '/__/firebase/init.js' : 'https://noel-ppx2-9561.web.app/__/firebase/init.js');
  const uid = (await firebase.auth().signInAnonymously()).user.uid; return { db: firebase.database(), uid };
})().catch(e => { fb = null; throw e; });

async function moFirebase(name, cb) {
  const { db, uid } = await firebaseOn(), base = db.ref('rooms/' + name), mine = new Map(), f = s => cb(s.key, s.val()), g = s => cb(s.key, null); let dut = false;
  const con = db.ref('.info/connected'), up = s => { if (!s.val()) { dut = true; return; } if (dut) { dut = false; for (const [k, v] of mine) { base.child(k).onDisconnect().remove(); base.child(k).set(v).catch(() => {}); } } };
  con.on('value', up); base.on('child_added', f); base.on('child_changed', f); base.on('child_removed', g);
  return { set(k, p, s) { const v = { by: uid, p }; if (s) v.s = s; if (!mine.has(k)) base.child(k).onDisconnect().remove(); mine.set(k, v); return base.child(k).set(v).catch(e => console.warn('Không gửi được', e.message)); },
    del(k) { if (mine.delete(k)) { base.child(k).onDisconnect().cancel(); base.child(k).remove().catch(() => {}); } },
    leave() { con.off('value', up); base.off('child_added', f); base.off('child_changed', f); base.off('child_removed', g); for (const k of [...mine.keys()]) this.del(k); } };
}
async function moMay(name, cb) { // các tab cùng máy
  const bc = new BroadcastChannel('gb/' + name), mine = new Map(), say = o => setTimeout(() => { try { bc.postMessage(o); } catch { } }, 45 + Math.random() * 40);
  bc.onmessage = ({ data: d }) => { if (d.hi) for (const [k, v] of mine) say({ k, v }); else cb(d.k, d.v); }; say({ hi: 1 });
  const del = k => { if (mine.delete(k)) bc.postMessage({ k, v: null }); }, bye = () => { for (const k of [...mine.keys()]) del(k); }; addEventListener('pagehide', bye);
  return { set(k, p, s) { const v = { p, s }; mine.set(k, v); say({ k, v }); }, del, leave() { bye(); removeEventListener('pagehide', bye); setTimeout(() => bc.close(), 300); } };
}
const mo = (n, cb) => (THU ? moMay : moFirebase)('gb2-' + n, cb);

// ---------- phòng ----------
const VONG = 24, MAX = 4300; // số ô thư xoay vòng, cỡ tối đa mỗi ô
export class Mang {
  constructor(nhan) { this.nhan = nhan; this.peer = rid(); this.rooms = new Map(); this.ph = null; this.sanh = null; }
  // ----- sảnh -----
  async vaoSanh() { if (this.sanh) return this.veSanh(); this.sanh = await mo('sanh', (k, v) => { if (v) { try { this.rooms.set(k, JSON.parse(v.p)); } catch { } } else this.rooms.delete(k); this.veSanh(); }); this.khai(); this.veSanh(); }
  veSanh() { clearTimeout(this.tv); this.tv = setTimeout(() => this.nhan({ t: 'rooms', rooms: [...this.rooms.values()].filter(r => r.c && !r.a && r.h > 0), online: this.rooms.size + (this.rooms.has(this.peer) ? 0 : 1) }), 80); }
  khai() { if (!this.sanh) return; const r = this.ph?.R, s = JSON.stringify(r && !this.ph.solo ? r.info() : { o: 1 }); if (s !== this.dk) { this.dk = s; this.sanh.set(this.peer, s); } }
  // ----- vào phòng -----
  async tao(opt, u, solo) { const code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join(''), ph = this.moi(code, u); ph.solo = solo;
    ph.R = new Room(code, opt, (m, to) => this.phat(ph, m, to), () => this.khai()); if (!solo) { ph.net = await mo(code, (k, v) => this.den(ph, k, v)); if (this.ph !== ph) return ph.net.leave(); ph.net.set('c-' + this.peer, JSON.stringify({ n: u.name, q: [] })); this.nhip(ph); }
    ph.R.on(this.peer, { t: 'join', ...u }); return ph; }
  async vao(code, u, xem) { const ph = this.moi(code, u); ph.net = await mo(code, (k, v) => this.den(ph, k, v)); if (this.ph !== ph) return ph.net.leave(); ph.xem = xem; ph.next = null; this.lenh(ph, { t: 'join', ...u, xem }); this.nhip(ph);
    ph.han = setTimeout(() => { if (this.ph === ph && !ph.next && !ph.R) { this.roi(); this.nhan({ t: 'hong', m: 'Phòng này không còn nữa.' }); } }, 8000); }
  moi(code, u) { this.roi(); return this.ph = { code, u, seq: 0, out: [], q: [], cmd: 0, buf: new Map(), c: new Set(), last: new Map(), ep: 1, room: null, start: null, turn: null, ops: [] }; }
  roi() { const ph = this.ph; if (!ph) return; this.ph = null; if (ph.R && !ph.solo) { ph.R.gone(this.peer); this.day(ph); } ph.R?.destroy(); clearInterval(ph.iv); clearTimeout(ph.han); clearTimeout(ph.tk); ph.net?.leave(); this.khai(); }
  gui(m) { const ph = this.ph; if (!ph) return; if (ph.R) ph.R.on(this.peer, m); else this.lenh(ph, m); }
  lenh(ph, m) { const q = ph.q, l = q.at(-1); if (l && l[1].t === m.t && (m.t === 'aim' || m.t === 'pos' || m.t === 'do' || m.t === 'cam')) q.pop(); q.push([++ph.cmd, m]); while (q.length > 8 || JSON.stringify(q).length > 1700) q.shift();
    if (!ph.cho) ph.cho = setTimeout(() => { ph.cho = 0; if (this.ph === ph) ph.net.set('c-' + this.peer, JSON.stringify({ n: ph.u.name, q })); }, 50); }
  // ----- phát tin (chủ phòng) -----
  phat(ph, m, to) { if (!to || to === this.peer) { const s = structuredClone(m); queueMicrotask(() => this.ph === ph && this.xuLy(ph, s)); } if (to === this.peer || ph.solo || !ph.c.size) return;
    if (m.t === 'pos' || m.t === 'aim') { const i = ph.out.findLastIndex(o => o[1].t === m.t && o[1].id === m.id); if (i >= 0 && !ph.out.slice(i).some(o => o[1].t === 'shot' || o[1].t === 'turn')) ph.out.splice(i, 1); } ph.out.push([to || 0, structuredClone(m)]); }
  day(ph) { const o = ph.out; if (!o.length || !ph.net) return; ph.out = []; let g = [], len = 0; const xa = () => { if (g.length) this.o(ph, { m: g }); g = []; len = 0; };
    for (const it of o) { const s = JSON.stringify(it), n = s.length; if (n > MAX) { xa(); const id = ++ph.seq; const parts = []; for (let i = 0; i < s.length;) { let e = Math.min(s.length, i + MAX); while (JSON.stringify(s.slice(i, e)).length > MAX + 200) e -= 300; parts.push(s.slice(i, e)); i = e; } ph.seq = id - 1; parts.forEach((d, i) => this.o(ph, { c: [i, parts.length], d })); continue; } if (len + n > MAX) xa(); g.push(it); len += n + 1; } xa(); }
  o(ph, v) { const n = ++ph.seq; ph.net.set(`h-${this.peer}-${n % VONG}`, '1', JSON.stringify({ n, e: ph.ep, ...v })); }
  nhip(ph) { ph.iv = setInterval(() => { if (ph.R) this.day(ph); else if (ph.next && ph.buf.size && ph.tre && Date.now() - ph.tre > 1800) { ph.tre = 0; ph.next = null; ph.buf.clear(); this.lenh(ph, { t: 'join', ...ph.u, xem: ph.xem }); } }, 70); }
  // ----- nhận -----
  den(ph, k, v) {
    if (this.ph !== ph) return; const [loai, peer] = k.split('-');
    if (loai === 'c') { if (peer === this.peer) return; if (v) { ph.c.add(peer); if (ph.R) this.lenhDen(ph, peer, v); else ph.tho = { ...ph.tho, [peer]: v }; } else { ph.c.delete(peer); if (ph.tho) delete ph.tho[peer]; if (ph.R) { if (!ph.R.who(peer) && !ph.R.xem.some(x => x.peer === peer)) return; ph.R.gone(peer); } else if (peer === ph.chu) this.thay(ph); } return; }
    if (loai !== 'h' || !v?.s || peer === this.peer) return; let o; try { o = JSON.parse(v.s); } catch { return; }
    if (ph.R) { if (o.e > ph.ep) { ph.R.destroy(); ph.R = null; ph.ep = o.e; ph.next = null; ph.chu = peer; ph.buf.clear(); this.lenh(ph, { t: 'join', ...ph.u }); } return; } // người khác đã lên làm chủ
    if (o.e < ph.ep) return; if (o.e > ph.ep || (ph.chu && ph.chu !== peer)) { ph.ep = o.e; ph.next = null; ph.buf.clear(); } ph.chu = peer; ph.buf.set(o.n, o); this.doc(ph);
  }
  doc(ph) {
    if (!ph.next) { const s = [...ph.buf.values()].filter(o => o.m?.some(x => x[0] === this.peer && x[1].t === 'me')).sort((a, b) => b.n - a.n)[0]; if (!s) return; ph.next = s.n; ph.dau = s.n; clearTimeout(ph.han); }
    for (let o; o = ph.buf.get(ph.next);) { ph.buf.delete(ph.next++); ph.tre = 0; let list = o.m; if (o.c) { if (!o.c[0]) ph.gop = ''; ph.gop += o.d; if (o.c[0] < o.c[1] - 1) continue; list = [JSON.parse(ph.gop)]; }
      let bo = o.n === ph.dau; for (const [to, m] of list) { if (bo && !(to === this.peer && m.t === 'me')) continue; bo = false; if (!to || to === this.peer) this.xuLy(ph, m); if (this.ph !== ph) return; } }
    for (const n of ph.buf.keys()) if (n < ph.next) ph.buf.delete(n); if (ph.buf.size && !ph.tre) ph.tre = Date.now();
  }
  lenhDen(ph, peer, v) { let o; try { o = JSON.parse(v.p); } catch { return; } let l = ph.last.get(peer) || 0; for (const [n, m] of o.q || []) if (n > l) { l = n; ph.last.set(peer, n); ph.R.on(peer, m); } }
  /** Giữ lại đủ dữ liệu để có thể lên làm chủ phòng khi cần */
  xuLy(ph, m) { if (m.t === 'room') ph.room = m; else if (m.t === 'start') { ph.start = m; ph.turn = m.turn; ph.ops = [...m.ops]; } else if (m.t === 'turn') ph.turn = m; else if (m.t === 'shot') { for (const e of m.ev) if (e.e === 'op') ph.ops.push(e.o); } else if (m.t === 'kicked') { this.roi(); } this.nhan(m); }
  thay(ph) { clearTimeout(ph.tk); ph.tk = setTimeout(() => { if (this.ph !== ph || ph.R || ph.c.has(ph.chu)) return; const cu = ph.chu, ds = (ph.room?.players || []).map(p => p.peer).filter(p => p && p !== cu && (p === this.peer || ph.c.has(p)));
      if (!ds.length) { this.roi(); return this.nhan({ t: 'hong', m: 'Chủ phòng đã rời đi.' }); } if (ds[0] !== this.peer) { ph.tk = setTimeout(() => { if (this.ph === ph && ph.chu === cu && !ph.R) { this.roi(); this.nhan({ t: 'hong', m: 'Mất kết nối với chủ phòng.' }); } }, 9000); return; }
      ph.ep++; ph.seq = 0; ph.out = []; ph.last = new Map(); for (const [p, v] of Object.entries(ph.tho || {})) try { ph.last.set(p, JSON.parse(v.p).q.at(-1)?.[0] || 0); } catch { }
      ph.R = Room.tiep({ room: ph.room, start: ph.start, turn: ph.turn, ops: ph.ops, cu, live: id => this.song?.(id) || {} }, this.peer, (m, to) => this.phat(ph, m, to), () => this.khai());
      const ten = p => { try { return JSON.parse(ph.tho[p].p).n; } catch { return ph.u.name; } }; for (const p of [this.peer, ...ph.c]) if (p !== cu) ph.R.join(p, { name: ten(p), xem: true }); this.khai(); }, 900); }
}
// Đồng hồ riêng để trọng tài vẫn chạy khi chủ phòng chuyển sang tab khác
export function dongHo(m) { try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' }))); w.onmessage = () => { if (document.hidden) { const p = m.ph; if (p?.R) { p.R.nhip(); if (!p.solo) m.day(p); } } }; } catch { } }
