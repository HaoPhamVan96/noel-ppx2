/* Giữ chỗ cho cả trang Tết (trang chính và Gunbound dùng chung).
   - Tối đa 50 người online. Luật Firebase chỉ có 50 ghế (cho/0 … cho/49) nên máy nào cũng không lách được.
   - Hết ghế thì vào hàng đợi (hang/...), ai tới trước vào trước, có ghế trống là tự vào.
   - Đóng tab, mất mạng, máy ngủ: Firebase tự xoá ghế nhờ onDisconnect.
   - Máy vẫn sáng mà không ai đụng vào 10 phút: ngắt kết nối luôn, ghế và chỗ trong phòng đều được nhả.
   Đổi số 50 thì phải đổi cả ở database.rules.json. */
self.CHO=(()=>{
const C={ghe:50,hang:35,nghi:600000,bao:60000,mang:15000,lai:25000,nghiUrl:'/nghi.html',...self.CHO_CAU};
const ma='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),cho=m=>new Promise(r=>setTimeout(r,m));
let db,uid,ghe=-1,noi=false,vao=false,ds={},hd=null,ref=null,xong=null,luc=Date.now(),bao=false,het=false,dang=false,cu=0;

/* ---------- màn hình ---------- */
let D=null;const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};
const man=()=>{if(D)return D;const st=el('style',`#cho{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;color:#fff;background:radial-gradient(120% 90% at 50% 0,#7a1a3c,#3a0a26 62%,#1f0616);font:600 17px/1.5 "Be Vietnam Pro",system-ui,sans-serif;text-align:center}
#cho[open]{display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;box-sizing:border-box}#cho::backdrop{background:#1f0616}#cho *{margin:0;box-sizing:border-box}
#cho.nho{background:#1f0616cc}#cho.nho::backdrop{background:none}#cho svg{width:min(230px,52vw);height:auto}#cho h2{font:400 clamp(30px,6vw,46px)/1.2 Lobster,"Be Vietnam Pro",system-ui,sans-serif;color:#fff;max-width:18ch;text-wrap:balance}#cho p{max-width:36ch;color:#f6dcc4}
#cho .so{font:800 clamp(58px,14vw,92px)/1 "Be Vietnam Pro",system-ui,sans-serif;color:#ffcf4a;font-variant-numeric:tabular-nums}#cho .so:empty,#cho p:empty{display:none}
#cho .nut{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}#cho button{box-shadow:none;min-height:48px;padding:12px 26px;border:0;border-radius:99px;font:800 17px/1.2 "Be Vietnam Pro",system-ui,sans-serif;background:#ffcf4a;color:#43121a;cursor:pointer}#cho button+button{background:#ffffff24;color:#fff}#cho button:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){#cho .tq{animation:chotq 1.6s ease-in-out infinite alternate;transform-origin:120px 150px}@keyframes chotq{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}}`);document.head.append(st);
 D=el('dialog');D.id='cho';D.setAttribute('aria-labelledby','choh');D.innerHTML='<svg viewBox="0 0 240 170" aria-hidden="true"><ellipse cx="120" cy="156" rx="104" ry="12" fill="#3a0818"/><g transform="translate(38 0)"><path d="M-13 128h26l-4 24H-9z" fill="#2f6fb5"/><path d="M-15 124h30v7h-30z" fill="#5fa3e2"/><path d="M0 126v-20" stroke="#7a4526" stroke-width="4"/><path d="M0 66q24 12 20 36-20 16-40 0-4-24 20-36z" fill="#2f8f4e"/><path d="M4 69q20 12 16 33-8 7-17 8 12-20 1-41z" fill="#1c5d36"/><circle cx="-10" cy="90" r="4.400" fill="#ff9a26"/><circle cx="-11.4" cy="88.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="1" cy="82" r="4.400" fill="#ff9a26"/><circle cx="-0.3999999999999999" cy="80.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="11" cy="92" r="4.400" fill="#ff9a26"/><circle cx="9.6" cy="90.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="-3" cy="100" r="4.400" fill="#ff9a26"/><circle cx="-4.4" cy="98.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="9" cy="104" r="4.400" fill="#ff9a26"/><circle cx="7.6" cy="102.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="-12" cy="103" r="4.400" fill="#ff9a26"/><circle cx="-13.4" cy="101.6" r="1.200" fill="#fff" opacity=".8"/></g><g transform="translate(202 0)"><path d="M-13 128h26l-4 24H-9z" fill="#2f6fb5"/><path d="M-15 124h30v7h-30z" fill="#5fa3e2"/><path d="M0 126v-20" stroke="#7a4526" stroke-width="4"/><path d="M0 66q24 12 20 36-20 16-40 0-4-24 20-36z" fill="#2f8f4e"/><path d="M4 69q20 12 16 33-8 7-17 8 12-20 1-41z" fill="#1c5d36"/><circle cx="-10" cy="90" r="4.400" fill="#ff9a26"/><circle cx="-11.4" cy="88.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="1" cy="82" r="4.400" fill="#ff9a26"/><circle cx="-0.3999999999999999" cy="80.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="11" cy="92" r="4.400" fill="#ff9a26"/><circle cx="9.6" cy="90.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="-3" cy="100" r="4.400" fill="#ff9a26"/><circle cx="-4.4" cy="98.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="9" cy="104" r="4.400" fill="#ff9a26"/><circle cx="7.6" cy="102.6" r="1.200" fill="#fff" opacity=".8"/><circle cx="-12" cy="103" r="4.400" fill="#ff9a26"/><circle cx="-13.4" cy="101.6" r="1.200" fill="#fff" opacity=".8"/></g><g class="tq"><path d="M82 154q-4-56 38-60 42 4 38 60z" fill="#c8202f"/><path d="M82 145h76v6H82z" fill="#ffcf4a"/><text x="120" y="140" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="13" fill="#ffe08a">Lộc</text><circle cx="120" cy="78" r="25" fill="#f7cfae"/><path d="M95 80q2 42 25 42t25-42q-12 10-25 10T95 80z" fill="#fff"/><path d="M93 69q-3-27 27-29 30 2 27 29-14-8-27-8t-27 8z" fill="#d81f26"/><path d="M94 60q12-9 26-9t26 9M98 51q10-8 22-8" stroke="#ffcf4a" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="120" cy="55" r="4.600" fill="#ffcf4a"/><path d="M106 72q5-3 9 0M125 72q4-3 9 0" stroke="#fff" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M107 80q4-4 8 0M125 80q4-4 8 0" stroke="#43121a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="120" cy="87" r="4" fill="#e79a7c"/></g></svg><h2 id="choh"></h2><div class="so"></div><p class="c1" aria-live="polite"></p><p class="c2"></p><div class="nut"></div>';
 D.addEventListener('cancel',e=>e.preventDefault());document.body.append(D);return D};
const hien=(h,so,c1,c2,nut=[],nho)=>{man();D.classList.toggle('nho',!!nho);D.querySelector('h2').textContent=h;D.querySelector('.so').textContent=so;D.querySelector('.c1').textContent=c1;D.querySelector('.c2').textContent=c2;
 const n=D.querySelector('.nut'),k=nut.map(x=>x[0]).join('|');if(n.dataset.k!==k){n.dataset.k=k;n.replaceChildren(...nut.map(([t,f])=>{const b=el('button',t);b.type='button';b.onclick=f;return b}))}if(!D.open)D.showModal()};
const tat=()=>{if(D?.open)D.close()};
const sanSang=()=>document.body?Promise.resolve():new Promise(r=>addEventListener('DOMContentLoaded',r,{once:true}));

/* ---------- ghế ---------- */
const trong=()=>{const a=[];for(let i=0;i<C.ghe;i++)if(!ds[i])a.push(i);return a},cuaToi=()=>Object.keys(ds).find(i=>ds[i]?.[uid]);
/* Ghi vào ghế i. Luật chỉ cho ghi khi ghế trống hoặc đang là của chính mình (mở nhiều tab vẫn là một người). */
const ngoi=async i=>{const r=db.ref(`cho/${i}/${uid}/${ma}`);r.onDisconnect().remove();try{await r.set(firebase.database.ServerValue.TIMESTAMP);ghe=+i;ref=r;return true}catch{r.onDisconnect().cancel();return false}};
const tim=async()=>{const m=cuaToi();if(m!=null&&await ngoi(m))return true;for(let t=0;t<6;t++){const a=trong();if(!a.length)return false;if(await ngoi(a[Math.random()*a.length|0]))return true;await cho(120+Math.random()*250)}return false};
const daVao=tuHang=>{vao=true;if(hd){hd.q.off();hd.r.onDisconnect().cancel();hd.r.remove().catch(()=>{});clearInterval(hd.iv);hd=null}tat();
 /* đợi lâu rồi bỏ đi thì chỉ giữ ghế thêm 2 phút */luc=tuHang?Date.now()-Math.max(0,C.nghi-Math.min(C.nghi,120000)):Date.now();if(tuHang){const t=document.title;document.title='Tới lượt bạn rồi! '+t;setTimeout(()=>document.title=t,8000)}xong?.(true)};
const xet=async()=>{if(!hd||dang||vao)return;const i=hd.ds.findIndex(x=>x.k===ma),n=trong().length;if(i<0)return;if(cuaToi()==null){
  /* người đứng trước không chịu vào (máy treo) thì người sau được vượt sau vài giây */
  if(i<n)hd.t=0;else if(n){hd.t||=Date.now();if(Date.now()-hd.t<(i-n+1)*8000)return ve(i)}else{hd.t=0;return ve(i)}}
 dang=true;const ok=await tim();dang=false;if(ok)daVao(true);else ve(i)};
const ve=i=>hien('Đông vui quá, đợi chút nha',i+1,i?`Trước bạn còn ${i} người`:'Bạn là người kế tiếp',`Trang đang đủ ${C.ghe} người. Có chỗ trống là bạn tự vào. Đừng tải lại trang kẻo mất lượt.`);
const xepHang=async()=>{for(;;){const s=await db.ref('hang').once('value');if(s.numChildren()<C.hang)break;
  /* Hàng đợi cũng đầy: ngắt kết nối để không đè máy chủ, lát nữa hỏi lại. */
  db.goOffline();hien('Đông quá trời luôn','','Hàng đợi cũng đầy rồi. Cứ để trang này mở, mình tự thử lại cho bạn.','');await cho(C.lai*(1+Math.random()*.5));db.goOnline();await coMang();const c=await db.ref('cho').once('value');ds=c.val()||{};if(trong().length&&await tim())return daVao(true)}
 const r=db.ref('hang/'+ma),q=db.ref('hang').orderByChild('at');hd={r,q,ds:[],t:0};hd.ghi=()=>{r.onDisconnect().remove();return r.set({u:uid,at:firebase.database.ServerValue.TIMESTAMP})};await hd.ghi();
 q.on('value',s=>{const a=[];s.forEach(x=>{a.push({k:x.key})});if(hd){hd.ds=a;xet()}});hd.iv=setInterval(xet,2000)};
let tin;const coMang=()=>noi?Promise.resolve(true):new Promise(ok=>{tin=()=>{tin=null;ok(true)}});

/* Gọi sau khi đăng nhập. Xong tức là đã có ghế. Trả về false nếu không nối được máy chủ. */
const giu=async(d,u)=>{if(self.CHO_TAT)return true;await sanSang();db=d;uid=u;
 db.ref('.info/connected').on('value',s=>{noi=!!s.val();if(noi){tin?.();if(vao&&!het)noiLai();else if(hd?.rot){/* đang đợi mà rớt mạng: xếp hàng lại */hd.rot=0;hd.ghi().catch(()=>{})}}else if(vao)cu=1;else if(hd){hd.rot=1;hien('Rớt mạng rồi','','Đang nối lại…','')}});
 const kq=new Promise(r=>xong=r);let bo=false;const h=setTimeout(()=>{if(!noi)hien('Chưa nối được máy chủ','','Có thể mạng yếu, hoặc đang quá đông. Mình vẫn đang thử lại.','',[['Tải lại trang',()=>location.reload()],['Chơi một mình',()=>{bo=true;tat();xong(false)}]])},C.mang);
 (async()=>{await coMang();clearTimeout(h);if(bo)return;tat();
  /* Luật mới chưa lên web hoặc bị lỗi đọc: cho vào luôn, đừng chặn cả trang. */
  try{const[a,b]=await Promise.all([db.ref('cho').once('value'),db.ref('hang').once('value')]);ds=a.val()||{};db.ref('cho').on('value',s=>{ds=s.val()||{};if(vao)giuGhe();else xet()});
   if((cuaToi()!=null||trong().length>b.numChildren())&&await tim())return daVao(false);await xepHang()}catch(e){console.warn('Không giữ chỗ được:',e.message);tat();vao=true;xong(true)}})();
 return kq};
/* Vừa có mạng lại: xin lại ghế cũ, mất ghế rồi thì xin ghế khác, hết ghế thì tải lại trang để vào hàng đợi. */
const noiLai=async()=>{if(!cu||ghe<0||dang)return;cu=0;if(quaHan())return nha();dang=true;let ok=await ngoi(ghe);if(!ok){const s=await db.ref('cho').once('value').catch(()=>null);ds=s?.val()||{};ok=await tim()}dang=false;if(!ok&&noi)location.reload()};
/* Kết nối cũ bị máy chủ đóng muộn có thể xoá nhầm ghế vừa xin lại: thấy mất thì ghi lại. */
let ghi=0;const giuGhe=()=>{if(ghe<0||dang||!noi||cu||het||ds[ghe]?.[uid]?.[ma]||Date.now()-ghi<3000)return;ghi=Date.now();cu=1;noiLai()};

/* ---------- treo máy ---------- */
const quaHan=()=>Date.now()-luc>=C.nghi;
const cham=()=>{if(het||!vao)return;if(quaHan())return nha();luc=Date.now();if(bao){bao=false;tat()}};
for(const e of['pointerdown','keydown','wheel','touchstart'])addEventListener(e,cham,{passive:true,capture:true});
/* Chuột nằm yên mà hình bên dưới động, trình duyệt vẫn có thể báo "chuột di chuyển": chỉ tính khi toạ độ đổi thật. */
let mx=null,my=0;addEventListener('pointermove',e=>{const x=e.screenX,y=e.screenY;if(mx===null){mx=x;my=y;return}if(Math.hypot(x-mx,y-my)<5)return;mx=x;my=y;cham()},{passive:true,capture:true});
/* Ngắt kết nối: máy chủ chạy hết onDisconnect nên ghế, phòng chơi, sảnh đều được dọn cùng lúc. Rồi chuyển sang trang nghỉ nhẹ hều. */
const nha=()=>{if(het)return;het=true;try{sessionStorage.setItem('cho-ve',location.href)}catch{}db.goOffline();setTimeout(()=>location.replace(C.nghiUrl),300)};
setInterval(()=>{if(!vao||het||ghe<0)return;const t=C.nghi-(Date.now()-luc);if(t<=0)return nha();if(t<=C.bao){bao=true;hien('Bạn còn đó không?',Math.ceil(t/1000),'Lâu rồi không thấy bạn chơi. Hết giờ là mình nhường chỗ cho người khác.','',[['Mình còn đây',cham]],true)}},1000);
return{giu,nha,ma,get tt(){return{ghe,vao,noi,het,hang:hd?hd.ds.findIndex(x=>x.k===ma)+1:0,dung:Object.keys(ds).length}}};
})();
