/* danh sách khung hình của game: tên -> hàm vẽ. node viec.js <phần> <tổng> */
const JOBS=[],J=(n,f)=>JOBS.push([n,f]),AIM={u:-1.571,U:-.785,f:0,d:.785};
for(const k of ['nick','finn','rudo','tuyet','troop','elite']){const foe=k=='troop'||k=='elite',o=foe?{rim:'#ff9a5a'}:{};
 for(const a in AIM)J(k+'_s'+a,()=>manZ(k,{aim:AIM[a],...o}));
 for(let i=0;i<8;i++)for(const a of foe?['f']:['f','U','d'])J(k+'_r'+a+i,()=>manZ(k,{...runP(i,8),aim:AIM[a],...o}));
 J(k+'_x',()=>manZ(k,{...DEAD,...o}));
 if(!foe){for(let i=0;i<8;i++)J(k+'_j'+i,()=>manZ(k,{flip:i/8*6.2832}));J(k+'_p',()=>manZ(k,{...PRONE,ox:66}))}}
for(let i=0;i<6;i++)J('hound'+i,()=>hound(i/6*6.2832));
for(let i=0;i<8;i++)J('cannon'+i,()=>cannon(3.1416+(i-4)*.3927));
for(let i=0;i<2;i++){J('supply'+i,()=>supply(i?-.6:.6));J('drone'+i,()=>drone(i))}
for(let i=0;i<3;i++){J('hull'+i,()=>tank({part:'hull',roll:i/3/34}));J('jeep'+i,()=>jeep({roll:i/3*.349}))}
[-1.35,-.85,-.4,-.08,.2].forEach((a,i)=>J('turret'+i,()=>tank({part:'turret',aim:a})));
[.12,.5,.85].forEach((o,i)=>J('skull'+i,()=>krampus({part:'head',metal:1,open:o,z:1.12,tongue:0})));
J('spider0',()=>spider(0));J('spider1',()=>spider(1));J('limbA',()=>limb(62));J('limbB',()=>limb(84,1));
for(const [k,a] of [['nick',-.3],['finn',-.12],['rudo',-.35],['tuyet',-.28]])J('big_'+k,()=>bigP(k,a));
