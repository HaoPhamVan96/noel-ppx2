#!/usr/bin/env bash
# Đẩy code an toàn: lưu -> kéo bản mới -> gộp -> kiểm tra -> đẩy. Không bao giờ đẩy đè.
# Dùng: bash day.sh "ghi chú thay đổi"
cd "$(git rev-parse --show-toplevel)" || exit 1
git config core.hooksPath .githooks
nhanh=$(git branch --show-current)
[ -z "$nhanh" ] && { echo "Bạn chưa đứng ở nhánh nào. Chạy: git switch main"; exit 1; }
dau() { git grep -lE '^(<<<<<<< |>>>>>>> )' -- . ':!day.sh'; }
xungdot() {
  echo; echo "CÓ XUNG ĐỘT ở các file:"; git diff --name-only --diff-filter=U
  echo "Mở từng file, giữ phần đúng của CẢ HAI bên, xoá các dòng <<<<<<< ======= >>>>>>>."
  echo "Xong chạy lại: bash day.sh"; exit 1; }
git add -A
if [ -n "$(dau)" ]; then echo "Còn dấu xung đột chưa sửa trong:"; dau; exit 1; fi
if [ -f "$(git rev-parse --git-path MERGE_HEAD)" ]; then git commit --no-edit || exit 1
elif ! git diff --cached --quiet; then
  [ -z "$1" ] && { echo 'Thiếu ghi chú. Ví dụ: bash day.sh "sửa cá mập"'; exit 1; }
  git commit -m "$1" || exit 1
fi
for lan in 1 2 3; do
  git fetch origin --prune || { echo "Không kết nối được GitHub."; exit 1; }
  for goc in "origin/$nhanh" origin/main; do
    git rev-parse -q --verify "$goc" >/dev/null || continue
    git merge --no-edit "$goc" || xungdot
  done
  if command -v node >/dev/null; then
    for f in $(git ls-files 'web/public/*.js'); do node --check "$f" || { echo "File $f lỗi cú pháp, chưa đẩy."; exit 1; }; done
  fi
  git push -u origin "$nhanh" && { echo; echo "Đã đẩy nhánh $nhanh lên GitHub."; exit 0; }
  echo "Người kia vừa đẩy trước, kéo về và thử lại ($lan/3)…"
done
exit 1
