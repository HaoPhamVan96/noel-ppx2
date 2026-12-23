#!/usr/bin/env bash
# Đưa bản main lên https://noel-ppx2-9561.web.app. Chỉ chạy khi main khớp với GitHub, để không đè phần của người kia trên web.
cd "$(git rev-parse --show-toplevel)" || exit 1
[ "$(git branch --show-current)" = main ] || { echo "Phải ở nhánh main. Chạy: git switch main"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Còn thay đổi chưa đẩy. Chạy: bash day.sh \"ghi chú\""; exit 1; }
git fetch origin || exit 1
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "main chưa khớp GitHub. Chạy: bash day.sh"; exit 1; }
thua=$(git ls-files --others --ignored --exclude-standard web/public)
[ -z "$thua" ] || { echo "Dời các file thử này ra khỏi web/public trước:"; echo "$thua"; exit 1; }
cd web && npx -y firebase-tools@16.0.1 deploy --only hosting,database --project noel-ppx2-9561
