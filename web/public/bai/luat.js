/* Tiến Lên Miền Nam: luật bài, tính điểm và máy chơi. Không đụng tới màn hình, chạy được cả trong node để thử.
   Lá bài là số 0..51: hạng = c>>2 (0 là 3 … 11 là A, 12 là 2), chất = c&3 (bích < chuồn < rô < cơ). */
{
const rk=c=>c>>2,TEN=['3','4','5','6','7','8','9','10','J','Q','K','A','2'],CHAT=['♠','♣','♦','♥'],ten=c=>TEN[rk(c)]+CHAT[c&3],xep=a=>[...a].sort((x,y)=>x-y);
/* nhận dạng: le, doi, sam, tu, sanh, thong (đôi thông, n = số đôi) */
const loai=a=>{const c=xep(a),n=c.length,r=c.map(rk),hi=c[n-1];if(!n||new Set(c).size!=n)return null;const mot=r.every(x=>x==r[0]);if(n==1)return{k:'le',n,hi};if(mot&&n<5)return{k:['','','doi','sam','tu'][n],n,hi};if(n>=3&&r[n-1]<12&&r.every((x,i)=>x==r[0]+i))return{k:'sanh',n,hi};if(n>=6&&n%2==0&&r[n-1]<12&&r.every((x,i)=>x==r[0]+(i>>1)))return{k:'thong',n:n/2,hi};return null};
const heo=m=>m&&rk(m.hi)==12&&(m.k=='le'||m.k=='doi'||m.k=='sam');
/* a chặt b (khác loại hoặc hàng đè hàng) */
const chat=(a,b)=>{if(!a||!b)return false;const T=a.k=='thong'?a.n:0,Q=a.k=='tu';if(!T&&!Q)return false;if(heo(b))return b.k=='le'?Q||T>=3:b.k=='doi'?Q||T>=4:T>=5;if(b.k=='tu')return Q?a.hi>b.hi:T>=4;if(b.k=='thong')return Q?b.n==3:T>b.n||T==b.n&&a.hi>b.hi;return false};
const hon=(a,b)=>!!a&&(!b||a.k==b.k&&a.n==b.n&&a.hi>b.hi||chat(a,b));
const gia=c=>{const m=loai(c);if(heo(m))return c.reduce((s,x)=>s+((x&3)>1?10:5),0);return m?.k=='tu'?15:m?.k=='thong'?m.n==3?10:20:0};
/* bốn đôi thông trở lên được chặt cả khi chưa tới lượt */
const chen=(m,last)=>m?.k=='thong'&&m.n>=4&&!!last&&chat(m,last.k);
const nhom=h=>{const g=Array.from({length:13},()=>[]);for(const c of xep(h))g[rk(c)].push(c);return g};
const trang=h=>{const g=nhom(h),d=g.filter(x=>x.length>1).length+0;if(g[12].length==4)return'Tứ quý heo';if(g.slice(0,12).every(x=>x.length))return'Sảnh rồng';for(let i=0;i+5<=12;i++)if(g.slice(i,i+5).every(x=>x.length>1))return'Năm đôi thông';if(g.reduce((s,x)=>s+(x.length>>1),0)>=6&&d)return'Sáu đôi';return''};
/* mọi nước đáng xét: chọn chất nhỏ, riêng lá đầu thử đủ chất */
const nuoc=(h,last)=>{const g=nhom(h),o=[],add=c=>{const m=loai(c);if(hon(m,last))o.push(c)};
 for(let r=0;r<13;r++){const q=g[r],n=q.length;for(const c of q)add([c]);if(n>1)for(let i=1;i<n;i++)add([q[0],q[i]]);if(n>3)add([q[2],q[3]]);if(n>2)add(q.slice(0,3));if(n>3)add(q.slice())}
 for(let i=0;i<10;i++){const s=[];for(let j=i;j<12&&g[j].length;j++){if(j-i>=2)for(const t of g[j])add([...s,t]);s.push(g[j][0])}const d=[];for(let j=i;j<12&&g[j].length>1;j++){if(j-i>=2){const q=g[j];for(let k=1;k<q.length;k++)add([...d,q[0],q[k]])}d.push(g[j][0],g[j][1])}}return o};
/* ván bài */
const chia=(r=Math.random)=>{const d=Array.from({length:52},(_,i)=>i);for(let i=51;i;i--){const j=r()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}return[0,1,2,3].map(s=>xep(d.slice(s*13,s*13+13)))};
const van=(h,truoc=null)=>{const g={h,t:0,last:null,pile:[],ps:[0,0,0,0],pl:[0,0,0,0],fin:[],cg:[],dau:truoc==null,pend:null,d:[0,0,0,0],over:0,trang:'',ev:[],n:0};g.t=truoc==null?h.findIndex(a=>a.includes(0)):truoc;
 for(let i=0;i<4;i++){const s=(g.t+i)%4,w=trang(h[s]);if(w){g.trang=w;g.over=1;g.fin=[s];for(let j=0;j<4;j++)g.d[j]=j==s?60:-20;g.ev.push(['trang',s,w]);break}}return g};
const con=(g,s)=>g.h[s].length>0&&!g.cg.includes(s);
const chot=g=>{const p=g.pend;if(p){g.d[p.a]-=p.x;g.d[p.b]+=p.x;g.ev.push(['tra',p.a,p.b,p.x]);g.pend=null}};
const ke=g=>{const L=g.last;for(let i=1;i<4;i++){const s=(L.s+i)%4;if(con(g,s)&&!g.ps[s]){g.t=s;return}}chot(g);g.last=null;g.pile=[];g.ps=[0,0,0,0];let s=L.s;while(!con(g,s))s=(s+1)%4;g.t=s;g.ev.push(['vong',s])};
const ketThuc=g=>{chot(g);g.over=1;const lv=[0,1,2,3].filter(s=>con(g,s)),ba=g.fin[g.fin.length-1];for(const s of lv)g.fin.push(s);const k=g.cg.length,[a,b,c,e]=g.fin;g.d[a]+=20*k;for(const s of g.cg)g.d[s]-=20;if(!k){g.d[a]+=10;g.d[b]+=5;g.d[c]-=5;g.d[e]-=10}else if(k==1){g.d[b]+=5;g.d[c]-=5}
 const thoi=(s,to)=>{const G=nhom(g.h[s]);let x=G[12].reduce((t,c)=>t+((c&3)>1?10:5),0);for(let r=0;r<12;r++)if(G[r].length==4)x+=15;let n=0;for(let r=0;r<=12;r++){if(r<12&&G[r].length>1)n++;else{if(n>2)x+=n==3?10:20;n=0}}if(x){g.d[s]-=x;g.d[to]+=x;g.ev.push(['thoi',s,to,x])}};for(const s of g.cg)thoi(s,a);if(lv.length&&k<3){const s=lv[lv.length-1];if(s!=a&&(k<2))thoi(s,ba)}};
/* trả '' nếu hợp lệ, ngược lại là lý do */
const xet=(g,s,c)=>{if(g.over)return'Ván đã xong';if(!con(g,s))return'Bạn đã hết bài';if(!c.length||!c.every(x=>g.h[s].includes(x)))return'Chọn bài trước';const m=loai(c);if(!m)return'Bộ này không hợp lệ';if(g.t!=s&&!chen(m,g.last))return'Chưa tới lượt bạn';if(g.dau&&!c.includes(0))return'Ván đầu phải đánh bộ có 3♠';if(!hon(m,g.last&&g.last.k))return g.last.k.k==m.k&&g.last.k.n==m.n?'Chưa đủ lớn':'Phải cùng loại với bài trên bàn';return''};
const danh=(g,s,c)=>{const e=xet(g,s,c);if(e)return e;c=xep(c);const m=loai(c),L=g.last;g.ev.push(['danh',s,c]);if(L&&chat(m,L.k)){const x=gia(L.c)+(g.pend&&g.pend.b==L.s?g.pend.x:0);if(L.s!=s)g.pend={a:L.s,b:s,x};g.ev.push(['chat',s,L.s,x,L.k.k])}g.n++;g.dau=false;g.ps[s]=0;g.pl[s]=1;g.h[s]=g.h[s].filter(x=>!c.includes(x));g.last={s,c,k:m};g.pile.push({s,c});if(g.pile.length>5)g.pile.shift();
 if(!g.h[s].length){g.fin.push(s);g.ev.push(['ve',s,g.fin.length]);if(g.fin.length==1)for(let i=1;i<4;i++){const q=(s+i)%4;if(!g.pl[q]){g.cg.push(q);g.ev.push(['cong',q])}}if([0,1,2,3].filter(q=>con(g,q)).length<=1){ketThuc(g);return''}}ke(g);return''};
const bo=(g,s)=>{if(g.over||g.t!=s)return'Chưa tới lượt bạn';if(!g.last)return'Bạn đang được đánh trước, không bỏ được';g.ps[s]=1;g.n++;g.ev.push(['bo',s]);ke(g);return''};
/* ---- máy chơi: chọn nước để số tay bài còn lại ít nhất ---- */
const suc=(r,k)=>k==4?1.1:r==12?.95:r==11?.55:r==10?.33:r==9?.2:r/60;
const gom=h=>{const memo=new Map,c=nhom(h).map(x=>x.length);const f=i=>{while(i<13&&!c[i])i++;if(i>12)return 0;const key=i+':'+c.slice(i).join('');const v=memo.get(key);if(v)return v[0];let b=1e9,w=null;const thu=(x,o)=>{if(x<b){b=x;w=o}};for(let k=1;k<=c[i];k++){c[i]-=k;thu(1-.55*suc(i,k)+(k==4?-.4:0)+f(i),[i,1,k]);c[i]+=k}
 for(const t of [1,2]){let j=i;while(j<12&&c[j]>=t){c[j]-=t;j++;if(j-i>=3)thu(1-(t>1?.75:.3*suc(j-1,1)+.03*(j-i))+f(i),[i,j-i,t])}while(j>i)c[--j]+=t}memo.set(key,[b,w]);return b};const d=f(0);return{d,bo(){const g=nhom(h),o=[];for(;;){let i=0;while(i<13&&!c[i])i++;if(i>12)return o;const [,n,t]=memo.get(i+':'+c.slice(i).join(''))[1],q=[];for(let j=i;j<i+n;j++){c[j]-=t;q.push(...g[j].splice(0,t))}o.push(q)}}}};const tay=h=>gom(h).d,xepBo=h=>gom(h).bo().sort((a,b)=>(a.length>1)-(b.length>1)||a[a.length-1]-b[b.length-1]);
const may=(g,s)=>{const h=g.h[s],L=g.last;let M=nuoc(h,L&&L.k);if(g.dau)M=M.filter(c=>c.includes(0));if(!M.length)return null;const a=tay(h),ke1=[1,2,3].map(i=>(s+i)%4).filter(q=>con(g,q)),it=Math.min(...ke1.map(q=>g.h[q].length)),k1=ke1.find(q=>!g.ps[q]);let best=null,bv=-1e9;
 for(const c of M){if(c.length==h.length)return c;const m=loai(c),r=rk(m.hi),d=a-tay(h.filter(x=>!c.includes(x)));let v;const hang=m.k=='tu'||m.k=='thong';
  if(!L){v=d+.05*c.length-(r/12)*.35-(m.hi&3)*.004-(r==12?.5:0)-(hang&&h.length-c.length>3?.8:0);if(k1!=null&&g.h[k1].length==1&&m.k=='le')v-=(12-r)*.12;if(it<=2&&c.length>1)v+=.25}
  else{const gap=it<=3?.55:h.length<=5?.3:0;v=d-(r/12)*.2-(m.hi&3)*.004-.28+gap-(r==12&&m.k!='tu'?(it>6&&h.length>6?.45:.05):0);if(chat(m,L.k))v+=.9+(gia(L.c)>5?.4:0)}
  if(v>bv){bv=v;best=c}}return L&&bv<0?null:best};
self.BAI={rk,ten,TEN,CHAT,xep,loai,hon,chat,heo,chen,gia,trang,nuoc,chia,van,con,xet,danh,bo,may,tay,xepBo};
}
