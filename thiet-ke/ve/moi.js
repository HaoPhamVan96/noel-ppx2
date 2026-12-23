/* hình đợt 2: ải 3 (hầm quà), ải 4 (đoàn tàu), ải 5 (nhà máy đồ chơi) */
const MO={...XM,plush:{r:ramp('#160a0c','#34191a','#5c2f22','#8a4e2e','#b47844','#d8a468','#f4d4a0'),sp:.04,sh:6,b:BP.fur},wh:{r:RL.white,sp:.12,b:BP.cloth},tooth:KM.tooth,lite:{r:ramp('#0a5a8a','#28b4e0','#8cf0ff','#ffffff'),e:.4,w:1.6}};
const OP=(o={})=>({ss:o.ss||3,light:[-.25,-.78,.57],rimDir:[-.85,-.35,0],rim:hx(o.rim||'#ff9a5a'),dit:0,cut:o.cut||1.3,th:o.th||22});
/* người nhìn xoay: quay -> lưng (vào màn hình) hoặc mặt (ra ngoài) */
const manY=(k,p,yaw,z=1.3,rim)=>{const s=Math.round(z/1.3*124),G=zoomG(rot3(human(k,p),yaw,0),z);return sculpt(s,Math.round(z/1.3*128),s>>1,Math.round(z/1.3*110),G,{...KM,...LM},{ss:3,light:[-.2,-.78,.6],rimDir:[-.85,-.35,0],rim:hx(rim||'#7fc0ff'),dit:0,sst:.8,cut:1.2,th:18,shd:.38,aok:1.15})};
/* lính đồ chơi kiểu kẹp hạt dẻ */
const toy=(t,sh=0)=>{const G=[],a=sh?.18:Math.sin(t)*.5,b=sh?-.18:-a;
 for(const [q,z] of [[b,-6],[a,6]]){const x=Math.sin(q)*26,y=-26+Math.cos(q)*24;G.push({k:.8,q:[cap([0,-27,z],[x,y-7,z],4.6,4.2,'wh'),cap([x*.75,y-12,z],[x,y-3,z],5,4.6,'pd'),box([x+2.5,y,z],[7,2.4,4.2],1.2,'pd')]})}
 G.push({k:1.2,q:[box([0,-41,0],[9.5,13,10],4,'pr'),box([0,-29,0],[10.5,3.4,11],1.6,'pr')]},{k:.3,q:[box([0,-32,0],[10,1.7,10.6],.6,'pd'),box([9.6,-32,0],[1,2.2,2.6],.4,'brass'),...[-48,-43,-38].flatMap(y=>[ell([9.8,y,4],[1.2,1.2,1.2],'brass'),ell([9.8,y,-4],[1.2,1.2,1.2],'brass')]),box([9.4,-43,0],[.8,8,1.4],.3,'wh')]});
 G.push({k:.6,q:[ell([0,-52,12],[6,3.4,5],'brass'),ell([0,-52,-12],[6,3.4,5],'brass')]});
 G.push({k:.9,q:[box([2,-62,0],[8,8,7.6],3,'cr'),ell([10,-62,0],[2.4,2,2],'cr')]},{k:.2,q:[box([9.2,-57,0],[2,2.6,5],.5,'wh'),...[-3,-1,1,3].map(z=>box([11,-57,z],[.4,2.2,.25],.1,'pd')),ell([9.6,-65,3.4],[1.2,1.8,1.6],'lens'),ell([9.6,-65,-3.4],[1.2,1.8,1.6],'lens'),cap([8.6,-68.4,1.6],[8.4,-69.4,6],.9,.6,'pd')]},{k:.8,q:[cap([6,-55,0],[9,-49,0],5,1.4,'wh'),box([-5,-61,0],[4,7,8],2,'wh')]});
 G.push({k:.5,q:[cap([1,-70,0],[0,-88,0],9,9.6,'pd'),box([6,-70,0],[7,1.2,8],.8,'pd')]},{k:.2,q:[tor([1,-71,0],9,1.2,'brass',XZ),box([9.4,-79,0],[1,4,3.4],.6,'brass'),cap([3,-90,0],[2,-99,0],2.6,1.2,'pr')]});
 G.push({k:.3,q:[tor([-16,-43,0],4.4,1.5,'brass',XZ.map(v=>v)),tor([-16,-36,0],4,1.4,'brass'),tor([-16,-49,0],4,1.4,'brass'),cap([-9,-42,0],[-14,-42,0],1.5,1.5,'brass')]});
 const gy=-46;G.push({k:.8,q:[cap([0,-51,12],[8,-41,13],3.8,3.4,'pr'),cap([8,-41,13],[17,gy,9],3.4,3,'pr'),ell([18,gy,9],[3,3,3],'wh')]},{k:.8,q:[cap([0,-51,-11],[14,-45,-8],3.6,3.2,'pr'),cap([14,-45,-8],[26,gy-1,2],3,3,'pr'),ell([27,gy-1,4],[3,3,3],'wh')]});
 G.push({k:.4,q:[box([6,gy+1,8],[9,2.6,1.8],1,'wood'),cap([14,gy-1,8],[38,gy-1.6,8],1.5,1.3,'gun'),box([22,gy+.4,8],[9,1.2,1.5],.4,'wood')]},{k:.1,q:[cap([38,gy-1,8],[49,gy-1.6,8],1.3,.2,'cr')]});
 const s=sculpt(136,150,58,134,zoomG(rot3(G,-.42,.06),1.12),MO,OP());s.mx=52;s.my=-52;return s};
/* hộp lò xo: đóng, bật */
const jack=o=>{const G=[],h=o?64:0;G.push({k:.8,q:[box([0,-18,0],[18,17,18],2,'pr')]},{k:.3,q:[...[-1,1].flatMap(s=>[box([s*17,-18,18],[1.6,17,1.4],.5,'brass'),box([0,-18+s*16,18],[18,1.6,1.4],.5,'brass')]),...[0,1,2,3,4].map(i=>{const t=-1.571+i*1.257;return cap([0,-18,18.4],[Math.cos(t)*9,-18+Math.sin(t)*9,18],3,.6,'brass')})]});
 if(o){G.push({k:.2,q:[box([-20,-46,0],[2,13,18],.8,'pr',[[Math.cos(.5),Math.sin(.5),0],[-Math.sin(.5),Math.cos(.5),0],[0,0,1]])]});const q=[];for(let i=0;i<5;i++)q.push(tor([Math.sin(i)*1.5,-38-i*6.4,0],8.4-i*.3,1.7,'iron',XZ));G.push({k:.1,q});
  G.push({k:1.4,q:[ell([0,-82,0],[15,14,14],'bone'),ell([0,-73,5],[11,8,10],'bone'),...[-1,1].map(s=>ell([s*6,-84,11],[4.6,4.4,5],'hole',null,{sub:1,k:1})),ell([0,-72,14],[9,4,5],'hole',null,{sub:1,k:1})]},{k:0,q:[-1,1].map(s=>ell([s*6,-84,9.6],[2.5,2.5,2.5],'lens'))},{k:.2,q:[-6,-3,0,3,6].flatMap(x=>[cap([x,-75.6,13.6-Math.abs(x)*.3],[x,-72,14-Math.abs(x)*.3],1.3,.3,'tooth'),cap([x+1.5,-67.6,13.4-Math.abs(x)*.3],[x+1.5,-71,13.6-Math.abs(x)*.3],1.2,.3,'tooth')])});
  G.push({k:1,q:[...chain(bez([0,-92,0],[-4,-108,0],[-16,-112,2],[-25,-98,6],8),10,2,'pr'),ell([-26,-95,7],[4.4,4.4,4.4],'wh')]},{k:1.4,q:[0,1,2,3,4,5,6,7,8,9].map(i=>ell([Math.cos(i*.628)*13.5,-91+Math.sin(i*.628)*1.5,Math.sin(i*.628)*13],[4,3.4,4],'wh'))})}
 else G.push({k:.4,q:[box([0,-36,0],[19,2.2,19],1,'pd'),ell([0,-39,0],[4,3,4],'brass')]});
 return sculpt(96,140,50,124,rot3(G,-.35,.16),MO,OP())};
/* gấu máy: thân + đầu, tay trên, tay dưới, chân */
const bear=o=>{const G=[],E=(x,y,z,a,b,c,m,p)=>ell([x,y,z],[a,b,c],m,null,p);
 G.push({k:7,q:[E(0,-62,0,46,48,38,'plush'),E(0,-96,-2,36,24,30,'plush'),E(-2,-62,26,27,27,18,'hole',{sub:1,k:3})]});
 G.push({k:1,q:[tor([-2,-62,34],27,4,'iron'),...Array.from({length:10},(_,i)=>ell([-2+Math.cos(i*.628)*27,-62+Math.sin(i*.628)*27,38],[2,2,2],'brass'))]});
 if(o){G.push({k:1,q:[E(-2,-62,20,17,17,12,'glow')]},{k:.5,q:[0,1,2].map(i=>tor([-2,-62,24+i*3],19-i*5,1.4,'iron'))})}else G.push({k:.6,q:[0,1,2,3].map(i=>box([-2,-80+i*12,32],[23-Math.abs(i-1.5)*3,5,3],1.4,i%2?'rust':'iron'))});
 G.push({k:4,q:[E(0,-138,4,40,34,32,'plush'),E(-33,-166,-2,14,14,8,'plush'),E(33,-166,-2,14,14,8,'plush'),E(0,-126,30,20,14,14,'plush',{k:4})]});
 G.push({k:1,q:[E(-33,-165,5,8,8,4,'wh'),E(33,-165,5,8,8,4,'wh')]},{k:.5,q:[E(0,-134,43,7,5,4,'pd')]});
 /* nửa mặt rách lộ khung sắt */
 G.push({k:1.5,q:[E(19,-145,22,17,20,15,'iron'),box([20,-128,25],[13,3,10],1,'rust')]},{k:.4,q:[tor([18,-146,36],8,2.2,'iron'),E(18,-146,33,6.6,6.6,5,'lens'),...[0,1,2,3].map(i=>ell([32-i*7,-162+i*1.5,25+i],[1.6,1.6,1.6],'brass'))]},{k:.4,q:[E(-16,-145,35,6.4,6.4,3,'pd'),cap([-19,-148,38],[-13,-142,38],.9,.9,'wh'),cap([-13,-148,38],[-19,-142,38],.9,.9,'wh')]});
 const my=o?-109:-115;G.push({k:2,q:[E(0,-115,34,o?17:14,o?9:3,12,'hole',{sub:0})]},{k:.3,q:[-4,-3,-2,-1,0,1,2,3,4].flatMap(i=>[cap([i*3.4,-121+Math.abs(i)*.4,43-Math.abs(i)*1.2],[i*3.4,-115,44-Math.abs(i)*1.2],1.9,.4,'tooth'),cap([i*3.4+1.6,my+2,42-Math.abs(i)*1.2],[i*3.4+1.6,my-4,43-Math.abs(i)*1.2],1.7,.4,'tooth')])});
 /* khăn quàng, mũ Noel */
 G.push({k:1.6,q:[...chain(bez([-32,-108,10],[-20,-98,38],[20,-98,38],[32,-108,10],9),7,7,'pr'),cap([14,-100,36],[22,-74,42],7,6,'pr')]},{k:1,q:[...chain(bez([4,-160,0],[2,-196,0],[34,-206,6],[56,-172,16],10),27,4,'pr'),ell([58,-168,17],[8,8,8],'wh')]},{k:3,q:Array.from({length:14},(_,i)=>ell([4+Math.cos(i*.449)*30,-164+Math.sin(i*.449)*4,Math.sin(i*.449)*27],[8,6,8],'wh'))});
 const st=[];for(let i=0;i<7;i++){const y=-92+i*9;st.push(cap([-33+Math.abs(i-3)*.8,y,24-Math.abs(i-2)*1.6],[-26+Math.abs(i-3)*.8,y+2,29-Math.abs(i-2)*1.6],1,1,'pd'))}G.push({k:.2,q:st});
 /* ống khói sau vai */
 for(const s of [-1,1])G.push({k:.5,q:[cap([s*26,-96,-26],[s*36,-152,-30],6,6,'rust'),tor([s*36,-153,-30],6,2,'iron',XZ)]});
 return sculpt(210,250,104,226,rot3(G,.32,.05),MO,OP({ss:2,cut:2,th:40}))};
const bearA=()=>sculpt(110,60,18,30,[{k:4,q:[ell([4,0,0],[19,18,17],'plush'),cap([6,0,0],[66,0,0],14,11,'plush')]},{k:.5,q:[tor([60,0,0],11,3,'iron',YZ),...[0,1,2].map(i=>cap([22+i*9,-9,9],[26+i*9,-3,12],1,1,'pd'))]}],MO,OP({ss:2,cut:2,th:30}));
const bearF=()=>sculpt(130,86,18,43,[{k:.8,q:[cap([0,0,0],[52,0,0],9,8,'iron'),cap([4,-9,4],[46,-10,4],3,3,'rust'),cap([4,9,4],[46,10,4],3,3,'rust'),ell([0,0,0],[12,12,11],'rust')]},{k:.8,q:[box([62,0,0],[12,19,15],4,'pr'),tor([50,0,0],14,3.4,'iron',YZ)]},{k:.6,q:[-1,0,1].flatMap(i=>[cap([72,i*13,4],[88,i*15,5],6,5,'iron'),cap([88,i*15,5],[104,i*11,4],5,.8,'tooth')])}],MO,OP({ss:2,cut:2,th:30}));
const bearL=()=>sculpt(90,96,42,84,[{k:5,q:[cap([0,-62,0],[0,-20,0],19,17,'plush'),ell([4,-11,4],[27,13,22],'plush')]},{k:.8,q:[box([4,-3,4],[28,4,22],2,'iron'),tor([0,-34,0],18,3,'iron',XZ)]},{k:.3,q:[-1,0,1].map(i=>cap([24,-6,4+i*9],[36,-2,4+i*10],4,.7,'tooth'))}],MO,OP({ss:2,cut:2,th:30}));
/* lõi trên tường, ụ súng tường, trùm máy đóng gói (nhìn thẳng) */
const core=o=>{const G=[{k:.8,q:[ell([0,0,0],[19,19,8],'iron'),tor([0,0,5],17,3.4,'rust')]},{k:.2,q:Array.from({length:8},(_,i)=>ell([Math.cos(i*.785)*17,Math.sin(i*.785)*17,8],[1.5,1.5,1.5],'brass'))}];
 if(o==2)G.push({k:1,q:[ell([0,0,8],[12,12,4],'hole'),cap([-8,-6,8],[2,4,12],2,1,'iron'),cap([7,-8,8],[-1,1,11],1.6,.8,'rust'),cap([5,9,8],[0,0,12],1.8,.7,'iron')]});
 else if(o)G.push({k:.4,q:[ell([0,0,7],[11,11,6],'lens'),tor([0,0,10],11.4,1.6,'brass')]});else G.push({k:.3,q:[0,1,2,3].map(i=>box([Math.cos(i*1.571+.4)*5,Math.sin(i*1.571+.4)*5,10],[6.4,6.4,1.4],.6,'iron',turn(i*1.571+.5)))});
 return sculpt(48,48,24,24,G,MO,OP({cut:1}))};
const wtur=o=>sculpt(60,54,30,30,[{k:1,q:[box([0,4,0],[20,14,8],4,'rust'),ell([0,0,6],[15,13,10],'iron')]},{k:.5,q:[cap([0,2,12],[0,8,34],5.6,5,'gun'),tor([0,8.4,34],5,1.6,'brass')]},{k:.1,q:[ell([0,9,36],[3.4,3.4,2],o?'lens':'hole'),ell([-9,-7,12],[2.2,2.2,2],'lamp'),ell([9,-7,12],[2.2,2.2,2],'lamp')]}],MO,OP({cut:1}));
const packer=o=>{const G=[],q=[];G.push({k:3,q:[box([0,-66,-10],[128,58,18],9,'iron'),box([0,-112,-6],[92,20,20],8,'rust'),box([0,-14,-4],[140,14,22],4,'pd')]});
 for(let i=0;i<9;i++)q.push(tor([-120+i*30,-14,18],9,2.4,'iron'),ell([-120+i*30,-14,18],[3,3,3],'brass'));G.push({k:.4,q});
 for(const s of [-1,1]){G.push({k:1,q:[ell([s*84,-74,8],[30,34,14],'pr'),tor([s*84,-74,18],24,3.4,'brass')]},{k:.4,q:[0,1,2,3].map(i=>box([s*84,-92+i*12,20],[20-Math.abs(i-1.5)*4,3.4,3],1,'pd'))},{k:.8,q:chain(bez([s*60,-128,0],[s*96,-160,0],[s*128,-140,0],[s*134,-88,0],10),7,7,'rust')},{k:.6,q:[cap([s*134,-90,4],[s*140,-56,10],8,6,'iron'),cap([s*140,-56,10],[s*126,-34,18],5,1,'tooth'),cap([s*140,-56,10],[s*152,-32,18],5,1,'tooth'),ell([s*138,-70,8],[10,10,9],'pr')]})
  for(let i=0;i<3;i++)G.push({k:.3,q:[cap([s*(30+i*14),-128,4],[s*(30+i*14),-150-i%2*8,4],4.4,4.4,'pd'),tor([s*(30+i*14),-150-i%2*8,4],4.6,1.5,'brass',XZ)]})}
 G.push({k:2,q:[ell([0,-70,6],[44,44,18],'iron'),ell([0,-70,22],[30,30,14],'hole',null,{sub:1,k:2})]},{k:.6,q:[tor([0,-70,20],37,5,'rust'),...Array.from({length:12},(_,i)=>cap([Math.cos(i*.5236)*40,-70+Math.sin(i*.5236)*40,18],[Math.cos(i*.5236)*50,-70+Math.sin(i*.5236)*50,24],4,.8,'tooth'))]});
 if(o)G.push({k:1,q:[ell([0,-70,14],[24,24,12],'glow')]},{k:.3,q:[tor([0,-70,25],16,1.8,'iron'),tor([0,-70,24],24,1.8,'iron')]});else G.push({k:.5,q:[0,1,2,3,4,5].map(i=>box([Math.cos(i*1.047)*14,-70+Math.sin(i*1.047)*14,22],[15,9,2.4],1,i%2?'iron':'rust',turn(i*1.047+.6)))});
 G.push({k:.3,q:[-1,1].flatMap(s=>[ell([s*20,-114,16],[8,5,4],'lens',turn(s*.35)),box([s*21,-121,18],[12,2.6,4],1,'iron',turn(s*.35))])});
 for(let i=0;i<8;i++)G.push({k:.2,q:[cap([-28+i*8,-103,16],[-28+i*8,-95,17],3,.5,'tooth')]});
 return sculpt(330,190,165,176,zoomG(G,.86),MO,OP({ss:2,cut:2,th:40}))};
/* hộp quà lăn */
const gift=a=>sculpt(46,46,23,23,rot3([{k:.8,q:[box([0,0,0],[13,13,13],2.4,'pb',turn(a))]},{k:.2,q:[box([0,0,0],[13.8,3,13.8],.8,'brass',turn(a)),box([0,0,0],[3,13.8,13.8],.8,'brass',turn(a)),tor([Math.sin(a)*16,-Math.cos(a)*16,3],4,1.6,'brass'),tor([Math.sin(a)*16,-Math.cos(a)*16,-3],4,1.6,'brass')]}],-.4,.25),MO,OP());
/* toa tàu: loại r đỏ, g xanh, d chở hàng, f toa phẳng chở trực thăng; mặt nóc ở oy */
const car2=(w,t)=>{const b=new Buf(w,112),P=t=='r'?PT.red:t=='g'?PT.green:PT.dark,y0=14,h=t=='f'?26:78,x0=0;b.tp=true;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=.5-(j/h-.45)*.34+(fbm((w+i)/11,j/24,3)-.5)*.35;if(i%26<1)v-=.2;if(i%26==1)v+=.12;if(j<9)v+=.12;if(j==9||j==h-10)v-=.3;if(i<2||i>w-3)v-=.3;b.set(i,y0+j,lerpC(P,v))}
 for(let i=0;i<w;i+=13)for(const j of [5,h-7]){b.set(i+5,y0+j,PT.cream[4]);b.set(i+5,y0+j+1,PT.dark[1])}
 if(t=='r'||t=='g'){for(let k=20;k<w-36;k+=44){b.glow(k+13,y0+30,30,110,66,18,1.7);for(let j=-2;j<26;j++)for(let i=-2;i<28;i++){const e=i<0||j<0||i>25||j>23;b.set(k+i,y0+16+j,e?PT.dark[4]:(i==12||i==13)?PT.dark[1]:lerpC(ramp('#a0480c','#f09a28','#ffd670','#fff4c0'),.9-j/36-Math.abs(i-13)/60))}}for(let i=0;i<w;i++)for(let j=0;j<4;j++)b.set(i,y0+48+j,lerpC(PT.cream,.7-j*.12))}
 else if(t=='d'){for(let k=0;k<Math.floor((w-20)/58);k++)for(let j=0;j<44;j++)for(let i=0;i<44;i++)if(Math.abs(i-j)<2||Math.abs(i-43+j)<2||i<2||i>41||j<2||j>41)b.set(16+k*58+i,y0+18+j,lerpC(PT.cream,.62-j/90))}
 else hazard(b,0,y0+14,w,8);
 const wy=t=='f'?56:92,G=[];for(const x of [24,58,w-58,w-24])G.push(...wheel(x,0,0,11,5,'pd'));G.push({k:.5,q:[box([41,0,8],[20,2,2],.8,'iron'),box([w-41,0,8],[20,2,2],.8,'iron')]});const s=sculpt(w,30,0,15,G,XM,{ss:2,light:[-.3,-.78,.55],rim:hx('#6fb4ff'),dit:0});
 const c=new Buf(w+24,112);c.tp=true;c.put(b,2,0);if(t=='f')for(const x of [40,w-60])for(let j=0;j<44;j++)for(let i=0;i<16;i++)c.set(x+i,y0+26+j,lerpC(PT.dark,.3+(i/16)*.3));c.put(s,2,81);for(let i=0;i<20;i++)for(let j=0;j<5;j++)c.set(w+2+i,y0+64+j,lerpC(RQ.iron,.7-j*.12));
 for(let i=0;i<w;i++)for(let j=0;j<4;j++)c.set(2+i,y0+j-2,lerpC(PT.dark,.7-j*.16));if(t!='f')drift(c,2,w+2,y0-1,{dn:.4});c.ox=2;c.oy=y0;return c};
/* thanh chắn thấp trên đường tàu */
const cong=()=>{const b=new Buf(86,240);b.tp=true;for(const x of [20,58])for(let y=0;y<170;y+=6){const o=(y/6|0)%2;for(let i=0;i<6;i++)for(const e of o?[0,1]:[-2,3])b.set(x+e,y+i,RQ.iron[o?4:3])}plate(b,4,166,78,66,RP.steel,-.06);hazard(b,4,166,78,12);hazard(b,4,220,78,12);for(const x of [24,62]){b.glow(x,199,22,220,40,30,1.7);for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d<7.5)b.set(x+i,199+j,d>6?INK:lerpC(ramp('#7a0c10','#ff3020','#ffb090','#fff'+'fff'),1-d/7))}}b.ox=43;b.oy=232;return b};
/* máy dập */
const press=()=>{const s=sculpt(120,96,60,86,[{k:2,q:[box([0,-28,0],[42,24,22],5,'iron')]},{k:.6,q:[box([0,-6,0],[46,6,24],2,'rust'),box([0,-54,0],[30,6,18],3,'rust'),box([0,-30,21],[30,10,3],2,'pr')]},{k:.3,q:[-1,1].flatMap(x=>[ell([x*36,-44,20],[2.6,2.6,2.6],'brass'),ell([x*36,-14,21],[2.6,2.6,2.6],'brass')])},{k:.3,q:[-4,-3,-2,-1,0,1,2,3,4].map(i=>cap([i*10,-2,14],[i*10,6,14],4,.8,'tooth'))},{k:.2,q:[-1,1].map(x=>ell([x*14,-30,24],[5,4,2],'lens'))}],MO,OP({ss:2,cut:2,th:30}));return s};
J('heliA',()=>heli({paint:'pb'}));J('heliE',()=>heli({paint:'pd',evil:1,rim:'#ff9a5a'}));
for(const k of ['nick','finn','rudo','tuyet']){J(k+'_bs',()=>manY(k,{aim:-.35},1.35));J(k+'_bu',()=>manY(k,{aim:-1.0},1.35));for(let i=0;i<8;i++)J(k+'_b'+i,()=>manY(k,{...runP(i,8),aim:-.3},.85))}
for(const k of ['troop','elite']){J(k+'_fs',()=>manY(k,{aim:.1},-1.25,.8,'#ff9a5a'));for(let i=0;i<6;i++)J(k+'_fr'+i,()=>manY(k,{...runP(i,6),aim:0},-.35,.8,'#ff9a5a'))}
for(let i=0;i<6;i++)J('toy'+i,()=>toy(i/6*6.2832));J('toys',()=>toy(0,1));J('jack0',()=>jack(0));J('jack1',()=>jack(1));
J('bear0',()=>bear(0));J('bear1',()=>bear(1));J('bearA',bearA);J('bearF',bearF);J('bearL',bearL);
for(let i=0;i<3;i++)J('core'+i,()=>core(i));J('wtur0',()=>wtur(0));J('wtur1',()=>wtur(1));J('pack0',()=>packer(0));J('pack1',()=>packer(1));
for(let i=0;i<4;i++)J('gift'+i,()=>gift(i*.3927));J('press',press);
