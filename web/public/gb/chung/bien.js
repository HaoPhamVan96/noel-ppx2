// Mỗi bản đồ có một vật to treo cao ở giữa. Đạn chạm vào nó thì bị đưa đi chỗ khác, không chạm thì không sao.
// loai: cuon = quay vòng rồi ném đi, cong = cổng dịch chuyển, thoi = thổi bay, hut = giữ lại một lúc rồi quăng. y: độ cao của vật
export const BIEN = {
  dongco: { ten: 'Chong chóng gió!',           loai: 'cuon', y: 215, mau: ['#5fae3c', '#b8e678', '#f4ffd8'] },
  dua:    { ten: 'Cá nóc xoay!',    loai: 'cuon', y: 205, mau: ['#2f8fd0', '#7fd4f4', '#ffffff'] },
  keo:    { ten: 'Kẹo mút xoáy!',        loai: 'cuon', y: 200, mau: ['#f0609a', '#ffb0d2', '#fff4c0'] },
  nam:    { ten: 'Cổng bào tử!',      loai: 'cong', y: 200, mau: ['#7a3ce0', '#c08aff', '#b8ffd8'] },
  lau:    { ten: 'Quạt hoa đào!',      loai: 'thoi', y: 220, mau: ['#f07aa8', '#ffc2da', '#ffffff'] },
  lang:   { ten: 'Mây thổi hoa mai!',      loai: 'thoi', y: 260, mau: ['#f5a01c', '#ffe27a', '#fffbe0'] },
  noel:   { ten: 'Cổng hoa neon!',    loai: 'cong', y: 150, mau: ['#ff4f6a', '#ffcf3a', '#ffffff'] },
  vinh:   { ten: 'Quạt trời!',   loai: 'thoi', y: 150, mau: ['#38b8a0', '#a8f4dc', '#ffffff'] },
  ruong:  { ten: 'Nam châm khổng lồ!', loai: 'hut', y: 235, mau: ['#e03a4a', '#ffd23a', '#f4f6ff'] },
  pho:    { ten: 'Drone bắt đạn!',    loai: 'hut', y: 200,  mau: ['#3a5ad8', '#3df2ff', '#ffffff'] },
  bang:   { ten: 'Pha lê xoay!',        loai: 'cuon', y: 180, mau: ['#4aa8e0', '#b4ecff', '#ffffff'] },
  lo:     { ten: 'Cầu lửa!',          loai: 'cuon', y: 140, mau: ['#e8361a', '#ff9a2a', '#fff0a0'] },
};
/** Vật treo của trận: tính từ bản đồ và số seed nên máy nào cũng ra cùng một chỗ */
export const cucBien = (map, seed, w = 2200) => BIEN[map] ? { k: map, x: w / 2 + (seed % 5 - 2) * 50, y: BIEN[map].y, r: 78 } : null;
export const DAI = { cuon: 1, cong: .9, thoi: 1, hut: 1.3 }; // sự kiện kéo dài bao lâu, tính bằng giây
// Chuyện lạ giữa hai lượt, mỗi bản đồ một kiểu. Kiểu tốt (hoi, no, qua) tự tới sau vài lượt.
// Kiểu xấu (roi, gio) chỉ xảy ra khi có người bắn trúng vật treo, và chỉ nhắm vào người đó.
// kieu: roi = vật rơi xuống gần người bắn trúng, hoi = ai cũng hồi máu, no = ai cũng tăng nộ, gio = gió đổi mạnh, qua = một người được quà
export const LA = {
  dongco: { ten: 'Nắng ấm đồng cỏ', ta: 'Ai cũng hồi máu', kieu: 'hoi', mau: ['#fff2a0', '#b8e678', '#ffffff'] },
  dua:    { ten: 'Dừa rụng!',       ta: 'Coi chừng cái đầu', kieu: 'roi', mau: ['#8a5228', '#c98a4a', '#5fae3c'], no: 'cuoi' },
  keo:    { ten: 'Mưa kẹo',         ta: 'Ai cũng hồi máu', kieu: 'hoi', mau: ['#ff7ab0', '#7fd4f4', '#ffe04a'] },
  nam:    { ten: 'Nấm nổ bào tử!',  ta: 'Trúng là dính độc', kieu: 'roi', mau: ['#a85cff', '#e0c0ff', '#b8ff7a'], no: 'thuoc', doc: 1 },
  lau:    { ten: 'Hoa đào nở rộ',   ta: 'Ai cũng tăng nộ', kieu: 'no', mau: ['#ff9ac4', '#ffd6e6', '#ffffff'] },
  lang:   { ten: 'Thần Tài ghé!', ta: 'Một người được lì xì', kieu: 'qua', mau: ['#e8364a', '#ffe27a', '#45b864'] },
  noel:   { ten: 'Pháo hoa giao thừa',   ta: 'Ai cũng tăng nộ', kieu: 'no', mau: ['#ff4f7a', '#5affc8', '#ffe04a'] },
  vinh:   { ten: 'Đổi gió trời!',   ta: 'Gió mạnh hẳn lên', kieu: 'gio', mau: ['#a8f4dc', '#ffffff', '#38b8a0'] },
  ruong:  { ten: 'Sắt vụn rơi!',    ta: 'Coi chừng cái đầu', kieu: 'roi', mau: ['#7a849c', '#c4ccdc', '#ff9a3a'], no: 'gach' },
  pho:    { ten: 'Sét đánh!',       ta: 'Đứng gần là giật', kieu: 'roi', mau: ['#3df2ff', '#ffffff', '#5a7aff'], no: 'tivi', set: 1 },
  bang:   { ten: 'Băng nhọn rơi!',  ta: 'Trúng là chậm chân', kieu: 'roi', mau: ['#8fdcff', '#e8fbff', '#4aa8e0'], no: 'tu', lanh: 1 },
  lo:     { ten: 'Lò phun than!',   ta: 'Trúng là bị cháy', kieu: 'roi', mau: ['#ff5a1a', '#ffd23a', '#7a1a0a'], no: 'luu', chay: 1 },
};
export const LA_ROI = 1.15, LA_DAI = 2.3; // vật chạm đất sau mấy giây, cả màn kéo dài mấy giây
