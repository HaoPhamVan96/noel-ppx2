/* Phòng chờ và danh sách phòng, dùng chung cho Tiến Lên và Xì Dách. Kiểu ở bai/bai.css (.phc, .phx, .pht).
   Tạo phòng thì ngồi chờ ở đây, chủ phòng bấm Bắt đầu mới chia bài. Vào chơi và Xem là hai nút riêng. */
self.PHONG=(()=>{
const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e},btn=(t,f,c)=>{const b=el('button',t,c);b.type='button';b.onclick=f;return b};
/* gom quảng cáo phòng ở sảnh thành danh sách. k: tên ô quảng cáo, max: số ghế */
const gom=(peers,k,max,boQua,ten)=>{const m=new Map;for(const p of peers){const d=p.presence[k];if(!d||typeof d!='object'||!/^\d{4}$/.test(d.r))continue;const o=m.get(d.r)||{r:d.r,n:0,w:0,nm:[],chu:'',cho:0};d.w?o.w++:(o.n++,o.nm.push(ten(d.n)));if(d.c){o.chu=ten(d.n);o.cho=d.s?0:1}m.set(d.r,o)}
 return[...m.values()].filter(o=>o.r!==boQua&&(o.n||o.chu)).sort((a,b)=>(a.n>=max)-(b.n>=max)||b.cho-a.cho||b.n-a.n)};
const hang=(d,max,vao)=>{const l=el('li'),s=el('span',`Phòng của ${d.chu||d.nm[0]} `,'t');s.append(el('em',d.cho?'Đang chờ':'Đang chơi','pht'+(d.cho?' c':'')),el('small',`Mã ${d.r}, ${d.n}/${max} người${d.w?`, ${d.w} người xem`:''}${d.nm.length>1?': '+d.nm.slice(0,max).join(', '):''}`));l.append(s);
 if(d.n<max)l.append(btn('Vào chơi',()=>vao(d.r)));else l.append(el('span','Đủ người','phd'));l.append(btn('Xem',()=>vao(d.r,1),'white w'));return l};
const tom=(a,max,khong)=>{const c=a.filter(d=>d.cho&&d.n<max).length;return c?`${c} phòng đang chờ người, vào chơi liền`:a.length?`${a.length} phòng đang chơi`:khong};
/* màn phòng chờ. o: phần tử chứa; d: {code,max,ghe,me,chu,xem,mat,mauMay} ; f: các nút */
const ve=(o,d,f)=>{const k=JSON.stringify([d.code,d.ghe,d.me,d.chu,d.xem]);if(o.dataset.k===k)return;o.dataset.k=k;
 const ng=d.ghe.map((q,s)=>[q,s]).filter(([q])=>!q.b),chu=ng.find(([q])=>q.chu)?.[0].n||'chủ phòng',g=el('div',null,'phg'+(d.max>4?' s':''));g.style.setProperty('--n',d.max>4?3:d.max);
 for(let i=0;i<d.max;i++){const x=ng[i],c=el('div',null,'phs'+(x?x[1]===d.me?' me':'':' trg'));if(x){const v=el('canvas');v.width=v.height=220;d.mat(v,x[1]);c.append(v,el('b',x[0].n+(x[1]===d.me?' (bạn)':'')),el('small',x[0].chu?'Chủ phòng':'Đã vào'))}else c.append(el('span','+'),el('b','Ghế trống'),el('small','Đang chờ người'));g.append(c)}
 const n=el('div',null,'phn'),xem=d.me<0;if(d.chu)n.append(btn('Bắt đầu',f.batDau));else if(xem&&ng.length<d.max)n.append(btn('Vào chơi',f.vao));n.append(btn('Mời bạn bè',f.moi,'w'));if(!d.chu&&!xem)n.append(btn('Ra ngồi xem',f.xem,'w'));n.append(btn('Rời phòng',f.roi,'w'));
 const thieu=ng.length<4;o.replaceChildren(el('h3','Phòng '+d.code),el('p',xem?`Bạn đang ngồi xem. ${chu} bấm Bắt đầu là vào ván.`:d.chu?ng.length>1?thieu?'Bấm Bắt đầu khi cả nhóm sẵn sàng. Thiếu người thì máy ngồi thế.':'Đủ người rồi, bấm Bắt đầu thôi!':'Ai cũng thấy phòng này rồi. Đợi thêm người, hoặc bấm Bắt đầu để chơi với máy.':`Đợi ${chu} bấm Bắt đầu.`),g,el('p',d.xem.length?`Đang xem: ${d.xem.slice(0,8).join(', ')}${d.xem.length>8?` và ${d.xem.length-8} người nữa`:''}`:'Chưa có ai ngồi xem','phk'),n)};
/* thanh báo đang xem khi ván đang chơi */
const thanh=(o,hien,con,vao)=>{o.hidden=!hien;const k=con?'1':'0';if(!hien||o.dataset.k===k)return;o.dataset.k=k;o.replaceChildren(el('b','Đang xem'),...(con?[btn('Vào chơi',vao)]:[el('span','Bàn đủ người')]))};
return{gom,hang,tom,ve,thanh,DAI:864e5};
})();
