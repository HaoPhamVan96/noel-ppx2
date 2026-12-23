/* Máy nặn: dựng khối 3D bằng hàm khoảng cách (SDF), dò tia, tính sáng + bóng + viền sáng, rồi ép về dải màu ít bậc thành sprite pixel.
   Hệ trục: x phải, y xuống, z về phía người xem. Chạy trước bằng node, game chỉ tải ảnh đã nặn xong. */
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],len:a=>Math.hypot(...a),nor:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};
/* khung toạ độ riêng của một bộ phận: f trước, u lên, s sang bên */
const frame=(o,yaw,pitch=0,roll=0,k=1)=>{let f=[Math.cos(yaw)*Math.cos(pitch),-Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch)],s=[-Math.sin(yaw),0,Math.cos(yaw)],u=V.cross(f,s);if(u[1]>0)u=V.mul(u,-1);if(roll){const c=Math.cos(roll),d=Math.sin(roll),u2=V.add(V.mul(u,c),V.mul(s,d)),s2=V.sub(V.mul(s,c),V.mul(u,d));u=u2;s=s2}const P=(a,b,c)=>[o[0]+(f[0]*a+u[0]*b+s[0]*c)*k,o[1]+(f[1]*a+u[1]*b+s[1]*c)*k,o[2]+(f[2]*a+u[2]*b+s[2]*c)*k];P.B=[f,u,s];P.k=k;P.o=o;return P};
const cap=(a,b,ra,rb,m,o={})=>({t:0,a,b,ra,rb,m,...o});
const ell=(c,r,m,B,o={})=>({t:1,c,r,m,B:B||[[1,0,0],[0,1,0],[0,0,1]],...o});
const box=(c,h,r,m,B,o={})=>({t:2,c,h,r,m,B:B||[[1,0,0],[0,1,0],[0,0,1]],...o});
const tor=(c,R,r,m,B,o={})=>({t:3,c,R,r,m,B:B||[[1,0,0],[0,1,0],[0,0,1]],...o});
const chain=(pts,r0,r1,m,o={})=>pts.slice(1).map((p,i)=>{const n=pts.length-1,f=t=>r0+(r1-r0)*Math.pow(t,o.pw||1);return cap(pts[i],p,f(i/n),f((i+1)/n),m,{...o,t0:i/n,t1:(i+1)/n})});
const bez=(a,b,c,d,n=10)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1,2].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
let HT=0;
const dist=(q,x,y,z)=>{if(q.t==0){const a=q.a,b=q.b,ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];let h=(px*ex+py*ey+pz*ez)/(ex*ex+ey*ey+ez*ez||1e-6);h=h<0?0:h>1?1:h;HT=q.t0!=null?q.t0+(q.t1-q.t0)*h:h;return Math.hypot(px-ex*h,py-ey*h,pz-ez*h)-(q.ra+(q.rb-q.ra)*h)}
 const c=q.c,B=q.B,dx=x-c[0],dy=y-c[1],dz=z-c[2],u=dx*B[0][0]+dy*B[0][1]+dz*B[0][2],v=dx*B[1][0]+dy*B[1][1]+dz*B[1][2],w=dx*B[2][0]+dy*B[2][1]+dz*B[2][2];
 if(q.t==1){const r=q.r,k0=Math.hypot(u/r[0],v/r[1],w/r[2]),k1=Math.hypot(u/r[0]/r[0],v/r[1]/r[1],w/r[2]/r[2]);HT=.5+u/r[0]/2;return k1<1e-6?-Math.min(...r):k0*(k0-1)/k1}
 if(q.t==2){const h=q.h,r=q.r,a=Math.abs(u)-h[0]+r,b=Math.abs(v)-h[1]+r,e=Math.abs(w)-h[2]+r;HT=.5+u/h[0]/2;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(e,0))+Math.min(Math.max(a,b,e),0)-r}
 HT=Math.atan2(v,u)/6.283+.5;return Math.hypot(Math.hypot(u,v)-q.R,w)-q.r};
const R3=q=>q.t==0?[[(q.a[0]+q.b[0])/2,(q.a[1]+q.b[1])/2,(q.a[2]+q.b[2])/2],V.len(V.sub(q.a,q.b))/2+Math.max(q.ra,q.rb)]:[q.c,q.t==1?Math.max(...q.r):q.t==2?V.len(q.h):q.R+q.r];
/* chất liệu: r dải màu, sp độ bóng, sh độ nhọn, b kiểu sần, e tự phát sáng */
const sculpt=(W,H,ox,oy,groups,MAT,op={})=>{const S=op.ss||3,w=W*S,h=H*S,n=w*h,Z=new Float32Array(n).fill(-1e9),NX=new Float32Array(n),NY=new Float32Array(n),NZ=new Float32Array(n),M=new Int16Array(n).fill(-1),T=new Float32Array(n),G=new Int16Array(n),PX=new Float32Array(n);
 const mats=Object.keys(MAT);groups=groups.map(g=>{const k=g.k??3;return{k,q:g.q.map(q=>({...q,mi:mats.indexOf(q.m),bs:R3(q)}))}});groups.forEach(g=>g.q.forEach(q=>{if(q.mi<0&&!q.sub)throw Error('thiếu chất liệu '+q.m)}));
 const tile=12;let hm=0,ht=0,hg=0;
 for(let ty=0;ty<H;ty+=tile)for(let tx=0;tx<W;tx+=tile){const cx=tx+tile/2-ox,cy=ty+tile/2-oy,L=[];let zt=-1e9,zb=1e9;groups.forEach((g,gi)=>{const m=[];for(const q of g.q){const [c,r]=q.bs;if(Math.hypot(c[0]-cx,c[1]-cy)<r+tile*.72+g.k+2){m.push(q);if(!q.sub){zt=Math.max(zt,c[2]+r);zb=Math.min(zb,c[2]-r)}}}if(m.some(q=>!q.sub))L.push([m,g.k,gi])});if(!L.length)continue;
  const map=(x,y,z)=>{let D=1e9;for(const [m,k,gi] of L){let d=1e9,mi=0,tt=0;for(const q of m){const e=dist(q,x,y,z),t=HT;if(q.sub){const K=q.k??2,f=Math.max(0,1-Math.abs(d+e)/K);const nd=Math.max(d,-e)+f*f*K*.25;if(-e>d-.6&&q.mi>=0){mi=q.mi;tt=t}d=nd;continue}const K=q.k??k;if(e<d){mi=q.mi;tt=t}if(K>0){const f=Math.max(0,1-Math.abs(d-e)/K);d=Math.min(d,e)-f*f*K*.25}else d=Math.min(d,e)}if(d<D){D=d;hm=mi;ht=tt;hg=gi}}return D};
  for(let j=ty*S;j<Math.min(H,ty+tile)*S;j++)for(let i=tx*S;i<Math.min(W,tx+tile)*S;i++){const x=(i+.5)/S-ox,y=(j+.5)/S-oy;let z=zt+3,d=0,hit=false;for(let s=0;s<90&&z>zb-3;s++){d=map(x,y,z);if(d<.06){hit=true;break}z-=Math.max(.08,d*.82)}if(!hit)continue;const k=j*w+i;Z[k]=z;M[k]=hm;T[k]=ht;G[k]=hg;const e=.22,a=map(x+e,y,z)-map(x-e,y,z),b=map(x,y+e,z)-map(x,y-e,z),c=map(x,y,z+e)-map(x,y,z-e),l=Math.hypot(a,b,c)||1;NX[k]=a/l;NY[k]=b/l;NZ[k]=c/l}}
 /* tô sáng */
 const L=V.nor(op.light||[-.45,-.72,.56]),RL=V.nor(op.rimDir||[.8,-.25,-.35]),Hv=V.nor([L[0],L[1],L[2]+1]),val=new Float32Array(n),rim=new Float32Array(n);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;if(M[k]<0)continue;const m=MAT[mats[M[k]]],x=(i+.5)/S-ox,y=(j+.5)/S-oy,z=Z[k];let nx=NX[k],ny=NY[k],nz=NZ[k],add=0;
  if(m.b){const [bx,by,bv]=m.b(x,y,z,T[k],nx,ny);nx+=bx;ny+=by;add=bv||0;const l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l}
  let sh=1;const st=op.sst||1;for(let s=2;s<46;s++){const a=s*st,X=Math.round(i+L[0]*a*S),Y=Math.round(j+L[1]*a*S);if(X<0||Y<0||X>=w||Y>=h)break;const zz=Z[Y*w+X],r=z+L[2]*a;if(zz>r+.7&&zz<r+(op.th||26)){sh=Math.min(sh,(op.shd??.12)+s/90);break}}
  let ao=0,c=0;for(const [R,q] of [[2,1],[5,1],[11,1]])for(let a=0;a<8;a++){const X=Math.round(i+Math.cos(a*.785+R)*R*S),Y=Math.round(j+Math.sin(a*.785+R)*R*S);c++;if(X<0||Y<0||X>=w||Y>=h)continue;const dz=Z[Y*w+X]-z-Math.max(0,-(NX[k]*(X-i)+NY[k]*(Y-j))/S/Math.max(.25,NZ[k]))*.5;if(dz>.4&&dz<R*5)ao+=Math.min(1,dz/R)}ao=1-Math.min(1,ao/c*(op.aok??1.5));
  const df=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2])*sh,am=(.32-.2*ny+.12*nz)*ao,sp=Math.pow(Math.max(0,nx*Hv[0]+ny*Hv[1]+nz*Hv[2]),m.sh||18)*(m.sp||0)*sh;
  val[k]=m.e?m.e+.35*nz+add:(df*.86+am*.52)*(.55+.45*ao)+sp+add*(.4+.6*sh)+(m.l||0);rim[k]=Math.pow(1-Math.max(0,NZ[k]),1.6)*Math.max(0,NX[k]*RL[0]+NY[k]*RL[1]+.15)*ao*(m.rim??1)}
 /* ép về pixel */
 const b=new Buf(W,H),zz=new Float32Array(W*H).fill(-1e9),gg=new Int16Array(W*H).fill(-1),cnt=new Uint8Array(mats.length),rc=op.rim||hx('#6fc4ff'),dt=op.dit??.35;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){cnt.fill(0);let tot=0;for(let j=0;j<S;j++)for(let i=0;i<S;i++){const m=M[(y*S+j)*w+x*S+i];if(m>=0){tot++;cnt[m]+=MAT[mats[m]].w||1}}if(tot<S*S*.45)continue;let bm=0;for(let i=1;i<cnt.length;i++)if(cnt[i]>cnt[bm])bm=i;let v=0,r=0,c=0,z=0,g=0;for(let j=0;j<S;j++)for(let i=0;i<S;i++){const k=(y*S+j)*w+x*S+i;if(M[k]==bm){v+=val[k];r+=rim[k];z+=Z[k];g=G[k];c++}}v/=c;r/=c;const R=MAT[mats[bm]].r,N=R.length;let ix=Math.floor(Math.max(0,Math.min(.999,v))*N+BAY[(y&3)*4+(x&3)]*dt);let col=R[Math.max(0,Math.min(N-1,ix))];if(r>.16&&!MAT[mats[bm]].e)col=mix(col,rc,r>.42?.75:r>.27?.5:.25);const k=y*W+x;b.d[k]=col;zz[k]=z/c;gg[k]=g}
 const s2=b.d.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!b.d[k])continue;let f=0;for(const [e,g] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+e,Y=y+g;if(X<0||Y<0||X>=W||Y>=H)continue;const q=Y*W+X;if(b.d[q]&&gg[q]!=gg[k]&&zz[q]-zz[k]>(op.cut||1.6))f=1}if(f)s2[k]=mix(b.d[k],INK,.72)}b.d=s2;
 if(op.line!==0){const s=b.d.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!b.d[y*W+x]&&(b.get(x+1,y)||b.get(x-1,y)||b.get(x,y+1)||b.get(x,y-1)))s[y*W+x]=INK;b.d=s}
 b.ox=ox;b.oy=oy;return b};
/* sần: gân cơ, lông, vòng sừng, kim loại xước */
const n3=(x,y,z,f)=>noise(x*f+z*f*.37,y*f-z*f*.29)-.5;
const BP={flesh:(x,y,z)=>{const e=.7,f=(a,b)=>n3(a,b,z,.16)*1.5+n3(a,b,z,.45)*.8;return[(f(x+e,y)-f(x-e,y))*-.7,(f(x,y+e)-f(x,y-e))*-.7,n3(x+90,y,z,.09)*.12]},
 sinew:(x,y,z,t)=>{const s=Math.sin((x*.55+y*.9+n3(x,y,z,.12)*16)*.75);return[s*.3,-s*.18,s>.72?.1:s<-.8?-.14:0]},
 fur:(x,y,z)=>{const a=n3(x*1.5+y*.35,y*.32,z,.62),c=n3(x*2.6+y*.5,y*.45,z,.9);return[a*1.7,c*1.2,(a+c)*.42]},
 horn:(x,y,z,t)=>{const s=Math.sin(t*92+n3(x,y,z,.3)*2);return[0,s*.55,(s<-.55?-.22:.03)+n3(x*2,y*.6,z,.5)*.16]},
 bone:(x,y,z)=>{const a=n3(x,y,z,.21),c=noise(x*.19+4,y*.13-z*.06),k=Math.abs(c-.5)<.022?-.3:0;return[a*.55,n3(y,x,z,.24)*.55,k+n3(x,y,z,.5)*.16]},
 metal:(x,y,z)=>{const a=n3(x*3,y*.7,z,.5),r=noise(x*.12+9,y*.1+z*.05);return[a*.14,a*.1,(r>.66?-.16:0)+a*.13]},
 cloth:(x,y,z)=>{const s=Math.sin(y*.85+x*.4+n3(x,y,z,.18)*9);return[s*.22,s*.34,0]},
 skin:(x,y,z)=>[n3(x,y,z,.4)*.12,n3(y,x,z,.4)*.12,0]};
