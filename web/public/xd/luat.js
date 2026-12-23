/* Xì Dách: luật bài, tính điểm và máy chơi. Không đụng tới màn hình, chạy được cả trong node để thử.
   Lá bài là số 0..51 giống bai/luat.js: hạng = c>>2 (0 là 3 … 7 là 10, 8 J, 9 Q, 10 K, 11 A, 12 là 2). */
{
const GOC=10,HE={ban:3,dach:2,linh:2,thuong:1},BAC={quac:0,thuong:1,linh:2,dach:3,ban:4};
const gt=c=>{const r=c>>2;return r<8?r+3:r<11?10:r==12?2:0};/* 0 là lá A */
/* A: bài 2 lá tính 10 hoặc 11, 3 lá tính 1, 10, 11, từ 4 lá tính 1 */
const diem=h=>{let t=[0];const n=h.length,A=n<3?[10,11]:n==3?[1,10,11]:[1];for(const c of h){const v=gt(c);t=v?t.map(x=>x+v):t.flatMap(x=>A.map(a=>x+a))}const ok=t.filter(x=>x<=21);return ok.length?Math.max(...ok):Math.min(...t)};
const loai=h=>{const a=h.filter(c=>!gt(c)).length;if(h.length==2){if(a==2)return'ban';if(a&&h.some(c=>gt(c)==10))return'dach'}const d=diem(h);return d>21?'quac':h.length>=5?'linh':'thuong'};
const ten=h=>({ban:'Xì bàn',dach:'Xì dách',linh:'Ngũ linh',quac:'Quắc '+diem(h)})[loai(h)]||diem(h)+' điểm';
/* con so với cái: số dương là con thắng, 0 là hoà, độ lớn là hệ số */
const so=(a,b)=>{const x=loai(a),y=loai(b);if(x!=y)return BAC[x]>BAC[y]?HE[x]:-HE[y];if(x=='linh')return Math.sign(diem(b)-diem(a))*HE.linh;return x=='thuong'?Math.sign(diem(a)-diem(b)):0};
const xao=(r=Math.random)=>{const a=Array.from({length:52},(_,i)=>i);for(let i=51;i;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* ghe: danh sách chỗ có người, cai: chỗ làm cái. ph 1 nhà con rút, 2 nhà cái, 3 xong ván */
const van=(ghe,cai,bo=xao())=>{const g={cai,bo:[...bo],h:{},xong:{},kq:{},ph:1,lat:false};for(let i=0;i<2;i++)for(const s of ghe)(g.h[s]??=[]).push(g.bo.pop());
 const tr=s=>/ban|dach/.test(loai(g.h[s]));if(tr(cai))xetHet(g,1);else{for(const s of con(g))if(tr(s))tinh(g,s);tiep(g)}return g};
const con=g=>Object.keys(g.h).map(Number).filter(s=>s!=g.cai),cho=g=>con(g).filter(s=>!g.kq[s]);
const tinh=(g,s)=>{const m=so(g.h[s],g.h[g.cai]);g.kq[s]=[m,m*GOC]};
const tiep=g=>{if(!cho(g).length){g.ph=3;g.lat=true}else if(g.ph==1&&cho(g).every(s=>g.xong[s])){g.ph=2;if(diem(g.h[g.cai])==21)xetHet(g,1)}};
const xetHet=(g,ep)=>{for(const s of cho(g))tinh(g,s);g.lat=true;g.ph=3};
const du=h=>h.length>=5||diem(h)>=21;
const rut=(g,s)=>{if(g.ph==3||!g.h[s])return'Đợi ván mới nha';if(s==g.cai){if(g.ph!=2)return'Đợi nhà con rút xong';g.h[s].push(g.bo.pop());if(du(g.h[s]))xetHet(g,1);return''}if(g.ph!=1||g.xong[s]||g.kq[s])return'Bạn đã dằn rồi';g.h[s].push(g.bo.pop());if(du(g.h[s]))g.xong[s]=1;tiep(g);return''};
const dan=(g,s)=>{if(g.ph!=1||s==g.cai||!g.h[s]||g.xong[s]||g.kq[s])return'Chưa tới lượt bạn';if(diem(g.h[s])<16)return'Chưa đủ 16, phải rút thêm';g.xong[s]=1;tiep(g);return''};
/* cái xét một nhà (t) hoặc tất cả (t = -1) */
const xet=(g,t)=>{if(g.ph!=2)return'Đợi nhà con rút xong';if(diem(g.h[g.cai])<15)return'Cái chưa đủ 15, phải rút thêm';if(t<0){xetHet(g);return''}if(!cho(g).includes(t))return'Nhà này xét rồi';tinh(g,t);g.lat=true;tiep(g);return''};
/* máy: chỉ dùng bài của mình và số lá của người khác */
const mayCon=(h,r=Math.random)=>{const d=diem(h);return d<16||d==16&&r()<.3||d==17&&h.length==4||h.length==4&&d<16?'r':'d'};
const mayCai=(g,r=Math.random)=>{const d=diem(g.h[g.cai]),c=cho(g);if(d<15)return['r'];if(d>=17)return['x',-1];const n=c.find(s=>g.h[s].length>=4);if(n!=null)return['x',n];return r()<(d==15?.75:.5)?['r']:['x',-1]};
self.XD={GOC,gt,diem,loai,ten,so,xao,van,con,cho,rut,dan,xet,mayCon,mayCai};
}
