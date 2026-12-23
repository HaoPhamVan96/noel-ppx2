// Dữ liệu dùng chung giữa server và trình duyệt
export const G = 520, VMAX = 1180, TURN_SEC = 25, RAGE_MAX = 100;

export const CHARS = {
  oc:   { name: 'Rùa Ù',      role: 'Trâu bò, xuyên giáp', hp: 1180, def: .12, move: 110, aim: [10, 80],
          bio: 'Đi chậm mà lì. Mệt thì rụt đầu vô mai ngủ.',
          w: [['Đạn Xuyên Giáp', 'Một viên nặng, nổ gọn và đau.', 520, 'shell'], ['Xoắn Ba', 'Ba viên quấn quanh nhau.', 660, 'spiral'], ['Khoan Địa Tâm', 'Mũi khoan đào xuyên đất rồi mới nổ.', 880, 'drill']] },
  lau:  { name: 'Rồng Cay',   role: 'Thiêu đốt',  hp: 1040, def: .04, move: 130, aim: [15, 85],
          bio: 'Ăn ớt thay cơm, hắt xì ra lửa. Trúng đòn là nóng thêm vài lượt.',
          w: [['Đạn Cháy', 'Trúng là bỏng 2 lượt.', 520, 'chili'], ['Mưa Than Hồng', 'Tới đỉnh thì tách thành 5 viên.', 650, 'ball'], ['Núi Lửa', 'Nổ rồi phun dung nham tung toé.', 900, 'magma']] },
  den:  { name: 'Cừu Sét',   role: 'Sấm sét', hp: 960, def: 0, move: 150, aim: [20, 88],
          bio: 'Lông xù vì tích điện. Bé dỗi một cái là trời đánh sét.',
          w: [['Phao Gọi Sét', 'Rơi ở đâu sét đánh thẳng xuống đó.', 540, 'lamp'], ['Bốn Đốm Điện', 'Bốn đốm sáng tự lượn về phía địch.', 660, 'wisp'], ['Cột Sáng', 'Sáu cột sáng quét qua điểm rơi.', 900, 'beacon']] },
  cua:  { name: 'Cua Cam',   role: 'Phá địa hình', hp: 1120, def: .1, move: 140, aim: [12, 75],
          bio: 'Đi ngang cho lạ. Càng nhỏ mà ném được mọi thứ.',
          w: [['Cầu Nảy', 'Nảy một lần rồi mới nổ.', 500, 'rock'], ['Bánh Đà', 'Lăn theo sườn dốc tới khi đụng địch.', 640, 'boulder'], ['Mưa Thiên Thạch', 'Gọi 8 thiên thạch xuống điểm rơi.', 910, 'meteor']] },
  xich: { name: 'Thỏ Tốc',  role: 'Tên lửa',  hp: 1000, def: .02, move: 190, aim: [10, 72],
          bio: 'Chạy nhanh nhất xóm. Tên lửa cà rốt ít bị gió thổi lệch.',
          w: [['Tên Lửa', 'Bay ổn định, ít chịu gió.', 510, 'rocket'], ['Bốn Quả Liền', 'Bốn quả nối đuôi nhau.', 640, 'mini'], ['Truy Đuổi', 'Ba tên lửa tự bám mục tiêu.', 900, 'homing']] },
  trau: { name: 'Trâu Con', role: 'Chấn động',  hp: 1150, def: .1,  move: 120, aim: [15, 78],
          bio: 'Hiền khô, nhưng dậm chân một cái là rung cả bản đồ.',
          w: [['Sừng Lượn', 'Bay ra xa rồi vòng ngược trở lại.', 520, 'horn'], ['Dựng Tường', 'Nổ và mọc lên bức tường tre.', 620, 'bamboo'], ['Động Đất', 'Sóng địa chấn lan ra hai phía.', 890, 'fist']] },
  koi:  { name: 'Cá Koi',   role: 'Đẩy và hút', hp: 1020, def: .03, move: 145, aim: [15, 85],
          bio: 'Thổi bong bóng rất giỏi. Bong bóng hất bay cả voi.',
          w: [['Bong Bóng Áp Lực', 'Nhẹ, dễ bị gió đẩy, hất văng địch.', 490, 'bubble'], ['Xoáy Nước', 'Hút mọi người vào tâm rồi nổ.', 670, 'whirl'], ['Rồng Nước', 'Rồng bay xuyên đất đá.', 900, 'dragon']] },
  kem:  { name: 'Cánh Cụt', role: 'Làm lạnh',   hp: 1000, def: .02, move: 160, aim: [18, 85],
          bio: 'Bán kem dạo ở Bắc Cực. Trúng kem thì lượt sau khó chạy.',
          w: [['Đạn Băng', 'Làm địch lạnh, lượt sau đi chậm.', 500, 'scoop'], ['Tam Sắc', 'Ba viên toả ra ba hướng.', 640, 'scoop3'], ['Bão Băng', 'Mây tuyết trút 12 nhũ băng.', 900, 'snow']] },
  sat:  { name: 'Mèo Ninja',    role: 'Ninja', hp: 940, def: 0, move: 200, aim: [8, 70],
          bio: 'Đi không tiếng động, trừ lúc đói. Máu mỏng nhưng chạy xa.',
          w: [['Phi Tiêu', 'Bay nhanh và căng, vùng nổ nhỏ.', 480, 'tieu'], ['Phân Thân', 'Ba phi tiêu ba tốc độ khác nhau.', 620, 'tieu2'], ['Trảm Nguyệt', 'Lưỡi liềm sáng chém xuyên mọi thứ.', 890, 'nguyet']] },
  voi:  { name: 'Voi Con',     role: 'Máu nhiều nhất', hp: 1260, def: .08, move: 90, aim: [12, 76],
          bio: 'Mập ú dễ thương. Đi chậm, rất khó hạ.',
          w: [['Ngà Đôi', 'Hai viên nặng bay sát nhau.', 540, 'nga'], ['Dậm Đất', 'Sóng ngắn lan hai bên, hất tung địch.', 630, 'dam'], ['Lở Tuyết', 'Ba cầu tuyết khổng lồ lăn liên tiếp.', 910, 'cautuyet']] },
  ong:  { name: 'Ong Mật',   role: 'Bầy đàn', hp: 930, def: 0, move: 170, aim: [20, 88],
          bio: 'Bay vo ve, rủ cả bầy đi chích người ta.',
          w: [['Kim Độc', 'Nhanh, trúng là ngấm độc 2 lượt.', 500, 'kim'], ['Bầy Ong', 'Sáu bé ong tự tìm địch.', 660, 'ong'], ['Vỡ Tổ', 'Mười hai bé ong lao xuống từ nhiều phía.', 900, 'to']] },
  santa:{ name: 'Bé Noel',    role: 'Giao quà nổ', hp: 1080, def: .05, move: 135, aim: [14, 82],
          bio: 'Đêm Noel đi giao quà. Quà nào cũng nổ.',
          w: [['Quà Nổ', 'Nảy một lần, nổ hai lần.', 520, 'qua'], ['Kẹo Gậy Xoay', 'Hai cây kẹo bay ra rồi vòng về.', 640, 'keo'], ['Đêm Giáng Sinh', 'Cây thông rơi xuống, quà bay tứ tung.', 910, 'cay']] },
};
export const CHAR_IDS = Object.keys(CHARS);

for (const k of CHAR_IDS) CHARS[k].hp = Math.round(CHARS[k].hp * .22) * 10;

/** Đồ trong trận. Mỗi lượt có 240 thể lực, dùng cộng dồn tới khi hết. Đồ có `n` là đồ hỗ trợ, phải chọn trước và có số lần dùng */
export const TL = 240;
export const ITEMS = {
  x2:    { name: 'Bắn x2',      tl: 80,  desc: 'Bắn 2 lần. Mỗi phát còn 75% sức.' },
  x3:    { name: 'Bắn x3',      tl: 130, desc: 'Bắn 3 lần. Mỗi phát còn 62% sức.' },
  tia:   { name: 'Bắn 3 Tia',   tl: 110, desc: 'Một phát tách thành 3 tia, mỗi tia nửa sức. Đứng gần là trúng cả ba.' },
  s50:   { name: 'Công +50%',   tl: 90,  desc: 'Tăng 50% sát thương.' },
  s30:   { name: 'Công +30%',   tl: 50,  desc: 'Tăng 30% sát thương. Cộng được với +50%.' },
  plane: { name: 'Máy Bay Giấy', tl: 100, desc: 'Phóng máy bay giấy, bạn bay tới chỗ nó đáp.' },
  mau:   { name: 'Bình Máu',    tl: 110, cd: 4, desc: 'Hồi 500 máu cho bạn.' },
  nhom:  { name: 'Hồi Máu Đội', tl: 140, cd: 5, desc: 'Hồi 300 máu cho cả đội.' },
  khien: { name: 'Khiên',       tl: 80,  cd: 3, desc: 'Giảm nửa sát thương và chặn hiệu ứng tới lượt sau.' },
  an:    { name: 'Tàng Hình',   tl: 60,  cd: 4, desc: 'Địch không thấy bạn trong 2 lượt. Trúng đạn là lộ.' },
  bang:  { name: 'Đạn Băng',    tl: 130, cd: 4, desc: 'Phát này còn nửa sức, ai trúng thì mất lượt sau. Bị bắn tiếp thì tan băng.' },
  dan:   { name: 'Dẫn Đường',   tl: 110, cd: 2, desc: 'Đạn tự bẻ lái vào địch ở gần. Còn 60% sức.' },
  no:    { name: 'Kích Nộ',     tl: 100, cd: 4, desc: 'Tăng ngay 50% nộ.' },
  gio:   { name: 'Đổi Gió',     tl: 30,  cd: 2, desc: 'Đổi hướng và sức gió ngay lập tức.' },
};
export const ITEM_IDS = Object.keys(ITEMS), CHIEN = ITEM_IDS.filter(k => !ITEMS[k].cd), SUP_IDS = ITEM_IDS.filter(k => ITEMS[k].cd);
/** Món gắn vào phát bắn: bấm lại để bỏ, trả thể lực */
export const GAN = new Set(['x2', 'x3', 'tia', 's50', 's30', 'plane', 'bang', 'dan']);
const KHAC = { x2: ['x3', 'plane'], x3: ['x2', 'plane'], plane: ['x2', 'x3', 'tia', 's50', 's30', 'bang', 'dan'] };
export const khacNhau = (k, fx) => fx.filter(q => (KHAC[k] || ['plane']).includes(q));
/** Tính sức của phát bắn từ các món đang bật. POW không đi với x2, x3, 3 tia */
export function tinhDo(fx, pow) { const c = k => fx.includes(k); if (c('plane')) return { n: 1, tia: false, he: 1, tong: 1 };
  const n = pow ? 1 : c('x3') ? 3 : c('x2') ? 2 : 1, tia = !pow && c('tia'), he = (pow ? 1.5 : [0, 1, .75, .62][n]) * (tia ? .5 : 1) * (c('s50') ? 1.5 : 1) * (c('s30') ? 1.3 : 1) * (c('dan') ? .6 : 1) * (c('bang') ? .5 : 1); return { n, tia, he, tong: he * n * (tia ? 3 : 1) }; }

/** Thú cưng đi theo. Ai cũng có sẵn hết, chọn một con. Mỗi con giúp sẵn một việc (desc) và có một chiêu riêng tốn thể lực, dùng xong chờ cd lượt */
export const PETS = {
  soi:   { name: 'Than Hồng',   loai: 'Sóc lửa',       suc: 1.06, desc: 'Đạn thường của bạn mạnh thêm 6%.',            chieu: { name: 'Bùng Lửa',   tl: 60, cd: 3, desc: 'Phát này mạnh thêm 60%.' } },
  dua:   { name: 'Dưa Hấu',     loai: 'Ốc dưa',        thu: .08,  desc: 'Bạn bị trúng đạn thì mất ít máu hơn 8%.',     chieu: { name: 'Vỏ Dưa',     tl: 90, cd: 5, desc: 'Cho cả đội một lớp khiên tới lượt sau.' } },
  suong: { name: 'Giọt Sương',  loai: 'Bé nước',       hoi: 45,   desc: 'Đầu mỗi lượt hồi cho bạn 45 máu.',            chieu: { name: 'Mưa Mát',    tl: 80, cd: 5, desc: 'Hồi 200 máu cho cả đội, tắt bỏng, độc và lạnh.' } },
  pin:   { name: 'Cục Pin',     loai: 'Nhím điện',     tl: 40,    desc: 'Mỗi lượt có thêm 40 thể lực.',                chieu: { name: 'Sạc Đầy',    tl: 0,  cd: 3, desc: 'Thêm ngay 100 thể lực trong lượt này.' } },
  trong: { name: 'Trống Choai', loai: 'Gà đánh trống', no: 1.35,  desc: 'Nộ đầy nhanh hơn 35%.',                       chieu: { name: 'Dồn Trống',  tl: 60, cd: 4, desc: 'Tăng ngay 40% nộ.' } },
  dieu:  { name: 'Diều Giấy',   loai: 'Chim giấy',     gio: .5,   desc: 'Gió chỉ đẩy lệch đạn của bạn một nửa.',       chieu: { name: 'Lặng Gió',   tl: 40, cd: 3, desc: 'Tắt hẳn gió trong lượt này.' } },
  banh:  { name: 'Bánh Xe',     loai: 'Tê tê lăn',     di: 1.45,  desc: 'Đi xa hơn 45%.',                              chieu: { name: 'Lăn Tiếp',   tl: 30, cd: 2, desc: 'Đầy lại sức đi trong lượt này.' } },
  may:   { name: 'Mây Ngủ',     loai: 'Cừu mây',       chan: 1,   desc: 'Đỡ giúp bạn một hiệu ứng xấu mỗi vòng.',      chieu: { name: 'Ru Ngủ',     tl: 80, cd: 4, desc: 'Phát này trúng ai thì người đó bị choáng.' } },
};
export const PET_IDS = Object.keys(PETS), okPet = k => typeof k === 'string' && Object.hasOwn(PETS, k), randPet = () => PET_IDS[Math.floor(Math.random() * PET_IDS.length)];

export const MAPS = {
  dongco: { name: 'Đồi Cối Xay',   desc: 'Đồi cỏ thoai thoải dưới trời xanh. Dễ chơi nhất, hợp để làm quen.' },
  dua:  { name: 'Đảo Dừa',        desc: 'Hai bãi cát, giữa là biển. Rớt xuống nước là thua.' },
  keo:  { name: 'Xứ Kẹo Ngọt',    desc: 'Bánh kem nhiều tầng chắn giữa trận, phải bắn vòng qua.' },
  nam:  { name: 'Rừng Nấm Đêm',   desc: 'Rừng phát sáng, nhiều mái nấm lơ lửng để đứng cao.' },
  lau:  { name: 'Lầu Hoa Đào',    desc: 'Ba ngọn núi trên mây, nối nhau bằng cầu vòm.' },
  lang: { name: 'Làng Ông Già Noel', desc: 'Làng tuyết hai ngọn đồi, thung lũng nông ở giữa.' },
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
  choang:{ name: 'Choáng',     desc: 'Lượt sau không dùng được đồ và POW, bắn lại lệch góc.' },
  mu:    { name: 'Mù',         desc: 'Lượt sau màn tối, mất đường ngắm.' },
  yeu:   { name: 'Yếu',        desc: 'Lượt sau bắn yếu đi một phần ba.' },
  giap:  { name: 'Thủng Giáp', desc: 'Ăn thêm 25% sát thương tới lượt sau.' },
  cam:   { name: 'Cấm Chiêu',  desc: 'Lượt sau không dùng được đồ và POW.' },
  bang:  { name: 'Đóng Băng',  desc: 'Mất lượt sau. Bị bắn tiếp thì tan băng.' },
};
/** Choáng và cấm chiêu đều khoá đồ và POW. Trả về hiệu ứng đang khoá, nếu có */
export const biKhoa = L => ['choang', 'cam'].find(k => L?.includes(k));
/** Kho súng: mỗi người mang 4 khẩu vào trận */
export const BAG = 4;
export const GUNS = {
  tia:   { name: 'Súng Tỉa',      loai: 'Thẳng', desc: 'Bay gần thẳng, không sợ gió. Đau nhưng vùng nổ nhỏ.', delay: 600 },
  laze:  { name: 'Laze Xuyên',    loai: 'Thẳng', desc: 'Tia thẳng xuyên đất đá. Càng xa càng yếu.', delay: 640 },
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
  lua:   { name: 'Phun Lửa',      loai: 'Chùm', desc: 'Chín luồng lửa, trúng là bỏng. Càng xa càng yếu.', delay: 560 },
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
Object.assign(GUNS, {
  riu:   { name: 'Rìu Lửa',       loai: 'Đồ Ném', hu: 'burn', desc: 'Rìu xoay rực lửa, trúng là bỏng.', delay: 560 },
  cung:  { name: 'Cung Gỗ',       loai: 'Đồ Ném', hu: 'giap', desc: 'Ba mũi tên liền nhau, bay căng, ít sợ gió.', delay: 570 },
  na:    { name: 'Ná Cao Su',     loai: 'Đồ Ném', hu: 'choang', desc: 'Viên sỏi nảy một lần, trúng người thì rất đau.', delay: 520 },
  dba:   { name: 'Đinh Ba',       loai: 'Đồ Ném', hu: 'yeu', desc: 'Cắm xuống rồi ba cột nước phun lên.', delay: 600 },
  luu:   { name: 'Lựu Đạn',       loai: 'Đồ Ném', desc: 'Nảy lộc cộc trên đất rồi nổ rất rộng.', delay: 610 },
  chao:  { name: 'Chảo Gang',     loai: 'Đồ Ném', hu: 'choang', desc: 'Gõ một cái, địch bay lên trời.', delay: 540 },
  tu:    { name: 'Tủ Lạnh',       loai: 'Đồ Ném', hu: 'chill', desc: 'Rất nặng, bay gần, nổ to và lạnh cóng.', delay: 640 },
  thuoc: { name: 'Hộp Thuốc',     loai: 'Đồ Ném', hu: 'yeu', desc: 'Ba hộp một lúc. Đồng đội trúng thì hồi máu, địch trúng thì yếu.', delay: 520 },
});
Object.assign(GUNS, {
  phi:   { name: 'Phi Tiêu',       loai: 'Cổ Điển', hu: 'giap', desc: 'Ba phi tiêu xoè ra, bay nhanh. Lượt sau tới sớm.', delay: 470 },
  bmr:   { name: 'Boomerang',      loai: 'Cổ Điển', hu: 'choang', desc: 'Trúng rồi bật lên, rơi xuống trúng thêm phát nữa.', delay: 570 },
  cvong: { name: 'Pháo Cầu Vồng',  loai: 'Cổ Điển', hu: 'mu', desc: 'Bảy viên bảy màu rơi thành một hàng dài.', delay: 600 },
  sam:   { name: 'Sấm Sét',        loai: 'Cổ Điển', hu: 'choang', desc: 'Trúng đâu thì ba tia sét đánh xuống chỗ đó.', delay: 610 },
  tui:   { name: 'Túi Vũ Khí',     loai: 'Cổ Điển', desc: 'Rơi ra năm món bất kỳ, mỗi món một hiệu ứng.', delay: 590 },
  mic:   { name: 'Mic Karaoke',    loai: 'Cổ Điển', hu: 'cam', desc: 'Bốn đợt sóng nhạc, đợt sau rộng hơn đợt trước.', delay: 600 },
  ak:    { name: 'Súng AK',        loai: 'Cổ Điển', hu: 'yeu', desc: 'Ba loạt, mỗi loạt bốn viên, đường bay căng.', delay: 600 },
  thut:  { name: 'Thụt Bồn Cầu',   loai: 'Cổ Điển', hu: 'dinh', desc: 'Dính chặt vào địch, một chút sau thì phụt nổ.', delay: 580 },
  riuda: { name: 'Rìu Đá',         loai: 'Cổ Điển', hu: 'giap', desc: 'Chém một phát, lưỡi đá lăn tiếp theo dốc.', delay: 580 },
  thuong:{ name: 'Thương Cổ',      loai: 'Cổ Điển', hu: 'giap', desc: 'Cắm sâu vào đất, nổ ba phát nối nhau.', delay: 590 },
  guom:  { name: 'Gươm Thuận Thiên', loai: 'Thần Binh', hu: 'giap', desc: 'Kiếm khí chém xuyên qua mọi địch trên đường bay.', delay: 610 },
  nothan:{ name: 'Nỏ Thần',        loai: 'Thần Binh', hu: 'giap', desc: 'Một phát bay ra năm mũi tên vàng.', delay: 590 },
  tre:   { name: 'Tre Thánh Gióng', loai: 'Thần Binh', hu: 'yeu', desc: 'Cắm xuống là măng mọc lên, hất địch bay.', delay: 590 },
  nathan:{ name: 'Ná Thần Gà Vàng', loai: 'Thần Binh', hu: 'yeu', desc: 'Gà vàng bay tới đỉnh rồi bổ nhào vào địch.', delay: 620 },
  phung: { name: 'Kích Phượng Lửa', loai: 'Thần Binh', hu: 'burn', desc: 'Phượng lửa bay qua, rải lửa suốt đường đi.', delay: 620 },
  longt: { name: 'Gậy Cuồng Long', loai: 'Thần Binh', hu: 'burn', desc: 'Rồng con tự lượn nhẹ về phía địch.', delay: 620 },
  hai:   { name: 'Lưỡi Hái',       loai: 'Thần Binh', hu: 'yeu', desc: 'Địch mất bao nhiêu máu, bạn được hồi gần một nửa.', delay: 620 },
  holo:  { name: 'Hồ Lô Như Ý',    loai: 'Thần Binh', hu: 'doc', desc: 'Lên đỉnh thì mở nắp, phun năm luồng khí độc.', delay: 610 },
  traub: { name: 'Búa Đầu Trâu',   loai: 'Thần Binh', hu: 'choang', desc: 'Nện xuống, đất rung chạy ra hai bên.', delay: 620 },
  riuma: { name: 'Rìu Ma',         loai: 'Thần Binh', hu: 'doc', desc: 'Thả ra ba đầu lâu tự đi tìm địch.', delay: 620 },
});
/** Loại cầm đúng món đồ trên tay, không vẽ thân súng */
export const CAM_DO = new Set(['Thần Binh', 'Cổ Điển', 'Đồ Ném']);
for (const [k, h] of Object.entries({ tia: 'giap', laze: 'mu', axit: 'giap', cau: 'chill', phao: 'mu', lua: 'burn', luoi: 'choang', emp: 'cam', chuong: 'choang', hut: 'dinh', moc: 'dinh', khoan: 'giap', lien: 'yeu', nay: 'choang' })) GUNS[k].hu = h;
export const GUN_IDS = Object.keys(GUNS);
/** Chiêu POW riêng của từng súng: [tên, mô tả, hiệu ứng, hàm bắn nếu khác tên súng]. Súng robot dùng chiêu của robot */
const CHIEU = {
  tia:   ['Thiên Xạ', 'Ba phát tỉa khổng lồ bay gần thẳng.', 'giap'],
  laze:  ['Vệ Tinh Laze', 'Vệ tinh quét một vệt laze dài từ trời xuống.', 'mu', 've'],
  keo:   ['Mưa Kẹo Gậy', 'Mười hai cây kẹo rơi xuống, khoan qua đất rồi nổ.', ''],
  khoan: ['Khoan Tâm Trái Đất', 'Mũi khoan khổng lồ đào sâu rồi nổ rất to.', 'giap'],
  axit:  ['Mưa Axit', 'Mây axit trút mưa, vừa bỏng vừa thủng giáp.', 'giap'],
  xuc:   ['Hố Tử Thần', 'Khoét một hố cực sâu dưới chân địch.', ''],
  bom:   ['Đại Bom', 'Một quả bom, một hố khổng lồ.', 'burn', 'hat'],
  cau:   ['Cầu Tuyết Khổng Lồ', 'Nảy ba lần, mỗi lần nảy nổ một vùng lạnh cóng.', 'chill'],
  qua:   ['Xe Quà Dội Bom', 'Xe trượt bay ngang, thả 10 hộp quà nổ.', 'yeu', 'xe'],
  chau:  ['Cây Thông Rơi', 'Cây thông khổng lồ rơi thẳng xuống điểm trúng.', '', 'cay'],
  nay:   ['Bão Bóng Điên', 'Sáu quả bóng nảy loạn khắp nơi.', 'choang'],
  lien:  ['Mưa Đạn', 'Xả liền 22 viên không nghỉ.', 'yeu'],
  ghem:  ['Ghém Ba Loạt', 'Ba loạt ghém liền nhau, bay xa hơn.', ''],
  lua:   ['Song Long', 'Hai rồng lửa bay xuyên mọi thứ.', 'burn', 'rong'],
  phao:  ['Mưa Sao', '14 ngôi sao rơi trên một vùng rộng.', 'mu', 'sao'],
  chum:  ['Bom Đẻ Bom', 'Văng ra năm bom, mỗi bom lại văng thêm ba.', ''],
  dan:   ['Bầy Tên Lửa', 'Chín tên lửa tự tìm địch.', ''],
  drone: ['Phi Đội Drone', 'Bốn drone nối đuôi nhau rải bom.', ''],
  luoi:  ['Thiên Lôi', 'Sét đánh thẳng đầu mọi địch, không cần ngắm.', 'choang', 'loi'],
  emp:   ['Mất Điện Toàn Khu', 'Vùng rất rộng: tắt khiên, trừ 60 nộ, khoá chiêu.', 'cam'],
  chuong:['Bầy Tuần Lộc', 'Năm tuần lộc máy chạy húc dọc mặt đất.', 'choang', 'tuan'],
  hut:   ['Hố Đen', 'Hút cả khu vực vào tâm rồi nén nổ.', 'dinh', 'den'],
  moc:   ['Ngàn Móc Câu', 'Móc mọi địch quanh điểm rơi, giật bay về phía bạn.', 'dinh'],
  doi:   ['Thả Rơi', 'Dịch chuyển địch lên trời rồi thả xuống.', 'choang'],
  bong:  ['Phép Màu Noel', 'Hồi máu cả đội dù đứng ở đâu, địch trúng thì đau.', ''],
  thap:  ['Nhà Tù Thép', 'Hai tường thép nhốt địch lại, đất bên trong nổ tung.', ''],
  gach:  ['Cả Xe Gạch', 'Mười bốn viên gạch đổ xuống đầu.', 'choang'],
  dep:   ['Bão Dép', 'Bảy chiếc dép bay ra rồi vòng về.', 'choang'],
  noi:   ['Bếp Nổi Giận', 'Cả nhà bếp đổ từ trên trời xuống, đủ loại hiệu ứng.', 'mu', 'bep'],
  tivi:  ['Siêu Thị Điện Máy', 'Tủ lạnh rơi trước, sáu cái tivi rơi theo.', 'mu'],
  ro:    ['Vườn Trái Cây', 'Mười bốn trái cây rơi xuống, trái nào cũng nảy.', 'dinh'],
  ga:    ['Gà Khổng Lồ', 'Con gà to bằng cái nhà vừa chạy vừa đẻ trứng nổ.', 'yeu'],
  phim:  ['Đập Bàn Phím', 'Bàn phím khổng lồ rơi xuống, phím văng tung toé.', 'cam'],
  tra:   ['Bão Trân Châu', 'Ly trà sữa khổng lồ vỡ ra, trân châu bắn khắp nơi.', 'dinh'],
  mam:   ['Đại Dịch Mắm Tôm', 'Ba đám mùi phủ kín một vùng rộng.', 'doc'],
  bua:   ['Búa Trời', 'Cây búa khổng lồ đập ba phát liền.', 'choang'],
  quat:  ['Bão Cấp 12', 'Lốc xoáy chạy tới, hút và làm lạnh.', 'chill', 'loc'],
  bon:   ['Vỡ Ống Nước', 'Bồn cầu khổng lồ rơi xuống, nước phun lên trời.', 'doc'],
  riu:   ['Mưa Rìu Lửa', 'Mười hai cây rìu cháy rơi xuống một vùng.', 'burn'],
  cung:  ['Mưa Tên', 'Hai mươi mũi tên trút xuống đầu địch.', 'giap'],
  na:    ['Hòn Đá Khổng Lồ', 'Viên sỏi to bằng căn nhà, nảy ba lần, lần nào cũng nổ.', 'choang'],
  dba:   ['Sóng Thần', 'Sóng nước dâng lên, chạy dài về phía trước.', 'yeu'],
  luu:   ['Cả Thùng Lựu Đạn', 'Chín quả lựu đạn nảy tung toé rồi nổ.', ''],
  chao:  ['Chảo Trời Giáng', 'Cái chảo khổng lồ rơi xuống, hất cả đám bay lên.', 'choang'],
  tu:    ['Kho Đông Lạnh', 'Tủ lạnh khổng lồ vỡ ra, đá lạnh văng khắp nơi.', 'chill'],
  thuoc: ['Tiệm Thuốc Bay', 'Mười hai hộp thuốc rơi xuống, cứu bạn và làm yếu địch.', 'yeu'],
  phi:   ['Vạn Tiêu', 'Mười sáu phi tiêu bay ra, tự lượn về phía địch.', 'giap'],
  bmr:   ['Lốc Boomerang', 'Sáu boomerang khổng lồ quét qua quét lại.', 'choang'],
  cvong: ['Mưa Cầu Vồng', 'Mười bốn quả cầu bảy màu dội xuống.', 'mu'],
  sam:   ['Lôi Đình', 'Mười ba tia sét đánh dọc một dải đất dài.', 'choang'],
  tui:   ['Đổ Cả Túi', 'Mười sáu món đồ bất kỳ đổ xuống đầu địch.', ''],
  mic:   ['Hát Lệch Tông', 'Bảy đợt sóng nhạc cực rộng, địch khỏi dùng đồ.', 'cam'],
  ak:    ['Xả Hết Băng', 'Ba mươi viên quét lên quét xuống.', 'yeu'],
  thut:  ['Thông Cống', 'Chín cây thụt rơi xuống rồi nước phun ngập trời.', 'dinh'],
  riuda: ['Bánh Đá Khổng Lồ', 'Bốn bánh đá to lăn cán qua mọi địch.', 'giap'],
  thuong:['Thương Trời', 'Năm cây thương khổng lồ cắm xuống từ trên cao.', 'giap'],
  guom:  ['Thuận Thiên Giáng Thế', 'Tám thanh kiếm bay tới, rồi gươm khổng lồ rơi xuống.', 'giap'],
  nothan:['Vạn Tiễn Cổ Loa', 'Bốn đợt tên vàng, hai mươi tám mũi.', 'giap'],
  tre:   ['Nhổ Tre Đánh Giặc', 'Ba tia: ba cây tre khổng lồ lao tới.', 'yeu'],
  nathan:['Đàn Gà Vàng', 'Chín con gà vàng cùng bổ nhào.', 'yeu'],
  phung: ['Phượng Hoàng Lửa', 'Phượng khổng lồ bay xuyên mọi thứ, lửa rơi như mưa.', 'burn'],
  longt: ['Rồng Điên', 'Rồng lớn đuổi theo địch, cắn đi cắn lại.', 'burn'],
  hai:   ['Gặt Hồn', 'Ba lưỡi hái khổng lồ quét qua, hồi máu cho bạn.', 'yeu'],
  holo:  ['Tam Khí Hồ Lô', 'Ba tia: ba hồ lô khổng lồ, nổ xong còn để lại khói độc.', 'doc'],
  traub: ['Trâu Điên Húc', 'Năm con trâu chạy húc dọc mặt đất.', 'choang'],
  riuma: ['Quỷ Đầu Lâu', 'Mười hai đầu lâu trồi lên, đuổi theo địch.', 'doc'],
};
for (const [k, [name, desc, hu, key]] of Object.entries(CHIEU)) GUNS[k].pow = { key: 'p_' + (key || k), name, desc, hu: hu || undefined, delay: 900 };
/** Súng của một người trong trận: 0-1 súng robot, 2-5 súng mang theo. POW của súng i nằm ở i + POW0 */
export const POW0 = 2 + BAG;
const HUR = { lau0: 'burn', lau2: 'burn', den0: 'choang', trau0: 'giap', trau2: 'choang', koi0: 'dinh', kem0: 'chill', kem2: 'chill', sat0: 'giap', sat1: 'giap', sat2: 'giap', voi1: 'choang', voi2: 'chill', ong0: 'doc' };
export const huRo = (id, i) => HUR[id + i];
export const kit = p => {
  if (p.boss) { const S = BOSS[p.boss].sung.map(k => ({ key: 'g_' + k, icon: k, ...GUNS[k], pow: false, chieu: GUNS[k].pow })); return [...S, ...S.map(w => ({ icon: w.icon, ...w.chieu, pow: true }))]; }
  const C = CHARS[p.char].w, ch = i => ({ key: p.char + i, name: C[i][0], desc: C[i][1], delay: C[i][2], icon: C[i][3], hu: HUR[p.char + i] });
const S = [ch(0), ch(1), ...p.bag.map(k => ({ key: 'g_' + k, icon: k, ...GUNS[k], pow: false, chieu: GUNS[k].pow }))];
  return [...S, ...S.map(w => ({ icon: w.icon, ...(w.chieu || ch(2)), pow: true }))];
};
const ok = (n, o) => b => Array.isArray(b) && b.length === n && new Set(b).size === n && b.every(k => Object.hasOwn(o, k)), rut = (a, n) => [...a].sort(() => Math.random() - .5).slice(0, n);

// ---------- trang bị ----------
/** Bộ đồ: nhẫn, vòng tay, dây chuyền cùng bộ cộng cùng loại chỉ số. Đeo đủ ba món thì có thêm bonus */
export const BO = {
  lua:   { name: 'Lửa',     so: { cong: 4 },  du: 'POW mạnh thêm 12%.' },
  da:    { name: 'Đá',      so: { thu: 4 },   du: 'Máu dưới 30% thì mất ít máu hơn 12% nữa.' },
  gio:   { name: 'Gió',     so: { nhanh: 4 }, du: 'Đi xa hơn 25%.' },
  la:    { name: 'Cỏ May Mắn', so: { may: 8 }, du: 'Bạo kích mạnh gấp 1,8 lần.' },
  tim:   { name: 'Trái Tim', so: { mau: 100 }, du: 'Đầu mỗi lượt hồi 35 máu.' },
  trang: { name: 'Trăng',   so: { cong: 1, thu: 1, nhanh: 1, may: 2, mau: 25 }, du: 'Mỗi lượt thêm 25 thể lực.' },
};
export const CHISO = { cong: ['Công', '%', 'đạn mạnh hơn'], thu: ['Thủ', '%', 'mất ít máu hơn'], nhanh: ['Nhanh', '%', 'tới lượt sớm hơn, đi xa hơn'], may: ['May', '%', 'dễ ra bạo kích, gấp 1,5 lần'], mau: ['Máu', '', 'thêm máu'] };
export const PHU = {
  gau:   { name: 'Gấu Bông',      desc: 'Lần đầu máu xuống dưới 35%, tới lượt bạn thì hồi 300 máu.' },
  khien: { name: 'Khiên Gỗ',      desc: 'Vào trận có sẵn khiên tới lượt đầu của bạn. Mất ít máu hơn 3%.' },
  sach:  { name: 'Sách Phép',     desc: 'Đồ mang theo và chiêu thú cưng hồi nhanh hơn 1 lượt.' },
  nuoc:  { name: 'Nước Tăng Lực', desc: 'Mỗi lượt thêm 30 thể lực.' },
  keo:   { name: 'Kẹo Nộ',        desc: 'Vào trận có sẵn 45% nộ.' },
};
export const O_TB = { nhan: 'Nhẫn', vong: 'Vòng Tay', day: 'Dây Chuyền', phu: 'Tay Trái' }, O_IDS = Object.keys(O_TB), BO_IDS = Object.keys(BO), PHU_IDS = Object.keys(PHU);
export const okTb = b => Array.isArray(b) && b.length === 4 && b.every((k, i) => typeof k === 'string' && Object.hasOwn(i < 3 ? BO : PHU, k));
// ---------- cường hoá và đá khảm ----------
/** Mỗi người có RENDIEM điểm, chia cho 4 vũ khí và 4 trang bị, mỗi món tối đa +12. Ai cũng có điểm như nhau */
export const RENDIEM = 40, RENMAX = 12;
export const DA = {
  do:   { name: 'Hồng Ngọc',  so: { cong: 2 },  k: '#ff4a5e' }, lam: { name: 'Lam Ngọc', so: { thu: 2 }, k: '#3a9aff' }, luc: { name: 'Lục Bảo', so: { nhanh: 2 }, k: '#3ecf5a' },
  vang: { name: 'Hoàng Ngọc', so: { may: 4 },   k: '#ffc42e' }, tim: { name: 'Tử Tinh',  so: { mau: 60 }, k: '#b06aff' },
};
export const DA_IDS = Object.keys(DA);
/** nc: 8 số cường hoá [4 vũ khí, nhẫn, vòng, dây, tay trái] rồi 4 viên đá khảm */
export const okNc = n => Array.isArray(n) && n.length === 12 && n.slice(0, 8).every(v => Number.isInteger(v) && v >= 0 && v <= RENMAX) && n.slice(0, 8).reduce((a, b) => a + b, 0) <= RENDIEM && n.slice(8).every(v => Number.isInteger(v) && v >= 0 && v < DA_IDS.length);
export const NC0 = [5, 5, 5, 5, 5, 5, 5, 5, 0, 1, 3, 4];
/** Mỗi cấp cường hoá trang bị cộng gì: nhẫn Công, vòng Thủ, dây Máu, tay trái thể lực */
export const RENTB = [['cong', .5], ['thu', .5], ['mau', 14], ['tl', 3]];
/** Vũ khí cường hoá mạnh thêm bao nhiêu phần trăm. Đủ +12 được thưởng thêm */
export const suc = (n = 0) => n * 1.5 + (n >= RENMAX ? 4 : 0);
/** Cộng hết chỉ số của trang bị, cường hoá và đá. bo là tên bộ nếu đeo đủ ba món */
export function chiSo(p) { const r = { cong: 0, thu: 0, nhanh: 0, may: 0, mau: 0, tl: 0, bo: '' }, tb = p?.tb; if (!tb || p.boss) return r; const them = so => { for (const [s, v] of Object.entries(so)) r[s] += v; }; for (const k of tb.slice(0, 3)) them(BO[k].so); if (tb[0] === tb[1] && tb[1] === tb[2]) r.bo = tb[0]; if (tb[3] === 'khien') r.thu += 3;
  if (p.nc) { RENTB.forEach(([k, v], i) => { r[k] += v * p.nc[4 + i]; }); for (const d of p.nc.slice(8)) them(DA[DA_IDS[d]].so); } return r; }
/** Chia ngẫu nhiên cho nút mix. nang: chỉ số muốn dồn vào */
const DA_BO = { lua: 0, da: 1, gio: 2, la: 3, tim: 4 };
export function ngauNc(bo) { const n = Array(12).fill(0), i = Math.floor(Math.random() * 4); n[i] = RENMAX; let c = RENDIEM - RENMAX; while (c > 0) { const j = Math.floor(Math.random() * 8); if (n[j] < 8) { n[j]++; c--; } } for (let k = 8; k < 12; k++) n[k] = bo in DA_BO && Math.random() < .7 ? DA_BO[bo] : Math.floor(Math.random() * DA_IDS.length); return n; }

// ---------- cấp bậc và danh hiệu, chỉ để khoe ----------
export const DANH = { tan: 'Tân Binh', gach: 'Vua Gạch Bay', hen: 'Thánh Hên', gio: 'Bạn Của Gió', com: 'Chúa Nồi Cơm', lac: 'Bắn Lạc Hướng', mam: 'Trùm Mắm Tôm', than: 'Xạ Thần', ga: 'Chăn Gà Đêm', tuyet: 'Đại Ca Tuyết', rong: 'Thuần Rồng', thong: 'Đốn Thông', bug: 'Thợ Săn Bug', hop: 'Họp Xong Mới Chơi', deadline: 'Kẻ Vượt Deadline', cafe: 'Ba Ly Cà Phê', ngu: 'Ngủ Gật Vẫn Trúng', noel: 'Quà Của Noel' };
export const okBt = b => Array.isArray(b) && b.length === 2 && Number.isInteger(b[0]) && b[0] >= 1 && b[0] <= 60 && typeof b[1] === 'string' && Object.hasOwn(DANH, b[1]);
/** Tổng kinh nghiệm thành cấp: [cấp, phần đã đi trong cấp, cần bao nhiêu] */
export const capTu = xp => { let l = 1, q = Math.max(0, xp | 0); while (l < 60 && q >= 80 + l * 40) { q -= 80 + l * 40; l++; } return [l, q, 80 + l * 40]; };

// ---------- phó bản ----------
/** Boss: sung là 6 vũ khí nó dùng, r là độ to, map là nơi ở, hieu là danh hiệu có thể rớt */
export const BOSS = {
  ga:    { name: 'Gà Chúa',         con: 'Gà Con',    map: 'dongco', r: 62, hieu: 'ga',    sung: ['ga', 'ro', 'gach', 'lien', 'nay', 'quat'],      desc: 'To, dữ và rất hay thả gà con. Hợp để làm quen.' },
  tuyet: { name: 'Người Tuyết Bự',  con: 'Tuyết Nhí', map: 'lang',   r: 66, hieu: 'tuyet', sung: ['cau', 'tu', 'chau', 'chum', 'hut', 'cau'],      desc: 'Ném cầu tuyết, trúng là lạnh cóng.' },
  thong: { name: 'Cây Thông Quậy',  con: 'Chậu Con',  map: 'noel',   r: 66, hieu: 'thong', sung: ['qua', 'phao', 'chau', 'luoi', 'keo', 'dan'],    desc: 'Mất ngủ vì đèn nháy nên rất cọc. Ném quà và phóng điện.' },
  rong:  { name: 'Rồng Than',       con: 'Rồng Nhí',  map: 'lo',     r: 70, hieu: 'rong',  sung: ['lua', 'noi', 'riu', 'bom', 'dan', 'chum'],      desc: 'Khó nhất. Thở ra lửa, trúng là bỏng mấy lượt.' },
};
export const BOSS_IDS = Object.keys(BOSS);
export const mauBoss = (n, lvl) => Math.round((1300 + 1050 * n) * [0, .6, .9, 1.25][lvl] / 10) * 10;
/** Thể lực đầy mỗi lượt của một người */
export const tlMax = p => TL + (PETS[p.pet]?.tl || 0) + (p.tb?.[3] === 'nuoc' ? 30 : 0) + (p.tb && chiSo(p).bo === 'trang' ? 25 : 0) + (p.nc ? chiSo(p).tl : 0);
export const okBag = ok(BAG, GUNS);
export const SUP = 3, okSup = ok(SUP, Object.fromEntries(SUP_IDS.map(k => [k, 1])));
const boc = a => a[Math.floor(Math.random() * a.length)];
/** Các kiểu chơi để máy mix đồ cho hợp nhau: bộ chính, bộ phụ, thú cưng, tay trái, đồ mang theo, loại súng nên có */
const KIEU = [
  { ten: 'Đánh Đau',      bo: 'lua',   phu: ['keo', 'nuoc'],  pet: ['soi', 'pin', 'trong'],  sup: ['no', 'dan', 'gio', 'mau'],     sung: ['Nổ', 'Đồ Ném', 'Chùm'], bo2: 'la' },
  { ten: 'Trâu Bò',       bo: 'da',    phu: ['khien', 'gau'], pet: ['dua', 'may', 'suong'],  sup: ['khien', 'mau', 'nhom', 'bang'], sung: ['Xuyên', 'Khống chế', 'Đồ Ném'], bo2: 'tim' },
  { ten: 'Chạy Nhanh',    bo: 'gio',   phu: ['sach', 'nuoc'], pet: ['banh', 'dieu', 'pin'],  sup: ['an', 'gio', 'dan', 'khien'],   sung: ['Tự lái', 'Thẳng', 'Đồ Ném'], bo2: 'lua' },
  { ten: 'Hên Xui',       bo: 'la',    phu: ['keo', 'gau'],   pet: ['soi', 'trong', 'may'],  sup: ['dan', 'no', 'bang', 'mau'],    sung: ['Chùm', 'Nảy', 'Đồ Ném'], bo2: 'lua' },
  { ten: 'Sống Dai',      bo: 'tim',   phu: ['gau', 'sach'],  pet: ['suong', 'dua'],         sup: ['mau', 'nhom', 'khien', 'an'],  sung: ['Hỗ trợ', 'Khống chế', 'Đồ Ném'], bo2: 'da' },
  { ten: 'Mix Nhiều Phép', bo: 'trang', phu: ['nuoc', 'sach'], pet: ['pin', 'dieu', 'trong'], sup: ['bang', 'dan', 'no', 'gio'],    sung: ['Khống chế', 'Đồ Ném', 'Nổ'], bo2: 'gio' },
];
/** Tự mix một bộ đồ hợp nhau: súng khác loại, trang bị đúng kiểu chơi */
export function mixDo() {
  const K = boc(KIEU), bag = [], lay = l => { const k = boc(GUN_IDS.filter(g => !bag.includes(g) && (!l || GUNS[g].loai === l))); if (k) bag.push(k); }; K.sung.forEach(lay); while (bag.length < BAG) lay();
  const tb = [K.bo, K.bo, K.bo, boc(K.phu)]; if (Math.random() < .35) tb[Math.floor(Math.random() * 3)] = K.bo2; return { ten: K.ten, nc: ngauNc(K.bo), bag, tb, pet: boc(K.pet), sup: rut(K.sup, SUP) };
}
