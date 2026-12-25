// Xe đạp mini kiểu cũ: khung cong màu xanh rêu, giỏ xám trước, yên xanh, vè và baga bạc, bàn đạp quay thật.
import * as T from 'three'; import { Gop, cau, hop, tru, xuyen, bo, vo, mieng } from './gop.js';
const PI = Math.PI, V3 = T.Vector3, BAC = '#d9dee8', SAM = '#1a1b21';
export const BD = { r: .44, zt: .78, zs: -.74, truc: [0, .42, -.12], tay: .19, ban: .15, lai: [0, 1.05, .525], nga: -.27 };
const day = (G, m, P, r, n = 14, k = 8, hai) => { const g = new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p => new V3(...p))), n, r, k); hai ? G.doi(g, m, 0) : G.them(g, m); for (const p of [P[0], P.at(-1)]) hai ? G.doi(cau(8, 6), m, p[0], p[1], p[2], 0, 0, 0, r) : G.them(cau(8, 6), m, ...p, 0, 0, 0, r); };
const thanh = (G, m, a, b, r, hai) => day(G, m, [a, b], r, 1, 7, hai);
/** Vè ôm bánh: a0..a1 là góc, 0 = phía trước, 90 = trên đỉnh */
const ve = (G, m, y, z, r, a0, a1) => { const q = [[r - .012, -.045], [r + .006, -.036], [r + .014, 0], [r + .006, .036], [r - .012, .045]].map(p => new T.Vector2(...p)); for (const L of [q, [...q].reverse()]) G.them(new T.LatheGeometry(L, 26, a0 * PI / 180, (a1 - a0) * PI / 180), m, 0, y, z, 0, 0, PI / 2); };
const banhDap = () => { const t = new Gop(), s = new Gop(), r = BD.r, q = [0, 0, 0, 0, PI / 2]; t.them(xuyen(r - .026, .026, 8, 44), '#17181d', ...q).them(xuyen(r - .062, .016, 6, 40), BAC, ...q).them(tru(.034, .034, .11, 12), BAC, 0, 0, 0, 0, 0, PI / 2).them(tru(.05, .05, .012, 14), '#eef1f6', .042, 0, 0, 0, 0, PI / 2).them(tru(.05, .05, .012, 14), '#eef1f6', -.042, 0, 0, 0, 0, PI / 2);
  for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, e = i % 2 ? .04 : -.04, b = a + (i % 4 < 2 ? .5 : -.5), p = new V3(e, Math.sin(b) * .045, Math.cos(b) * .045), o = new V3(0, Math.sin(a) * (r - .07), Math.cos(a) * (r - .07)), d = o.clone().sub(p), u = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.clone().normalize())), c = p.clone().add(o).multiplyScalar(.5); t.them(tru(.0045, .0045, d.length(), 4), '#c3cad8', c.x, c.y, c.z, u.x, u.y, u.z); }
  s.them(bo(.03, .05, .02, .008), '#ffa63a', 0, r * .55, 0); return [t.ra(), s.ra()]; };
let khoB; const kho = {};
export function dungDap(m, p) {
  const id = m + p; if (kho[id]) return kho[id]; const s = new Gop(), t = new Gop(), g = new Gop(), { r, zt, zs, truc: [, ty, tz] } = BD, yen = [0, 1.02, -.41];
  // khung: hai ống cong chạy từ cổ xe xuống, ống yên, càng sau
  day(s, m, [[0, 1.1, .5], [0, .86, .31], [0, .68, .02], [0, .66, -.225]], .026, 22); day(s, m, [[0, .97, .545], [0, .73, .36], [0, .53, .1], [0, ty, tz]], .029, 22); thanh(s, m, [0, ty, tz], [0, .97, -.385], .027); thanh(s, m, [0, .93, .56], [0, 1.15, .485], .036); s.them(tru(.05, .05, .13, 14), m, 0, ty, tz, 0, 0, PI / 2);
  day(s, m, [[.05, ty, tz - .02], [.075, .43, -.4], [.08, r, zs]], .015, 8, 7, 1); day(s, m, [[.03, .92, -.37], [.07, .72, -.52], [.08, r, zs]], .013, 8, 7, 1);
  thanh(t, BAC, [0, .95, -.38], [0, 1.09, -.43], .017); t.them(tru(.04, .04, .05, 12), BAC, 0, .97, -.385, .22);
  // yên bọc da có lò xo
  s.them(vo([[-.08, .035, 1.15, 1.2, 2.6, .1], [-.2, .045, 1.145, 1.205, 2.6, .1], [-.36, .075, 1.13, 1.21, 2.8, .1], [-.5, .135, 1.115, 1.225, 3, .12], [-.6, .13, 1.12, 1.23, 3, .12], [-.65, .08, 1.14, 1.22, 2.6, .1]], 22, 5), p); for (let i = 0; i < 4; i++) t.doi(xuyen(.026, .006, 5, 12), BAC, .075, 1.055 + i * .02, -.53, PI / 2); thanh(t, BAC, [.075, 1.05, -.53], [.0, 1.07, -.4], .008, 1); g.them(bo(.09, .03, .02, .008), '#ff2f3f', 0, 1.15, -.672);
  // vè sau, baga, đèn hậu
  ve(t, '#dfe4ec', r, zs, r + .035, 22, 196); g.them(bo(.07, .09, .03, .012), '#ff2436', 0, .6, zs - .475, .35); t.them(bo(.09, .11, .015, .008), BAC, 0, .6, zs - .458, .35);
  day(t, BAC, [[.05, .98, -.45], [.11, .99, -.55], [.12, .99, -.85], [.12, .985, -1.12], [.06, .985, -1.2], [0, .985, -1.21]], .011, 20, 6, 1); for (const z of [-.58, -.74, -.9, -1.06]) thanh(t, BAC, [-.12, .99, z], [.12, .99, z], .008); day(t, BAC, [[0, .99, -.52], [0, .995, -.8], [0, .985, -1.2]], .008, 6, 5); thanh(t, BAC, [.12, .985, -1.0], [.095, r, zs], .009, 1); thanh(t, BAC, [.045, .5, zs - .45], [.09, r, zs], .006, 1);
  // hộp che xích, chân chống gập, thắng
  t.them(mieng([[-.72, -.05], [-.66, -.075], [-.1, -.115], [.06, -.12], [.13, -.04], [.12, .07], [.02, .12], [-.1, .1], [-.66, .05], [-.72, .02]], .03), '#c9d0dc', -.085, ty + .01, tz, 0, -PI / 2); s.them(mieng([[-.58, -.02], [-.08, -.03], [-.08, .03], [-.58, .02]], .036), m, -.085, ty + .01, tz, 0, -PI / 2); thanh(t, BAC, [.1, .4, zs + .02], [.13, .3, zs - .36], .012); thanh(t, BAC, [.13, .3, zs - .36], [.17, .29, zs - .37], .012);
  // ---- phần quay theo tay lái: gốc toạ độ ở cổ xe
  const S = new Gop(), U = new Gop(), O = [0, BD.lai[1], BD.lai[2]], c = P => P.map(q => [q[0], q[1] - O[1], q[2] - O[2]]);
  day(S, m, c([[.062, .93, .565], [.066, .74, .63], [.066, .56, .69], [.066, r, zt]]), .017, 10, 7, 1); S.them(bo(.17, .045, .07, .02), m, 0, .93 - O[1], .563 - O[2], BD.nga); thanh(U, BAC, ...c([[0, 1.14, .49], [0, 1.31, .435]]), .018); U.them(tru(.026, .026, .1, 12), BAC, 0, 1.31 - O[1], .45 - O[2], PI / 2 - .2);
  day(U, BAC, c([[0, 1.31, .49], [.08, 1.34, .5], [.2, 1.4, .47], [.29, 1.4, .36], [.315, 1.37, .22], [.32, 1.355, .1]]), .0135, 26, 7, 1); U.doi(tru(.025, .023, .15, 12), p, .32, 1.35 - O[1], .115 - O[2], PI / 2 + .1); day(U, BAC, c([[.3, 1.37, .3], [.33, 1.335, .26], [.36, 1.31, .14]]), .007, 8, 5, 1);
  ve(U, '#dfe4ec', r - O[1], zt - O[2], r + .035, 18, 172); thanh(U, BAC, ...c([[.045, .52, zt - .46], [.09, r, zt]]), .006, 1); U.them(cau(12, 8), BAC, .1, 1.39 - O[1], .5 - O[2], 0, 0, 0, .032, .024, .032); // chuông
  // giỏ nhựa xám có lỗ
  { const G = '#a3a8b1', GD = '#8a9099', y0 = .955, y1 = 1.27, n = 7, d = 7, at = (h, u, v) => { const k = .82 + h * .18; return [u * .21 * k, y0 + (y1 - y0) * h - O[1], .79 + v * .155 * k + h * .03 - O[2]]; }, vien = (h, R, mau) => { const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const a = at(h, ...C[i]), b = at(h, ...C[(i + 1) % 4]); thanh(U, mau, a, b, R); } };
    for (const h of [0, .3, .5, .66, .82]) vien(h, .008, GD); vien(1, .016, G); for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1; for (const v of [-1, 1]) thanh(U, G, at(0, u, v), at(1, u, v), .0075); for (const v of [-1, 1]) if (i && i < n) thanh(U, G, at(0, v, u), at(1, v, u), .0075); } const [x0, yy, zz] = at(0, 0, 0); U.them(hop(.34, .012, .25), GD, x0, yy, zz); const tam = at(.15, 0, 1); U.them(hop(.35, .085, .008), G, tam[0], tam[1], tam[2], .06); const tm = at(.15, 0, -1); U.them(hop(.35, .085, .008), G, tm[0], tm[1], tm[2], -.06); }
  for (const x of [-.09, .09]) { thanh(U, BAC, ...c([[x, .965, .7], [x * .5, .95, .56]]), .008); thanh(U, BAC, ...c([[x, 1.2, .67], [x * .3, 1.2, .47]]), .008); }
  g.them(bo(.05, .05, .02, .01), '#fff6d8', 0, .84, zt + .16, -.3);
  // đùi, đĩa, bàn đạp
  const D = new Gop(); D.them(xuyen(.085, .009, 6, 26), BAC, -.062, 0, 0, 0, PI / 2); for (let i = 0; i < 5; i++) D.them(hop(.008, .085, .018), BAC, -.062, Math.cos(i * PI * .4) * .042, Math.sin(i * PI * .4) * .042, i * PI * .4); for (const [x, k] of [[1, 1], [-1, -1]]) D.them(bo(.02, BD.tay, .03, .009), '#e4e9f1', x * .098, k * BD.tay / 2, 0); D.them(tru(.02, .02, .2, 10), BAC, 0, 0, 0, 0, 0, PI / 2);
  const B = new Gop(); B.them(bo(.1, .026, .075, .01), SAM, 0, 0, 0).them(tru(.009, .009, .13, 8), BAC, 0, 0, 0, 0, 0, PI / 2); for (const z of [.04, -.04]) B.them(bo(.05, .016, .008, .004), '#ffa63a', 0, 0, z);
  khoB ||= banhDap(); return kho[id] = { dap: 1, son: s.ra(), toi: t.ra(), sang: g.ra(), kinh: null, lai: [S.ra(), U.ra()], dui: D.ra(), ban: B.ra(), b1: khoB, ong: [.1, .5, zs - .3], ngoi: [0, 0, -.4], co: 1.14 };
}
/** Đặt người ngồi lên xe đạp: tay nắm ghi đông, chân theo bàn đạp. n: người, K: điểm nắm và bàn đạp tính theo thân xe */
const a = new V3(), b = new V3(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), e = new T.Euler(), XU = new V3(0, -1, 0), M = new T.Matrix4();
export function ngoiDap(n, t, { tay, chan, dung = 0, cui = .3, nga = 0 }) {
  const { X, J, G } = n; n.cao ||= (() => { G.updateMatrixWorld(true); const k = G.getWorldScale(new V3()).y, d = (i, j) => X[i].getWorldPosition(a).distanceTo(X[j].getWorldPosition(b)) / k; return { dui: d('leftUpperLeg', 'leftLowerLeg'), cang: d('leftLowerLeg', 'leftFoot'), bap: d('leftUpperArm', 'leftLowerArm'), cang2: d('leftLowerArm', 'leftHand'), hong: X.hips.position.y }; })(); const C = n.cao, k = G.scale.x;
  // hông đặt lên yên, đứng nhún khi phụt nitro
  const hy = (1.215 - G.position.y) / k + .012 + dung * .1, hz = (-.55 - G.position.z) / k + dung * .2; J.goc.position.set(0, .872 + (hy - C.hong) * .9 / C.hong, hz); e.set(cui * .5, 0, nga); J.goc.rotation.set(e.x, 0, nga); J.than.rotation.set(cui * .62, 0, -nga * .6); J.dau.rotation.set(-cui * .72, 0, -nga * .4); J.nam = .75; for (const s of ['T', 'P']) { J['b' + s].rotation.set(0, 0, 0); }
  n.ap(); G.updateMatrixWorld(true); M.copy(G.matrixWorld).invert(); q1.setFromEuler(J.goc.rotation); q2.setFromEuler(J.than.rotation).premultiply(q1);
  for (const [s, ten, d] of [['T', 'left', 1], ['P', 'right', -1]]) { // chân: giải tam giác đùi, cẳng, gối đưa ra trước
    X[ten + 'UpperLeg'].getWorldPosition(a).applyMatrix4(M); b.set(...chan[s]).sub(G.position).divideScalar(k); b.y += .105; b.z -= .05; b.sub(a).applyQuaternion(q1.clone().invert()); giai(J['d' + s], J['g' + s], b, C.dui, C.cang, 1, d * -.06);
    X[ten + 'UpperArm'].getWorldPosition(a).applyMatrix4(M); b.set(...tay[s]).sub(G.position).divideScalar(k); b.y += .02; b.z -= .055; b.sub(a).applyQuaternion(q2.clone().invert()); giai(J['t' + s], J['c' + s], b, C.bap, C.cang2, -1, d * .5); }
  n.ap(); void t;
}
const w = new V3(), qs = new T.Quaternion(), qx = new T.Quaternion();
function giai(tren, duoi, v, l1, l2, dau, xoay) { const d = Math.min(v.length(), (l1 + l2) * .995), c = (d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), g = Math.acos(Math.max(-1, Math.min(1, c))) * dau; duoi.rotation.set(g, 0, 0); w.set(0, -l1 - l2 * Math.cos(g), -l2 * Math.sin(g)).normalize(); v.normalize(); /* xoay trong mặt phẳng dọc trước, rồi mới nghiêng ra */ const a1 = Math.atan2(-w.z, -w.y), a2 = Math.atan2(-v.z, -v.y); qx.setFromAxisAngle(new V3(1, 0, 0), a2 - a1); w.applyQuaternion(qx); qs.setFromUnitVectors(w, v).multiply(qx); if (xoay) qs.premultiply(new T.Quaternion().setFromAxisAngle(v, xoay)); tren.rotation.setFromQuaternion(qs); }
