# Biệt Đội Noel: Đêm Krampus

Game bắn súng chạy ngang cho team PPX2: chất Contra, thêm xe cộ kiểu Metal Slug. 1 đến 4 người, mỗi người một máy. Chạy trên trang Noel hiện có, chỉ dùng Firebase.

**Trạng thái:** đã làm xong đủ 8 ải, chạy tại https://noel-ppx2-9561.web.app/#bd. Các hình dưới là ảnh dựng thử lúc thiết kế.

![Chiến trường, 4 người, xe tăng, jeep, trực thăng](khung-xe.png)

## 1. Giống Contra ở đâu, khác ở đâu

| Bám sát | Tự làm |
|---|---|
| Nhịp chạy, nhảy lộn, nằm, bắn 8 hướng | Nhân vật, quái, trùm |
| Mang 2 súng, nhặt trùng thì lên cấp | Hình vẽ, bản đồ từng ải |
| Trúng đạn là gục, rơi súng đang cầm | Nhạc, tiếng động |
| Móc dây lên tầng trên, trùm cuối mỗi ải | Tên game, cốt truyện |

Luật chơi thì làm giống được. Hình, nhạc, bản đồ, xe và tên của Contra, Metal Slug thì không chép, vì có bản quyền.

## 2. Chọn nhân vật

![Chọn nhân vật](khung-chon.png)

| Nhân vật | Là ai | Súng ban đầu |
|---|---|---|
| Nick | Ông già Noel lính đặc nhiệm | Liên thanh |
| Finn | Yêu tinh trinh sát | Laser |
| Rudo | Lính sừng tuần lộc, mũi đỏ | Súng chùm |
| Tuyết | Nữ xạ thủ băng | Pháo tự tìm |

- Bốn người mạnh như nhau, chỉ khác súng ban đầu và dáng vẻ. Không ai bị thiệt.
- Mỗi nhân vật chỉ một người chọn. Ai chọn trước được trước.
- **Tên trên đầu nhân vật là tên người chơi**, không phải tên trong bảng trên. Tên này cũng hiện ở góc màn hình và bảng điểm. Tên dài thì cắt còn 12 chữ.

## 3. Điều khiển

Mục tiêu: người chưa chơi bao giờ hiểu trong 10 giây.

| Việc | Máy tính | Điện thoại xoay ngang |
|---|---|---|
| Đi và ngắm 8 hướng | Mũi tên hoặc WASD | Cần bên trái |
| Bắn, giữ để bắn liên tục | X hoặc J | Tự bắn |
| Nhảy, giữ lâu nhảy cao | Z hoặc K | Nút NHẢY |
| Móc dây | L hoặc C | Nút MÓC, chỉ hiện khi có chỗ móc |
| Đổi súng | I hoặc V | Chạm ô súng |
| Đứng yên để ngắm | Giữ Shift | Giữ nút KHOÁ |
| Lên xe | Nhảy lên xe, hoặc E | Nhảy lên xe |
| Xuống xe | E | Nút XE, chỉ hiện khi đứng cạnh xe |
| Nằm | Xuống | Kéo cần xuống |
| Nhảy xuống sàn dưới | Xuống + Nhảy, khi đứng trên sàn treo | Kéo xuống + NHẢY |

Để bấm là ăn ngay:

- Chạy và dừng tức thì, không trượt. Trên không vẫn đổi hướng được.
- Bấm nhảy sớm một chút trước khi chạm đất vẫn tính. Vừa trượt khỏi mép vẫn nhảy được.
- Vùng trúng đạn của mình nhỏ hơn hình vẽ. Cách phân biệt đạn: xem mục 4.
- Ải 1 có hình phím bấm hiện ngay chỗ cần dùng, không có màn hướng dẫn riêng.

## 4. Đạn nhìn là phân biệt được

![Ải đoàn tàu](khung-tau.png)

| Thứ | Hình dáng | Màu | Lớp vẽ |
|---|---|---|---|
| Đạn đội mình | Vệt mảnh, nhỏ | Xanh băng | Giữa |
| **Đạn địch** | **Viên tròn to, viền đen** | **Đỏ hồng, lõi trắng** | **Trên cùng, không gì che được** |
| Vụ nổ, lửa đầu nòng | Cục lửa | Cam | Sau đạn, tan nhanh |
| Đồ nhặt được | Khoang có cánh | Vàng, nhấp nháy | Giữa |

- Màu đỏ hồng này chỉ dùng cho thứ gây sát thương. Nền và nhân vật không dùng.
- Đạn địch bay chậm bằng khoảng một nửa đạn mình, đủ thời gian để né.
- Các viên cùng loạt luôn cách nhau, không chồng lên nhau. Khe giữa hai viên địch luôn đủ cho người chui lọt.
- Đạn đồng đội mờ hơn đạn của mình, và không gây sát thương cho nhau.
- Số đạn địch trên màn hình có mức trần. Đông người thì trần cao hơn, nhưng vẫn luôn có đường né.
- Địch loé đỏ ở nòng trước khi bắn. Đòn quét rộng thì hiện vùng cảnh báo dưới đất.

## 5. Xe lái được

| Xe | Vũ khí | Điểm mạnh | Điểm yếu | Có ở ải |
|---|---|---|---|---|
| Xe tăng Tuần Lộc Sắt | Pháo nổ lan, súng máy | Trâu, cán được lính | Chậm, nhảy thấp | 1, 5, 7 |
| Jeep gắn sừng | Súng máy xoay | Nhanh, húc văng quái, chở 2 người | Dễ hỏng | 1, 6 |
| Trực thăng Chim Tuyết | Súng máy, tên lửa, thả bom | Bay tự do | Máu ít nhất | 4, 8 |

- Đứng cạnh xe bấm một nút là lên. Đang lái mà bấm lại là nhảy ra.
- Xe có thanh máu riêng. Trúng đạn thì xe mất máu, người lái không gục.
- Xe sắp nổ thì nháy đỏ và kêu 2 giây để kịp nhảy ra. Ngồi lì trong xe thì gục theo xe.
- Phím vẫn y như lúc đi bộ: đi, ngắm, bắn, nhảy. Nút MÓC đổi thành bắn pháo.
- Jeep: một người lái, một người bắn. Mỗi đoạn có số xe theo số người, ít nhất 1 và nhiều nhất 3.

## 6. Các ải

8 ải, mỗi ải 2 đến 4 phút, xen kẽ 3 kiểu chơi cho đỡ chán.

| Ải | Kiểu | Điểm nhấn | Trùm |
|---|---|---|---|
| 1. Rừng Tuyết | Chạy ngang | Cầu nổ dần sau lưng, có xe tăng và jeep | Cổng pháo đài có 3 ụ pháo |
| 2. Thác Băng | Leo dọc lên | Móc dây, băng rơi, sàn vỡ | Nhện băng |
| 3. Hầm Quà | Nhìn từ sau lưng | Phá cửa từng phòng, né điện | Lõi máy đóng gói |
| 4. Đoàn Tàu Đêm | Chạy trên nóc tàu | Cúi né cổng, nhảy giữa các toa, cướp trực thăng | Trực thăng sừng quỷ |
| 5. Nhà Máy Đồ Chơi | Chạy ngang | Băng chuyền, máy dập, lính đồ chơi, có xe tăng | Gấu máy khổng lồ |
| 6. Xe Trượt Tuyết | Lái xe bắn | Né hố, nhảy dốc, bị chó máy đuổi | Xe ủi bọc thép |
| 7. Hang Krampus | Chạy ngang và leo | Tường thịt sống, trứng nở quái, có xe tăng | Bầy ba con quỷ con |
| 8. Lò Lửa | Đánh trùm | Đánh lại 2 trùm cũ, có trực thăng, rồi trùm cuối | **Krampus** |

Qua ải nào thì mở khoá ải đó, lần sau vào thẳng được. Cũng có thể chơi liền 8 ải để lấy điểm bảng xếp hạng.

## 7. Trùm cuối Krampus

![Krampus](khung-trum.png)

Krampus là quỷ sừng dê trong truyện Noel dân gian châu Âu. Trong game nó nửa thịt nửa máy, có lò lửa trong ngực.

| Giai đoạn | Chiêu | Chỗ bắn được |
|---|---|---|
| 1 | Hai tay quét và đập, có bóng báo trước | Hai bàn tay |
| 2 | Lưỡi quất ngang, phun cầu lửa | Mắt và miệng khi há |
| 3 | Xương sườn mở, lò phun lửa, sàn sập dần | Lò trong ngực |

Mỗi chiêu báo trước ít nhất nửa giây.

## 8. Quái và súng

![Bảng xe, nhân vật và quái](bang-nhan-vat.png)

Quái: lính mặt nạ chạy, lính bắn nằm, lính khiên, chó máy, ụ pháo, máy bay thả bom, quỷ con. Mỗi ải có thêm 1 đến 2 loại riêng.

| Chữ | Súng | Cấp 1 | Cấp 2 |
|---|---|---|---|
| M | Liên thanh | Bắn nhanh | Nhanh hơn, đạn to |
| S | Súng chùm | 3 tia | 5 tia |
| L | Laser | Xuyên quái | Tia dày, xuyên khiên |
| H | Pháo tự tìm | 2 quả | 4 quả |
| F | Súng lửa | Lửa xoáy | Xoáy rộng |

Khoang có cánh bay ngang, bắn vỡ thì rơi súng. Quà hiếm: khiên 8 giây, bom dọn màn hình, thêm 1 mạng.

## 9. Độ khó theo số người

| Số người | Máu trùm | Số quái | Thêm |
|---|---|---|---|
| 1 | 100% | 100% | |
| 2 | 170% | 140% | Quái ra cả 2 phía |
| 3 | 240% | 175% | Thêm lính khiên, trùm ra chiêu nhanh hơn |
| 4 | 310% | 210% | Trùm dùng 2 chiêu cùng lúc, có quái tinh nhuệ |

Khoang súng cũng ra nhiều hơn khi đông người, và súng rơi ra ai nhặt cũng được.

| Mức | Trúng đạn | Mạng mỗi người |
|---|---|---|
| Dễ (mặc định) | 5 phát mới gục | 9 |
| Vừa | 3 phát | 7 |
| Contra | 1 phát | 5 |

- Trên xe, súng tự ngắm và tự bắn. Pháo cũng tự ngắm.
- Cả đội hết mạng thì chủ phòng bấm "Chơi tiếp tại chỗ", điểm còn một nửa.
- Chọn ải nào cũng được, không cần phá đảo ải trước.


- Người gục nằm lại 5 giây. Đồng đội chạm vào thì đứng dậy, không mất mạng.
- Hết mạng thì mượn được 1 mạng của đồng đội. Cả đội hết mạng mới thua.
- Mã ↑ ↑ ↓ ↓ ← → ← → B A được 30 mạng. Trận dùng mã không lên bảng xếp hạng.

## 10. Chơi nhiều máy

- Dùng lại phòng chờ đang có: mã 4 số, link mời, danh sách phòng, xem người khác chơi.
- Vào giữa trận được nếu còn chỗ trống. Chỗ trống có thể cho máy chơi.
- Mỗi máy tự tính nhân vật của mình, nên bấm là phản hồi ngay. Máy chủ phòng tính quái và trùm.
- Bốn người dùng chung một khung hình rộng. Khung đi theo nhóm. Ai tụt lại quá xa thì được thả dù xuống chỗ đồng đội.
- Chủ phòng thoát thì máy khác tiếp quản trong khoảng 2 giây.

**Giới hạn gói miễn phí (ước tính, chưa đo):** hạn mức 360 MB/ngày đủ khoảng 10 giờ chơi nhóm 2 người, hoặc 3 giờ chơi nhóm 4 người. Hạn mức này dùng chung với game đánh bóng. Chơi một mình gần như không tốn.

## 11. Hình và âm thanh

- Khung 640 × 360 điểm ảnh, phóng to không làm mờ, mục tiêu 60 hình/giây.
- Có sương, mây bắt sáng, cực quang, ánh sáng loé quanh lửa và cửa sổ.
- Nhân vật, xe và trùm được nặn 3D bằng code, tính sáng tối, rồi ép về pixel ít màu. Làm sẵn thành file ảnh, máy người chơi chỉ việc tải.
- Trùm chia thành từng khúc (đầu, hàm, tay, ngực) để cử động được.
- Nhạc 8-bit tự viết: mỗi ải một bài, thêm nhạc trùm, thắng, thua. Có nút tắt tiếng.

## 12. Thứ tự làm

| Đợt | Có gì | Xong khi |
|---|---|---|
| 1 | Ải 1 và 2, chọn nhân vật, 1–4 người, đủ súng, xe tăng và jeep, điện thoại, bảng xếp hạng | Chơi hết trên trang thật, thử được 4 máy cùng lúc |
| 2 | Ải 3, 4, 5 và trực thăng | Có đủ 3 kiểu chơi |
| 3 | Ải 6, 7, 8 và Krampus | Chơi liền 8 ải được |

Mỗi đợt xong là đưa lên web chơi luôn, không chờ đủ 8 ải. Hai game cũ giữ nguyên.

**Rủi ro**

- Mạng chậm thì đồng đội và quái có thể giật nhẹ. Nhân vật của mình thì không.
- Bốn người bắn cùng lúc có thể nặng với điện thoại yếu. Khi đó game tự bớt tuyết, khói và lớp nền, không bớt đạn.
