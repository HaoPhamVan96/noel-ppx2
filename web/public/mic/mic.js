/* Nút mic dùng chung cho Tiến Lên, Xì Dách, Bắn Cá. Phần nối tiếng ở mic/thoai.js.
   Mỗi phòng chơi có thêm phòng phụ rooms/mic-<phòng> để các máy tìm nhau, không lẫn với dữ liệu ván bài.
   Mic luôn tắt khi mới vào phòng. Người chơi và người xem đều nói được. */
self.MIC=(()=>{
const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};
let T=null,nap=null,o=null,cb={},lan=0,dau='';const M={peer:'',thoai:null};
const HM='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path class="g" d="M4 3l16 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',HL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4.5v-15L7 9z"/><path class="s" d="M15.5 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path class="g" d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
/* phòng phụ trên Firebase; máy nào rớt thì thẻ của máy đó tự xoá */
const noi=(ten,nhan,doi)=>{const db=firebase.database(),by=firebase.auth().currentUser.uid,r=db.ref('rooms/mic-'+ten),cua=new Map;let dut=false,tung=false;
 const f=s=>nhan(s.key,s.val()),g=s=>{const v=cua.get(s.key),n=Date.now();/* kết nối cũ đóng muộn xoá nhầm thẻ của mình: ghi lại */if(v&&n-v.l>3000){v.l=n;r.child(s.key).set(v.v).catch(()=>{})}nhan(s.key,null)},c=db.ref('.info/connected'),up=s=>{if(!s.val()){dut=true;return}const lai=dut&&tung;tung=true;if(dut){dut=false;for(const[k,v]of cua){r.child(k).onDisconnect().remove();r.child(k).set(v.v).catch(()=>{})}}if(lai)doi()};
 c.on('value',up);r.on('child_added',f);r.on('child_changed',f);r.on('child_removed',g);
 return{set(k,p,s){const v={by,p};if(s)v.s=s;if(!cua.has(k))r.child(k).onDisconnect().remove();cua.set(k,{v,l:0});return r.child(k).set(v).catch(e=>console.warn('Mic',e.message))},leave(){c.off('value',up);r.off('child_added',f);r.off('child_changed',f);r.off('child_removed',g);for(const k of cua.keys()){r.child(k).onDisconnect().cancel();r.child(k).remove().catch(()=>{})}cua.clear()}}};
const ve=()=>{if(!o||!T)return;const co=T.duoc;o.hidden=!co;if(!co){dau='';return}const[a,b,d]=o.children,mo=[...T.ds.values()].filter(q=>q.on);
 a.setAttribute('aria-pressed',T.mic);a.classList.toggle('noi',T.minh);a.lastChild.textContent=T.dangMo?'Đang mở…':T.mic?'Tắt mic':'Bật mic';b.setAttribute('aria-pressed',T.loa);b.setAttribute('aria-label',T.loa?'Tắt tiếng mọi người':'Nghe lại mọi người');b.title=b.getAttribute('aria-label');
 const k=JSON.stringify(mo.map(q=>[q.p,q.n,!!q.noi,!!q.tat,!!q.xong,q.thu]));if(k===dau)return;dau=k;d.replaceChildren(...mo.map(q=>{const x=el('button',!q.xong&&q.thu>=3?q.n+': không nối được':q.xong?q.n:q.n+': đang nối…','ai'+(q.noi?' noi':'')+(q.tat?' cam':''));x.type='button';x.title=q.tat?'Nghe lại '+q.n:`Tắt tiếng ${q.n}, chỉ mình bạn không nghe`;x.onclick=()=>T.bamNguoi(q.p);return x}))};
/* tạo hàng nút; đặt vào đâu, to nhỏ thế nào là do css từng game */
const tao=()=>{const d=el('div',null,'micx'),a=el('button',null,'nm'),b=el('button',null,'nl');d.hidden=true;for(const e of[a,b])e.type='button';a.innerHTML=HM;a.append(el('span','Bật mic'));a.title='Phím V';b.innerHTML=HL;a.onclick=()=>T?.bam();b.onclick=()=>T?.bamLoa();d.append(a,b,el('div',null,'ds'));return d};
/* vào phòng nói chuyện. k: {o: hàng nút, bao: hiện chữ, nho: làm nhỏ tiếng game} */
const vao=async(ten,peer,n,k)=>{ra();const l=++lan;try{const m=await(nap??=import(new URL('thoai.js?v=1',self.MIC_GOC).href));if(l!==lan)return;cb=k;o=k.o;dau='';T??=new m.Thoai(M,{bao:s=>cb.bao?.(s),ve:()=>ve(),nho:v=>cb.nho?.(v)});M.peer=peer;const ph={u:{name:n},trong:1};T.moi(ph);ph.net=(self.MIC_NOI||noi)(ten,(a,v)=>T.den(ph,a,v),()=>T.ph===ph&&T.lai());T.co(ph)}catch(e){nap=null;console.warn('Mic chưa dùng được:',e.message)}};
const ra=()=>{lan++;const ph=T?.ph;if(ph){T.roi();ph.net?.leave()}if(o)o.hidden=true};
const doiTen=n=>{if(T?.ph){T.ph.u.name=n;T.khai()}};
addEventListener('keydown',e=>{if(e.code!=='KeyV'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(T?.duoc&&o&&!o.hidden)T.bam()});
return{vao,ra,tao,doiTen,get T(){return T}};
})();self.MIC_GOC=document.currentScript.src;
