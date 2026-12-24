/* Nối trang Noel với Firebase thay cho Claude: ai có link cũng chơi online và lên bảng được.
   Trang gọi claude.use('db' | 'user' | 'room'); file này trả về ba phần đó bằng Realtime Database + đăng nhập ẩn danh. */
{
const KEY='ppx2-ten',clean=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,24);
const load=()=>{try{return clean(localStorage.getItem(KEY))}catch{return''}},save=v=>{try{localStorage.setItem(KEY,v)}catch{}};
let lech=0;let name=load()||'Khách '+(100+Math.random()*900|0),uid=null,rt=null;
const ready=(async()=>{if(!self.firebase?.apps?.length)throw Error('Chưa có cấu hình Firebase');rt=firebase.database();uid=(await firebase.auth().signInAnonymously()).user.uid;/* có ghế mới vào, xem cho.js */if(self.CHO&&!await CHO.giu(rt,uid))throw Error('Chưa nối được máy chủ');await rt.ref('names/'+uid).set(name);rt.ref('.info/serverTimeOffset').on('value',s=>{lech=Number(s.val?.())||0})})();
ready.catch(e=>console.warn('Không nối được Firebase:',e.message));

/* bảng điểm, điều ước */
const query=(c,f,n)=>({orderBy:k=>query(c,k,n),limit:k=>query(c,f,k),onSnapshot(ok,err){const q=rt.ref(c).orderByChild(f).limitToLast(n),cb=q.on('value',s=>{const docs=[];s.forEach(x=>{const v=x.val();docs.push({id:x.key,exists:true,data:()=>v})});ok({docs:docs.reverse()})},e=>err?.({code:'denied',message:e.message}));return()=>q.off('value',cb)}});
const db={collection:c=>query(c,'at',100),doc:p=>({get:async()=>{const s=await rt.ref(p).once('value');return{id:s.key,exists:s.exists(),data:()=>s.val()}},set:v=>rt.ref(p).set(v)})};

/* biệt danh */
const names={};let nt=0;
const nameOf=i=>names[i]??=new Promise(ok=>{let first=true;const t=setTimeout(()=>ok({n:''}),5000),o={n:''};rt.ref('names/'+i).on('value',s=>{const v=clean(s.val()),ch=v!==o.n;o.n=v;clearTimeout(t);if(first){first=false;ok(o)}else if(ch){clearTimeout(nt);nt=setTimeout(()=>dispatchEvent(new Event('doi-ten')),50)}},()=>ok(o))});
const user={id:async()=>uid,can:async()=>true,profiles:async ids=>{const o={};await Promise.all(ids.map(async i=>{o[i]={name:(await nameOf(i)).n}}));return o}};

/* phòng: mỗi tab là một nút dưới rooms/<tên>/<peer>, tự xoá khi mất kết nối */
const peer='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const open=nm=>{const base=rt.ref('rooms/'+nm),me=base.child(peer),map=new Map,subs=new Set;let st={},ss=null,made=false,timer=0,last=0,gone=false,queued=false;
 const wrap=(k,by,p,state=null,raw=null)=>Object.freeze({state,raw,peer:k,by,isMe:by===uid,sameTab:k===peer,kind:'viewer',guest:false,presence:Object.freeze(p),updatedAt:Date.now()});
 const tell=()=>{if(queued)return;queued=true;setTimeout(()=>{queued=false;if(!gone)subs.forEach(f=>f({peers:api.peers()}))})};
 const push=()=>{timer=0;last=Date.now();return gone?Promise.resolve():made?me.child('p').set(JSON.stringify(st)):all()};
 /* p: vị trí, chat (đổi liên tục); s: trạng thái phòng (chỉ chủ phòng ghi). Ghi riêng để mỗi lần chỉ gửi phần đổi. */
 const all=()=>{const v={by:uid,p:JSON.stringify(st)};if(ss)v.s=ss;return me.set(v).then(()=>{made=true})};
 const flush=()=>{if(!timer)timer=setTimeout(()=>push().catch(()=>{}),Math.max(0,50-(Date.now()-last)))};
 const got=s=>{if(s.key===peer)return;const v=s.val();try{const p=JSON.parse(v.p);const o=map.get(s.key),r=typeof v.s=='string'?v.s:null;if(p&&typeof p=='object')map.set(s.key,wrap(s.key,String(v.by),p,r===null?null:o?.raw===r?o.state:JSON.parse(r),r))}catch{}tell()};
 map.set(peer,wrap(peer,uid,{}));
 const con=rt.ref('.info/connected'),up=s=>{if(s.val()&&!gone){me.onDisconnect().remove();made=false;push().catch(()=>{})}};
 const a=base.on('child_added',got),b=base.on('child_changed',got),c=base.on('child_removed',s=>{if(s.key!==peer){map.delete(s.key);tell()}else if(made&&!gone){/* kết nối cũ đóng muộn xoá nhầm mình: ghi lại */made=false;push().catch(()=>{})}});con.on('value',up);
 const api={name:nm,peers:()=>[...map.values()],presence:async p=>{st={...st};for(const k in p)p[k]===null?delete st[k]:st[k]=p[k];map.set(peer,wrap(peer,uid,st));flush();tell()},onPeers:f=>{subs.add(f);tell();return()=>subs.delete(f)},
  state:o=>{ss=JSON.stringify(o);if(made&&!gone)me.child('s').set(ss).catch(()=>{})},
  leave:async()=>{if(gone)return;gone=true;clearTimeout(timer);base.off('child_added',a);base.off('child_changed',b);base.off('child_removed',c);con.off('value',up);await me.onDisconnect().cancel();await me.remove()},push};
 return api};
let lobby=null;const room=()=>{if(!lobby){lobby=open('lobby');lobby.join=async n=>{const r=open(n);await r.push();return r}}return lobby};
self.claude={/* giờ chung của mọi máy */gio:()=>Date.now()+lech,use:async n=>{try{await ready}catch{return null}return n=='db'?db:n=='user'?user:n=='room'?room():null}};

/* hộp nhập biệt danh */
addEventListener('DOMContentLoaded',()=>{const d=document.getElementById('ten'),i=document.getElementById('tname'),show=()=>{i.value=load();d.showModal()};
 document.getElementById('doiten').onclick=show;
 document.getElementById('tform').onsubmit=async e=>{e.preventDefault();const v=clean(i.value);if(!v){i.focus();return}name=v;save(v);d.close();try{await ready;await rt.ref('names/'+uid).set(v)}catch{}};
 document.getElementById('tskip').onclick=()=>d.close();if(!load())show()});
}
