/* Số người đang ở từng trò (một người mở nhiều tab chỉ tính một), hiện ở góc phải mỗi ô trên bảng chọn trò.
   Mỗi tab trang Noel tự ghi mình đang mở trò nào vào phòng chung "lobby" (ô `o`). Gunbound là trang riêng nên đếm ở sảnh của nó. */
(async()=>{
const TRO={ca:'.t4',bd:'.t3',duel:'.t2',game:'.t1',bai:'.t6',xidach:'.t7'},o={},dem=(k,n)=>{const e=o[k];if(!e)return;e.hidden=false;e.classList.toggle('khong',!n);e.lastChild.textContent=n+' online';e.setAttribute('aria-label',n+' người đang ở trò này')};
for(const[k,q]of[...Object.entries(TRO),['gb','.t8']]){const t=document.querySelector(q+' .tr');if(!t)continue;const b=document.createElement('b');b.className='onl';b.hidden=true;b.append(document.createElement('i'),'');t.append(b);o[k]=b}
const tong=document.createElement('p');tong.id='tongonl';tong.hidden=true;tong.append(document.createElement('i'),'');document.querySelector('.in.chon .hi')?.append(tong);
let peers=[];const gb=new Map,ve=()=>{const n={},all=new Set(gb.values());for(const p of peers){const k=p.presence?.o;all.add(p.by);if(typeof k=='string'&&Object.hasOwn(TRO,k))(n[k]??=new Set).add(p.by)}for(const k in TRO)dem(k,n[k]?.size||0);dem('gb',new Set(gb.values()).size);const t=all.size;tong.hidden=!t;tong.lastChild.textContent=t+' người đang online'};
const room=await window.claude?.use?.('room');if(!room)return;
let cu;const bao=()=>{const v=document.body.dataset.v||'home';if(v!==cu){cu=v;room.presence({o:v}).catch(()=>{})}};bao();new MutationObserver(bao).observe(document.body,{attributes:true,attributeFilter:['data-v']});
room.onPeers(s=>{peers=s?.peers||room.peers();ve()});
const r=firebase.database().ref('rooms/gb2-sanh');r.on('child_added',s=>{gb.set(s.key,s.val()?.by||s.key);ve()});r.on('child_removed',s=>{gb.delete(s.key);ve()});
})();
