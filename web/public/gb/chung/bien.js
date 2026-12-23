// Sự kiện bất ngờ của từng bản đồ: đạn đang bay thì bị cuốn đi chỗ khác.
// loai: cuon = lốc xoáy cuốn lên rồi ném, cong = cổng dịch chuyển, thoi = gió giật đổi hướng, hut = kéo về một chỗ
export const BIEN = {
  dongco: { ten: 'Lốc lá!',           loai: 'cuon', mau: ['#5fae3c', '#b8e678', '#f4ffd8'] },
  dua:    { ten: 'Vòi rồng biển!',    loai: 'cuon', mau: ['#2f8fd0', '#7fd4f4', '#ffffff'] },
  keo:    { ten: 'Bão đường!',        loai: 'cuon', mau: ['#f0609a', '#ffb0d2', '#fff4c0'] },
  nam:    { ten: 'Cổng bào tử!',      loai: 'cong', mau: ['#7a3ce0', '#c08aff', '#b8ffd8'] },
  lau:    { ten: 'Gió hoa đào!',      loai: 'thoi', mau: ['#f07aa8', '#ffc2da', '#ffffff'] },
  lang:   { ten: 'Bão tuyết!',        loai: 'thoi', mau: ['#8cc4f0', '#dff2ff', '#ffffff'] },
  noel:   { ten: 'Cổng neon!',        loai: 'cong', mau: ['#ff3fa8', '#3df2ff', '#ffffff'] },
  vinh:   { ten: 'Luồng gió trời!',   loai: 'thoi', mau: ['#38b8a0', '#a8f4dc', '#ffffff'] },
  ruong:  { ten: 'Nam châm khổng lồ!', loai: 'hut', mau: ['#e03a4a', '#ffd23a', '#f4f6ff'] },
  pho:    { ten: 'Drone bắt đạn!',    loai: 'hut',  mau: ['#3a5ad8', '#3df2ff', '#ffffff'] },
  bang:   { ten: 'Xoáy băng!',        loai: 'cuon', mau: ['#4aa8e0', '#b4ecff', '#ffffff'] },
  lo:     { ten: 'Lốc lửa!',          loai: 'cuon', mau: ['#e8361a', '#ff9a2a', '#fff0a0'] },
};
export const DAI = { cuon: 1, cong: .9, thoi: 1, hut: 1.3 }; // sự kiện kéo dài bao lâu, tính bằng giây
// Chuyện lạ giữa hai lượt, mỗi bản đồ một kiểu, tự tới sau vài lượt.
// kieu: roi = vật rơi xuống gần vài người, hoi = ai cũng hồi máu, no = ai cũng tăng nộ, gio = gió đổi mạnh, qua = một người được quà
export const LA = {
  dongco: { ten: 'Nắng ấm đồng cỏ', ta: 'Ai cũng hồi máu', kieu: 'hoi', mau: ['#fff2a0', '#b8e678', '#ffffff'] },
  dua:    { ten: 'Dừa rụng!',       ta: 'Coi chừng cái đầu', kieu: 'roi', mau: ['#8a5228', '#c98a4a', '#5fae3c'], no: 'cuoi' },
  keo:    { ten: 'Mưa kẹo',         ta: 'Ai cũng hồi máu', kieu: 'hoi', mau: ['#ff7ab0', '#7fd4f4', '#ffe04a'] },
  nam:    { ten: 'Nấm nổ bào tử!',  ta: 'Trúng là dính độc', kieu: 'roi', mau: ['#a85cff', '#e0c0ff', '#b8ff7a'], no: 'thuoc', doc: 1 },
  lau:    { ten: 'Hoa đào nở rộ',   ta: 'Ai cũng tăng nộ', kieu: 'no', mau: ['#ff9ac4', '#ffd6e6', '#ffffff'] },
  lang:   { ten: 'Ông già Noel ghé!', ta: 'Một người được quà', kieu: 'qua', mau: ['#e8364a', '#ffffff', '#45b864'] },
  noel:   { ten: 'Pháo hoa Noel',   ta: 'Ai cũng tăng nộ', kieu: 'no', mau: ['#ff3fa8', '#3df2ff', '#ffe04a'] },
  vinh:   { ten: 'Đổi gió trời!',   ta: 'Gió mạnh hẳn lên', kieu: 'gio', mau: ['#a8f4dc', '#ffffff', '#38b8a0'] },
  ruong:  { ten: 'Sắt vụn rơi!',    ta: 'Coi chừng cái đầu', kieu: 'roi', mau: ['#7a849c', '#c4ccdc', '#ff9a3a'], no: 'gach' },
  pho:    { ten: 'Sét đánh!',       ta: 'Đứng gần là giật', kieu: 'roi', mau: ['#3df2ff', '#ffffff', '#5a7aff'], no: 'tivi', set: 1 },
  bang:   { ten: 'Băng nhọn rơi!',  ta: 'Trúng là chậm chân', kieu: 'roi', mau: ['#8fdcff', '#e8fbff', '#4aa8e0'], no: 'tu', lanh: 1 },
  lo:     { ten: 'Lò phun than!',   ta: 'Trúng là bị cháy', kieu: 'roi', mau: ['#ff5a1a', '#ffd23a', '#7a1a0a'], no: 'luu', chay: 1 },
};
export const LA_ROI = 1.15, LA_DAI = 2.3; // vật chạm đất sau mấy giây, cả màn kéo dài mấy giây
