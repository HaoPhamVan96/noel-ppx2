import { CHARS, CHAR_IDS, MAPS, MAP_IDS, GUNS, GUN_IDS, POWS, POW_IDS, HU, huRo, okBag, okPow, randBag, randPow } from '../chung/data.js';
import { icon, iconHu, drawProj, ell } from './art.js'; import { drawChar, SKINS, MU, HAO, VET, SKIN_IDS, boNgauNhien, okLook, mau } from './ro.js';
import { Background } from './bg.js'; import { Land } from './land.js'; import { Game, kieu } from './game.js'; import { sfx, unlock, mute, snd } from './audio.js'; import { Mang, dongHo } from './mang.js';
const $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }, pick = a => a[Math.floor(Math.random() * a.length)];
const nho = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };

// ---------- hồ sơ: tên, robot, bộ dạng, súng, POW ----------
const tenNoel = () => { try { return (localStorage.getItem('ppx2-ten') || '').trim().slice(0, 16); } catch { return ''; } };
const cu = nho.get('gb_ho') || {}, ho = { name: cu.name || tenNoel() || pick(['Tôm', 'Cà Na', 'Bắp', 'Mì Gói', 'Sóc Nâu', 'Khoai']) + ' ' + (10 + Math.floor(Math.random() * 89)), char: Object.hasOwn(CHARS, cu.char) ? cu.char : pick(CHAR_IDS), look: okLook(cu.look) ? cu.look : boNgauNhien(), bag: okBag(cu.bag) ? cu.bag : randBag(), pows: okPow(cu.pows) ? cu.pows : randPow(), size: cu.size || 2, lvl: cu.lvl || 1 };
const luu = () => nho.set('gb_ho', ho), u = () => ({ name: ho.name, char: ho.char, look: ho.look, bag: ho.bag, pows: ho.pows });
const nameIn = $('#name'); nameIn.value = ho.name; nameIn.onchange = () => { ho.name = nameIn.value.trim() || ho.name; nameIn.value = ho.name; luu(); };

let me = null, room = null, game = null, over = null, at = 'home', solo = false;
const show = id => { for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id; document.body.dataset.at = at = id; if (id === 'kho') { $('#khochoi').textContent = room && !solo ? 'Xong' : 'Vào trận'; veTu(); } };
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3600); }
const ON = {
  me(m) { me = m.id; $('#dlg').open && $('#dlg').close(); },
  rooms(m) { veSanh(m); },
  room(m) { const moi = !room || room.code !== m.code; room = m; if (moi) { if (!solo) history.replaceState(null, '', '#' + m.code); $('#rlog').replaceChildren(); sfx('join'); } game?.doiTen(m.players); if (!game && m.phase === 'lobby' && !solo) { if (at !== 'room' && at !== 'kho') show('room'); vePhong(); } },
  start(m) { over = null; $('#over').hidden = true; dong(); show('game'); $('#glog').replaceChildren(); game = new Game($('#cv'), gui, m, me); game.onOver = ketQua; window.__game = game; },
  over(m) { if (game?.shot) game.queue.push(m); else ketQua(m); },
  chat(m) { for (const id of ['#rlog', '#glog']) { const d = el('div', m.sys ? 'sys' : 't' + m.team); if (!m.sys) d.append(el('b', '', m.from + ': ')); d.append(m.m); const L = $(id); L.append(d); while (L.children.length > 60) L.firstChild.remove(); L.scrollTop = 1e6; if (id === '#glog') setTimeout(() => d.classList.add('old'), 9000); } if (!m.sys) game?.say(m.id, m.m); },
  err(m) { toast(m.m); sfx('err'); }, kicked() { veNha(); toast('Chủ phòng đã mời bạn ra khỏi phòng.'); }, hong(m) { veNha(); toast(m.m); },
};
const mang = new Mang(m => (ON[m.t] || (m => game?.on(m)))(m)), gui = m => mang.gui(m); dongHo(mang); window.__mang = mang;
mang.song = id => { const p = game?.P.get(id); return p && { x: Math.round(p.tx), y: Math.round(p.ty), hp: p.hp, alive: p.alive }; };
function dong() { game?.destroy(); game = null; }
function veNha() { dong(); over = null; room = null; solo = false; $('#over').hidden = true; $('#dlg').open && $('#dlg').close(); if (location.hash) history.replaceState(null, '', location.pathname + location.search); show('home'); }
const roi = () => { mang.roi(); veNha(); };
const loiMang = e => { console.warn(e); veNha(); toast('Chưa nối được mạng chung. Bạn vẫn chơi với máy được.'); $('#online').textContent = 'Chưa nối được'; };

function ketQua(m) { over = m; const mine = m.stats.find(s => s.id === me), win = m.win === mine?.team; if (room && !solo) gui({ t: 'do', ...u() });
  setTimeout(() => { if (over !== m) return; $('#over').hidden = false; $('#over').className = m.win < 0 ? 'draw' : !mine || win ? 'win' : 'lose'; $('#overtitle').textContent = m.win < 0 ? 'Hoà!' : !mine ? `Đội ${m.win ? 'Xanh' : 'Đỏ'} thắng!` : win ? 'Chiến thắng!' : 'Thua rồi!'; sfx(win ? 'win' : 'lose'); $('#backroom').textContent = solo ? 'Về trang chính' : 'Về phòng'; const chu = room?.players.find(p => p.id === me)?.host; $('#again').hidden = !mine; $('#again').textContent = solo || chu ? 'Đánh tiếp' : 'Sẵn sàng trận nữa';
    $('#stats').replaceChildren(...m.stats.map((s, i) => { const r = el('div', `row t${s.team}${s.id === me ? ' you' : ''}`), cv = el('canvas'); cv.width = cv.height = 120; const c = cv.getContext('2d'); c.translate(56, 110); c.scale(.92, .92); drawChar(c, s.char, { t: 1, a: .5, look: s.look }); r.append(cv, el('b', '', s.name), el('span', '', i === 0 && s.dealt ? 'MVP' : ''), el('i', '', `${s.dealt} sát thương`), el('i', '', `${s.kills} hạ gục`)); return r; })); }, 1200); }
const veLai = () => { over = null; $('#over').hidden = true; dong(); if (solo || !room) roi(); else { show('room'); vePhong(); } };
$('#backroom').onclick = veLai;
$('#again').onclick = () => { if (solo) { gui({ t: 'do', ...u() }); return gui({ t: 'start', lvl: ho.lvl }); } const chu = room?.players.find(p => p.id === me)?.host; veLai(); if (!chu) gui({ t: 'ok', v: 1 }); };

// ---------- trang chính ----------
function veSanh(m) {
  $('#online').textContent = `${m.online} người đang vào`; const L = $('#roomlist'); if (!m.rooms.length) return void L.replaceChildren(el('p', 'empty', 'Chưa có phòng nào mở. Bạn tạo phòng rồi gửi mã cho mọi người nhé.'));
  L.replaceChildren(...m.rooms.sort((a, b) => (a.h >= a.x) - (b.h >= b.x) || a.p - b.p).map(r => { const day = r.h >= r.x, d = el('div', 'rrow'); d.append(el('code', '', r.c), el('b', '', r.n), el('span', '', `${r.m === 'rand' ? 'Bản đồ ngẫu nhiên' : MAPS[r.m]?.name || ''} · ${r.p ? 'đang đánh' : 'đang chờ'}`), el('i', day ? 'busy' : '', `${r.h}/${r.x}`)); const nut = (t, xem, k) => { const b = el('button', 'btn nho ' + k, t); b.onclick = () => vao(r.c, xem); return b; }; if (!day) d.append(nut('Vào', 0, '')); d.append(nut('Xem', 1, 'alt')); return d; }));
}
const vao = (code, xem) => { nameIn.onchange(); solo = false; toast(`Đang vào phòng ${code}…`); mang.vao(code, u(), xem ? 1 : 0).catch(loiMang); };
const mo = k => { $('#fcreate').hidden = k !== 'create'; $('#fjoin').hidden = k !== 'join'; if (!$('#dlg').open) $('#dlg').showModal(); };
const choiLuon = () => { nameIn.onchange(); solo = true; mang.tao({ name: 'Luyện tập', size: ho.size, map: 'rand', kin: 1 }, u(), true); gui({ t: 'fill', lvl: ho.lvl }); gui({ t: 'start', lvl: ho.lvl }); };
$('#bsolo').onclick = choiLuon; $('#khochoi').onclick = () => room && !solo ? show('room') : choiLuon(); $('#doido').onclick = () => { sfx('click'); show('kho'); }; $('#bcreate').onclick = () => mo('create'); $('#bjoin').onclick = () => { mo('join'); $('#joincode').focus(); }; $('#bnha').onclick = () => { sfx('click'); show('kho'); }; $('#khove').onclick = () => show(room && !solo ? 'room' : 'home');
for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => $('#dlg').close();
$('#fcreate').onsubmit = e => { e.preventDefault(); nameIn.onchange(); const f = new FormData(e.target); solo = false; mang.tao({ name: String(f.get('rname')).trim() || `Phòng của ${ho.name}`, size: +f.get('size'), map: f.get('map'), kin: !!f.get('kin') }, u()).catch(loiMang); };
$('#fjoin').onsubmit = e => { e.preventDefault(); const c = $('#joincode').value.trim().toUpperCase(); if (c.length !== 4) return toast('Mã phòng gồm 4 ký tự.'); vao(c); };
for (const [id, k] of [['#ssize', 'size'], ['#slvl', 'lvl']]) { const ve = () => { for (const b of $(id).children) b.setAttribute('aria-pressed', +b.dataset.v === ho[k]); }; for (const b of $(id).children) b.onclick = () => { ho[k] = +b.dataset.v; luu(); ve(); sfx('click'); }; ve(); }
for (const s of ['#cmap', '#rmap']) $(s).append(new Option('Ngẫu nhiên', 'rand'), ...MAP_IDS.map(k => new Option(MAPS[k].name, k)));

// ---------- nhà chứa ----------
let tab = 'robot', o1 = 0, o2 = 0;
const TAB = { robot: ['Robot', CHAR_IDS.length], skin: ['Skin', SKIN_IDS.length], mu: ['Mũ', Object.keys(MU).length - 1], hao: ['Hào quang', Object.keys(HAO).length - 1], vet: ['Vệt đạn', Object.keys(VET).length - 1], sung: ['Súng', GUN_IDS.length], pow: ['POW', POW_IDS.length] };
$('#tabs').append(...Object.entries(TAB).map(([k, [n, s]]) => { const b = el('button', '', n); b.append(el('small', '', s)); b.dataset.k = k; b.onclick = () => { tab = k; sfx('click'); veTu(); $('#luoi').scrollTop = 0; }; return b; }));
const doi = f => { f(); luu(); sfx('click'); if (room && !solo) gui({ t: 'do', ...u() }); const y = $('#luoi').scrollTop; veTu(); $('#luoi').scrollTop = y; };
$('#ngau').onclick = () => doi(() => { ho.char = pick(CHAR_IDS); ho.look = boNgauNhien(); ho.bag = randBag(); ho.pows = randPow(); });
const anhRo = (id, look, s = 1) => { const cv = el('canvas'); cv.width = cv.height = 168; const c = cv.getContext('2d'); c.translate(80, 156); c.scale(1.32 * s, 1.32 * s); drawChar(c, id, { t: 1.3, a: .55, look, seed: 2 }); return cv; };
function the(on, hinh, ten, f, ta, them, hu) { const b = el('button', 'the' + (on ? ' on' : '')); b.append(hinh, el('span', '', ten)); if (them) b.append(el('em', '', them)); if (hu) { const q = iconHu(hu, 22); q.className = 'huy'; b.append(q); } b.setAttribute('aria-pressed', on); b.onclick = () => doi(f); if (ta) { b.onpointerenter = b.onfocus = () => { $('#ta').textContent = `${ten}: ${ta}${hu ? ` Gây ${HU[hu].name}: ${HU[hu].desc.toLowerCase()}` : ''}`; }; } return b; }
function veTu() {
  const C = CHARS[ho.char], L = $('#luoi'), look = (i, v) => ho.look.map((x, j) => j === i ? v : x); for (const b of $('#tabs').children) b.setAttribute('aria-pressed', b.dataset.k === tab);
  $('#cname').textContent = C.name; $('#crole').textContent = C.role; $('#cbio').textContent = C.bio; $('#cbars').replaceChildren(...[['Máu', C.hp / 1260], ['Giáp', C.def / .12], ['Di chuyển', C.move / 200]].map(([n, v]) => { const d = el('div', 'bar'), w = el('u'), i = el('i'); i.style.width = Math.max(4, v * 100) + '%'; w.append(i); d.append(el('span', '', n), w); return d; }));
  $('#cweap').replaceChildren(...C.w.map((w, i) => { const d = el('div', 'cw' + (i === 2 ? ' p' : '')), n = el('div'); n.append(el('b', '', w[0]), el('span', '', w[1])); d.append(icon('proj', w[3], 40), n); const hr = huRo(ho.char, i); if (hr) { const q = iconHu(hr, 20); q.className = 'huy'; q.title = HU[hr].name; d.append(q); } return d; }));
  const O = $('#otrang'), la = tab === 'sung' ? ['bag', GUNS, o1, i => { o1 = i; }] : tab === 'pow' ? ['pows', POWS, o2, i => { o2 = i; }] : null; O.hidden = !la; L.className = tab;
  if (la) O.replaceChildren(...ho[la[0]].map((k, i) => { const b = el('button', 'oo' + (i === la[2] ? ' on' : '')); b.append(icon('proj', tab === 'pow' ? 'p_' + k : k, 44), el('span', '', la[1][k].name)); b.setAttribute('aria-label', `Ô ${i + 1}: ${la[1][k].name}`); b.onclick = () => { la[3](i); sfx('click'); veTu(); }; return b; }));
  const xep = (o, k, n) => { const a = [...o], j = a.indexOf(k); if (j >= 0) return [a, j]; a[n] = k; return [a, (n + 1) % a.length]; };
  $('#ta').textContent = la ? 'Bấm một ô ở trên, rồi bấm món muốn lắp vào ô đó.' : '';
  if (tab === 'robot') L.replaceChildren(...CHAR_IDS.map(k => the(k === ho.char, anhRo(k, ho.look), CHARS[k].name, () => { ho.char = k; }, CHARS[k].bio)));
  else if (tab === 'skin') L.replaceChildren(...SKIN_IDS.map(k => the(k === ho.look[0], anhRo(ho.char, [k, 'khong', 'khong', 'khong']), SKINS[k].name, () => { ho.look = look(0, k); })));
  else if (tab === 'mu') L.replaceChildren(...Object.keys(MU).map(k => the(k === ho.look[1], anhRo(ho.char, [ho.look[0], k, 'khong', 'khong']), MU[k], () => { ho.look = look(1, k); })));
  else if (tab === 'hao') L.replaceChildren(...Object.keys(HAO).map(k => the(k === ho.look[2], anhRo(ho.char, [ho.look[0], 'khong', k, 'khong'], .86), HAO[k], () => { ho.look = look(2, k); })));
  else if (tab === 'vet') L.replaceChildren(...Object.keys(VET).map(k => { const cv = el('canvas'); cv.width = cv.height = 168; const c = cv.getContext('2d'); veVet(c, 128, 60, 1, k, 'shell', 1.8, -.5); return the(k === ho.look[3], cv, VET[k][0], () => { ho.look = look(3, k); }); }));
  else if (tab === 'sung') { const loai = [...new Set(['Đồ Ném', ...GUN_IDS.map(k => GUNS[k].loai)])]; L.replaceChildren(...loai.flatMap(l => [el('h4', '', l), ...GUN_IDS.filter(k => GUNS[k].loai === l).map(k => { const i = ho.bag.indexOf(k); return the(i >= 0, icon('proj', k, 60), GUNS[k].name, () => { [ho.bag, o1] = xep(ho.bag, k, o1); }, GUNS[k].desc, i >= 0 ? i + 1 : '', GUNS[k].hu); })])); }
  else L.replaceChildren(...POW_IDS.map(k => { const i = ho.pows.indexOf(k); return the(i >= 0, icon('proj', 'p_' + k, 84), POWS[k].name, () => { [ho.pows, o2] = xep(ho.pows, k, o2); }, POWS[k].desc, i >= 0 ? i + 1 : '', POWS[k].hu); }));
}
const VONG7 = ['#ff4a4a', '#ff9a3d', '#ffe04a', '#5aff7a', '#3df2ff', '#4a7aff', '#a85cff'];
function veVet(c, x, y, t, k, dan, s, goc = 0) { c.save(); c.translate(x, y); c.rotate(goc); c.scale(s, s); const v = VET[k][1]; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 22; i > 0; i--) { const m = v === 0 ? VONG7[(i + Math.floor(t * 14)) % 7] : v || '#ffb45a', r = 11 * (1 - i / 24), px = -i * 4.2, g = c.createRadialGradient(px, 0, 0, px, 0, r); g.addColorStop(0, m + 'cc'); g.addColorStop(1, m + '00'); c.fillStyle = g; c.fillRect(px - r, -r, r * 2, r * 2); } c.restore(); drawProj(c, dan, t); c.restore(); }
/** Bệ xoay lớn trong nhà chứa */
function veBe(t) { const cv = $('#bexem'), w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = w * d; cv.height = h * d; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); const g = mau(ho.char, ho.look[0]).g, x = w * .46, y = h - 32, s = Math.min(h / 152, w / 160);
  c.save(); c.globalCompositeOperation = 'lighter'; const q = c.createLinearGradient(0, y, 0, 0); q.addColorStop(0, g + '55'); q.addColorStop(1, g + '00'); c.fillStyle = q; c.beginPath(); c.moveTo(x - 72 * s, y); c.lineTo(x - 46 * s, 0); c.lineTo(x + 46 * s, 0); c.lineTo(x + 72 * s, y); c.fill(); c.restore();
  ell(c, x, y + 9, 76 * s, 15 * s, '#1a1740', 0); ell(c, x, y, 76 * s, 15 * s, '#2a2560', 2, 0, g); ell(c, x, y, 60 * s, 11 * s, '#15123a', 1.4, 0, g + '88'); c.lineWidth = 3; c.strokeStyle = '#fff'; c.beginPath(); c.ellipse(x, y, 68 * s, 13 * s, 0, t * 1.6, t * 1.6 + 1.1); c.stroke();
  c.save(); c.translate(x, y); c.scale(s, s); const n = (t % 3.2) / 3.2, ban = n > .5 && n < .58; drawChar(c, ho.char, { t, a: .5 + Math.sin(t * .8) * .28, look: ho.look, seed: 2, charge: n < .5 ? n * 2 : 0, recoil: ban ? 1 - (n - .5) / .08 : 0 }); c.restore();
  if (n > .5) { const z = (n - .5) / .5; veVet(c, x + 44 * s + z * w * .7, y - 58 * s - z * h * .5, t, ho.look[3], CHARS[ho.char].w[0][3], .95 * Math.min(1.5, s), -.45); } }

// ---------- phòng chờ ----------
const mapAnh = {}; function veMap(m) { const cv = $('#mapve'), c = cv.getContext('2d'); $('#mapten').textContent = m === 'rand' ? 'Ngẫu nhiên' : MAPS[m].name; $('#mapdesc').textContent = m === 'rand' ? 'Bốc thăm một trong sáu bản đồ.' : MAPS[m].desc; if (cv.dataset.m === m) return; cv.dataset.m = m;
  const mot = k => mapAnh[k] ||= (() => { const v = el('canvas'); v.width = 600; v.height = 300; const q = v.getContext('2d'); new Background(k, 7).draw(q, 600, 300, 3); q.save(); q.scale(.262, .262); q.translate(45, -110); new Land(k, 7).cv && q.drawImage(new Land(k, 7).cv, 0, 0); q.restore(); return v; })();
  if (m !== 'rand') return c.drawImage(mot(m), 0, 0); c.fillStyle = '#0b0a26'; c.fillRect(0, 0, 600, 300); c.font = 'italic 700 190px "Chakra Petch"'; c.textAlign = 'center'; c.shadowColor = '#ff2e88'; c.shadowBlur = 40; c.fillStyle = '#fff'; c.fillText('?', 296, 218); c.shadowBlur = 0; }
let anim = [];
const chan = (cv, p, f) => t => { const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); const s = cv.width / 158; c.translate(cv.width * (f > 0 ? .46 : .54), cv.height * .93); c.scale(s * f, s); drawChar(c, p.char, { t: t + p.id, a: .55 + Math.sin(t * .9 + p.id) * .12, seed: p.id, look: p.look }); };
function vePhong() {
  const mine = room.players.find(p => p.id === me), host = mine?.host; $('#rname').textContent = room.name; $('#rcode').textContent = room.code; anim = [];
  for (const t of [0, 1]) { const ps = room.players.filter(p => p.team === t); $('#team' + t).replaceChildren(...Array.from({ length: room.size }, (_, i) => { const p = ps[i], d = el('div', `seat t${t}${p ? p.ok ? ' ok' : '' : ' free'}${p?.id === me ? ' you' : ''}`);
      if (p) { const cv = el('canvas'); cv.width = 220; cv.height = 210; anim.push(chan(cv, p, t ? -1 : 1)); const n = el('div', 'who'); n.append(el('b', '', p.name), el('span', '', `${CHARS[p.char].name} · ${SKINS[p.look[0]].name}`), el('em', p.ok ? 'ok' : '', p.host ? 'Chủ phòng' : p.bot ? `Máy ${['', 'dễ', 'vừa', 'khó'][p.bot]}` : p.ok ? 'Sẵn sàng' : 'Đang chọn đồ')); d.append(cv, n); if (p.ok && !p.host && !p.bot) d.append(el('div', 'dau', 'Sẵn sàng')); if (host && p.id !== me) { const x = el('button', 'x', '×'); x.setAttribute('aria-label', 'Mời ra ' + p.name); x.onclick = () => gui({ t: 'kick', id: p.id }); d.append(x); } }
      else { if (mine && mine.team !== t) { const b = el('button', 'mini', 'Qua đội này'); b.onclick = () => gui({ t: 'team', v: t }); d.append(b); } if (host) { const b = el('button', 'mini', '+ Máy'); b.onclick = () => gui({ t: 'addbot', v: t, lvl: +$('#botlvl').value }); d.append(b); } if (!d.children.length) d.append(el('span', '', 'Chỗ trống')); } return d; })); }
  veMap(room.map); if (mine) { const P = (k, ten, h) => { const s = el('span'); s.append(icon('proj', k, 42)); s.title = ten + (h ? `, gây ${HU[h].name}` : ''); if (h) { const q = iconHu(h, 16); q.className = 'huy'; s.append(q); } return s; }; $('#tuido').replaceChildren(...mine.bag.map(k => P(k, GUNS[k].name, GUNS[k].hu)), ...mine.pows.map(k => { const s = P('p_' + k, POWS[k].name, POWS[k].hu); s.className = 'p'; return s; })); } $('#doido').hidden = !mine;
  for (const [s, k] of [['#rmap', 'map'], ['#rsize', 'size'], ['#rturn', 'turn']]) { $(s).value = room[k]; $(s).disabled = !host; } $('#botwrap').hidden = !host;
  const g = $('#go'), ng = room.players.filter(p => p.peer), cho = ng.filter(p => !p.ok); g.hidden = !mine; g.textContent = host ? 'Vào trận' : mine?.ok ? 'Bỏ sẵn sàng' : 'Sẵn sàng'; g.classList.toggle('mo', host ? !cho.length : !mine?.ok);
  g.onclick = () => { sfx('click'); gui(host ? { t: 'start', lvl: +$('#botlvl').value } : { t: 'ok', v: mine.ok ? 0 : 1 }); };
  const thieu = room.size * 2 - room.players.length; $('#gonote').textContent = !mine ? 'Bạn đang xem phòng này.' : cho.length ? `Chờ sẵn sàng: ${cho.map(p => p.name).join(', ')}` : host ? !room.players.some(p => p.team === 0) || !room.players.some(p => p.team === 1) ? 'Đội trống sẽ có máy vào thay.' : thieu ? `Còn ${thieu} chỗ trống, vẫn vào trận được.` : 'Đủ người rồi.' : 'Chờ chủ phòng vào trận.';
}
for (const [s, k] of [['#rmap', 'map'], ['#rsize', 'size'], ['#rturn', 'turn']]) $(s).onchange = e => gui({ t: 'set', [k]: k === 'map' ? e.target.value : +e.target.value });
$('#leave').onclick = roi; $('#quit').onclick = () => { $('#hoichu').textContent = solo || me < 0 ? 'Bạn sẽ về trang chính.' : 'Máy sẽ đánh thay bạn.'; $('#hoi').returnValue = ''; $('#hoi').showModal(); }; $('#hoi').onclose = () => { if ($('#hoi').returnValue === 'ok') roi(); };
$('#copy').onclick = async () => { const l = `${location.href.split('#')[0]}#${room.code}`; try { await navigator.clipboard.writeText(l); toast('Đã chép link mời.'); } catch { toast(`Mã phòng: ${room.code}`); } };
for (const f of ['#rchat', '#gchat']) $(f).onsubmit = e => { e.preventDefault(); const i = $(f + ' input'); if (i.value.trim()) gui({ t: 'chat', m: i.value }); i.value = ''; if (f === '#gchat') i.blur(); };
$('#nhanh').append(...['bắn ghê z tr', 'hên thoi nha ní', 'né đi né đi', 'gió kì zậy tr', 'ăn POW nè cưng', 'từ từ để t canh', 'cíu bé với', 'gà quá đi', 'ủa alo??', 'khét lẹt', 'chờ xíu fix bug', 'GG ez'].map(s => { const b = el('button', '', s); b.onclick = () => { gui({ t: 'chat', m: s }); $('#nhanh').hidden = true; b.blur(); }; return b; })); $('#nhanhbtn').onclick = e => { $('#nhanh').hidden = !$('#nhanh').hidden; e.target.blur(); };
const mb = $('#mute'), mt = () => { mb.textContent = snd.muted ? 'Bật tiếng' : 'Tắt tiếng'; }; mb.onclick = () => { mute(!snd.muted); mt(); mb.blur(); }; mt(); addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
const kb = $('#kieu'), kt = () => { const n = kieu.v === 'nhip'; kb.textContent = n ? 'Lực: bấm 2 lần' : 'Lực: giữ rồi thả'; $('#huongdan').innerHTML = matchMedia('(pointer:coarse)').matches ? n ? 'Bấm Bắn để chạy lực, bấm lần nữa để bắn' : 'Giữ Bắn để nạp lực, hoặc kéo ngược từ robot' : n ? 'Bấm <kbd>Space</kbd> để chạy lực, bấm lần nữa để bắn' : 'Giữ <kbd>Space</kbd> để nạp lực, thả để bắn. Hoặc kéo ngược từ robot.'; }; kb.onclick = () => { kieu.v = kieu.v === 'nhip' ? 'giu' : 'nhip'; localStorage.setItem('gb_kieu', kieu.v); kt(); kb.blur(); }; kt();
addEventListener('pagehide', () => mang.roi());

// ---------- cảnh nền ----------
const hv = $('#scene'), hc = hv.getContext('2d'); let hbg, h0 = 0; const doan = CHAR_IDS.map(() => boNgauNhien());
function scene(ms) { requestAnimationFrame(scene); if (game || document.hidden || ms - h0 < 30) return; h0 = ms; const t = ms / 1000; hbg ||= new Background('noel', 5); const d = Math.min(1.5, devicePixelRatio || 1), w = innerWidth, h = innerHeight; if (hv.width !== Math.round(w * d) || hv.height !== Math.round(h * d)) { hv.width = Math.round(w * d); hv.height = Math.round(h * d); } hc.setTransform(d, 0, 0, d, 0, 0); hbg.draw(hc, w, h, t, .5 + Math.sin(t * .05) * .35, .5);
  hc.fillStyle = '#ffffffcc'; for (let i = 0; i < 70; i++) { const q = 1 + i % 3, y = (i * 97 + t * 26 * q) % (h + 20) - 10, x = (i * 173 + Math.sin(t * .7 + i) * 30 + t * 9 * q) % (w + 20) - 10; hc.fillRect(x, y, q, q); }
  if (at === 'home') { const n = w < 700 ? 5 : 11, s = Math.min(1.5, Math.max(.8, w / 1050)), y = h - 46, ids = [...CHAR_IDS.filter(k => k !== ho.char)].slice(0, n - 1); ids.splice(n >> 1, 0, ho.char); const g = hc.createLinearGradient(0, y - 6, 0, h); g.addColorStop(0, '#2b2662'); g.addColorStop(1, '#0b0920'); hc.fillStyle = g; hc.fillRect(0, y - 4, w, 60); hc.fillStyle = '#3df2ff'; hc.fillRect(0, y - 5, w, 2.5); hc.fillStyle = '#ff3b9a'; for (let x = -((t * 60) % 90); x < w; x += 90) hc.fillRect(x, y + 14, 46, 3);
    ids.forEach((k, i) => { const m = i === n >> 1, x = w * (i + .5) / n, z = s * (m ? 1.22 : .9), hop = Math.max(0, Math.sin(t * 2.2 + i * .9)) ** 6 * 14; hc.save(); hc.translate(x, y - hop - 3); hc.scale((i <= n >> 1 ? 1 : -1) * z, z); drawChar(hc, k, { t: t + i, a: .6 + Math.sin(t + i * 2) * .25, seed: i, look: m ? ho.look : doan[CHAR_IDS.indexOf(k)] }); hc.restore(); }); }
  else { hc.fillStyle = '#07061bb0'; hc.fillRect(0, 0, w, h); veBe(t); if (at === 'room') for (const f of anim) f(t); } }
requestAnimationFrame(scene); show('home');
const wanted = (location.hash.match(/^#([A-Z0-9]{4})$/i) || [])[1]?.toUpperCase();
$('#roomlist').append(el('p', 'empty', 'Đang tìm phòng…')); mang.vaoSanh().catch(e => { console.warn(e); $('#online').textContent = 'Chưa nối được'; $('#roomlist').replaceChildren(el('p', 'empty', 'Chưa nối được mạng chung. Bạn vẫn chơi với máy được.')); }); if (wanted) vao(wanted);
