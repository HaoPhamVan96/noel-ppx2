// Xe, nhân vật, thú cưng, đạo cụ. Tên và hình tự làm. Ai cũng chọn được hết, không cần cày.
// so = [tốc độ, tăng tốc, đánh lái, drift, nitro], xe nào cộng lại cũng 34 điểm
export const XE = {
  tiachop: { ten: 'Tia Chớp', hang: 'S', ta: 'Cân bằng, xe nào cũng ngán.', so: [7, 7, 7, 7, 6], mau: '#ff3b30', phu: '#ffd23a', kieu: 'the', canh: 1 },
  honghac: { ten: 'Hồng Hạc', hang: 'S', ta: 'Ôm cua ngọt, đầy nitro rất nhanh.', so: [6, 6, 8, 9, 5], mau: '#ff5fa8', phu: '#fff2f8', den: '#ffd6ec', kieu: 'cong', canh: 2 },
  bacvuong: { ten: 'Bắc Vương', hang: 'S', ta: 'Nitro phụt mạnh nhất.', so: [7, 6, 6, 6, 9], mau: '#2f8cff', phu: '#e6f6ff', kieu: 'the', canh: 3 },
  hactinh: { ten: 'Hắc Tinh', hang: 'S', ta: 'Chạy thẳng cực nhanh, vào cua phải khéo.', so: [9, 6, 5, 6, 8], mau: '#23263a', phu: '#b04bff', den: '#d99aff', kieu: 'nhon', canh: 3 },
  kimlong: { ten: 'Kim Long', hang: 'T', ta: 'Xe vàng có cánh rồng, vừa nhanh vừa đẹp.', so: [8, 7, 6, 7, 6], mau: '#ffb81f', phu: '#d8281f', kieu: 'nhon', canh: 4, den: '#ffe9a0' },
  thienthan: { ten: 'Thiên Sứ', hang: 'T', ta: 'Cánh trắng, lướt nhẹ như bay.', so: [7, 7, 8, 7, 5], mau: '#f6f8ff', phu: '#5ad0ff', kieu: 'cong', canh: 5 },
  lucbao: { ten: 'Lục Báo', hang: 'A', ta: 'Bứt tốc lẹ, bị đụng là chạy lại liền.', so: [6, 9, 7, 6, 6], mau: '#35c84a', phu: '#143d1c', kieu: 'co', canh: 1 },
  xetang: { ten: 'Bò Tót', hang: 'A', ta: 'To, lì, đụng ai người đó văng.', so: [8, 7, 5, 6, 8], mau: '#ff7a1a', phu: '#2b2b33', kieu: 'co', canh: 2 },
  tuanloc: { ten: 'Dê Mùi', hang: 'A', ta: 'Xe dê sừng cong, đeo chuông vàng, chở bánh chưng.', so: [7, 7, 7, 6, 7], mau: '#fff3dc', phu: '#e2281f', kieu: 'cong', canh: 6, den: '#ffd76a' },
  duahau: { ten: 'Dưa Hấu', hang: 'B', ta: 'Tròn vo, lái dễ, hợp người mới.', so: [6, 8, 9, 6, 5], mau: '#2faa4e', phu: '#ff5468', kieu: 'tron', canh: 0 },
  banhmi: { ten: 'Bánh Mì', hang: 'B', ta: 'Giòn rụm, chạy êm, drift cũng được.', so: [6, 7, 8, 8, 5], mau: '#e8a24a', phu: '#6cc24a', kieu: 'tron', canh: 1 },
  f1: { ten: 'Mũi Tên F1', hang: 'S', ta: 'Bám đường chắc, lên tốc nhanh.', so: [8, 8, 7, 5, 6], mau: '#e8edf5', phu: '#ff2a4a', kieu: 'f1', canh: 7 },
  everest: { ten: 'Everest 2008', hang: 'T', ta: 'Gầm cao, đầm chắc, chở cả nhóm đi quẩy.', so: [7, 6, 7, 6, 8], mau: '#161b29', phu: '#dcdad2', kieu: 'suv' },
  xedap: { ten: 'Xe Đạp Mini', hang: 'T', ta: 'Đạp bằng chân, có giỏ đi chợ, ôm cua cực gọn.', so: [6, 8, 9, 7, 4], mau: '#6f9c7c', phu: '#1c6b4a', kieu: 'dap' },
};
export const XE_IDS = Object.keys(XE), CHI_SO = ['Tốc độ', 'Tăng tốc', 'Đánh lái', 'Drift', 'Nitro'];
// Tay đua: mẫu người, bộ đồ, kiểu tóc mượn của mẫu khác, màu tóc, màu mắt, phụ kiện. Ghép tự do
export const MAU_NG = { ss: { ten: 'Linh', g: 'nu', bo: 1, mt: '#ff7ab8' }, sf: { ten: 'Khang', g: 'nam', bo: 1, mt: '#3a3f5a' }, d: { ten: 'Mai', g: 'nu', bo: 1, mt: '#7a4a2a' }, bm: { ten: 'Tùng', g: 'nam', bo: 1, mt: '#e08a2a', toc: 'sf' }, f: { ten: 'Neon', g: 'nu', bo: 1, mt: '#38b8ff' }, g: { ten: 'Hana', g: 'nu' }, dd: { ten: 'Bá Tước', g: 'nam' }, tuan: { ten: 'TuanTP', g: 'nam', mau: 'sf', rieng: 'tuan', xe: 'everest', pk: 'luoitrai', mt: '#2b2422' }, bac: { ten: 'BacNV10', g: 'nam', mau: 'sf', rieng: 'bac', xe: 'xedap', mt: '#1a181d' } }, NG_IDS = Object.keys(MAU_NG);
export const BO_TEN = { goc: 'Đồ gốc', xanh: 'Đua Xanh', do: 'Lửa Đỏ', hong: 'Kẹo Hồng', den: 'Cam Đêm', la: 'Bạc Hà', tim: 'Tím Khói', vang: 'Nắng Vàng' }, BO_IDS = Object.keys(BO_TEN);
export const TOC = { goc: 'Tóc riêng', ss: 'Dài mượt', sf: 'Ngắn tỉa', d: 'Bob ngang', f: 'Tai máy', g: 'Buộc lệch' }, TOC_IDS = Object.keys(TOC);
export const MAU_TOC = ['', '#ff7ab8', '#38b8ff', '#8a5aff', '#ffb03a', '#e2383d', '#7a4a2a', '#3a3f5a', '#f1edf8', '#1fbf9a', '#e08a2a', '#ff9ad8'], MAU_MAT = ['', '#2f8aff', '#e07a1a', '#1fa968', '#a06bff', '#e0457a', '#e8b020'];
export const PK = { khong: 'Không', meo: 'Tai Mèo', tho: 'Tai Thỏ', noel: 'Khăn Đóng', gac: 'Sừng Dê', tainghe: 'Tai Nghe', kinh: 'Kính Đua', vuong: 'Vương Miện', no: 'Nơ Hồng', quy: 'Sừng Quỷ', hao: 'Vòng Thiên Sứ' }, PK_IDS = Object.keys(PK);
export const BC = { vay: 'Vẫy tay', nhay: 'Nhảy mừng', tim: 'Thả tim', dance: 'Quẩy', chao: 'Cúi chào', ngau: 'Khoanh tay', hai: 'Hai ngón', voi: 'Gọi mời' }, BC_IDS = Object.keys(BC);
export const THU = { khong: 'Không', meo: 'Mèo Bay', rong: 'Rồng Con', sao: 'Sao Băng', ma: 'Ma Nhỏ', cut: 'Cánh Cụt', ong: 'Ong Vàng' }, THU_IDS = Object.keys(THU);
export const LUA = { xanh: ['Lam', '#48c8ff', '#1a5cff'], do: ['Đỏ', '#ffd84a', '#ff3a10'], tim: ['Tím', '#ff9aff', '#8a2aff'], luc: ['Lục', '#d8ff6a', '#18c83a'], hong: ['Hồng', '#fff0fa', '#ff3a9a'], cau: ['Cầu Vồng', '#ffffff', '#ff00ff'] }, LUA_IDS = Object.keys(LUA);
export const SON = ['', '#ff3b30', '#ff8a1f', '#ffd23a', '#3ecf4a', '#1fc8c0', '#2f8cff', '#7a4bff', '#ff5fa8', '#f6f8ff', '#8a94a8', '#1e2130'];
export const DAO = {
  tenlua: { ten: 'Tên lửa', ta: 'Bắn xe ngay phía trước', hang: [0, 5, 6, 6, 5, 4] }, chuoi: { ten: 'Vỏ chuối', ta: 'Thả sau xe, ai cán là xoay', hang: [8, 6, 4, 3, 2, 1] }, bong: { ten: 'Bong bóng', ta: 'Nhốt xe phía trước', hang: [0, 4, 5, 5, 4, 4] },
  khien: { ten: 'Khiên', ta: 'Chặn một đòn', hang: [9, 6, 4, 3, 2, 2] }, namcham: { ten: 'Nam châm', ta: 'Hút mình lên xe phía trước', hang: [0, 3, 5, 6, 6, 6] }, nitro: { ten: 'Nitro', ta: 'Phụt nhanh', hang: [3, 4, 5, 6, 8, 9] },
  muc: { ten: 'Mực đen', ta: 'Che mắt mọi xe phía trước', hang: [0, 2, 3, 4, 4, 4] }, set: { ten: 'Sấm sét', ta: 'Giật mọi xe phía trước', hang: [0, 0, 1, 2, 4, 6] }, ufo: { ten: 'UFO', ta: 'Kéo chậm xe dẫn đầu', hang: [0, 2, 3, 3, 4, 5] },
};
export const DAO_IDS = Object.keys(DAO), MAU_SOI = ['Tân Thủ', 'Lái Mới', 'Tay Lái Lụa', 'Vua Drift', 'Cao Thủ', 'Huyền Thoại'];
export const TEN_MAY = ['Máy Tèo', 'Máy Tí', 'Máy Sửu', 'Máy Mít', 'Máy Cam', 'Máy Ổi', 'Máy Xoài', 'Máy Mận', 'Máy Bưởi', 'Máy Dừa', 'Máy Na', 'Máy Bơ'];
export const DIEM = [15, 12, 10, 8, 6, 5, 4, 3, 2, 1], MAU_DOI = ['#ff4a5a', '#3a9aff'];
export const lay = a => a[Math.random() * a.length | 0];
export const ngauNhien = () => { const m = lay(NG_IDS.flatMap(k => MAU_NG[k].rieng ? [k, k] : [k])); /* nhân vật đặc biệt dễ ra gấp đôi, đi kèm xe riêng màu gốc */ return { xe: MAU_NG[m].xe || lay(XE_IDS), son: MAU_NG[m].xe || Math.random() < .5 ? '' : lay(SON), m, bo: MAU_NG[m].bo ? lay(BO_IDS) : 'goc', toc: Math.random() < .5 ? 'goc' : lay(TOC_IDS), mt: Math.random() * MAU_TOC.length | 0, mm: Math.random() * MAU_MAT.length | 0, so: 1 + (Math.random() * 98 | 0), pk: MAU_NG[m].rieng || Math.random() < .35 ? 'khong' : lay(PK_IDS), thu: lay(THU_IDS), lua: lay(LUA_IDS), bc: lay(BC_IDS) }; };
const BO = { xe: XE, m: MAU_NG, bo: BO_TEN, toc: TOC, pk: PK, thu: THU, lua: LUA, bc: BC };
/** Đồ người khác gửi tới: món nào lạ thì thay bằng món ngẫu nhiên */
export const okDo = d => { const k = d && typeof d === 'object' ? d : {}, m = ngauNhien(), o = { son: SON.includes(k.son) ? k.son : '', mt: Number.isInteger(k.mt) && k.mt >= 0 && k.mt < MAU_TOC.length ? k.mt : 0, mm: Number.isInteger(k.mm) && k.mm >= 0 && k.mm < MAU_MAT.length ? k.mm : 0, so: Number.isInteger(k.so) && k.so > 0 && k.so < 100 ? k.so : 7 }; for (const [n, B] of Object.entries(BO)) o[n] = typeof k[n] === 'string' && Object.hasOwn(B, k[n]) ? k[n] : m[n]; if (!MAU_NG[o.m].bo) o.bo = 'goc'; return o; };
/** Gói bộ đồ thành chuỗi ngắn để gửi qua mạng */
const COT = ['xe', 'son', 'm', 'bo', 'toc', 'mt', 'mm', 'so', 'pk', 'thu', 'lua', 'bc']; export const goiDo = d => COT.map(k => d[k]).join(','), moDo = s => { const a = String(s || '').split(','), o = {}; COT.forEach((k, i) => o[k] = ['mt', 'mm', 'so'].includes(k) ? +a[i] : a[i]); return okDo(o); };
export const gio = t => t > 0 && t < 3600 ? `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}` : '--';
