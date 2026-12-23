import { CHARS, kit, POW0 } from '../chung/data.js';
import { Terrain } from '../chung/terrain.js';
import { Sim } from './sim.js';

const scratch = new Terrain(), rand = (a, b) => a + Math.random() * (b - a);
const ERR = [[7, .07], [3, .032], [1, .012]]; // sai số góc (độ) và lực theo cấp độ

/** Generator: mỗi lần next() thử vài phát, tránh chặn vòng lặp server. Trả về {f,a,p,w,item}. */
export function* think(room, me) {
  const foes = room.players.filter(p => p.alive && p.team !== me.team), C = CHARS[me.char];
  const near = foes.reduce((b, p) => !b || Math.abs(p.x - me.x) < Math.abs(b.x - me.x) ? p : b, null), f = near.x >= me.x ? 1 : -1;
  const K = kit(me), dist = Math.abs(near.x - me.x), can = [0, 1, 2, 3, 4, 5].filter(i => !(['g_lua', 'g_laze', 'g_ghem'].includes(K[i].key) && dist > 430) && K[i].key !== 'g_thap' && !(K[i].key === 'g_bong' && me.hp > me.maxHp * .5));
  const w = me.rage >= 100 && !me.nay?.includes('cam') ? POW0 + Math.floor(Math.random() * (K.length - POW0)) : can[Math.floor(Math.random() * can.length)];
  const test = (a, p) => {
    scratch.copyFrom(room.T); const P = room.players.map(Sim.view), s = new Sim(scratch, P, room.wind, P.find(q => q.id === me.id)).shoot(P.find(q => q.id === me.id), f, a, p, K[w].key);
    let v = 0; for (const q of P) { const d = s.dealt[q.id] || 0; v += (q.team === me.team ? -1.6 : 1) * d; if (!q.alive && room.players.find(z => z.id === q.id).alive) v += q.team === me.team ? -900 : 350; }
    let m = 1e9; for (const [x, y] of s.booms) for (const q of foes) m = Math.min(m, Math.hypot(q.x - x, q.y - 26 - y)); return { a, p, v: v - Math.min(m, 2000) * .1 };
  };
  let all = [], n = 0; const [lo, hi] = C.aim;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { all.push(test(lo + (hi - lo) * (i + .5) / 9, .3 + .7 * (j + Math.random() * .8) / 9)); if (++n % 4 === 0) yield; }
  all.sort((a, b) => b.v - a.v);
  for (let k = 0; k < 28; k++) { const b = all[k % 3], q = test(Math.max(lo, Math.min(hi, b.a + rand(-4, 4))), Math.max(.1, Math.min(1, b.p + rand(-.05, .05)))); if (q.v > all[2].v) { all.push(q); all.sort((x, y) => y.v - x.v); } if (++n % 4 === 0) yield; }
  const b = all[0], [ea, ep] = (ERR[me.bot - 1] || ERR[1]).map(v => me.nay?.includes('mu') ? v * 2.6 : v); let item = null; if (me.nay?.includes('cam')) return { f, w, item, a: b.a, p: b.p };
  if (me.hp < me.maxHp * .45 && me.items.heal) item = 'heal';
  else if (b.v < 20 && me.items.plane && Math.random() < .4) item = 'plane';
  else if (b.v > 60 && Math.random() < .35) item = w < POW0 && me.items.dual && Math.random() < .5 ? 'dual' : me.items.power ? 'power' : null;
  return { f, w, item, a: Math.max(lo, Math.min(hi, b.a + rand(-ea, ea))), p: Math.max(.1, Math.min(1, b.p + rand(-ep, ep))) };
}
