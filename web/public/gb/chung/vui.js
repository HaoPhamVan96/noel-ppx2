// Các trò bất ngờ trong trận: hộp quà dù, gà đi lạc, ma phá đám, truy nã, vòng đổi luật, khán giả đoán
export const HOP = {
  mau:   { ten: 'Bình máu to!',      mau: '#6dff9a', n: 24 },
  no:    { ten: 'Đầy nộ luôn!',      mau: '#ff7a1a', n: 20 },
  khien: { ten: 'Khiên xịn!',        mau: '#7cc8ff', n: 14 },
  xin:   { ten: 'Đạn xịn lượt sau!', mau: '#ffe26b', n: 18 },
  bom:   { ten: 'Hộp dỏm!',          mau: '#ff5a4a', n: 18 },
  vit:   { ten: 'Con vịt cao su…',   mau: '#ffe04a', n: 6 },
};
export const HOP_IDS = Object.keys(HOP);
export const LUAT = {
  dau:   { ten: 'Đầu to!',            ta: 'Ai cũng dễ trúng hơn' },
  nay:   { ten: 'Đạn nảy tưng tưng!', ta: 'Chạm đất còn nảy hai lần' },
  trang: { ten: 'Lên mặt trăng!',     ta: 'Đạn bay chậm rơi, nhớ giảm lực' },
  xao:   { ten: 'Xáo chỗ!',           ta: 'Mọi người đổi chỗ cho nhau' },
};
export const LUAT_IDS = Object.keys(LUAT), TRANG = .55; // trọng lực trên mặt trăng so với thường
export const MA = {
  gio:   { ten: 'Thổi gió',   ta: 'Gió đổi hẳn khi địch đang ngắm' },
  chuoi: { ten: 'Vỏ chuối',   ta: 'Địch trượt chân, lệch chỗ đứng' },
  che:   { ten: 'Che mắt',    ta: 'Bay ra che màn hình địch 5 giây' },
};
export const MA_IDS = Object.keys(MA), CHE = 5;
export const DIEM = { dau: 20, dung: 10, thang: 50, qua: 30 }; // điểm vui của khán giả
