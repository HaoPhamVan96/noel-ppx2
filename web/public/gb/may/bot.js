import { CHARS, ITEMS, PETS, biKhoa, kit, POW0 } from '../chung/data.js';
import { Terrain } from '../chung/terrain.js';
import { Sim } from './sim.js';
import { cucBien } from '../chung/bien.js';

const scratch = new Terrain(), rand = (a, b) => a + Math.random() * (b - a);
const ERR = [[7, .07], [3, .032], [1, .012]]; // sai số góc (độ) và lực theo cấp độ

/** Generator: mỗi lần next() thử vài phát, tránh chặn vòng lặp server. Trả về {f,a,p,w,items}. */
export function* think(room, me) {
  const ds = room.players.filter(p => p.alive && p.team !== me.team), thay = ds.filter(p => !p.an), foes = thay.length ? thay : ds, C = CHARS[me.char];
  const near = foes.reduce((b, p) => !b || Math.abs(p.x - me.x) < Math.abs(b.x - me.x) ? p : b, null), f = near.x >= me.x ? 1 : -1;
  const gio = room.gio(me), K = kit(me), dist = Math.abs(near.x - me.x), co = [0, 1, 2, 3, 4, 5].filter(i => K[i]), loc = co.filter(i => !(['g_lua', 'g_laze', 'g_ghem'].includes(K[i].key) && dist > 430) && K[i].key !== 'g_thap' && !(K[i].key === 'g_bong' && me.hp > me.maxHp * .5)), can = loc.length ? loc : co;
  const w = me.rage >= 100 && !biKhoa(me.nay) ? POW0 + can[Math.floor(Math.random() * can.length)] : can[Math.floor(Math.random() * can.length)];
  const cuc = cucBien(room.mapId, room.seed, room.T.W); // máy cũng biết né vật treo
  const test = (a, p) => {
    scratch.copyFrom(room.T); const P = room.players.map(Sim.view), s = new Sim(scratch, P, gio, P.find(q => q.id === me.id), { luat: room.luat?.k, vat: room.vat, bien: cuc && { ...cuc, den: { x: me.x, y: me.y - 26 } } }).shoot(P.find(q => q.id === me.id), f, a, p, K[w].key);
    let v = 0; for (const q of P) { const d = s.dealt[q.id] || 0; v += (q.team === me.team ? -1.6 : 1) * d; if (!q.alive && room.players.find(z => z.id === q.id).alive) v += q.team === me.team ? -900 : 350; }
    for (const z of s.trungV) v += z.k === 'ga' ? -80 : 70;
    let m = 1e9; for (const [x, y] of s.booms) for (const q of foes) m = Math.min(m, Math.hypot(q.x - x, q.y - (q.r || 26) - y)); return { a, p, v: v - Math.min(m, 2000) * .1 };
  };
  let all = [], n = 0; const [lo, hi] = C.aim;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { all.push(test(lo + (hi - lo) * (i + .5) / 9, .3 + .7 * (j + Math.random() * .8) / 9)); if (++n % 4 === 0) yield; }
  all.sort((a, b) => b.v - a.v);
  for (let k = 0; k < 28; k++) { const b = all[k % 3], q = test(Math.max(lo, Math.min(hi, b.a + rand(-4, 4))), Math.max(.1, Math.min(1, b.p + rand(-.05, .05)))); if (q.v > all[2].v) { all.push(q); all.sort((x, y) => y.v - x.v); } if (++n % 4 === 0) yield; }
  const b = all[0], [ea, ep] = (ERR[me.bot - 1] || ERR[1]).map(v => me.nay?.includes('mu') || !thay.length ? v * 2.6 : v); const items = []; if (me.boss) return { f, w, items, a: Math.max(lo, Math.min(hi, b.a + rand(-ea, ea))), p: Math.max(.1, Math.min(1, b.p + rand(-ep, ep))) }; let tl = me.tl; const cam = biKhoa(me.nay), lay = k => { const I = ITEMS[k]; if (cam || tl < I.tl || (I.cd && me.items[k] > 0) || items.includes(k)) return false; tl -= I.tl; items.push(k); return true; };
  const S = PETS[me.pet].chieu, yeu = me.hp < me.maxHp * .65; if (!cam && !me.pcd && tl >= S.tl && Math.random() < [.4, .7, .9][me.bot - 1] && { soi: b.v > 60, may: b.v > 60, dua: yeu, suong: yeu, pin: b.v > 60, trong: me.rage < 60 }[me.pet]) { items.push('thu'); tl += me.pet === 'pin' ? 100 : -S.tl; }
  if (me.hp < me.maxHp * .55) lay('mau') || lay('nhom') || lay('khien'); else if (Math.random() < .12) lay('an') || lay('khien');
  if (b.v < 20 && (dist > 2400 || Math.random() < .4)) lay('plane');
  else if (b.v > 60 && Math.random() < [.35, .65, .9][me.bot - 1]) { if (w >= POW0) { lay('s50'); lay('s30'); } else { if (me.rage < 60 && Math.random() < .25) lay('no'); if (Math.random() < .2) lay('bang'); for (const k of [['x3', 's50'], ['x2', 's50', 's30'], ['tia', 'x2'], ['tia', 's50'], ['x3', 's30'], ['x2', 's30']][Math.floor(Math.random() * 6)]) lay(k); } }
  return { f, w, items, a: Math.max(lo, Math.min(hi, b.a + rand(-ea, ea))), p: Math.max(.1, Math.min(1, b.p + rand(-ep, ep))) };
}
