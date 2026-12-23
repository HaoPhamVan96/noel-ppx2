# Hướng dẫn cho máy mới vào code chung

Kho: https://github.com/HaoPhamVan96/noel-ppx2 · Web: https://noel-ppx2-9561.web.app

## 1. Cài một lần
1. Có tài khoản GitHub. Gửi tên tài khoản cho chủ kho để được mời, rồi bấm **Accept** ở https://github.com/HaoPhamVan96/noel-ppx2/invitations
2. Cài [Git](https://git-scm.com), [Node.js](https://nodejs.org) và [Python](https://www.python.org) (để chạy thử).
3. Mở PowerShell, chạy từng dòng:

```powershell
git clone https://github.com/HaoPhamVan96/noel-ppx2.git
cd noel-ppx2
git config core.hooksPath .githooks
git config user.name "ten-github-cua-ban"
git config user.email "ten-github-cua-ban@users.noreply.github.com"
```

Kho công khai, nên dùng email `noreply` như trên để không lộ email thật. Lần đẩy đầu tiên, Git mở trình duyệt để đăng nhập GitHub.

## 2. Bắt đầu một việc
```powershell
git switch main
git pull
git switch -c ten-viec
```
Mỗi người, mỗi game một nhánh. Muốn làm tiếp nhánh đã có trên GitHub: `git fetch` rồi `git switch ten-nhanh`.

## 3. Chạy thử
```powershell
python -m http.server 8126
```
Mở http://localhost:8126/web/public/index.html. Trên máy chỉ chơi 1 mình được, phần online chỉ có trên web thật.

## 4. Đẩy code
```powershell
.\day "ghi chú đã sửa gì"
```
Git Bash, Mac, Linux: `bash day.sh "ghi chú"`.

Lệnh này lưu, kéo code mới trên GitHub về, gộp, kiểm tra rồi mới đẩy. Đẩy nhánh riêng thì web thật chưa đổi.

## 5. Khi báo xung đột
1. Mở từng file nó liệt kê, tìm chỗ có `<<<<<<<`, `=======`, `>>>>>>>`.
2. Giữ phần đúng của **cả hai bên**, xoá ba loại dấu đó. Không hiểu phần của người kia thì hỏi họ.
3. Chạy thử lại game, rồi chạy lại `.\day`.

## 6. Đưa lên web
Chỉ làm khi đã chạy thử và chủ dự án đồng ý:
```powershell
git switch main
git pull
git merge ten-viec
.\day
```
`main` trên GitHub có code mới trong thư mục `web` thì web tự cập nhật. Xem kết quả ở https://github.com/HaoPhamVan96/noel-ppx2/actions: dấu xanh là xong, dấu đỏ là web vẫn giữ bản cũ. Có cảnh báo "Chưa nối Firebase" nghĩa là chủ dự án chưa cất khoá, web chưa đổi.

`web/database.rules.json` (quyền đọc ghi dữ liệu) cũng tự lên cùng lúc. Trước khi sửa file này thì báo chủ dự án.

## 7. Không được làm
- `git push --force`, `git reset --hard`, `git clean`, `git checkout -- .`
- Đưa khoá, mật khẩu, file `.json` tải từ Firebase vào kho. Kho công khai, ai cũng đọc được.
- Tự chạy `firebase deploy`: nó đè cả trang.

## 8. Dùng Claude Code
Mở thư mục `noel-ppx2` trong Claude Code. Claude tự đọc luật trong `CLAUDE.md`. Câu mở đầu nên gửi:

> Đọc CLAUDE.md, HUONG-DAN.md và README.md. Kéo code mới nhất, tạo nhánh riêng tên `...`, rồi làm việc này: `...`. Chạy thử xong thì đẩy bằng day.sh. Chưa gộp vào main khi tôi chưa đồng ý.

## 9. Thêm game mới
- Code để trong file riêng `web/public/ten-game.js`, hình và css trong thư mục riêng.
- Chỉ sửa `index.html` để thêm ô chọn game và chỗ nạp file.
- Sửa file js, css thì tăng số `?v=` ở nơi nạp, không thì người chơi còn thấy bản cũ.
