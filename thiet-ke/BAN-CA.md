# Bắn Cá Đêm Noel: bản thiết kế A–Z

Bản này là đề bài để code theo. Hình, nhạc, tên đều tự làm. Không dùng hình, logo, âm thanh của game khác.
Chỉ chơi lấy điểm. Xu và ngọc không mua được, không đổi được ra tiền.

## 1. Cảm giác cần đạt
- Nhìn từ trên xuống một vịnh biển nông, nước xanh ngọc, nắng rọi thành vân sáng lay động.
- Cá là khối 3D thật: lưng tối, bụng sáng, vảy óng, vây trong, thân uốn khi bơi, có bóng đổ dưới đáy.
- Bắn trúng phải "đã": lưới bung, cá chớp sáng, số vàng nảy lên, xu bay về súng.
- 60 khung hình/giây trên máy tính. Máy yếu tự giảm độ nét, không giật.

## 2. Bảng màu
| Chỗ dùng | Màu |
|---|---|
| Nước sáng / vừa / sâu | `#4fd0c4` / `#17858c` / `#06343f` |
| Đá, san hô nền | xám lam `#2c5f62`, tím than `#57486e` |
| San hô điểm nhấn | hồng `#ff6fa8`, cam `#ff9a3a`, tím `#b06aff`, đỏ `#ff5a5a` |
| Số thưởng, viền nút | vàng `#ffd83a` → `#ff9a00`, viền nâu `#4a1c00` |
| Bảng, nút | xanh đen `#06202c` trong 80%, viền vàng mảnh |
| Báo động trùm | đỏ `#ff3a1a` |
| Đóng băng | trắng xanh `#d0fbff` |

Quy tắc: giữa màn êm và tối hơn cá, bốn mép mới dày san hô. Cá luôn là thứ sáng nhất.

## 3. Các lớp hình, từ dưới lên
1. Đáy cát, đá. 2. San hô, rương, hộp quà, bóng Noel chìm. 3. Vân sáng, khúc xạ. 4. Bóng cá.
5. Cá to rồi tới cá nhỏ. 6. Tia nắng, viền tối. 7. Đạn, lưới, xu, số. 8. Súng, bảng tên, nút.

## 4. Đàn cá
| Loại | Hệ số | Ghi chú |
|---|---|---|
| Cá hề Noel, cá đuôi vàng, cá kẹo gậy | x2 | đi đàn 5–9 con |
| Cá thiên thần | x4 | |
| Cá đĩa ngọc, cá kim vàng | x6 | |
| Cá nóc ông già, sứa chuông | x10 | |
| Cá sư tử | x14 | |
| Cá đuối sao | x18 | |
| Rùa thông | x22 | |
| Cá buồm tím | x30 | bơi nhanh |
| Cá mập đội nón | x55 | |
| Cá voi sát thủ | x70 | |
| Kim long vàng | x90 | tặng ngọc |
| Lươn điện | x20 | chết thì giật lan 6 con gần nhất |
| Châu nổ | x12 | chết thì nổ một vùng |
| Rương kho báu | x20 | tặng ngọc |
| **Cá Mập Krampus**, **Rồng Băng** | trùm | cả phòng bắn chung một thanh máu |

Cá lúc bơi chậm lúc vọt nhanh. Trúng đầu mạnh 2,4 lần, trúng thân 0,9, trúng đuôi 0,3.

Mỗi phát trúng có cơ hội bắt được cá. Cá hệ số cao khó hơn. Bắn lâu chưa được thì chắc chắn được ở một mốc, để không bực.

## 5. Súng và xu
- Mức cược: 10, 20, 50, 100, 200, 500, 1000. Mỗi phát tốn đúng mức đó. Bắt được cá: cược × hệ số.
- Ba loại đạn: **Kẹo Gậy** (thường), **Lửa Krampus** (săn trùm: tốn gấp đôi, đánh trùm gấp bốn), **Sét Băng** (tốn gấp đôi, lưới lan sang 2 con bên cạnh).
- Hết xu thì ông già Noel tặng 1.000 xu, không bao giờ bị kẹt.

## 6. Nút trên màn
- Không có tự bắn. Người chơi tự ngắm. Đạn bay thẳng, dội tường một lần.
- **MỤC TIÊU**: chạm con nào thì súng ngắm theo con đó 3 giây, cá khác vẫn đỡ đạn. **ĐỔI ĐẠN**. **− cược +** nằm ngay cạnh súng.
- **BÃO TUYẾT [E]**: bắn trúng 35 phát thì sẵn sàng, xoáy tuyết quét một vùng 4 giây, không tốn xu.
- **TIỆN ÍCH** (tốn ngọc): đóng băng 5 giây, mưa quà, bắn nhanh 10 giây. Kèm bật tắt tiếng, thêm máy bắn cùng, cách chơi.
- Cột bên trái: điểm chung cả phòng. Qua 25, 50, 75, 100% thì ai cũng được quà.
- Phím: chuột ngắm và bắn, Space giữ bắn, Q đổi đạn, F mục tiêu, E bão tuyết, mũi tên lên/xuống đổi cược.
- Điện thoại: chơi ngang, chạm đâu bắn đó.

## 7. Một ván
180 giây rồi 12 giây bảng kết quả, xong tự qua ván mới.
0–95: đàn cá thường, tăng dần. 95: còi báo, trùm vào. 160–180: đàn cá diễu hành, cơ hội vét xu.

## 8. Chơi chung
- Bấm vào là chơi 1 mình ngay, không phòng chờ, không mã.
- **Tìm phòng**: danh sách phòng đang chơi, số ghế `3/12`. Còn chỗ thì vào thẳng giữa ván. Đủ 12 thì khoá, chỉ xem.
- **Vào nhanh**: tự chọn phòng đông nhất còn chỗ, không có thì mở phòng mới. Có link mời.
- 12 ghế: 6 dưới, 6 trên. Ai ra thì ghế trống lại.
- Không cần chủ phòng: mọi máy tự tính cùng một đàn cá từ mã phòng và giờ chung, nên ai rớt mạng cũng không làm hỏng ván.
- Mỗi máy chỉ gửi góc súng, con cá vừa bắt, sát thương trùm. Càng đông gửi càng thưa để vừa gói miễn phí của Firebase.

## 9. Bảng xếp hạng
Lưu số xu ăn được nhiều nhất trong một ván, theo tên người chơi.

## 10. Xong khi
Vào là bắn được trong 3 giây; 12 ghế không đè nhau; hai máy thấy cùng một đàn cá; máy tính đạt 60 hình/giây; điện thoại bấm được mọi nút; ba game cũ vẫn chạy.
