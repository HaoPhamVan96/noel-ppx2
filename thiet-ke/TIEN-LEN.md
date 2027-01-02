# Tiến Lên Ngày Tết

Bốn người một bàn, luật Tiến Lên Miền Nam. Chỉ tính điểm, không có tiền.

## File
- `web/public/bai.js`: bàn chơi, phòng, giao diện.
- `web/public/bai/luat.js`: luật, chia bài, tính điểm, máy đánh, xếp bài thành bộ. Không đụng tới giao diện.
- `web/public/bai/la.js`: vẽ 52 lá bài. Xem thử bằng `xem-la.html`. J là Chú Tễu, Q là cô áo dài, K là Thần Tài, 2 là heo đội khăn đóng, A có vòng hoa (đen là mai, đỏ là đào), lưng là dê vàng.
- `web/public/bai/ban.jpg`: mặt bàn, vẽ từ `ban-bai.html` (gọi `ve(8)` rồi `luu(Q,'ban.jpg')`), Xì Dách dùng chung. `bia.jpg`: ảnh bìa, vẽ từ `bia-bai.html`.

## Luật
- Nhỏ tới lớn: 3 4 5 … K A 2. Chất: ♠ ♣ ♦ ♥. Ván đầu phải đánh bộ có 3♠, các ván sau người về nhất đi trước.
- Bộ: lẻ, đôi, sám cô, sảnh từ 3 lá, đôi thông từ 3 đôi, tứ quý. Lá 2 không nằm trong sảnh và đôi thông.
- Chặt: 3 đôi thông chặt một heo. Tứ quý chặt một heo, đôi heo, 3 đôi thông. 4 đôi thông chặt tất cả, cả khi chưa tới lượt.
- Bỏ lượt thì chờ hết vòng. Có cóng, thối, chặt chồng, tới trắng.
- Điểm: +10, +5, −5, −10. Cóng −20. Tổng một ván luôn bằng 0.

## Phòng
- Bấm Chơi ngay là đánh với máy. Tìm phòng hiện các bàn chưa đủ 4 người, vào là cầm luôn bài của máy. Đủ 4 người thì chỉ xem.
- Một máy trong phòng giữ ván (chủ bàn). Chủ bàn thoát thì người khác nhận ván, bài của mọi người giữ nguyên.
- Bài gửi cho từng người được khoá riêng (ECDH + AES-GCM). Người chơi khác và người xem không đọc được. Riêng máy của chủ bàn biết bài cả bàn.
- Mỗi lượt 20 giây. Hết giờ thì tự bỏ lượt. Bỏ quên hai lần thì lượt sau còn 6 giây.
- Bảng xếp hạng: về nhất được 1 sao, thêm 1 sao cho mỗi người thật khác trong bàn. Lưu ở `tienlen/<uid>`.
