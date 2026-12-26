// Ghi lại cách người chơi bấm một phát bắn: tay người bấm hay phần mềm bấm hộ. Chỉ gửi vài con số, không gửi phím đã gõ.
export class Soi {
  constructor(signal) {
    this.gia = 0; this.bat('');
    for (const n of ['keydown', 'keyup', 'pointerdown', 'pointerup']) addEventListener(n, e => { if (!e.isTrusted && !/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)) this.gia++; }, { capture: true, signal });
  }
  /** Bắt đầu nạp lực. k: l giữ rồi thả, n bấm hai nhịp, k kéo ngược */
  bat(k) { this.k = k; this.at = performance.now(); this.n = 0; }
  dong() { this.n++; }
  ra() { const d = { k: this.k, t: Math.round(performance.now() - this.at), n: Math.min(this.n, 99), g: this.gia, w: navigator.webdriver ? 1 : 0 }; this.gia = 0; this.bat(''); return d; }
}
