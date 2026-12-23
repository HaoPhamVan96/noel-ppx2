// Vẽ một người trong trận hoặc trong phòng: nhân vật thường, boss, hay bé con của boss
import { POW0 } from '../chung/data.js'; import { drawChar, cao } from './be.js'; import { drawBoss } from './boss.js';
/** Vũ khí đang cầm: hai vũ khí đầu là súng riêng của nhân vật, bốn món sau là đồ mang theo */
export function dangCam(p) { const i = (p.w ?? 2) % POW0 - 2; return i < 0 || !p.bag ? {} : { vk: p.bag[i], cap: p.nc?.[i] || 0 }; }
export const veNguoi = (c, p, o) => p.boss ? drawBoss(c, p.boss, { ...o, con: p.con, gian: p.gian }) : drawChar(c, p.char, { gon: 1, look: p.look, ...dangCam(p), ...o });
export const caoNguoi = p => p.boss ? p.con ? 74 : 150 : cao(p.char);
