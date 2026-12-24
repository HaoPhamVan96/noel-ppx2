// Nói chuyện bằng mic trong phòng. Tiếng đi thẳng giữa các máy (WebRTC), Firebase chỉ giúp hai máy tìm thấy nhau.
// Mỗi máy treo một thẻ m-<máy> (tên, mic bật hay tắt). Hai máy cần nghe nhau thì trao lời mời qua v-<từ>-<đến>.
// Mic luôn tắt khi mới vào phòng, chỉ bật khi người chơi tự bấm. Tắt mic là nhả hẳn mic của máy.
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }], bundlePolicy: 'max-bundle' };
const CO_S = 4800, NGUONG = .012, GIU = 380, THU_MAX = 3;
/** Bỏ bớt đường nối thừa để lời mời vừa một ô thư */
const gon = sdp => { let L = sdp.split('\r\n').filter(l => !(l.startsWith('a=candidate') && / tcp /i.test(l))); while (JSON.stringify(L.join('\r\n')).length > CO_S - 60) { const i = L.findLastIndex(l => l.startsWith('a=candidate') && !/typ srflx/.test(l)); if (i < 0) break; L.splice(i, 1); } return L.join('\r\n'); };
const gomDuong = pc => new Promise(ok => { if (pc.iceGatheringState === 'complete') return ok(); const h = setTimeout(ok, 2000); /* đã có đường ra ngoài thì chờ thêm chút rồi gửi luôn, khỏi đợi hết */ pc.addEventListener('icecandidate', e => { if (/ typ srflx/.test(e.candidate?.candidate || '')) setTimeout(ok, 200); }); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(h); ok(); } }); });

export class Thoai {
  /** bao(chữ) hiện thông báo, ve() vẽ lại nút, nho(bật) làm nhạc nền nhỏ lại */
  constructor(mang, { bao, ve, nho }) { this.mang = mang; this.bao = bao; this.ve = ve; this.nho = nho; this.ds = new Map(); this.ph = null; this.mic = false; this.loa = true; this.minh = false; mang.thoai = this;
    addEventListener('pointerdown', () => { for (const q of this.ds.values()) if (q.el?.paused) q.el.play().catch(() => {}); }); }
  get toi() { return this.mang.peer; }
  get duoc() { return !!(this.ph?.net && this.ph.trong && !this.ph.solo); }
  // ----- vào, ra phòng -----
  moi(ph) { this.ph = ph; this.ds.clear(); }
  co(ph) { if (this.ph !== ph || !ph.net) return; this.khai(); clearInterval(this.iv); this.iv = setInterval(() => this.nhip(), 120); for (const p of this.ds.keys()) this.xet(p); this.ve(); }
  /** Có mạng lại: đường nào đã đứt thì nối lại từ đầu */
  lai() { setTimeout(() => { for (const q of this.ds.values()) { if (q.pc && q.pc.connectionState !== 'connected') this.dong(q); q.thu = 0; this.xet(q.p); } this.ve(); }, 1500); }
  roi() { clearInterval(this.iv); for (const q of this.ds.values()) { clearTimeout(q.hen); this.dong(q); } this.ds.clear(); this.nha(); this.mic = this.minh = false; this.ph = null; this.nho(false); this.ve(); }
  khai() { this.ph?.net?.set('m-' + this.toi, JSON.stringify({ n: String(this.ph.u.name).slice(0, 16), on: this.mic ? 1 : 0 })); }
  lay(p) { let q = this.ds.get(p); if (!q) this.ds.set(p, q = { p, n: '', on: 0, co: 0, thu: 0, luc: 0 }); return q; }
  // ----- nhận tin -----
  den(ph, k, v) { if (this.ph !== ph) return; const [loai, tu, toi] = k.split('-'); if (tu === this.toi) return;
    if (loai === 'm') { const q = this.lay(tu); clearTimeout(q.hen);
      if (!v) { q.co = 0; q.on = 0; q.hen = setTimeout(() => { if (q.co) return; this.dong(q); this.ds.delete(tu); this.ve(); }, 6000); return this.ve(); } // chờ chút phòng khi chỉ rớt mạng thoáng qua
      let o; try { o = JSON.parse(v.p); } catch { return; } q.co = 1; q.n = String(o.n || 'Khách').slice(0, 16); if (o.on && !q.on) q.thu = 0; q.on = o.on ? 1 : 0; this.xet(tu); return this.ve(); }
    if (loai !== 'v' || toi !== this.toi || !v?.s) return; let o; try { o = JSON.parse(v.s); } catch { return; } const q = this.lay(tu);
    if (o.k === 'o' && o.i !== q.id) this.traLoi(q, o); else if (o.k === 'a' && o.i === q.id && q.pc?.signalingState === 'have-local-offer') q.pc.setRemoteDescription({ type: 'answer', sdp: o.d }).catch(() => this.hong(q)); }
  /** Một trong hai bên bật mic thì mới nối. Máy có mã nhỏ hơn là bên mời */
  xet(p) { const q = this.ds.get(p); if (this.duoc && q?.co && !q.pc && this.toi < p && (this.mic || q.on) && q.thu < THU_MAX) this.goi(q); }
  // ----- nối hai máy -----
  may(q) { this.dong(q); let pc; try { pc = new RTCPeerConnection(ICE); } catch { this.bao('Trình duyệt này chưa hỗ trợ nói chuyện.'); return null; } q.pc = pc; q.xong = 0;
    pc.ontrack = e => { if (q.pc !== pc) return; q.rx = e.receiver; const a = q.el = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); a.srcObject = new MediaStream([e.track]); a.muted = !this.loa || !!q.tat; a.play().catch(() => {}); };
    pc.onconnectionstatechange = () => { if (q.pc !== pc) return; const s = pc.connectionState; if (s === 'connected') { q.xong = 1; q.thu = 0; clearTimeout(q.qua); this.ve(); } else if (s === 'failed') this.hong(q); };
    clearTimeout(q.qua); q.qua = setTimeout(() => { if (q.pc === pc && !q.xong) this.hong(q); }, 15000); return pc; }
  gui(q, k, d) { this.ph?.net?.set(`v-${this.toi}-${q.p}`, '1', JSON.stringify({ i: q.id, k, d: gon(d) })); }
  async goi(q) { const pc = this.may(q); if (!pc) return; q.id = Math.random().toString(36).slice(2, 10);
    try { q.tx = pc.addTransceiver('audio', { direction: 'sendrecv' }).sender; if (this.rac) await q.tx.replaceTrack(this.rac); await pc.setLocalDescription(await pc.createOffer()); await gomDuong(pc); if (q.pc === pc) this.gui(q, 'o', pc.localDescription.sdp); } catch (e) { console.warn('Mic', e.message); if (q.pc === pc) this.hong(q); } }
  async traLoi(q, o) { const pc = this.may(q); if (!pc) return; q.id = o.i;
    try { await pc.setRemoteDescription({ type: 'offer', sdp: o.d }); const t = pc.getTransceivers()[0]; t.direction = 'sendrecv'; q.tx = t.sender; if (this.rac) await q.tx.replaceTrack(this.rac); await pc.setLocalDescription(await pc.createAnswer()); await gomDuong(pc); if (q.pc === pc) this.gui(q, 'a', pc.localDescription.sdp); } catch (e) { console.warn('Mic', e.message); if (q.pc === pc) this.hong(q); } }
  dong(q) { clearTimeout(q.qua); const pc = q.pc; q.pc = q.tx = q.rx = null; q.xong = 0; if (pc) { pc.ontrack = pc.onconnectionstatechange = null; pc.close(); } if (q.el) { q.el.pause(); q.el.srcObject = null; q.el = null; } }
  hong(q) { this.dong(q); q.thu++; if (this.toi < q.p) setTimeout(() => this.xet(q.p), 900 * q.thu); this.ve(); }
  // ----- nút của người chơi -----
  async bam() { if (this.dangMo) return; if (!this.duoc) return this.bao('Mic dùng khi chơi chung phòng. Bạn tạo phòng rồi mời mọi người vào nhé.'); if (this.mic) { this.mic = this.minh = false; this.nha(); this.khai(); return this.ve(); }
    if (!navigator.mediaDevices?.getUserMedia || !self.RTCPeerConnection) return this.bao('Trình duyệt này không cho dùng mic. Bạn mở bằng Chrome, Edge hoặc Safari nhé.');
    const ph = this.ph; let s; this.dangMo = true; this.ve();
    try { s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { this.bao(e.name === 'NotAllowedError' ? 'Trình duyệt đang chặn mic. Bạn bấm biểu tượng cạnh địa chỉ trang, cho phép Micrô rồi thử lại.' : e.name === 'NotFoundError' ? 'Máy này không có mic.' : 'Không mở được mic. Có thể ứng dụng khác đang giữ mic.'); }
    this.dangMo = false; if (!s) return this.ve(); if (this.ph !== ph) { for (const t of s.getTracks()) t.stop(); return; }
    this.luong = s; this.rac = s.getAudioTracks()[0]; this.rac.onended = () => { if (this.mic) this.bam(); }; this.mic = true;
    try { this.ac ||= new (self.AudioContext || self.webkitAudioContext)(); this.ac.resume(); this.ng = this.ac.createMediaStreamSource(s); this.do = this.ac.createAnalyser(); this.do.fftSize = 512; this.ng.connect(this.do); this.mau = new Float32Array(512); } catch { this.do = null; }
    for (const q of this.ds.values()) { q.thu = 0; q.tx?.replaceTrack(this.rac).catch(() => {}); } this.khai(); for (const p of this.ds.keys()) this.xet(p); this.ve(); }
  nha() { for (const q of this.ds.values()) q.tx?.replaceTrack(null).catch(() => {}); this.ng?.disconnect(); this.ng = this.do = null; if (this.rac) this.rac.onended = null; for (const t of this.luong?.getTracks() || []) t.stop(); this.luong = this.rac = null; }
  bamLoa() { this.loa = !this.loa; this.tieng(); }
  /** Tắt tiếng riêng một người, chỉ mình không nghe */
  bamNguoi(p) { const q = this.ds.get(p); if (!q) return; q.tat = !q.tat; this.bao(q.tat ? `Bạn sẽ không nghe ${q.n} nữa.` : `Bạn nghe lại ${q.n} rồi.`); this.tieng(); }
  tieng() { for (const q of this.ds.values()) if (q.el) q.el.muted = !this.loa || !!q.tat; this.ve(); }
  // ----- ai đang nói -----
  nhip() { const g = performance.now(); let doi = false, co = false;
    if (this.do) { this.do.getFloatTimeDomainData(this.mau); let s = 0; for (const v of this.mau) s += v * v; if (Math.sqrt(s / 512) > NGUONG) this.lucMinh = g; } const m = this.mic && g - (this.lucMinh || -9e9) < GIU; if (m !== this.minh) { this.minh = m; doi = true; }
    for (const q of this.ds.values()) { const n = q.on && q.rx?.getSynchronizationSources?.()[0]; if (n && n.timestamp !== q.ts) { q.ts = n.timestamp; if ((n.audioLevel || 0) > NGUONG) q.luc = g; } const d = !!q.on && !!q.luc && g - q.luc < GIU; if (d !== !!q.noi) { q.noi = d; doi = true; } co ||= d && this.loa && !q.tat; }
    if (co) this.lucNghe = g; this.nho(g - (this.lucNghe || -9e9) < 1200); if (doi || (this.dem = (this.dem || 0) + 1) % 4 === 0) this.ve(); /* hàng ảnh lượt vẽ lại liên tục nên phải đánh dấu lại */ }
}
