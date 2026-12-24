# Noel PPX2

Trang mini game Giáng sinh của team PPX2: https://noel-ppx2-9561.web.app

**Máy mới: đọc [HUONG-DAN.md](HUONG-DAN.md) trước.**

## Cài lần đầu
1. Cài [Git](https://git-scm.com) và [Node.js](https://nodejs.org).
2. `git clone https://github.com/HaoPhamVan96/noel-ppx2.git`
3. `cd noel-ppx2` rồi `git config core.hooksPath .githooks`

## Mỗi lần làm
| Việc | Lệnh |
|---|---|
| Bắt đầu, lấy bản mới | `git switch main` rồi `git pull` |
| Tạo nhánh riêng | `git switch -c ten-viec` |
| Đẩy lên GitHub | `bash day.sh "ghi chú"` (PowerShell: `.\day "ghi chú"`) |
| Gộp vào main | `git switch main`, `git merge ten-viec`, `bash day.sh` |
| Đưa lên web | tự chạy khi `main` trên GitHub có code mới, mất khoảng 1 phút |

`day.sh` tự lưu, kéo bản mới, gộp rồi mới đẩy. Có xung đột thì nó dừng và chỉ file cần sửa. Sửa xong chạy lại.
**Không dùng `git push --force`.**

## Nối Firebase (chủ dự án làm một lần)
1. Tải khoá ở Firebase: Project settings, Service accounts, **Generate new private key**.
2. Cất nội dung file đó vào GitHub: Settings, Secrets and variables, Actions, tên `FIREBASE_SERVICE_ACCOUNT_NOEL_PPX2_9561`.
3. Xoá file khoá trên máy. Không bao giờ để nó trong kho.

`web/database.rules.json` cũng tự lên cùng lúc. Sai file này thì mất phần online hoặc lộ dữ liệu, nên sửa phải xem kỹ.

## Chạy thử trên máy
`python -m http.server 8126` ở thư mục gốc, mở http://localhost:8126/web/public/index.html
Bản này chỉ chơi 1 mình được, vì phần online chỉ có trên trang thật.

## Code nằm ở đâu
- `web/public/index.html`: trang chủ, Đại náo, Đại chiến, xếp hạng
- `web/public/contra.js`, `bd/`: Biệt Đội Noel
- `web/public/banca.js`, `ca/`: Bắn cá
- `web/public/bai.js`, `bai/`: Tiến Lên (lá bài `bai/la.js`, nền bàn và kiểu ghế trong `bai/` dùng chung với Xì Dách)
- `web/public/xidach.js`, `xd/`: Xì Dách
- `web/public/bai/phong.js`: phòng chờ và danh sách phòng, dùng chung cho Tiến Lên và Xì Dách
- `web/public/mic/`: nút mic trong phòng, dùng chung cho Tiến Lên, Xì Dách, Bắn Cá
- `web/public/cloud.js`: phần nối mạng dùng chung
- `web/public/cho.js`, `web/public/nghi.html`: giữ chỗ 50 người online, hàng đợi, mời ra khi treo máy 10 phút. Đổi số 50 thì đổi cả trong `database.rules.json`
- `web/public/online.js`: đếm người online và bảng tên
- `web/database.rules.json`: quyền đọc ghi dữ liệu
- `thiet-ke/`: bản thiết kế, code vẽ hình

`index.html` và `cloud.js` ai cũng đụng tới, nên sửa ít và đẩy sớm.
