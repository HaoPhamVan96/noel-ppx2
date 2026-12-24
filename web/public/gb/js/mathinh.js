// Card màn hình có thể khởi động lại giữa trận (máy ngủ dậy, hết bộ nhớ, driver lỗi). Lúc đó trình duyệt xoá sạch
// mọi hình đã vẽ sẵn: nhân vật, vật phẩm, mặt đất. File này nghe tin đó rồi cho bỏ kho hình cũ và vẽ lại hết.
const xoa = new Set(), ve = new Set(); let hen = 0;
const chay = () => { for (const f of [...xoa, ...ve]) try { f(); } catch (e) { console.warn('Vẽ lại', e); } for (const v of document.querySelectorAll('canvas')) try { v.veLai?.(); } catch (e) { console.warn('Vẽ lại', e); } };
const co = () => { clearTimeout(hen); hen = setTimeout(chay, 80); };
addEventListener('contextrestored', co, true); // các khung vẽ đang nằm trên trang
/** Nghe cả khung vẽ không nằm trên trang */
export const theo = v => { v.addEventListener('contextrestored', co); return v; };
/** f bỏ kho hình cũ */
export const khiMat = f => { xoa.add(f); };
/** f vẽ lại hình lớn, chạy sau khi mọi kho đã bỏ. Trả về hàm thôi nghe */
export const veLaiKhi = f => { ve.add(f); return () => ve.delete(f); };
/** Hình vẽ một lần rồi để yên trên trang: nhớ cách vẽ để vẽ lại được */
export const giu = (v, f) => { const lam = () => { const c = v.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, v.width, v.height); f(c); c.restore(); }; lam(); v.veLai = lam; return v; };
