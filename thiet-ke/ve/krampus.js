const RQ={bone:ramp('#170d16','#38222a','#66453f','#99755a','#c7a880','#e9d6b0','#fffbe6'),
 horn:ramp('#0b0710','#1d1319','#372625','#583f36','#806252','#ae9079','#dcc7a8'),
 fur:ramp('#060409','#100a14','#1e1520','#32242e','#4d3a40','#705850','#9a8068'),
 meat:ramp('#14030d','#350a18','#631422','#97262b','#c8463a','#ee7c58','#ffc29a'),
 hide:ramp('#0b0813','#1d1524','#352638','#54394a','#7a5360','#a87a78','#d9b09a'),
 iron:ramp('#07080f','#141824','#262e3e','#404c60','#667689','#9babb8','#e2eef4'),
 rust:ramp('#0d060a','#2a1214','#51241c','#824024','#b76a35','#e09c58','#ffd596'),
 glow:ramp('#7a1400','#c43000','#ff6a08','#ffa21a','#ffd84a','#fff6b0','#ffffff'),
 gum:ramp('#12020c','#2a0615','#4a0d20','#74182c','#a02e3c','#c8545a','#f09a90')};
BP.hide=(x,y,z)=>{const a=BP.flesh(x,y,z),b=BP.sinew(x*1.1,y*1.1,z,0);return[a[0]*1.5+b[0]*.7,a[1]*1.5+b[1]*.9,a[2]*1.6+b[2]*.7]};
const KM={bone:{r:RQ.bone,sp:.22,sh:14,b:BP.bone},tooth:{r:RQ.bone,sp:.3,sh:12,l:.1,w:1.6},horn:{r:RQ.horn,sp:.3,sh:16,b:BP.horn},fur:{r:RQ.fur,sp:.06,sh:6,l:-.09,b:BP.fur},meat:{r:RQ.meat,sp:.4,sh:26,b:BP.sinew},gum:{r:RQ.gum,sp:.45,sh:20,b:BP.flesh},hide:{r:RQ.hide,sp:.3,sh:18,l:-.1,b:BP.hide},iron:{r:RQ.iron,sp:.55,sh:30,l:-.1,b:BP.metal},rust:{r:RQ.rust,sp:.35,sh:18,b:BP.metal},glow:{r:RQ.glow,e:.22,w:1.4,b:(x,y,z)=>[0,0,y>75?(fbm(x/11,y/13,4)-.5)*1.5-Math.max(0,(Math.hypot((x-94)/28,(y-142)/36)-.35))*.55+.12:.1]},hole:{r:RQ.gum,l:-.35,rim:0}};
/* cánh tay: vai a, khuỷu b, cổ tay c, hướng bàn tay; ngón xoè */
const tuft=(A,v,l,r=4,i=0)=>chain(bez(A,V.add(A,V.mul(v,l*.35)),V.add(V.add(A,V.mul(v,l*.7)),[0,l*.14,0]),V.add(V.add(A,V.mul(v,l)),[(hash(i,6)-.5)*l*.3,l*.42,0]),3),r,.3,'fur');
const kArm=(a,b,c,dir,sz=1,spread=1)=>{const G=[],m=(p,q,t)=>V.mix(p,q,t),q=[],X=V.nor(V.sub(b,a)),Y=V.nor(V.sub(c,b)),pf=V.nor(V.cross(X,Y)),up=V.nor(V.cross(X,pf)),u2=V.nor(V.cross(Y,pf)),at=(p,v,k)=>V.add(p,V.mul(v,k*sz));
 q.push(cap(a,b,14*sz,9*sz,'hide'),ell(at(m(a,b,.45),up,6),[19*sz,10*sz,11*sz],'hide',[X,up,pf],{k:3*sz}),ell(at(m(a,b,.55),up,-7),[17*sz,8*sz,9*sz],'hide',[X,up,pf],{k:3*sz}),ell(at(m(b,c,.28),u2,6),[19*sz,8*sz,9*sz],'hide',[Y,u2,pf],{k:3*sz}),ell(at(m(b,c,.3),u2,-6),[17*sz,8*sz,8*sz],'hide',[Y,u2,pf],{k:3*sz}),cap(at(m(a,b,.15),up,5),at(m(a,b,.8),up,4),4*sz,3*sz,'meat'),cap(at(m(a,b,.2),up,-6),at(m(a,b,.85),up,-4),9*sz,5*sz,'hide'),ell(b,[9*sz,9*sz,9*sz],'hide'),cap(at(b,up,-6),at(b,up,-17),4.5*sz,.8*sz,'horn'));
 q.push(cap(b,c,10*sz,7*sz,'hide'),cap(at(m(b,c,.08),u2,4.5),at(m(b,c,.75),u2,2.5),3.5*sz,2.5*sz,'meat'),cap(at(m(b,c,.1),u2,-5),at(m(b,c,.6),u2,-3),6.5*sz,3.5*sz,'hide'));G.push({k:5*sz,q});
 /* vòng sắt có gai và xích */
 const Bz=[pf,u2,Y],r=[];for(const t of [.62,.74,.86])r.push(tor(m(b,c,t),9.4*sz,2.6*sz,'iron',Bz));for(let i=0;i<6;i++){const A=i*1.047,v=V.add(V.mul(pf,Math.cos(A)),V.mul(u2,Math.sin(A)));r.push(cap(at(m(b,c,.74),v,10),at(m(b,c,.74),v,20),3*sz,.4*sz,'iron'))}G.push({k:.5,q:r});
 {const f=[];for(let i=0;i<46;i++){const t=hash(i,3)*.5,A=hash(i,4)*6.283,v=V.add(V.mul(pf,Math.cos(A)),V.mul(up,Math.sin(A)));if(v[2]<-.5)continue;f.push(...tuft(at(m(a,b,t),v,13-t*4),V.nor(V.add(V.mul(v,.5),X)),(13+hash(i,5)*13)*sz,4*sz,i))}for(let i=0;i<20;i++){const t=.02+hash(i,13)*.45,v=V.nor(V.add(V.mul(u2,-1),V.mul(pf,(hash(i,14)-.5)*1.6)));f.push(...tuft(at(m(b,c,t),v,8),V.nor(V.add(v,V.mul(Y,.5))),(9+hash(i,15)*10)*sz,3*sz,i))}G.push({k:1.6,q:f})}
 const h=[],d=V.nor(dir),sd=V.nor(V.cross(d,[0,0,1])),n=V.nor(V.cross(d,sd)),pm=at(c,d,9);h.push(ell(pm,[11*sz,9*sz,6*sz],'hide',[d,sd,n]));const cl=[];
 for(let i=0;i<4;i++){const s=(i-1.5)*.42*spread,v=V.nor(V.add(d,V.mul(sd,s))),k0=at(at(pm,d,5),sd,(i-1.5)*5.2),k1=at(at(k0,v,14-Math.abs(i-1.4)*1.6),n,5),k2=at(at(k1,V.nor(V.add(v,V.mul(sd,-.12-s*.55))),11),n,-3);h.push(cap(k0,k1,4*sz,3.1*sz,'hide'),ell(k1,[3.9*sz,3.9*sz,3.9*sz],'hide'),cap(k1,k2,3.1*sz,2.5*sz,'meat'));cl.push(...chain(bez(k2,at(k2,v,8),at(at(k2,v,14),sd,-s*8),at(at(k2,V.nor(V.add(v,V.mul(sd,-s*1.4))),19),n,-7),5),3*sz,.4*sz,'tooth'))}
 const t0=at(pm,sd,-7*(d[0]<0?1:1)),t1=at(at(t0,sd,-8),d,5),t2=at(at(t1,d,9),sd,-2);h.push(cap(t0,t1,4.4*sz,3.4*sz,'hide'),cap(t1,t2,3.4*sz,2.6*sz,'meat'));cl.push(cap(t2,at(at(t2,d,13),sd,5),2.8*sz,.4*sz,'tooth'));G.push({k:2.5*sz,q:h},{k:.6,q:cl});return G};
const krampus=(p={})=>{const G=[],open=p.open??.42,H=frame([0,0,40],Math.PI-.62,-.12+(p.pitch||0),.06,.92),K=(a)=>a.map(v=>v*H.k),E=(f,u,s,r,m,o)=>ell(H(f,u,s),K(r),m,H.B,o),C=(a,b,ra,rb,m,o)=>cap(H(...a),H(...b),ra*H.k,rb*H.k,m,o),two=f=>[...f(1),...f(-1)];
 /* sọ */
 G.push({k:7,q:[E(-12,15,0,[33,25,25],'bone'),C([10,6,0],[50,-11,0],16,10.5,'bone'),C([14,17,0],[47,-1,0],6,4.5,'bone',{k:5}),
  ...two(s=>[C([24,13,4*s],[8,25,27*s],6.5,6.5,'bone',{k:4}),C([20,-5,17*s],[-14,-4,28*s],6.5,5.5,'bone',{k:5}),C([-14,-3,27*s],[-20,-16,24*s],7,5,'bone',{k:5}),C([30,-8,11*s],[54,-17,6*s],6,5,'bone',{k:4})]),
  ...two(s=>[E(15,8,16*s,[11,8.5,9.5],'hole',{sub:1,k:3}),E(58,-8,4.4*s,[10,6.5,2.9],'hole',{sub:1,k:1.5}),E(-2,-3,33*s,[12,5,8],'hole',{sub:1,k:3})])]});
 G.push({k:0,q:two(s=>[E(10,8,14.5*s,[5.5,4.6,5.5],'glow')])});
 /* răng trên */
 const te=[];for(let i=0;i<9;i++)for(const s of [1,-1]){const t=i/8,f=8+t*50,sd=(17-11.5*Math.pow(t,1.5))*s,u=-13-t*8,l=i==7?21:i==5?13:8+(i%2)*3;te.push(C([f,u,sd],[f+1.5,u-l,sd*(.94)],i==7?4:2.9,.4,'tooth'))}G.push({k:.4,q:te});
 G.push({k:4,q:[C([4,-13,0],[50,-20,0],13,6,'gum')]});
 /* hàm dưới */
 const J=(f,u,s)=>{const x=f+16,y=u+12,c=Math.cos(open),d=Math.sin(open);return[x*c+y*d-16,-x*d+y*c-12,s]},jc=(a,b,ra,rb,m,o)=>C(J(...a),J(...b),ra,rb,m,o);
 G.push({k:5,q:[...two(s=>[jc([-16,-10,24*s],[4,-22,19*s],7,7,'bone'),jc([4,-22,19*s],[46,-25,6*s],7,6.5,'bone')]),jc([46,-25,-5],[46,-25,5],7.5,7.5,'bone'),jc([48,-28,0],[52,-36,0],5,2,'bone')]});G.push({k:4,q:[jc([0,-20,0],[40,-23,0],12,6,'gum')]});
 const tl=[];for(let i=0;i<8;i++)for(const s of [1,-1]){const t=i/7,f=6+t*42,sd=(17.5-12*Math.pow(t,1.4))*s,l=i==6?18:7+(i%2)*3.5;tl.push(jc([f,-18-t*2,sd],[f+2,-18+l,sd*.96],i==6?3.6:2.7,.4,'tooth'))}G.push({k:.4,q:tl});
 /* lưỡi dài */
 G.push({k:3,q:chain(bez(H(...J(8,-14,0)),H(...J(52,-4,3)),H(...J(80,-22,8)),H(...J(64+(p.tongue||0),-66,14)),12),7*H.k,2*H.k,'meat',{pw:.8})});
 /* sừng */
 for(const s of [1,-1]){const pts=[];for(let i=0;i<=22;i++){const t=i/22*2.35,R=74;pts.push(H(2-R*(1-Math.cos(t))*.92,29+R*Math.sin(t)*1.06,(15+30*Math.pow(i/22,.8)+6*Math.sin(t*1.5))*s))}G.push({k:1.5,q:chain(pts,13*H.k,1*H.k,'horn',{pw:.85})});
  G.push({k:3,q:[C([-18,8,28*s],[-28,6,44*s],6,6.5,'hide'),C([-28,6,44*s],[-36,-4,62*s],6.5,1,'hide')]})}
 G.push({k:1,q:two(s=>[C([18,24,9*s],[22,38,11*s],3.6,.5,'horn'),C([-4,33,0],[-2,44,0],4,.6,'horn')])});
 /* bờm */
 const fu=[];for(let i=0;i<120;i++){const a=hash(i,1)*6.283,r=.6+hash(i,2)*.5,x=-32-hash(i,3)*26,u=Math.sin(a)*32*r+2,s=Math.cos(a)*34*r,l=17+hash(i,4)*20;if(u>22)continue;const A=H(x,u,s),B=V.add(H(x-9,u*1.12,s*1.3),[4+hash(i,5)*8,l,0]);fu.push(...chain(bez(A,V.mix(A,B,.3),V.add(V.mix(A,B,.8),[3,-4,2]),B,3),5.5,.4,'fur'))}G.push({k:2,q:fu});
 const bd=[];for(let i=0;i<13;i++){const s=(i-6)*2.6,A=H(...J(43-Math.abs(s)*1.3,-31,s)),l=18+hash(i,8)*16-Math.abs(s)*.6;bd.push(...chain(bez(A,V.add(A,[-3,l*.3,0]),V.add(A,[2,l*.7,1]),V.add(A,[-3+hash(i,9)*7,l,0]),3),3.6,.3,'fur'))}G.push({k:1.6,q:bd});
 if(p.part=='head'){const zz=p.z||1,mp={bone:'iron',hide:'iron',horn:'horn',gum:'rust'},Q=p.metal?G.map(g=>({k:g.k,q:g.q.map(q=>({...q,m:mp[q.m]||q.m}))})):G;return sculpt(230*zz|0,230*zz|0,95*zz,118*zz,zoomG(Q,zz),KM,{ss:2,rim:hx('#ff8a4a'),light:[-.5,-.66,.58],rimDir:[.75,-.4,0],dit:0,cut:2.5,th:40})}
 p.hn=G.length;
  /* thân: ngực, xương sườn, lõi lò */
 const T=[74,98,0],tx=(x,y,z)=>[T[0]+x,T[1]+y,T[2]+z];
 G.push({k:14,q:[ell(tx(8,-22,-6),[60,42,34],'hide'),ell(tx(2,30,-8),[42,50,28],'hide'),ell(tx(-22,-26,14),[28,24,22],'hide',null,{k:9}),ell(tx(34,-24,16),[30,25,22],'hide',null,{k:9}),ell(tx(4,18,24),[27,34,22],'hole',null,{sub:1,k:5})]});
 G.push({k:3,q:[ell(tx(4,20,5),[23,30,12],'glow')]});G.push({k:1,q:[tor(tx(4,18,24),33,3.4,'iron'),...Array.from({length:8},(_,i)=>ell(tx(4+Math.cos(i*.785)*33,18+Math.sin(i*.785)*33,27),[2.6,2.6,2.6],'rust'))]});
 const rb=[];for(let i=0;i<5;i++)for(const s of [1,-1]){const y=-14+i*14,w=32-i*2.2;rb.push(...chain(bez(tx(4+s*w,y-7,6),tx(4+s*w*1.02,y-3,26),tx(4+s*w*.7,y+3,33),tx(4+s*6.5,y+7,31),8),4.4,2.6,'bone'))}rb.push(cap(tx(4,-24,31),tx(4,-2,33),5,3,'bone'));G.push({k:2,q:rb});
 {const mu=[];for(const s of [1,-1])mu.push(ell(tx(4+s*25,-34,26),[24,16,13],'hide',null,{k:4}));for(let i=0;i<4;i++)for(const s of [1,-1])mu.push(ell(tx(4+s*(44-i*2),4+i*13,14),[11,8,12],'hide',[[.9,.43*s,0],[-.43*s,.9,0],[0,0,1]],{k:3}));G.push({k:3,q:mu});
 const f=[];for(let i=0;i<110;i++){const x=-58+hash(i,21)*128,y=-58+hash(i,22)*22+Math.abs(x-4)*.12;f.push(...tuft(tx(x,y,26+hash(i,23)*14),V.nor([(x-4)*.012,.8,.5]),15+hash(i,24)*17,4.6,i))}G.push({k:1.8,q:f})}
 /* bụng dây cáp */
 for(let i=0;i<9;i++){const a=(i-4)*9;G.push({k:1,q:chain(bez(tx(a*.7+4,54,12-Math.abs(i-4)*2),tx(a+hash(i,3)*16-8,74,22),tx(a*1.3+hash(i,4)*20-10,96,14),tx(a*1.9,122,4),8),3.6+hash(i,5)*2,3.8,i%3==1?'rust':i%3?'meat':'iron')})}
 /* vai giáp */
 for(const [x,z,s] of [[-50,26,-1],[64,20,1]]){const q=[ell(tx(x,-40,z),[29,24,25],'hide')];G.push({k:4,q});const pl=[];for(let i=0;i<3;i++)pl.push(ell(tx(x+s*(i*7-2),-50+i*12,z+2),[29-i*2.4,14,27-i*2],i==1?'rust':'iron',null,{k:.8}));G.push({k:.8,q:pl});const sp=[];for(let i=0;i<4;i++){const a=-2.3+i*.52,v=[Math.cos(a),Math.sin(a),.35];sp.push(cap(tx(x+v[0]*24-s*2,-48+v[1]*12,z+8),tx(x+v[0]*42-s*2,-48+v[1]*33,z+13),5,.5,'horn',{t0:.2,t1:.5}))}G.push({k:1,q:sp})}
 /* ống thở nối vào tường */
 for(let i=0;i<4;i++)G.push({k:.6,q:chain(bez(tx(42+i*7,-52+i*6,-4),tx(66+i*8,-84+i*8,-16),tx(94,-70+i*18,-20),tx(126,-58+i*24,-30),12),5.5-i*.5,5.5-i*.5,i%2?'rust':'iron')});
 if(p.part=='body')return sculpt(330,290,185,112,G.slice(p.hn),KM,{ss:2,rim:hx('#4fb4ff'),light:[-.5,-.66,.58],rimDir:[.75,-.55,0],dit:0,cut:2.5,th:40});
 const a1=p.a1||[[26,64,46],[-26,122,64],[-92,128,52],[-1,.1,0]],a2=p.a2||[[24,54,-10],[-46,40,-26],[-98,-20,-16],[-.72,-.7,0]];G.push(...kArm(a1[0],a1[1],a1[2],a1[3],1.22),...kArm(a2[0],a2[1],a2[2],a2[3],1.12,1.15));
 const zz=p.z||1;return sculpt(330*zz|0,290*zz|0,185*zz,112*zz,zz==1?G:zoomG(G,zz),KM,{ss:2,rim:hx('#4fb4ff'),light:[-.5,-.66,.58],rimDir:[.75,-.55,0],dit:0,cut:2.5,th:40})};
