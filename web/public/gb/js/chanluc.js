// Mốc chặn lực: kéo trên thanh lực để đặt lực tối đa. Đè lâu mấy cũng dừng ở mốc, nhớ cho lần sau
const $ = s => document.querySelector(s), THAP = 10;
const doc = () => { const v = +localStorage.getItem('gb_chanluc'); return v >= THAP && v <= 100 ? Math.round(v) : 100; };
/** Lực tối đa đang đặt, từ 0,1 tới 1 */
export const chan = { v: doc() / 100 };
function ve() { const v = Math.round(chan.v * 100), n = $('#chanluc'); n.style.left = v + '%'; n.classList.toggle('dat', v < 100); n.classList.toggle('trai', v < 25); n.querySelector('b').textContent = v < 100 ? 'Tối đa ' + v : 'Tối đa'; n.setAttribute('aria-valuenow', v); $('#chanche').style.left = v + '%'; }
function dat(v) { chan.v = Math.max(THAP, Math.min(100, Math.round(v))) / 100; try { localStorage.setItem('gb_chanluc', Math.round(chan.v * 100)); } catch { } ve(); }
/** Gắn vào thanh lực của trận. ban(): đang nạp lực thì không cho kéo */
export function ganChan(signal, ban) {
  const n = $('#chanluc'), o = { signal }; let id = null; ve();
  const theo = e => { const r = $('#power').getBoundingClientRect(); let v = (e.clientX - r.left) / r.width * 100; if (v > 97) v = 100; dat(v); };
  n.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (ban()) return; id = e.pointerId; n.setPointerCapture(id); n.classList.add('keo'); }, o);
  n.addEventListener('pointermove', e => { if (e.pointerId === id) theo(e); }, o);
  for (const k of ['pointerup', 'pointercancel']) n.addEventListener(k, () => { id = null; n.classList.remove('keo'); }, o);
  n.addEventListener('dblclick', () => dat(100), o);
}
