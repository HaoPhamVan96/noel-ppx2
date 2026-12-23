/* Xe lái được: tăng, jeep, trực thăng. Trục: x về phía đầu xe, y xuống, z về phía người xem */
const PT={red:ramp('#14030a','#380a14','#6a141c','#9c2824','#cc4a34','#ee8058','#ffc49a'),green:ramp('#060d0c','#14241c','#28402a','#456038','#6c8648','#a0b468','#dce4a4'),blue:ramp('#060a1c','#122044','#20406e','#386a9c','#609cc4','#a0cfe4','#e6f8ff'),dark:ramp('#06060e','#12131e','#222433','#383c4c','#585e6e','#8a909c','#ccd2d8'),cream:ramp('#2a2030','#5c4c54','#94806e','#c4b08c','#e6d6b0','#f8eed4','#ffffff'),glass:ramp('#04101c','#0a2c44','#14587a','#2c94b0','#70d0dc','#c8f8f4','#ffffff')};
BP.paint=(x,y,z)=>{const c=fbm(x*.16+7,y*.2+z*.13,4),g=noise(x*.9,y*.09+z*.05),l=n3(x,y,z,.5);return[l*.12,l*.12,(c>.63?-.2:c>.6?.16:0)+(g>.8?-.07:0)+l*.06]};
const XM={...KM,...LM,pr:{r:PT.red,sp:.34,sh:20,b:BP.paint},pg:{r:PT.green,sp:.24,sh:16,b:BP.paint},pb:{r:PT.blue,sp:.4,sh:22,b:BP.paint},pd:{r:PT.dark,sp:.42,sh:22,b:BP.paint},cr:{r:PT.cream,sp:.24,sh:14,b:BP.paint},glass:{r:PT.glass,sp:1,sh:40,l:-.06},rub:{r:RL.boot,sp:.12,l:-.1,b:BP.metal},lamp:{r:ramp('#e0901c','#ffc84a','#fff0a8','#ffffff'),e:.55,w:1.6},snow:{r:RP.snow,l:.1,b:BP.flesh}};
const rot3=(G,yaw,pit)=>{const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),v=([x,y,z])=>{const X=x*cy+z*sy,Z=-x*sy+z*cy;return[X,y*cp+Z*sp,-y*sp+Z*cp]},I=[[1,0,0],[0,1,0],[0,0,1]];return G.map(g=>({k:g.k,q:g.q.map(q=>{const n={...q};for(const k of ['a','b','c'])if(Array.isArray(n[k]))n[k]=v(n[k]);if(q.t)n.B=(q.B||I).map(v);return n})}))};
const XZ=[[1,0,0],[0,0,1],[0,1,0]],YZ=[[0,1,0],[0,0,1],[1,0,0]],turn=a=>[[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0],[0,0,1]];
const wheel=(x,y,z,r,w,m='pd')=>[{k:.6,q:[ell([x,y,z],[r,r,w],'rub'),tor([x,y,z+w*.45],r-1.7,1.5,'rub')]},{k:.4,q:[ell([x,y,z+w*.62],[r*.62,r*.62,w*.5],m),tor([x,y,z+w*.8],r*.55,.7,'iron')]},{k:.2,q:[ell([x,y,z+w],[r*.24,r*.24,1.6],'brass'),...[0,1,2,3,4].map(i=>ell([x+Math.cos(i*1.257)*r*.4,y+Math.sin(i*1.257)*r*.4,z+w*.98],[.75,.75,.7],'iron'))]}];
const bolts=(ps,m='iron')=>({k:0,q:ps.map(p=>ell(p,[1,1,.9],m))});
const bakeX=(G,W,H,ox,oy,o={})=>sculpt(W,H,ox,oy,zoomG(rot3(G,o.yaw??-.3,o.pit??.2),o.z||1.25),XM,{ss:o.ss||2,light:[-.3,-.78,.55],rimDir:[-.8,-.4,0],rim:hx(o.rim||'#6fb4ff'),dit:0,cut:1.3,th:26,shd:.24,aok:1.35});
/* tăng "Tuần Lộc Sắt" */
const tank=(o={})=>{const G=[],TG=[],a=o.aim??-.16,P=o.paint||'pr';
 for(const s of [-1,1]){const z=s*21,pads=[],n=34,path=t=>{const L=78,r=11.5,C=2*L+2*Math.PI*r;let d=((t%1)+1)%1*C;if(d<L)return[-39+d,-r*2+0,0];d-=L;if(d<Math.PI*r){const A=d/r;return[39+Math.sin(A)*r,-r-Math.cos(A)*r,A]}d-=Math.PI*r;if(d<L)return[39-d,0,Math.PI];d-=L;const A=d/r;return[-39-Math.sin(A)*r,-r+Math.cos(A)*r,Math.PI+A]};
  for(let i=0;i<n;i++){const [x,y,A]=path(i/n+(o.roll||0));pads.push(box([x,y-2,z],[3.1,1.9,8],.6,'rub',turn(A)),box([x+Math.sin(A)*1.7,y-2-Math.cos(A)*1.7,z],[1,1.3,7.4],.4,'iron',turn(A)))}G.push({k:.2,q:pads});
  if(s>0){for(const x of [-39,39])G.push(...wheel(x,-13.5,z+2,9.4,5,P));for(let i=0;i<5;i++)G.push(...wheel(-26+i*13,-9.4,z+3,6.6,4.4,'pd'))}else G.push({k:1,q:[box([0,-13,z],[38,8,4],2,'pd')]});
  G.push({k:1,q:[box([-1,-27.4,z+s],[50,1.7,10],1.2,P),cap([49,-27,z-6],[57,-20,z-6],2,1.6,P),cap([49,-27,z+6],[57,-20,z+6],2,1.6,P)]});G.push(bolts([0,1,2,3,4,5,6].map(i=>[-42+i*14,-26.6,z+s*11.4])))}
 G.push({k:4,q:[box([-2,-27,0],[42,10,17],6,P),ell([34,-26,0],[17,11,17],P),box([-26,-37,0],[17,5,15],3,P)]});
 G.push({k:1,q:[box([-22,-41.6,0],[13,1.2,11],.6,'pd'),...[0,1,2,3,4].map(i=>box([-32+i*5,-43,0],[.9,.8,9],.3,'iron'))]});
 /* lưỡi ủi có răng */
 G.push({k:.8,q:[box([57,-12,0],[2.4,9.5,29],1.6,'cr',turn(.24)),box([54,-13,0],[5,3,20],1,'pd')]});G.push({k:.2,q:[-24,-14,-4,6,16,26].map(z=>cap([58,-5,z],[65,1,z],3,.5,'iron'))});
 /* tháp pháo */
 const c=Math.cos(a),s=Math.sin(a),A=(l,n,z=0)=>[12+c*l-s*n,-50+s*l+c*n,z],B=turn(a);
 TG.push({k:.8,q:[tor([4,-38.5,0],20,2.6,'pd',XZ)]},{k:4,q:[ell([3,-47,0],[23,13.5,18],P),box([-12,-47,0],[13,9,14],5,P),ell([18,-49,0],[9,9,10],P)]});
 TG.push({k:.8,q:[box(A(9,0),[5,6.6,8],2,'pd',B),cap(A(10,0),A(30,0),5.2,4.6,P),cap(A(28,0),A(52,0),3.6,3.3,'pd'),cap(A(50,0),A(59,0),5,5,'iron')]});TG.push({k:.2,q:[...[0,1,2,3,4].map(i=>tor(A(31+i*4,0),3.4,1.15,i%2?'pr':'cr',[B[1],[0,0,1],B[0]])),tor(A(54,0),4.8,1,'pd',[B[1],[0,0,1],B[0]])]});TG.push({k:.2,q:[ell(A(60,0),[1,3.3,3.3],'hole',B)]});
 TG.push({k:.7,q:[tor([-3,-60,0],8,1.9,'pd',XZ),cap([-12,-61,0],[-15,-73,0],1.6,8,'pd')]});
 /* súng máy, đèn, ngôi sao, bó quà, ống xả */
 TG.push({k:.6,q:[ell([10,-46,17],[5,5,4],'pd'),cap([12,-46,20],[27,-44,21],1.8,1.4,'gun'),cap([25,-44,21],[29,-43.6,21],2.2,2.2,'gun')]});
 G.push({k:.5,q:[cap([44,-34,10],[49,-34,10],4,4.6,'pd'),cap([44,-34,-8],[49,-34,-8],4,4.6,'pd')]},{k:0,q:[ell([52.4,-34,10],[1.8,3.6,3.6],'lamp'),ell([52.4,-34,-8],[1.8,3.6,3.6],'lamp')]});
 const st=[];for(let i=0;i<5;i++){const t=-1.571+i*1.257;st.push(cap([-7,-48,16],[-7+Math.cos(t)*7,-48+Math.sin(t)*7,15],2.6,.6,'cr'))}TG.push({k:.5,q:st});
 G.push({k:2,q:[ell([-37,-46,2],[12,12,13],'red'),ell([-40,-58,2],[5,5,5],'red')]},{k:.3,q:[tor([-39.4,-54.6,2],5,1.3,'brass',XZ),...chain(bez([-26,-40,12],[-34,-50,18],[-44,-48,16],[-48,-38,8],6),1,1,'wood')]});
 for(const z of [13,7])G.push({k:.5,q:[cap([-44,-34,z],[-53,-38,z],2.6,2.6,'rust'),cap([-53,-38,z],[-56,-50,z],2.9,3.4,'rust')]});
 G.push({k:2,q:[ell([22,-37.5,4],[12,2,11],'snow'),ell([-10,-29.6,24],[15,1.8,6],'snow'),ell([28,-29.4,24],[11,1.6,6],'snow'),ell([2,-38,-14],[9,1.8,5],'snow')]});
 /* sừng tuần lộc trên tháp */
 for(const s of [1,-1])TG.push({k:.6,q:[...chain([[-2,-56,s*13],[-6,-68,s*19],[-13,-77,s*21],[-11,-89,s*22]],3,1,'antler'),cap([-6,-68,s*19],[5,-77,s*21],2.2,.7,'antler'),cap([-13,-77,s*21],[-24,-82,s*22],2,.7,'antler'),cap([-12,-82,s*22],[-3,-88,s*22],1.7,.6,'antler')]});
 return bakeX(o.part=='hull'?G:o.part=='turret'?TG:[...G,...TG],184,146,84,132,o)};
/* jeep bọc thép có xích chống trượt */
const jeep=(o={})=>{const G=[],P=o.paint||'pg';
 for(const z of [-17,17])for(const x of [-31,33]){if(z<0){G.push({k:1,q:[ell([x,-13,z],[13,13,6],'rub')]});continue}G.push(...wheel(x,-13,z,13,6.4,'pd'));const t=[];for(let i=0;i<18;i++){const a=i*.349+(o.roll||0);t.push(box([x+Math.cos(a)*12.8,-13+Math.sin(a)*12.8,z],[1.5,2,5.6],.5,'rub',turn(a)))}G.push({k:.2,q:t},{k:.1,q:[0,1,2,3,4,5].map(i=>tor([x+Math.cos(i*1.047)*10.4,-13+Math.sin(i*1.047)*10.4,z+6],2,.7,'iron'))})}
 G.push({k:3,q:[box([-4,-25,0],[43,6.5,16],3,P),box([26,-32,0],[17,6,15],4,P),box([-33,-32,0],[13,6.5,16],3,P)]});G.push({k:1.4,q:[33,-31].map(x=>tor([x,-14,15],16,2.5,P))});
 G.push({k:.5,q:[box([44,-29,0],[1.6,8,13],.8,'pd'),...[-9,-5,-1,3,7].map(z=>box([45.6,-30,z],[1,6,.9],.3,'iron')),box([47,-20,0],[2.4,2.6,18],1,'iron')]});
 G.push({k:.5,q:[...chain(bez([49,-20,12],[56,-22,13],[58,-33,14],[53,-42,15],6),2,1,'antler'),cap([56,-30,13],[62,-37,14],1.5,.5,'antler'),...chain(bez([49,-20,-10],[56,-22,-11],[58,-33,-12],[53,-42,-13],6),2,1,'antler')]});
 G.push({k:.4,q:[cap([44,-34,11],[47,-34,11],3.6,4,'pd')]},{k:0,q:[ell([49.6,-34,11],[1.7,3.2,3.2],'lamp')]});
 G.push({k:.5,q:[box([8,-43,0],[1.2,8,15],.6,'pd',turn(-.28))]},{k:.1,q:[box([8.6,-43,.6],[1.3,6,13],.4,'glass',turn(-.28))]});
 G.push({k:.7,q:[...chain(bez([-20,-32,15],[-20,-58,15],[-22,-60,12],[-22,-60,0],8),1.7,1.7,'pd'),...chain(bez([-22,-60,0],[-22,-60,-12],[-20,-58,-15],[-20,-32,-15],8),1.7,1.7,'pd'),cap([-21,-55,14],[-42,-37,14],1.5,1.5,'pd')]});
 G.push({k:.6,q:[tor([-47,-29,2],8.5,3.4,'rub',YZ),box([-28,-40,11],[7,3.6,4],1,'tan'),box([-38,-41,2],[5,4.6,6],1,'wood')]});
 G.push({k:.4,q:[box([-6,-27,16.6],[11,6,1],.8,P),box([-1,-29,17.8],[2.4,.7,.7],.3,'iron')]},bolts([[-15,-31,17.6],[4,-31,17.6],[-15,-23,17.6],[4,-23,17.6],[20,-33,15.4],[34,-33,15.4]]));
 const st=[];for(let i=0;i<5;i++){const t=-1.571+i*1.257;st.push(cap([26,-31,14.6],[26+Math.cos(t)*4.6,-31+Math.sin(t)*4.6,14.4],1.7,.4,'cr'))}G.push({k:.3,q:st},{k:1.5,q:[ell([25,-38.6,0],[13,1.7,11],'snow'),ell([-33,-29.6,15],[9,1.4,4],'snow')]});
 return bakeX(G,160,106,78,90,o)};
/* trực thăng; evil: bản trùm có răng, sừng */
const heli=(o={})=>{const G=[],P=o.paint||'pb',e=o.evil;
 G.push({k:7,q:[ell([4,0,0],[33,16,15],P),ell([28,5,0],[17,10,11],P),box([-12,-4,0],[16,12,12],5,P),cap([-22,-6,0],[-86,-15,0],8.5,3.4,P)]});
 G.push({k:.6,q:[ell([27,-6,0],[15,9.5,9.6],'glass'),ell([9,-13,0],[13,8.5,9],'glass')]},{k:.4,q:[tor([27,-6,0],12.4,1,P,[[0,1,0],[0,0,1],[1,0,0]]),tor([9,-13,0],10.4,1.1,P,[[0,1,0],[0,0,1],[1,0,0]]),...chain(bez([41,-1,5],[30,-10,9.4],[18,-12,10],[-2,-14,9],8),1,1,P)]});
 for(const z of [9,-9])G.push({k:1.4,q:[cap([-22,-16,z],[4,-17,z],6,5,'pd'),cap([-22,-16,z],[-28,-15,z],4.6,5,'iron')]});
 G.push({k:.8,q:[cap([-6,-18,0],[-6,-30,0],4.4,2.4,'iron'),ell([-6,-29,0],[7,2.4,7],'pd')]});
 G.push({k:.9,q:[box([-88,-23,0],[4,12,1.6],1,P,turn(-.4)),box([-80,-13,0],[5,1.2,13],.8,P)]},{k:.3,q:[tor([-90,-22,4],9.5,.8,'iron'),ell([-90,-22,4],[2,2,2],'brass'),box([-90,-22,4.4],[8.6,1,.6],.3,'iron',turn(o.sp||.7))]});
 G.push({k:.7,q:[box([-4,6,16],[7,1.5,12],1,P),box([-4,6,-16],[7,1.5,12],1,P)]});for(const z of [23,-22]){G.push({k:.5,q:[cap([-16,10,z],[7,10,z],6,6,'pd'),tor([7,10,z],5.4,1.1,e?'pr':'cr',YZ)]},{k:0,q:[0,1,2,3,4,5].map(i=>ell([12.4,10+Math.cos(i*1.05)*3.3,z+Math.sin(i*1.05)*3.3],[1,1.3,1.3],'hole'))},{k:.3,q:[cap([-14,2,z-8],[10,2,z-8],2,2,'cr'),cap([10,2,z-8],[15,2,z-8],2,.4,'pr')]})}
 G.push({k:.5,q:[ell([31,14,2],[5,5,5],'pd'),...[-1.6,0,1.6].map(z=>cap([34,15,3+z],[53,17,3+z],1.1,1.1,'gun')),tor([50,16.8,3],2.4,1,'iron',YZ)]});
 for(const z of [11,-11])G.push({k:.6,q:[...chain(bez([-30,27,z],[-10,28,z],[20,28,z],[32,22,z],8),1.6,1.6,'iron'),cap([-14,12,z*.8],[-16,27,z],1.4,1.4,'iron'),cap([14,12,z*.8],[16,27,z],1.4,1.4,'iron')]});
 G.push({k:.2,q:[ell([40,9,8],[2.2,2.2,2.2],'lamp')]},bolts([0,1,2,3,4,5].map(i=>[-60+i*7,-11+i*.6,7.6-i*-.1])));
 if(e){const t=[];for(let i=0;i<7;i++){t.push(cap([42-i*3.6,8,8.6+Math.min(5,i*1.2)],[43-i*3.6,15,8.4+Math.min(5,i*1.2)],2.2,.3,'tooth'))}G.push({k:.3,q:t},{k:0,q:[ell([36,1.5,9.6],[4,2,2],'lens',turn(.35))]});for(const s of [1,-1])G.push({k:1,q:chain(bez([16,-18,s*8],[18,-36,s*14],[2,-46,s*18],[-14,-44,s*20],10),4.4,.6,'horn')})}
 else{const st=[];for(let i=0;i<5;i++){const t=-1.571+i*1.257;st.push(cap([-10,-1,14.6],[-10+Math.cos(t)*6,-1+Math.sin(t)*6,14],2.2,.5,'cr'))}G.push({k:.3,q:st},{k:.4,q:[0,1,2].map(i=>tor([-46-i*9,-9.6-i*1.3,0],7-i*.8,1.3,i%2?'pr':'cr',YZ))})}
 const b=bakeX(G,226,132,130,64,{yaw:-.34,pit:.14,...o});return b};
/* cánh quạt quay: vệt mờ, vẽ đè sau */
const rotor=(b,x,y,L,ph=0)=>{for(let i=-L;i<=L;i++){const u=Math.abs(i)/L,h=Math.max(1,3.4*(1-u*.4));for(let j=-h;j<=h;j++){const k=(.22+.3*Math.max(0,Math.cos((i/L)*7+ph)))*(1-Math.abs(j)/h*.6);const c=b.get(x+i,y+j+i*.03);if(c)b.set(x+i,y+j+i*.03,mix(c,hx('#d8ecff'),k))}}for(const [d,o] of [[1,.1],[-1,-.06]])for(let i=4;i<L;i++){const y0=y+i*o*d*.4;b.set(x+i*d,y0,hx('#20283c'));b.set(x+i*d,y0-1,hx('#8fa4bc'))}};
/* kho ảnh đã nặn, để chạy song song */
const kho=(n,f)=>{const p=process.env.KHO+'/'+n+'.bin';if(fs.existsSync(p)){const r=fs.readFileSync(p),m=JSON.parse(r.subarray(4,4+r.readUInt32LE(0))),b=new Buf(m.w,m.h);b.d=new Uint32Array(r.buffer.slice(r.byteOffset+4+r.readUInt32LE(0),r.byteOffset+r.length));return Object.assign(b,m)}const b=f(),{d,...m}=b,j=Buffer.from(JSON.stringify(m)),l=Buffer.alloc(4);l.writeUInt32LE(j.length);fs.writeFileSync(p,Buffer.concat([l,j,Buffer.from(d.buffer)]));return b};
