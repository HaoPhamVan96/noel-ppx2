/* Số người đang ở từng trò (một người mở nhiều tab chỉ tính một), hiện ở góc phải mỗi ô trên bảng chọn trò.
   Mỗi tab trang Noel tự ghi mình đang mở trò nào vào phòng chung "lobby" (ô `o`). Gunbound và Drift PPX là trang riêng nên đếm ở sảnh của từng trò.
   Rê chuột (hoặc chạm vào dòng tổng) thì hiện tên từng người. */
(async()=>{
const TRO={ca:'.t4',bd:'.t3',duel:'.t2',game:'.t1',bai:'.t6',xidach:'.t7'},o={},dem=(k,n)=>{const e=o[k];if(!e)return;e.hidden=false;e.classList.toggle('khong',!n);e.lastChild.textContent=n+' online';e.setAttribute('aria-label',n+' người đang ở trò này')};
for(const[k,q]of[...Object.entries(TRO),['gb','.t8'],['dua','.t9']]){const t=document.querySelector(q+' .tr');if(!t)continue;const b=document.createElement('b');b.className='onl';b.hidden=true;b.append(document.createElement('i'),'');t.append(b);o[k]=b}
const tong=document.createElement('button');tong.type='button';tong.id='tongonl';tong.setAttribute('aria-expanded','false');tong.hidden=true;tong.append(document.createElement('i'),'');document.querySelector('.in.chon .hi')?.append(tong);
const TEN={ca:'Bắn Cá',bd:'Biệt Đội',duel:'Đại chiến',game:'Đại náo',bai:'Tiến Lên',xidach:'Xì Dách',gb:'Gunbound',dua:'Drift PPX',rank:'Xem hạng'};let ai=new Map,toi='',user=null,dsk=null,neo=null,hen=0;
/* bảng tên */
const st=document.createElement('style');st.textContent=`#tongonl{border:0;box-shadow:none;min-height:36px;cursor:pointer;transform:none}#tongonl:focus-visible{outline:3px solid #ffd465;outline-offset:3px}
#onlds{position:fixed;z-index:70;width:min(290px,calc(100vw - 24px));max-height:min(340px,60dvh);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:12px 14px;border-radius:16px;background:#04161df5;color:#fff;box-shadow:0 10px 30px #0008,0 0 0 1px #ffffff24;font:600 15px/1.35 "Be Vietnam Pro",sans-serif;text-align:left}#onlds[hidden]{display:none}
#onlds strong{display:block;color:#ffd465;font-weight:800;margin-bottom:6px}#onlds ul{list-style:none;margin:0;padding:0}#onlds li{display:flex;justify-content:space-between;gap:12px;padding:5px 0}#onlds li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#onlds li small{flex:none;color:#a9c6cf;font-size:13px}`;document.head.append(st);
const B=document.createElement('div');B.id='onlds';B.hidden=true;B.setAttribute('role','status');document.body.append(B);
const dat=()=>{const r=neo.getBoundingClientRect(),w=B.offsetWidth,h=B.offsetHeight;B.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';B.style.top=(r.bottom+8+h<innerHeight-8?r.bottom+8:Math.max(8,r.top-8-h))+'px'};
const liet=async()=>{const k=dsk,ds=[...ai].filter(([,v])=>k==='*'||v.has(k)),p=user?await user.profiles(ds.map(x=>x[0])).catch(()=>({})):{};if(k!==dsk||!neo)return;
 const L=ds.map(([i,v])=>({t:p[i]?.name||'Khách',me:i===toi,o:[...v].map(x=>TEN[x]).filter(Boolean).join(', ')||'Trang chủ'})).sort((a,b)=>b.me-a.me||a.t.localeCompare(b.t,'vi'));
 const h=document.createElement('strong'),u=document.createElement('ul');h.textContent=k==='*'?`${L.length} người đang online`:L.length?`Đang chơi ${TEN[k]}`:`Chưa có ai chơi ${TEN[k]}`;for(const x of L){const l=document.createElement('li'),n=document.createElement('span');n.textContent=x.t+(x.me?' (bạn)':'');l.append(n);if(k==='*'){const s=document.createElement('small');s.textContent=x.o;l.append(s)}u.append(l)}
 B.replaceChildren(h,u);B.hidden=false;dat()};
const mo=(e,k)=>{clearTimeout(hen);neo=e;dsk=k;tong.setAttribute('aria-expanded',k==='*');liet()},dong=()=>{clearTimeout(hen);dsk=neo=null;B.hidden=true;tong.setAttribute('aria-expanded','false')},lui=()=>{clearTimeout(hen);hen=setTimeout(dong,220)};
const re=(e,k)=>{e.addEventListener('pointerenter',x=>x.pointerType==='mouse'&&mo(e,k));e.addEventListener('pointerleave',x=>x.pointerType==='mouse'&&lui())};re(tong,'*');for(const k in o)re(o[k],k);
B.addEventListener('pointerenter',()=>clearTimeout(hen));B.addEventListener('pointerleave',x=>x.pointerType==='mouse'&&lui());
let cham='';tong.addEventListener('pointerdown',e=>cham=e.pointerType);tong.onclick=()=>{const c=cham;cham='';if(c==='mouse'||dsk!=='*')mo(tong,'*');else dong()};
addEventListener('pointerdown',e=>{if(neo&&!B.contains(e.target)&&!neo.contains(e.target))dong()});addEventListener('keydown',e=>{if(e.key==='Escape')dong()});addEventListener('hashchange',dong);addEventListener('scroll',()=>neo&&dong(),{passive:true});addEventListener('doi-ten',()=>neo&&liet());
/* Chỉ đếm ai đang có ghế (cho.js). Tab mở từ bản cũ, treo máy thì không có ghế nên không tính. Chưa đọc được ghế thì đếm hết như trước. */
let ghe=null;const co=i=>!ghe||i===toi||ghe.has(i);
let peers=[];const gb=new Map,dua=new Map,ve=()=>{const n={},all=new Map,them=(i,k)=>{if(!all.has(i))all.set(i,new Set);if(k)all.get(i).add(k)};const G=new Set([...gb.values()].filter(co)),U=new Set([...dua.values()].filter(co));for(const i of G)them(i,'gb');for(const i of U)them(i,'dua');for(const p of peers){if(!co(p.by))continue;const k=p.presence?.o;them(p.by,typeof k=='string'&&Object.hasOwn(TEN,k)?k:'');if(typeof k=='string'&&Object.hasOwn(TRO,k))(n[k]??=new Set).add(p.by)}ai=all;for(const k in TRO)dem(k,n[k]?.size||0);dem('gb',G.size);dem('dua',U.size);const t=all.size;tong.hidden=!t;tong.lastChild.textContent=t+' người đang online';if(neo)liet()};
const room=await window.claude?.use?.('room');if(!room)return;user=await claude.use('user');toi=await user?.id();
let cu;const bao=()=>{const v=document.body.dataset.v||'home';if(v!==cu){cu=v;room.presence({o:v}).catch(()=>{})}};bao();new MutationObserver(bao).observe(document.body,{attributes:true,attributeFilter:['data-v']});
firebase.database().ref('cho').on('value',s=>{const g=new Set;s.forEach(x=>{x.forEach(u=>{g.add(u.key)})});ghe=g.size?g:null;ve()},()=>{});
room.onPeers(s=>{peers=s?.peers||room.peers();ve()});
for(const[t,m]of[['gb2-sanh',gb],['dua-sanh',dua]]){const r=firebase.database().ref('rooms/'+t);r.on('child_added',s=>{m.set(s.key,s.val()?.by||s.key);ve()});r.on('child_removed',s=>{m.delete(s.key);ve()})}
})();
