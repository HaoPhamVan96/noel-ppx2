// Nén đường bay để gửi qua mạng: chỉ giữ các điểm cần thiết, bên nhận nối lại thành 30 điểm mỗi giây.
/** [{k|who,t0,t1,p:[x,y,...]}] -> cùng danh sách, p thay bằng q:[số khung, dx, dy, ...] */
export function goi(tracks, sai = 1.1) {
  return tracks.map(({ p, ...o }) => {
    const n = p.length / 2, keep = new Uint8Array(n), st = [[0, n - 1]]; keep[0] = keep[n - 1] = 1;
    while (st.length) { const [a, b] = st.pop(); if (b - a < 2) continue; let m = 0, at = -1;
      for (let i = a + 1; i < b; i++) { const u = (i - a) / (b - a), d = Math.hypot(p[a * 2] + (p[b * 2] - p[a * 2]) * u - p[i * 2], p[a * 2 + 1] + (p[b * 2 + 1] - p[a * 2 + 1]) * u - p[i * 2 + 1]); if (d > m) { m = d; at = i; } }
      if (m > sai) { keep[at] = 1; st.push([a, at], [at, b]); } }
    const q = []; let li = 0, lx = 0, ly = 0; for (let i = 0; i < n; i++) if (keep[i]) { const x = Math.round(p[i * 2]), y = Math.round(p[i * 2 + 1]); q.push(i - li, x - lx, y - ly); li = i; lx = x; ly = y; }
    return { ...o, q };
  });
}
export function moGoi(tracks) {
  return tracks.map(({ q, ...o }) => { const p = []; let x = 0, y = 0; for (let i = 0; i < q.length; i += 3) { const n = q[i]; if (!i) { x = q[1]; y = q[2]; p.push(x, y); continue; } for (let k = 1; k <= n; k++) p.push(x + q[i + 1] * k / n, y + q[i + 2] * k / n); x += q[i + 1]; y += q[i + 2]; } return { ...o, p }; });
}
/** Đi bộ theo mặt đất, sửa thẳng vào p. Trả về true nếu có nhúc nhích. */
export function diBo(T, W, p, dir, dist) {
  p.acc = (p.acc || 0) + dist; let moved = false;
  while (p.acc >= 1 && p.move > 0) { p.acc--; const nx = p.x + dir; if (nx < 12 || nx > W - 12) break; let y = p.y, c = 0; while (T.solid(nx, y - 1) && c++ < 5) y--; if (c >= 5) break;
    if (!T.solid(nx, y)) { y = T.ground(nx, y); if (y < 0) break; } // không cho tự đi xuống vực
    p.x = nx; p.y = y; p.move--; moved = true; }
  return moved;
}
