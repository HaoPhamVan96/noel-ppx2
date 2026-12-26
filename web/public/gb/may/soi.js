// Trọng tài soi hack. Chỉ tự chặn khi có dấu hiệu chắc. Bắn trúng nhiều thì chỉ nhắc chủ phòng xem, vì người giỏi cũng bắn trúng.
// Máy người chơi gửi kèm một "dấu" d cho mỗi phát bắn, xem js/soi.js. Phòng đấu với máy một mình thì không soi.
import { LY } from '../chung/soi.js';
export const NAP = 2200, XA = 400, SAT = 46, LIEN = 6, NHAY = 3;
const so = v => Number.isFinite(v) ? v : -1;

export const SOI = {
  /** Đầu trận: đếm lại từ đầu. Ai đang bị chặn vẫn bị chặn */
  soiMoi() { for (const p of this.players) { p.nhay = p.tre = p.lien = 0; p.nghi = ''; } },
  /** Vừa vào phòng: nhớ máy này có gửi dấu hay không, và người bị chặn thoát ra vào lại thì vẫn bị chặn */
  soiVao(peer, m) {
    const p = this.who(peer); if (!p || !Array.isArray(m.kh)) return; p.soi = m.soi ? 1 : 0; const l = this.den?.get(p.ma?.[1]) || '';
    if (l !== (p.hack || '')) { p.hack = l; this.sync(); }
  },
  /** Soi một lệnh bắn. Trả về lý do chặn, hoặc rỗng nếu ổn */
  soiBan(p, m) {
    if (this.solo || p.tin || !p.soi) return ''; const d = m.d;
    if (!d || typeof d !== 'object') return 'lenh'; if (d.w) return 'web'; if (so(d.g) > 0) return 'gia';
    const luc = so(m.p), t = so(d.t);
    if (d.k === 'l') { if (luc > t / NAP + .1) return 'luc'; /* nạp lâu mà chủ phòng thấy tới gần như cùng lúc: có thể do mạng, nên chỉ nhắc */ if (luc > .4 && Date.now() - (p.napLuc || 0) < luc * NAP * .3 && ++p.tre === 3) this.nghiNgo(p, 'tre'); }
    else if (d.k === 'k') { if (so(d.n) < 3 && ++p.nhay >= NHAY) return 'may'; } else if (d.k !== 'n') return 'lenh';
    return '';
  },
  /** Bắn xa mà nổ sát người địch nhiều phát liền thì nhắc chủ phòng. Gọi trước khi dời chỗ các nhân vật */
  soiTrung(p, s, plane) {
    if (this.solo || !p.peer || p.tin || plane || s.daBien) return; const ds = this.players.filter(q => q.alive && q.team !== p.team && Math.abs(q.x - p.x) > XA); let gan = 1e9;
    for (const [x, y] of s.booms) for (const q of ds) gan = Math.min(gan, Math.hypot(x - q.x, y - (q.y - (q.r || 26))) - (q.r ? q.r - 26 : 0));
    p.lien = gan < SAT ? (p.lien || 0) + 1 : 0; if (p.lien === LIEN) this.nghiNgo(p, 'trung');
  },
  nghiNgo(p, l) { if (p.hack || p.nghi) return; p.nghi = l; this.sync(); },
  chanBan(p, l) {
    p.hack = l; p.nghi = ''; p.dir = 0; if (p.ma) (this.den ||= new Map()).set(p.ma[1], l); this.chat(null, `${p.name} bị chặn bắn. ${LY[l]}`, 1); this.sync();
    if (this.cur === p && this.phase === 'turn') this.boQua(p);
  },
  /** Tới lượt người bị chặn thì qua luôn. Mọi người còn sống đều bị chặn thì kết thúc trận, không ai thắng */
  boQua(p) { if (this.players.every(q => !q.alive || q.hack && q.peer)) return this.finish(-1); p.nay = []; p.delay += 560; this.cast({ t: 'skip', id: p.id, hack: 1 }); this.phase = 'wait'; this.wait(900, () => this.nextTurn()); },
  /** Chủ phòng: v 1 chặn, 0 mở và thôi soi người này, 2 bỏ qua lời nhắc. Không tự mở cho mình được */
  lenhSoi(p, m) {
    const q = p.host && this.players.find(q => q.id === m.id); if (!q || q === p || !q.peer) return;
    if (m.v === 1) { if (!q.hack) this.chanBan(q, 'chu'); } else if (m.v === 2) { q.nghi = ''; q.lien = q.tre = 0; this.sync(); }
    else if (m.v === 0 && q.hack) { q.hack = ''; q.tin = 1; if (q.ma) this.den?.delete(q.ma[1]); this.chat(null, `Chủ phòng đã mở chặn cho ${q.name}`, 1); this.sync(); }
  },
};
