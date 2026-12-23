# Quy tắc khi làm trong kho này

Nhiều máy cùng code kho này. Không được làm mất code của người khác.

- Trước khi sửa: `git fetch` và kéo bản mới nhất về.
- Đẩy code chỉ bằng `bash day.sh "ghi chú"`. Script này lưu, kéo `origin`, gộp, kiểm tra rồi mới đẩy.
- Có xung đột: đọc cả hai bên, giữ phần của cả hai, không chọn nguyên một bên (`--ours`, `--theirs`) khi chưa hiểu bên kia sửa gì. Chỗ nào hai bên trái ý nhau thì hỏi người dùng. Sửa xong chạy thử lại game liên quan rồi chạy lại `day.sh`.
- Cấm: `git push --force`, `git reset --hard`, `git checkout -- .`, `git clean`, viết lại lịch sử đã đẩy.
- `main` trên GitHub có code mới là web thật tự cập nhật. Việc đang làm dở để ở nhánh riêng. Chỉ gộp vào `main` khi đã thử chạy và người dùng đồng ý.
- Không tự chạy `firebase deploy` từ nhánh khác. `database.rules.json` tự lên web cùng code khi vào `main`, nên sửa nó thì phải hỏi người dùng trước.
- Mỗi game có file riêng. Tránh sửa lan sang file của game khác. `index.html`, `cloud.js` dùng chung nên sửa ít nhất có thể.
- Sửa file js hoặc css thì tăng số `?v=` ở nơi nạp file đó.
- Chữ trên trang viết tiếng Việt, câu ngắn, dễ hiểu. Hình, nhạc, tên tự làm.
