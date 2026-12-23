// Dữ liệu dùng chung giữa server và trình duyệt
export const G = 520, VMAX = 1180, TURN_SEC = 25, RAGE_MAX = 100;

export const CHARS = {
  oc:   { name: 'Titan',      role: 'Xe tăng hạng nặng', hp: 1180, def: .12, move: 110, aim: [10, 80],
          bio: 'Pháo đài bánh xích. Chậm mà lì, thích khoan xuyên lòng đất.',
          w: [['Đạn Xuyên Giáp', 'Một viên nặng, nổ gọn và đau.', 520, 'shell'], ['Xoắn Ba', 'Ba viên quấn quanh nhau.', 660, 'spiral'], ['Khoan Địa Tâm', 'Mũi khoan đào xuyên đất rồi mới nổ.', 880, 'drill']] },
  lau:  { name: 'Hoả Long',   role: 'Thiêu đốt',  hp: 1040, def: .04, move: 130, aim: [15, 85],
          bio: 'Bình nhiên liệu sau lưng luôn sôi. Trúng đòn là nóng thêm vài lượt.',
          w: [['Đạn Cháy', 'Trúng là bỏng 2 lượt.', 520, 'chili'], ['Mưa Than Hồng', 'Tới đỉnh thì tách thành 5 viên.', 650, 'ball'], ['Núi Lửa', 'Nổ rồi phun dung nham tung toé.', 900, 'magma']] },
  den:  { name: 'Lôi Thần',   role: 'Sấm sét', hp: 960, def: 0, move: 150, aim: [20, 88],
          bio: 'Bay là là mặt đất, gọi sét từ vòng năng lượng sau lưng.',
          w: [['Phao Gọi Sét', 'Rơi ở đâu sét đánh thẳng xuống đó.', 540, 'lamp'], ['Bốn Đốm Điện', 'Bốn đốm sáng tự lượn về phía địch.', 660, 'wisp'], ['Cột Sáng', 'Sáu cột sáng quét qua điểm rơi.', 900, 'beacon']] },
  cua:  { name: 'Cua Thép',   role: 'Phá địa hình', hp: 1120, def: .1, move: 140, aim: [12, 75],
          bio: 'Bốn chân bám dốc, càng ném được mọi thứ.',
          w: [['Cầu Nảy', 'Nảy một lần rồi mới nổ.', 500, 'rock'], ['Bánh Đà', 'Lăn theo sườn dốc tới khi đụng địch.', 640, 'boulder'], ['Mưa Thiên Thạch', 'Gọi 8 thiên thạch xuống điểm rơi.', 910, 'meteor']] },
  xich: { name: 'Phong Tốc',  role: 'Tên lửa',  hp: 1000, def: .02, move: 190, aim: [10, 72],
          bio: 'Chân lò xo, chạy nhanh nhất nhà. Tên lửa ít bị gió thổi lệch.',
          w: [['Tên Lửa', 'Bay ổn định, ít chịu gió.', 510, 'rocket'], ['Bốn Quả Liền', 'Bốn quả nối đuôi nhau.', 640, 'mini'], ['Truy Đuổi', 'Ba tên lửa tự bám mục tiêu.', 900, 'homing']] },
  trau: { name: 'Ngưu Vương', role: 'Chấn động',  hp: 1150, def: .1,  move: 120, aim: [15, 78],
          bio: 'Sừng đỏ, nắm đấm phản lực. Đấm một cái rung cả bản đồ.',
          w: [['Sừng Lượn', 'Bay ra xa rồi vòng ngược trở lại.', 520, 'horn'], ['Dựng Tường', 'Nổ và mọc lên bức tường thép.', 620, 'bamboo'], ['Động Đất', 'Sóng địa chấn lan ra hai phía.', 890, 'fist']] },
  koi:  { name: 'Hải Long',   role: 'Đẩy và hút', hp: 1020, def: .03, move: 145, aim: [15, 85],
          bio: 'Tàu ngầm mọc chân. Bong bóng của nó hất bay cả xe tăng.',
          w: [['Bong Bóng Áp Lực', 'Nhẹ, dễ bị gió đẩy, hất văng địch.', 490, 'bubble'], ['Xoáy Nước', 'Hút mọi người vào tâm rồi nổ.', 670, 'whirl'], ['Rồng Nước', 'Rồng bay xuyên đất đá.', 900, 'dragon']] },
  kem:  { name: 'Tuyết Sương', role: 'Làm lạnh',   hp: 1000, def: .02, move: 160, aim: [18, 85],
          bio: 'Cánh pha lê, nòng băng. Trúng đạn thì lượt sau khó chạy.',
          w: [['Đạn Băng', 'Làm địch lạnh, lượt sau đi chậm.', 500, 'scoop'], ['Tam Sắc', 'Ba viên toả ra ba hướng.', 640, 'scoop3'], ['Bão Băng', 'Mây tuyết trút 12 nhũ băng.', 900, 'snow']] },
  sat:  { name: 'Ảnh Sát',    role: 'Ninja', hp: 940, def: 0, move: 200, aim: [8, 70],
          bio: 'Khăn đỏ, phi tiêu lớn. Máu mỏng nhưng chạy xa.',
          w: [['Phi Tiêu', 'Bay nhanh và căng, vùng nổ nhỏ.', 480, 'tieu'], ['Phân Thân', 'Ba phi tiêu ba tốc độ khác nhau.', 620, 'tieu2'], ['Trảm Nguyệt', 'Lưỡi liềm sáng chém xuyên mọi thứ.', 890, 'nguyet']] },
  voi:  { name: 'Ma Mút',     role: 'Trâu nhất nhà', hp: 1260, def: .08, move: 90, aim: [12, 76],
          bio: 'Bốn chân, vòi là nòng pháo. Đi chậm, rất khó hạ.',
          w: [['Ngà Đôi', 'Hai viên nặng bay sát nhau.', 540, 'nga'], ['Dậm Đất', 'Sóng ngắn lan hai bên, hất tung địch.', 630, 'dam'], ['Lở Tuyết', 'Ba cầu tuyết khổng lồ lăn liên tiếp.', 910, 'cautuyet']] },
  ong:  { name: 'Ong Chúa',   role: 'Bầy đàn', hp: 930, def: 0, move: 170, aim: [20, 88],
          bio: 'Bay vo ve, thả ong máy đi tìm địch.',
          w: [['Kim Độc', 'Nhanh, trúng là ngấm độc 2 lượt.', 500, 'kim'], ['Bầy Ong', 'Sáu ong máy tự tìm địch.', 660, 'ong'], ['Vỡ Tổ', 'Mười hai ong máy lao xuống từ nhiều phía.', 900, 'to']] },
  santa:{ name: 'Santa-X',    role: 'Giao quà nổ', hp: 1080, def: .05, move: 135, aim: [14, 82],
          bio: 'Đêm Noel đi giao quà. Quà nào cũng nổ.',
          w: [['Quà Nổ', 'Nảy một lần, nổ hai lần.', 520, 'qua'], ['Kẹo Gậy Xoay', 'Hai cây kẹo bay ra rồi vòng về.', 640, 'keo'], ['Đêm Giáng Sinh', 'Cây thông rơi xuống, quà bay tứ tung.', 910, 'cay']] },
};
export const CHAR_IDS = Object.keys(CHARS);

export const ITEMS = {
  dual:  { name: 'Bắn Đôi',   desc: 'Bắn hai lần liên tiếp (không dùng với POW).', n: 2, delay: 260 },
  power: { name: 'Quá Tải',   desc: 'Phát bắn này gây thêm 40% sát thương.', n: 2, delay: 150 },
  heal:  { name: 'Sửa Chữa',  desc: 'Hồi 260 máu.', n: 2, delay: 130 },
  plane: { name: 'Dịch Chuyển', desc: 'Phát bắn này đưa bạn tới chỗ phao đáp.', n: 2, delay: -150 },
  shield:{ name: 'Khiên',     desc: 'Giảm nửa sát thương tới lượt sau của bạn.', n: 1, delay: 120 },
  wind:  { name: 'Đổi Gió',   desc: 'Đổi hướng và sức gió ngay lập tức.', n: 2, delay: 40 },
};
export const ITEM_IDS = Object.keys(ITEMS);

export const MAPS = {
  noel: { name: 'Phố Neon Noel',  desc: 'Thành phố đêm tuyết rơi. Giữa phố là khe sâu, rớt là thua.' },
  vinh: { name: 'Đảo Bay',        desc: 'Ba đảo lơ lửng trên mây. Rớt khỏi đảo là thua.' },
  ruong:{ name: 'Bãi Phế Liệu',   desc: 'Một dải đất liền nhiều bậc, hợp để đấu tay đôi.' },
  pho:  { name: 'Khu Đèn Đỏ 2099', desc: 'Đêm mưa, có cầu thép lơ lửng ở giữa.' },
  bang: { name: 'Trạm Cực Bắc',   desc: 'Thung lũng băng sâu, hai vách cao hai bên.' },
  lo:   { name: 'Lò Phản Ứng',    desc: 'Lò nung chắn giữa trận, phải bắn vòng qua.' },
};
export const MAP_IDS = Object.keys(MAPS);

/** Hiệu ứng bám vào người trúng đạn. Khiên chặn được hết, trừ bỏng và lạnh */
export const HU = {
  burn:  { name: 'Bỏng',       desc: 'Mất máu đầu 2 lượt.' },
  doc:   { name: 'Trúng Độc',  desc: 'Mất máu đầu 3 lượt.' },
  chill: { name: 'Lạnh',       desc: 'Lượt sau đi rất chậm.' },
  dinh:  { name: 'Dính Chân',  desc: 'Lượt sau không đi được.' },
  choang:{ name: 'Choáng',     desc: 'Lượt sau bắn lệch góc.' },
  mu:    { name: 'Mù',         desc: 'Lượt sau màn tối, mất đường ngắm.' },
  yeu:   { name: 'Yếu',        desc: 'Lượt sau bắn yếu đi một phần ba.' },
  giap:  { name: 'Thủng Giáp', desc: 'Ăn thêm 25% sát thương tới lượt sau.' },
  cam:   { name: 'Cấm Chiêu',  desc: 'Lượt sau không dùng được vật phẩm và POW.' },
};
/** Kho súng: mỗi người mang 4 khẩu vào trận */
export const BAG = 4;
export const GUNS = {
  tia:   { name: 'Súng Tỉa',      loai: 'Thẳng', desc: 'Bay gần thẳng, không sợ gió. Đau nhưng vùng nổ nhỏ.', delay: 600 },
  laze:  { name: 'Laze Xuyên',    loai: 'Thẳng', desc: 'Tia thẳng xuyên đất đá, tầm ngắn.', delay: 640 },
  keo:   { name: 'Kẹo Khoan',     loai: 'Xuyên', desc: 'Xuyên một lớp đất rồi mới nổ.', delay: 560 },
  khoan: { name: 'Khoan Đôi',     loai: 'Xuyên', desc: 'Hai mũi khoan đào hầm rồi nổ trong lòng đất.', delay: 660 },
  axit:  { name: 'Bom Axit',      loai: 'Xuyên', desc: 'Ăn mòn đất xuống sâu dần, trúng là bỏng.', delay: 610 },
  xuc:   { name: 'Đại Bác Xúc',   loai: 'Xuyên', desc: 'Khoét một hố rất to để địch rớt xuống.', delay: 580 },
  bom:   { name: 'Bom Hẹn Giờ',   loai: 'Nổ', desc: 'Nằm chờ một chút rồi nổ rất rộng.', delay: 640 },
  cau:   { name: 'Cầu Tuyết',     loai: 'Nổ', desc: 'Bay càng lâu càng to, trúng càng đau.', delay: 570 },
  qua:   { name: 'Hộp Quà',       loai: 'Nổ', desc: 'Mở ra mới biết: nổ to, lạnh, bỏng, bắn kẹo hoặc hồi máu.', delay: 540 },
  chau:  { name: 'Quả Châu',      loai: 'Nảy', desc: 'Nảy ba lần, mỗi lần nảy là một lần nổ.', delay: 560 },
  nay:   { name: 'Bóng Điên',     loai: 'Nảy', desc: 'Nảy tới tám lần, càng nảy càng mạnh.', delay: 600 },
  lien:  { name: 'Liên Thanh 8',  loai: 'Chùm', desc: 'Tám viên nhỏ nối nhau, hơi tản.', delay: 620 },
  ghem:  { name: 'Súng Ghém',     loai: 'Chùm', desc: 'Mười viên một lúc, đứng gần là tan.', delay: 600 },
  lua:   { name: 'Phun Lửa',      loai: 'Chùm', desc: 'Tầm gần. Chín luồng lửa, trúng là bỏng.', delay: 560 },
  phao:  { name: 'Pháo Hoa',      loai: 'Chùm', desc: 'Lên đỉnh thì nổ tung thành 10 tia.', delay: 640 },
  chum:  { name: 'Bom Chùm',      loai: 'Chùm', desc: 'Nổ rồi văng ra sáu bom con.', delay: 640 },
  dan:   { name: 'Đạn Dẫn',       loai: 'Tự lái', desc: 'Đi nửa đường thì tự lái vào địch gần nhất.', delay: 620 },
  drone: { name: 'Drone Thả Bom', loai: 'Tự lái', desc: 'Lên đỉnh thì bay ngang, thả năm quả bom.', delay: 660 },
  luoi:  { name: 'Lưới Điện',     loai: 'Khống chế', desc: 'Sét nhảy sang mọi địch đứng gần nhau.', delay: 620 },
  emp:   { name: 'Xung EMP',      loai: 'Khống chế', desc: 'Vùng rộng: tắt khiên, trừ nộ, làm chậm.', delay: 600 },
  chuong:{ name: 'Sóng Âm',       loai: 'Khống chế', desc: 'Ba vòng sóng lan rộng, đẩy địch ra xa.', delay: 600 },
  hut:   { name: 'Hố Đen Mini',   loai: 'Khống chế', desc: 'Hút mọi thứ lại một chỗ rồi nổ.', delay: 660 },
  moc:   { name: 'Móc Câu',       loai: 'Khống chế', desc: 'Trúng địch thì kéo bay về phía bạn.', delay: 520 },
  doi:   { name: 'Đổi Chỗ',       loai: 'Khống chế', desc: 'Trúng địch thì hai bên đổi chỗ cho nhau.', delay: 540 },
  bong:  { name: 'Đạn Hồi Máu',   loai: 'Hỗ trợ', desc: 'Hồi máu cho đội mình, địch trúng thì đau nhẹ.', delay: 480 },
  thap:  { name: 'Tường Thép',    loai: 'Hỗ trợ', desc: 'Dựng bức tường cao để che đạn.', delay: 440 },
};
Object.assign(GUNS, {
  gach:  { name: 'Viên Gạch',     loai: 'Đồ Ném', hu: 'choang', desc: 'Đơn giản, nặng, trúng đầu là thấy sao.', delay: 540 },
  dep:   { name: 'Dép Tổ Ong',    loai: 'Đồ Ném', hu: 'choang', desc: 'Bay ra rồi vòng về, vả được hai lần.', delay: 560 },
  noi:   { name: 'Nồi Cơm Điện',  loai: 'Đồ Ném', hu: 'burn', desc: 'Xì hơi một chút rồi nổ nóng hổi.', delay: 610 },
  tivi:  { name: 'Tivi Cũ',       loai: 'Đồ Ném', hu: 'mu', desc: 'Lên tới đỉnh thì rơi thẳng đứng. Nhiễu sóng.', delay: 590 },
  ro:    { name: 'Rổ Trái Cây',   loai: 'Đồ Ném', hu: 'dinh', desc: 'Đổ ra sáu trái, trái nào cũng nảy.', delay: 610 },
  ga:    { name: 'Gà Cục Tác',    loai: 'Đồ Ném', hu: 'yeu', desc: 'Chạm đất là chạy đi tìm địch rồi nổ.', delay: 620 },
  phim:  { name: 'Bàn Phím Cơ',   loai: 'Đồ Ném', hu: 'cam', desc: 'Lên đỉnh thì bung phím ra tám hướng.', delay: 620 },
  tra:   { name: 'Ly Trà Sữa',    loai: 'Đồ Ném', hu: 'dinh', desc: 'Vỡ ra, trân châu văng tung toé.', delay: 580 },
  mam:   { name: 'Hũ Mắm Tôm',    loai: 'Đồ Ném', hu: 'doc', desc: 'Mùi ở lại ba nhịp, ai đứng gần đều dính.', delay: 590 },
  bua:   { name: 'Búa Sấm',       loai: 'Đồ Ném', hu: 'giap', desc: 'Đập xuống rồi gọi thêm một tia sét.', delay: 620 },
  quat:  { name: 'Quạt Máy',      loai: 'Đồ Ném', hu: 'yeu', desc: 'Đau ít nhưng thổi địch bay rất xa.', delay: 520 },
  bon:   { name: 'Bồn Cầu Bay',   loai: 'Đồ Ném', hu: 'doc', desc: 'Nặng, nổ to, nước bắn khắp nơi.', delay: 640 },
});
for (const [k, h] of Object.entries({ tia: 'giap', laze: 'mu', axit: 'giap', cau: 'chill', phao: 'mu', lua: 'burn', luoi: 'choang', emp: 'cam', chuong: 'choang', hut: 'dinh', moc: 'dinh', khoan: 'giap', lien: 'yeu', nay: 'choang' })) GUNS[k].hu = h;
export const GUN_IDS = Object.keys(GUNS);
/** POW dùng chung: mang 3 loại vào trận, cộng thêm POW riêng của robot */
export const PBAG = 3;
export const POWS = {
  xe:   { name: 'Xe Quà Dội Bom', desc: 'Xe trượt bay ngang, thả 10 hộp quà nổ.', delay: 900 },
  cay:  { name: 'Cây Thông Rơi',  desc: 'Cây thông khổng lồ rơi thẳng xuống điểm trúng.', delay: 900 },
  loc:  { name: 'Lốc Tuyết',      desc: 'Lốc xoáy chạy tới, hút và làm lạnh.', delay: 890 },
  sao:  { name: 'Mưa Sao',        desc: '14 ngôi sao rơi trên một vùng rộng.', delay: 900 },
  tuan: { name: 'Bầy Tuần Lộc',   desc: 'Năm tuần lộc máy chạy húc dọc mặt đất.', delay: 880 },
  ve:   { name: 'Vệ Tinh Laze',   desc: 'Vệ tinh quét một vệt laze dài từ trời xuống.', delay: 910 },
  hat:  { name: 'Đại Bom',        desc: 'Một quả bom, một hố khổng lồ.', delay: 930 },
  den:  { name: 'Hố Đen',         desc: 'Hút cả khu vực vào tâm rồi nén nổ.', delay: 910 },
  rong: { name: 'Song Long',      desc: 'Hai rồng máy bay xuyên mọi thứ.', delay: 910 },
  loi:  { name: 'Thiên Lôi',      desc: 'Sét đánh thẳng đầu mọi địch, không cần ngắm.', delay: 920 },
};
Object.assign(POWS, {
  bep:  { name: 'Bếp Nổi Giận',   desc: 'Cả nhà bếp đổ từ trên trời xuống, đủ loại hiệu ứng.', delay: 910 },
  ga:   { name: 'Gà Khổng Lồ',    desc: 'Con gà to bằng cái nhà vừa chạy vừa đẻ trứng nổ.', delay: 910 },
  tu:   { name: 'Tủ Lạnh Rơi',    desc: 'Tủ lạnh rơi thẳng xuống, đá văng ra xung quanh.', delay: 910 },
  bua:  { name: 'Búa Trời',       desc: 'Cây búa khổng lồ đập ba phát liền.', delay: 920 },
});
for (const [k, h] of Object.entries({ ve: 'mu', hat: 'burn', den: 'dinh', loi: 'choang', loc: 'chill', tuan: 'choang', sao: 'mu', rong: 'burn', xe: 'yeu', bep: 'mu', ga: 'yeu', tu: 'chill', bua: 'choang' })) POWS[k].hu = h;
export const POW_IDS = Object.keys(POWS);
/** Súng của một người trong trận: 0-1 súng robot, 2-5 súng mang theo, 6-9 là POW */
export const POW0 = 2 + BAG;
const HUR = { lau0: 'burn', lau2: 'burn', den0: 'choang', trau0: 'giap', trau2: 'choang', koi0: 'dinh', kem0: 'chill', kem2: 'chill', sat0: 'giap', sat1: 'giap', sat2: 'giap', voi1: 'choang', voi2: 'chill', ong0: 'doc' };
export const huRo = (id, i) => HUR[id + i];
export const kit = p => {
  const C = CHARS[p.char].w, ch = i => ({ key: p.char + i, name: C[i][0], desc: C[i][1], delay: C[i][2], icon: C[i][3], hu: HUR[p.char + i] });
  return [ch(0), ch(1), ...p.bag.map(k => ({ key: 'g_' + k, icon: k, ...GUNS[k] })), { ...ch(2), pow: true }, ...p.pows.map(k => ({ key: 'p_' + k, icon: 'p_' + k, ...POWS[k], pow: true }))];
};
const ok = (n, o) => b => Array.isArray(b) && b.length === n && new Set(b).size === n && b.every(k => Object.hasOwn(o, k)), rut = (a, n) => [...a].sort(() => Math.random() - .5).slice(0, n);
export const okBag = ok(BAG, GUNS), okPow = ok(PBAG, POWS), randBag = () => rut(GUN_IDS, BAG), randPow = () => rut(POW_IDS, PBAG);
