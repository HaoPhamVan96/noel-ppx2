/* Máy vẽ pixel: dựng nhân vật từ các khối tròn có ánh sáng, rồi ép về bảng màu ít bậc + viền tối, giống cách làm sprite 16-bit.
   Không dùng canvas nên chạy được cả trong trình duyệt lẫn node. */
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
const hx=h=>{const v=parseInt(h.slice(1),16);return(0xff000000|(v&255)<<16|(v>>8&255)<<8|v>>16)>>>0};
const ramp=(...a)=>a.map(hx);
const RP={
 skin:ramp('#3a1220','#7c2c2b','#b9573a','#df8a56','#f8bf86','#ffe9c0'),
 fur:ramp('#2a1016','#552720','#87452a','#b46a38','#dd9a55','#f8cd8c'),
 fur2:ramp('#4a2420','#8a5236','#c08a58','#e6bd88','#fbe3b8','#fff6df'),
 red:ramp('#30071d','#6d0f26','#a81c2c','#dc3a34','#ff6d4c','#ffb27e'),
 blue:ramp('#0c1030','#1b2858','#2c4a8c','#3f78bf','#66b0e6','#b6ecff'),
 white:ramp('#3a4270','#6f7fae','#a3b6d6','#d2e2f0','#f4fbff','#ffffff'),
 gun:ramp('#0d0d1a','#23263a','#40465e','#6c768e','#a7b4c6','#ebf6ff'),
 boot:ramp('#0b0813','#1f1726','#3a2b3a','#5e4852','#8f7672','#cbb7a0'),
 gold:ramp('#3c1a0c','#7d3f12','#c2791c','#f2b632','#ffe371','#fffbd0'),
 green:ramp('#041c1a','#0b3f33','#157045','#35a84c','#86dc56','#e0ff9e'),
 purp:ramp('#120a26','#2a1746','#4a2a6e','#74469c','#a874c8','#e2b8f2'),
 eye:ramp('#5a1200','#b02e00','#f07000','#ffb800','#fff070','#ffffff'),
 flesh:ramp('#2a0520','#5e0f38','#9c2550','#d64d6a','#ff8a8c','#ffd0c0'),
 steel:ramp('#0d1026','#1d2645','#334268','#53688e','#8098b8','#c4dbe8'),
 rust:ramp('#1c0c16','#43202a','#74383a','#a85c40','#d68d50','#f6c67a'),
 rock:ramp('#150f2a','#2a2144','#44365c','#665070','#8f7284','#c09d9c'),
 snow:ramp('#33407a','#5b74b4','#8fb0dc','#c3def2','#eef9ff','#ffffff'),
 pine:ramp('#051420','#0a2a32','#114640','#1d6a4c','#3c9455','#86c468'),
 pineF:ramp('#141a40','#1c2b55','#274269','#38607c','#5a878f','#96b4a8'),
 wood:ramp('#1c0d18','#40201f','#6c3a28','#9a5c36','#c8874c','#ecb978'),
 fire:ramp('#2b0b1e','#6e1423','#c8321e','#ff7a1c','#ffc93c','#fff7c0')};
const INK=hx('#0e0818');
/* nhiễu */
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y,px=0)=>{const xi=Math.floor(x),yi=Math.floor(y),f=x-xi,g=y-yi,u=f*f*(3-2*f),v=g*g*(3-2*g),m=a=>px?((a%px)+px)%px:a,a=hash(m(xi),yi),b=hash(m(xi+1),yi),c=hash(m(xi),yi+1),d=hash(m(xi+1),yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,o=4,px=0)=>{let s=0,a=.5,n=0;for(let i=0;i<o;i++){s+=noise(x,y,px)*a;n+=a;a*=.5;x*=2;y*=2;px*=2}return s/n};
let dit=.8;
class Buf{constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
 set(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
 get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
 rs(x,y,r,v){x|=0;y|=0;const n=r.length;this.set(x,y,r[Math.max(0,Math.min(n-1,Math.floor(v*n+BAY[(y&3)*4+(x&3)]*dit)))])}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c)}
 line(x0,y0,x1,y1,c){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)this.set(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),c)}
 put(b,x,y,flip,mod){x=Math.round(x);y=Math.round(y);for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++){const c=b.d[j*b.w+(flip?b.w-1-i:i)];if(c)this.set(x+i,y+j,mod?mod(c,x+i,y+j):c)}}
 add(x,y,r,g,b){x|=0;y|=0;if(x<0||y<0||x>=this.w||y>=this.h)return;const k=y*this.w+x,c=this.d[k];this.d[k]=(0xff000000|Math.min(255,(c>>16&255)+b)<<16|Math.min(255,(c>>8&255)+g)<<8|Math.min(255,(c&255)+r))>>>0}
 glow(x,y,R,r,g,b,p=2){for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j)/R;if(d<1){const k=Math.floor(Math.pow(1-d,p)*8+BAY[((y+j)&3)*4+((x+i)&3)])/8;if(k>0)this.add(x+i,y+j,r*k,g*k,b*k)}}}}
/* ---- nung sprite ---- khối: {a,b,r,s,c,z} thanh bo tròn | {x,y,rx,ry,o,c,z} bầu dục | {p,c,z,v} đa giác | {dot:[x,y],k} điểm */
const LX=.42,LY=-.66,LZ=.62;
const bake=(w,h,ox,oy,parts,op={})=>{const od=dit;dit=op.dit??.32;const b=new Buf(w,h),Z=new Float32Array(w*h).fill(-1e9),I=new Int16Array(w*h).fill(-1),lit=(nx,ny,nz)=>{const s=nx*LX+ny*LY+nz*LZ;return Math.pow(Math.max(0,s*.56+.44),1.75)};
 parts.forEach((q,id)=>{const n=q.c?.length,z0=q.z||0,put=(x,y,z,v)=>{const k=y*w+x;if(z<=Z[k])return;Z[k]=z;I[k]=id;const l=v+(q.g&&v>.78?.16:0);b.rs(x,y,q.c,.12+l*.92+(q.l||0))};
  if(q.dot){const x=Math.round(q.dot[0]+ox),y=Math.round(q.dot[1]+oy),k=y*w+x;if(x>=0&&y>=0&&x<w&&y<h&&z0>Z[k]-50){b.set(x,y,q.k);Z[k]=z0+50;I[k]=id}return}
  if(q.a){const [x1,y1]=q.a,[x2,y2]=q.b,r=q.r,s=q.s??r,R=Math.max(r,s)+1,dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1e-6;
   for(let y=Math.max(0,Math.floor(Math.min(y1,y2)-R+oy));y<=Math.min(h-1,Math.ceil(Math.max(y1,y2)+R+oy));y++)for(let x=Math.max(0,Math.floor(Math.min(x1,x2)-R+ox));x<=Math.min(w-1,Math.ceil(Math.max(x1,x2)+R+ox));x++){const X=x-ox,Y=y-oy,t=Math.max(0,Math.min(1,((X-x1)*dx+(Y-y1)*dy)/L)),e=X-x1-dx*t,f=Y-y1-dy*t,m=r+(s-r)*t,d=Math.hypot(e,f);if(d<=m){const nx=e/m,ny=f/m,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));put(x,y,z0+nz*.5,lit(nx,ny,nz))}}}
  else if(q.p){const P=q.p,xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys);for(let y=Math.max(0,Math.floor(y0+oy));y<=Math.min(h-1,Math.ceil(y1+oy));y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)+ox));x<=Math.min(w-1,Math.ceil(Math.max(...xs)+ox));x++){const X=x-ox,Y=y-oy;let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,e]=P[i],[f,g]=P[j];if(e>Y!=g>Y&&X<(f-a)*(Y-e)/(g-e)+a)c=!c}if(c)put(x,y,z0,(q.v??.6)-((Y-y0)/(y1-y0||1)-.5)*(q.d??.35))}}
  else{const c=Math.cos(q.o||0),s=Math.sin(q.o||0),R=Math.max(q.rx,q.ry)+1;for(let y=Math.max(0,Math.floor(q.y-R+oy));y<=Math.min(h-1,Math.ceil(q.y+R+oy));y++)for(let x=Math.max(0,Math.floor(q.x-R+ox));x<=Math.min(w-1,Math.ceil(q.x+R+ox));x++){const X=x-ox-q.x,Y=y-oy-q.y,u=(X*c+Y*s)/q.rx,v=(-X*s+Y*c)/q.ry,d=u*u+v*v;if(d<=1){let nz=Math.sqrt(1-d);let nx=u*c-v*s,ny=u*s+v*c;if(q.t){const k=q.t*(fbm((x+q.x*7)*.23,(y+id*9)*.23,3)-.5);nx+=k;ny+=k}put(x,y,z0+nz*.5,lit(nx,ny,nz)-(q.st&&Math.abs(Math.sin((u*q.st+(q.sp||0))*3.14))<.16?.3:0))}}}});
 /* nét tách khối: chỗ khối sau nằm cạnh khối trước thì tối đi */
 const src=b.d.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,i=I[k];if(i<0||parts[i].dot||parts[i].nl)continue;for(const [e,f] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+e,Y=y+f;if(X<0||Y<0||X>=w||Y>=h)continue;const j=I[Y*w+X];if(j>=0&&j!=i&&!parts[j].dot&&!parts[j].nl&&parts[j].z-parts[i].z>.45){src[k]=parts[i].c[0];break}}}b.d=src;
 if(op.line!==0){const s=b.d.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!b.d[y*w+x]&&(b.get(x+1,y)||b.get(x-1,y)||b.get(x,y+1)||b.get(x,y-1)))s[y*w+x]=INK;b.d=s}
 dit=od;b.ox=ox;b.oy=oy;return b};
const ik=(ax,ay,bx,by,l1,l2,bend)=>{let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-6;const m=l1+l2-.05;if(d>m){dx*=m/d;dy*=m/d;d=m}if(d<Math.abs(l1-l2)+.1)d=Math.abs(l1-l2)+.1;const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),t=Math.atan2(dy,dx)+a*bend;return[[ax+Math.cos(t)*l1,ay+Math.sin(t)*l1],[ax+dx,ay+dy]]};
/* ---- lính: khung xương chung cho ông già Noel, tuần lộc, bọ lính ---- */
const HERO={
 santa:{skin:RP.skin,pants:RP.red,glove:RP.boot,boot:RP.boot,cuff:RP.white,belt:RP.gold,bulk:1,head:(H,d)=>[
   {x:H[0]+.5,y:H[1],rx:5.4,ry:6,c:RP.skin,z:5},{x:H[0]+5.3,y:H[1]+1,rx:1.7,ry:1.5,c:RP.skin,z:5.9,l:.1},
   {x:H[0]+1,y:H[1]+6.4,rx:5.4,ry:4,c:RP.white,z:5.4,l:-.06},{a:[H[0]-3.6,H[1]+2],b:[H[0]-2.4,H[1]+6],r:1.8,s:2.4,c:RP.white,z:5.45,l:-.1},{a:[H[0]+1.6,H[1]+8],b:[H[0]+3.4,H[1]+12],r:3,s:.8,c:RP.white,z:5.5,l:-.06},{a:[H[0]+2.6,H[1]+3.9],b:[H[0]+6.4,H[1]+4.6],r:1.3,s:.8,c:RP.white,z:6.4,l:.12},
   {x:H[0]-1.6,y:H[1]+1,rx:1.4,ry:1.9,c:RP.skin,z:5.8},
   {a:[H[0]-4.6,H[1]-4.6],b:[H[0]+5.6,H[1]-4],r:2.2,c:RP.white,z:6.6},{a:[H[0],H[1]-8],b:[H[0]-7-d*2,H[1]-9.5+d*2],r:5,s:2.7,c:RP.red,z:6},{a:[H[0]-7-d*2,H[1]-9.5+d*2],b:[H[0]-11.5-d*2,H[1]-5+d*3],r:2.7,s:1.6,c:RP.red,z:5.9},{x:H[0]-12.2-d*2,y:H[1]-3+d*3,rx:2.7,ry:2.7,c:RP.white,z:6.7},
   ...[[1,-1],[2,-1],[3,-1],[4,-1],[5,-1],[2,0],[3,0],[4,0],[5,0],[0,-1],[-1,-1]].map(([i,j])=>({dot:[H[0]+i,H[1]+j],k:INK,z:8})),{dot:[H[0]+4,H[1]-1],k:RP.blue[5],z:9},{dot:[H[0]+2,H[1]-1],k:RP.blue[3],z:9}]},
 deer:{skin:RP.fur,pants:RP.blue,glove:RP.boot,boot:RP.boot,cuff:RP.steel,belt:RP.steel,bulk:1,head:(H,d)=>[
   {x:H[0]-.5,y:H[1]-1,rx:5.6,ry:6.2,c:RP.fur,z:5},{a:[H[0]+2,H[1]+1.5],b:[H[0]+8,H[1]+3],r:4,s:3,c:RP.fur2,z:5.6},{x:H[0]+11,y:H[1]+1,rx:2.5,ry:2.3,c:RP.red,z:6.8,l:.22,g:1},{a:[H[0]+6,H[1]+5],b:[H[0]+9.5,H[1]+4.8],r:.6,c:RP.boot,z:6.3},
   {a:[H[0]-4,H[1]-3],b:[H[0]-9.5,H[1]-4.6],r:2.1,s:1,c:RP.fur,z:4.6},
   {a:[H[0]-5,H[1]-3.6],b:[H[0]+4.2,H[1]-3.2],r:1.9,c:RP.green,z:6.4},{a:[H[0]-5,H[1]-3],b:[H[0]-11-d,H[1]+d*2],r:1.6,s:1.2,c:RP.green,z:6.2},{a:[H[0]-5,H[1]-2],b:[H[0]-10-d*2,H[1]+4+d],r:1.4,s:1,c:RP.green,z:6.1},
   ...[[-1,0,4.4],[2.6,.5,6.2]].flatMap(([o,l,z])=>[{a:[H[0]+o,H[1]-6],b:[H[0]+o-3,H[1]-12],r:1.3,s:1.1,c:RP.fur2,z,l:-l*.1},{a:[H[0]+o-3,H[1]-12],b:[H[0]+o-1,H[1]-18],r:1.1,s:.8,c:RP.fur2,z},{a:[H[0]+o-3,H[1]-12],b:[H[0]+o-7.5,H[1]-14.5],r:1,s:.7,c:RP.fur2,z},{a:[H[0]+o-2.2,H[1]-10],b:[H[0]+o+2.4,H[1]-13],r:.9,s:.7,c:RP.fur2,z}]),
   {dot:[H[0]+3,H[1]-.8],k:RP.white[5],z:8},{dot:[H[0]+4,H[1]-.8],k:INK,z:8},{dot:[H[0]+3,H[1]+.2],k:RP.white[4],z:8},{dot:[H[0]+4,H[1]+.2],k:INK,z:8},{dot:[H[0]+2,H[1]-1.8],k:INK,z:8},{dot:[H[0]+3,H[1]-1.8],k:INK,z:8},{dot:[H[0]+4,H[1]-1.3],k:INK,z:8}]},
 bug:{skin:RP.purp,pants:RP.steel,glove:RP.green,boot:RP.boot,cuff:RP.green,belt:RP.rust,bulk:.78,armor:RP.green,head:(H,d)=>[
   {x:H[0]-1,y:H[1]-1,rx:6.4,ry:6.6,c:RP.green,z:5,g:1},{a:[H[0]-3.5,H[1]-7],b:[H[0]+4,H[1]-2.5],r:.8,c:RP.green,z:5.2,l:-.45},{x:H[0]+3.4,y:H[1]-.2,rx:3.3,ry:3.9,c:RP.eye,z:6.2,g:1,l:.08},{x:H[0]+3.2,y:H[1]+4.8,rx:3,ry:2.2,c:RP.purp,z:5.6},{a:[H[0]+4,H[1]+5],b:[H[0]+8,H[1]+6.8],r:1.4,s:.8,c:RP.gold,z:6.4},{a:[H[0]+3,H[1]+6.4],b:[H[0]+6,H[1]+8.6],r:1.2,s:.7,c:RP.gold,z:6.3},
   {a:[H[0]+1,H[1]-6.6],b:[H[0]+4-d,H[1]-13],r:.8,s:.6,c:RP.purp,z:4.8},{a:[H[0]+4-d,H[1]-13],b:[H[0]+8-d,H[1]-14.5],r:.7,s:1,c:RP.gold,z:4.8},{a:[H[0]-2,H[1]-6.6],b:[H[0]-1-d,H[1]-13.5],r:.8,s:.6,c:RP.purp,z:4.7},{a:[H[0]-1-d,H[1]-13.5],b:[H[0]+3-d,H[1]-16],r:.7,s:1,c:RP.gold,z:4.7}]}};
/* p: {hip, lean, feet:[xa,gần], aim, rec, d (vải bay), toe:[góc,góc], curl} */
const soldier=(k,p)=>{const K=HERO[k],B=K.bulk,[hx0,hy]=p.hip||[0,-21],ln=p.lean||0,sx=Math.sin(ln),cx=Math.cos(ln),up=(l,s=0)=>[hx0+sx*l+cx*s,hy-cx*l+sx*s],N=up(16),H=p.head||up(23.5,1.5),A=p.aim||0,dx=Math.cos(A),dy=Math.sin(A),rc=p.rec||0,G=[N[0]+1+Math.max(0,-dy)**2*6.5+dx*(5-rc),N[1]+4.5+dy*(3-rc)],at=(l,s=0)=>[G[0]+dx*l-dy*s,G[1]+dy*l+dx*s],q=[],[fA,fB]=p.feet||[[7,0],[-7,0]],toe=p.toe||[0,0];
 const leg=(f,t,z,l,o)=>{const h=[hx0+o,hy+1],[kn,an]=ik(h[0],h[1],f[0],f[1]-3,10.5,10,-1);q.push({a:h,b:kn,r:4.6*B,s:3.5*B,c:K.pants,z,l},{a:kn,b:[an[0],an[1]-1],r:3.5*B,s:2.8*B,c:K.pants,z:z+.05,l},{x:kn[0]+.6,y:kn[1],rx:2.3*B,ry:2.4*B,c:K.armor||K.pants,z:z+.5,l:l+.08,nl:1},{a:[an[0]-1.6,an[1]-3.4],b:[an[0]+1.6,an[1]-3.2],r:1.7,c:K.cuff,z:z+.7,l});const c=Math.cos(t),s=Math.sin(t);q.push({a:[an[0],an[1]-1],b:[an[0]-s*.5,an[1]+1],r:2.8,c:K.boot,z:z+.6,l},{a:[an[0]-c,an[1]+1.2-s],b:[an[0]+c*4.6,an[1]+1.4+s*4.6],r:2.2,s:1.9,c:K.boot,z:z+.65,l})};
 const arm=(sh,hd,z,l,bend)=>{const [e,w]=ik(sh[0],sh[1],hd[0],hd[1],8,7.6,bend);q.push({a:sh,b:e,r:3.8*B,s:3*B,c:K.skin,z,l},{x:(sh[0]*.55+e[0]*.45),y:(sh[1]*.55+e[1]*.45),rx:3.7*B,ry:3.2*B,c:K.skin,z:z+.12,l:l+.03,nl:1},{a:e,b:w,r:3.1*B,s:2.1*B,c:K.skin,z:z+.5,l},{a:[w[0]*.8+e[0]*.2,w[1]*.8+e[1]*.2],b:w,r:2.4,s:2.4,c:K.glove,z:z+.8,l},{x:sh[0],y:sh[1],rx:4.5*B,ry:4.3*B,c:K.armor||K.skin,z:z+.6,l:l+.05,g:K.armor?1:0})};
 leg(fA,toe[0],1,-.13,1.4);leg(fB,toe[1],3.4,0,-1.2);
 arm([N[0]+2.6,N[1]+4],at(12,-.5),1.6,-.12,1);
 /* thân */
 const M=(l,s,rx,ry,c,z,o={})=>{const u=up(l,s);q.push({x:u[0],y:u[1],rx,ry,o:ln,c,z,...o})};
 M(1,0,5.6*B,4.2,K.pants,2.9);M(6.2,.3,5.1*B,5,K.skin,2.6);M(12,0,7.6*B,6.2,K.skin,2.8);
 if(k=='bug'){M(11,-7,5.4,8.6,RP.green,2.2,{g:1,st:1});M(12,1,6,5.6,RP.green,3,{g:1});M(6,1.5,4,1.2,RP.green,3,{l:-.1});M(4,1.5,4,1.1,RP.green,3,{l:-.15})}
 else{M(12.3,3.6,4.1,3.5,K.skin==RP.fur?RP.fur2:K.skin,3.1,{l:.05});M(12.6,-2.8,3.7,3.4,K.skin,3.05);for(const [l,s] of [[7.6,3],[7.6,.2],[5,3],[5,.2]])M(l,s,1.7,1.45,K.skin==RP.fur?RP.fur2:K.skin,3.12,{l:.05})
  for(let i=0;i<=8;i++){const u=up(15.5-i*1.55,-4.6+i*1.15);q.push({x:u[0],y:u[1],rx:1.35,ry:1.5,c:i%2?RP.gold:RP.rust,z:3.6,nl:1,g:1})}}
 {const a=up(2.8,-5.2*B),b=up(2.8,5.4*B),c=up(2.8,3.4*B);q.push({a,b,r:1.6,c:RP.boot,z:3.7},{x:c[0],y:c[1],rx:2.2,ry:2,c:K.belt,z:3.9,g:1})}
 {const a=up(-1.5,-5.5);if(k!='bug')q.push({a,b:[a[0]-.4,a[1]+4],r:2.2,c:RP.boot,z:3.95})}
 q.push({a:up(15),b:up(19,.6),r:2.8,c:K.skin,z:4});
 q.push(...K.head(H,p.d||0));
 /* súng */
 q.push({a:at(-9,1),b:at(-2,.4),r:2,s:1.7,c:RP.wood,z:6.9},{a:at(-3),b:at(9),r:2.4,s:2.2,c:RP.gun,z:7,g:1},{a:at(9,-.3),b:at(20,-.3),r:1.25,c:RP.gun,z:6.95,l:.06},{a:at(18,-.3),b:at(20.5,-.3),r:1.8,c:RP.gun,z:7.05},{a:at(8,1.2),b:at(14,1),r:1.8,s:1.6,c:RP.wood,z:7.1},{a:at(4,2),b:at(5.4,7.6),r:1.6,s:1.8,c:RP.gun,z:6.85,l:.05},{a:at(0,1.5),b:at(-1.4,4.4),r:1.4,c:RP.boot,z:6.8},{a:at(-1,-2.8),b:at(6,-2.8),r:.8,c:RP.gun,z:7.1,l:.15});
 if(k=='santa')q.push({x:at(10,-.3)[0],y:at(10,-.3)[1],rx:1.7,ry:2.2,c:RP.red,z:7.2});
 arm([N[0]-3.8,N[1]+4.4],at(-.5,2.6),7.4,.03,1);
 return{q,m:at(24,-.3)}};
const run=(i,n)=>{const a=i/n*6.2832,f=o=>{const t=a+o,x=Math.cos(t)*12.5,y=-Math.max(0,Math.sin(t))*9;return[x,y]},g=o=>Math.sin(a+o)>0?.75*Math.sin(a+o):-.1;return{hip:[0,-21.5+Math.abs(Math.sin(a))*1.8],lean:.2,feet:[f(0),f(Math.PI)],toe:[g(0),g(Math.PI)],d:Math.sin(a*2)*.8}};
const sprite=(k,p,S=80)=>{const {q,m}=soldier(k,p),b=bake(S,S,S/2-4,S-12,q);b.mx=m[0];b.my=m[1];return b};
