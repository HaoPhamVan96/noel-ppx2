# Noel PPX2

Trang mini game Giáng sinh của team PPX2: https://noel-ppx2-9561.web.app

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
Trong thư mục `web`, chạy `npx -y firebase-tools@16.0.1 init hosting:github` và trả lời:
- kho: `HaoPhamVan96/noel-ppx2`
- run a build script: **N**
- automatic deployment when a PR is merged: **N**

Lệnh này tự tạo khoá và cất vào GitHub. Các file nó tạo thêm trong `.github/workflows` thì xoá đi, kho đã có sẵn `len-web.yml`.

Sửa `web/database.rules.json` thì chủ dự án phải tự đưa lên: ở nhánh main chạy `bash len-web.sh`.

## Chạy thử trên máy
`python -m http.server 8126` ở thư mục gốc, mở http://localhost:8126/web/public/index.html
Bản này chỉ chơi 1 mình được, vì phần online chỉ có trên trang thật.

## Code nằm ở đâu
- `web/public/index.html`: trang chủ, Đại náo, Đại chiến, xếp hạng
- `web/public/contra.js`, `bd/`: Biệt Đội Noel
- `web/public/banca.js`, `ca/`: Bắn cá
- `web/public/cloud.js`: phần nối mạng dùng chung
- `web/database.rules.json`: quyền đọc ghi dữ liệu
- `thiet-ke/`: bản thiết kế, code vẽ hình

`index.html` và `cloud.js` ai cũng đụng tới, nên sửa ít và đẩy sớm.
