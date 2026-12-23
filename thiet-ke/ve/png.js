const z=require('zlib'),fs=require('fs');
const crc=b=>{let c=~0;for(const v of b){c^=v;for(let k=0;k<8;k++)c=c&1?c>>>1^0xedb88320:c>>>1}return~c>>>0};
module.exports=(b,file,s=1)=>{const W=b.w*s,H=b.h*s,r=Buffer.alloc((W*4+1)*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=b.d[(y/s|0)*b.w+(x/s|0)],o=y*(W*4+1)+1+x*4;r[o]=c&255;r[o+1]=c>>8&255;r[o+2]=c>>16&255;r[o+3]=c>>>24}
 const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const x=Buffer.concat([Buffer.from(t),d]),e=Buffer.alloc(4);e.writeUInt32BE(crc(x));return Buffer.concat([l,x,e])},h=Buffer.alloc(13);h.writeUInt32BE(W,0);h.writeUInt32BE(H,4);h[8]=8;h[9]=6;fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',h),ch('IDAT',z.deflateSync(r)),ch('IEND',Buffer.alloc(0))]))};
