/* t345: DWG/DXF gömülü nesneler (OLE2FRAME) ve dış resimler (IMAGE).
   - gerçek DWG (LibreDWG deney dosyası 2000/TS1.dwg, GitHub'dan indirilir): Paintbrush resmi, sunum akışı WMF + DIBStretchBlt → resim nesnesi,
     tarayıcının kendi BMP çözücüsüyle (Ole10Native) piksel karşılaştırma
   - bu testin kendi yazdığı bileşik dosya (CFB, küçük akışlar mini akışta) + kendi yazdığı EMF/WMF/DIB kayıtları → bilinen piksel renkleri
   - LibreOffice'in bir Excel tablosundan ürettiği EMF/WMF (fix/ole_tablo.*) çiziliyor mu
   - DXF 310 ikili verisi, IMAGE + IMAGEDEF → çerçeve + dosya adı, dosya seçilince resim yerinde, geri al
   kosu.html?s=t345_ole.js */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  const U8=a=>new W.Uint8Array(a),OP=u=>{W.__arg=u;return ev('olePic(__arg)');};
  /* --- bağımsız yazıcılar: küçük-sonlu baytlar, CFB, EMF, WMF, DIB --- */
  const B=()=>{const a=[];const o={a,u8:v=>{a.push(v&255);return o;},u16:v=>{a.push(v&255,(v>>8)&255);return o;},i16:v=>o.u16(v&0xffff),u32:v=>{a.push(v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255);return o;},i32:v=>o.u32(v>>>0),
    f32:v=>{const b=new ArrayBuffer(4);new DataView(b).setFloat32(0,v,true);a.push(...new Uint8Array(b));return o;},raw:b=>{for(const x of b)a.push(x);return o;},pad:n=>{while(a.length%n)a.push(0);return o;}};return o;};
  function cfb(streams){/* sektör 512; < 4096 bayt akışlar mini akışa (64 bayt), kök girdisi mini akışı taşır */
    const SS=512,MS=64,FREE=0xFFFFFFFF,EOC=0xFFFFFFFE,FATS=0xFFFFFFFD,names=Object.keys(streams);
    const mini=[],mfat=[],big=[],ent=[];for(const n of names){const d=streams[n];if(d.length<4096){const st=mfat.length,k=Math.max(1,Math.ceil(d.length/MS));for(let i=0;i<k;i++)mfat.push(i<k-1?st+i+1:EOC);const b=new Uint8Array(k*MS);b.set(d);mini.push(...b);ent.push({n,st,sz:d.length,mini:1});}
      else{ent.push({n,d,sz:d.length});}}
    const secs=[],fat=[];const alloc=bytes=>{const k=Math.max(1,Math.ceil(bytes.length/SS)),st=secs.length;for(let i=0;i<k;i++){const s=new Uint8Array(SS);s.set(bytes.subarray(i*SS,(i+1)*SS));secs.push(s);fat.push(i<k-1?st+i+1:EOC);}return st;};
    const dirN=Math.ceil((names.length+1)/4),dirPh=[];for(let i=0;i<dirN;i++){secs.push(null);fat.push(i<dirN-1?secs.length:EOC);dirPh.push(secs.length-1);}
    const mfb=new Uint8Array(Math.max(1,Math.ceil(mfat.length*4/SS))*SS).fill(255);const dvm=new DataView(mfb.buffer);mfat.forEach((v,i)=>dvm.setUint32(i*4,v,true));const mf0=mfat.length?alloc(mfb):EOC;
    const ms0=mini.length?alloc(new Uint8Array(mini)):EOC;for(const e of ent)if(!e.mini)e.st=alloc(e.d);
    const nf=Math.ceil((secs.length+2)/(SS/4)),f0=secs.length;for(let i=0;i<nf;i++){secs.push(null);fat.push(FATS);}
    const dir=new Uint8Array(dirN*SS),dd=new DataView(dir.buffer),put=(i,nm,t,st,sz,child)=>{const o=i*128;for(let k=0;k<nm.length;k++)dd.setUint16(o+k*2,nm.charCodeAt(k),true);dd.setUint16(o+64,(nm.length+1)*2,true);dir[o+66]=t;dir[o+67]=1;
      dd.setUint32(o+68,0xFFFFFFFF,true);dd.setUint32(o+72,0xFFFFFFFF,true);dd.setUint32(o+76,child,true);dd.setUint32(o+116,st,true);dd.setUint32(o+120,sz,true);};
    put(0,'Root Entry',5,ms0,mini.length,ent.length?1:0xFFFFFFFF);ent.forEach((e,i)=>{put(i+1,e.n,2,e.st,e.sz,0xFFFFFFFF);if(i+1<ent.length)dd.setUint32((i+1)*128+72,i+2,true);});
    for(let i=0;i<dirN;i++)secs[dirPh[i]]=dir.subarray(i*SS,(i+1)*SS);
    const fb=new Uint8Array(nf*SS).fill(255),df=new DataView(fb.buffer);fat.forEach((v,i)=>df.setUint32(i*4,v,true));for(let i=0;i<nf;i++)secs[f0+i]=fb.subarray(i*SS,(i+1)*SS);
    const h=new Uint8Array(SS),dh=new DataView(h.buffer);[0xD0,0xCF,0x11,0xE0,0xA1,0xB1,0x1A,0xE1].forEach((v,i)=>h[i]=v);dh.setUint16(24,0x3E,true);dh.setUint16(26,3,true);dh.setUint16(28,0xFFFE,true);dh.setUint16(30,9,true);dh.setUint16(32,6,true);
    dh.setUint32(44,nf,true);dh.setUint32(48,dirPh[0],true);dh.setUint32(56,4096,true);dh.setUint32(60,mf0,true);dh.setUint32(64,mfat.length?mfb.length/SS:0,true);dh.setUint32(68,EOC,true);dh.setUint32(72,0,true);
    for(let i=0;i<109;i++)dh.setUint32(76+i*4,i<nf?f0+i:FREE,true);
    const out=new Uint8Array(SS*(secs.length+1));out.set(h,0);secs.forEach((s,i)=>out.set(s,(i+1)*SS));return out;}
  const pres=(cf,data)=>{const b=B();b.i32(-1).u32(cf).u32(4).u32(1).i32(-1).u32(2).u32(0).u32(2540).u32(1270).u32(data.length).raw(data);return new Uint8Array(b.a);};
  const wrap=c=>{const h=new Uint8Array(0x80+c.length);h.set(c,0x80);return h;};/* AutoCAD'in 0x80 baytlık başlığı + CFB */
  const COL=(r,g,b)=>r|(g<<8)|(b<<16);
  function emf(){/* 200×100 aygıt birimi: sol yarı kırmızı dolu dikdörtgen, sağ üstte mavi üçgen (POLYGON16), siyah 'Ab' yazısı */
    const R=[];const rec=(t,f)=>{const b=B();f(b);b.pad(4);R.push([t,b.a]);};
    rec(17,b=>b.u32(1));rec(39,b=>b.u32(1).u32(0).u32(COL(255,0,0)).u32(0));rec(37,b=>b.u32(1));rec(37,b=>b.u32(0x80000008));
    rec(43,b=>b.i32(0).i32(0).i32(100).i32(100));
    rec(39,b=>b.u32(2).u32(0).u32(COL(0,0,255)).u32(0));rec(37,b=>b.u32(2));rec(86,b=>b.i32(120).i32(5).i32(195).i32(45).u32(3).i16(120).i16(5).i16(195).i16(5).i16(158).i16(45));
    rec(82,b=>{b.u32(3).i32(-30).i32(0).i32(0).i32(0).i32(400).u8(0).u8(0).u8(0).u8(0).u8(0).u8(0).u8(0).u8(0);const f='Arial';for(let i=0;i<32;i++)b.u16(i<f.length?f.charCodeAt(i):0);});
    rec(37,b=>b.u32(3));rec(24,b=>b.u32(0));rec(22,b=>b.u32(24));
    rec(84,b=>{b.i32(0).i32(0).i32(0).i32(0).u32(1).f32(1).f32(1).i32(130).i32(90).u32(2).u32(76).u32(0).i32(0).i32(0).i32(0).i32(0).u32(0);b.u16(65).u16(98);});
    rec(14,b=>b.u32(0).u32(0).u32(20));
    const body=R.map(([t,a])=>{const b=B();b.u32(t).u32(8+a.length).raw(a);return b.a;}).flat();
    const h=B();h.u32(1).u32(88).i32(0).i32(0).i32(199).i32(99).i32(0).i32(0).i32(5292).i32(2646).u32(0x464D4520).u32(0x10000).u32(88+body.length).u32(R.length+1).u16(4).u16(0).u32(0).u32(0).u32(0).i32(1000).i32(500).i32(264).i32(132);
    return new Uint8Array([...h.a,...body]);}
  function wmf(){/* pencere 0,0..400×200: yeşil dolu dikdörtgen tüm sol yarı (koyu yeşil kalem), sağda sarı çokgen */
    const R=[];const rec=(fn,f)=>{const b=B();f(b);b.pad(2);R.push([fn,b.a]);};
    rec(0x20B,b=>b.i16(0).i16(0));rec(0x20C,b=>b.i16(200).i16(400));
    rec(0x2FC,b=>b.u16(0).u32(COL(0,200,0)).u16(0));rec(0x2FA,b=>b.u16(5).i16(0).i16(0).u32(0));rec(0x12D,b=>b.u16(0));rec(0x12D,b=>b.u16(1));
    rec(0x41B,b=>b.i16(200).i16(200).i16(0).i16(0));
    rec(0x2FC,b=>b.u16(0).u32(COL(255,220,0)).u16(0));rec(0x12D,b=>b.u16(2));rec(0x324,b=>b.u16(4).i16(250).i16(50).i16(390).i16(50).i16(390).i16(150).i16(250).i16(150));
    rec(0,()=>{});const body=R.map(([fn,a])=>{const b=B();b.u32((6+a.length)/2).u16(fn).raw(a);return b.a;}).flat();
    const h=B();h.u16(1).u16(9).u16(0x300).u32((18+body.length)/2).u16(3).u32(20).u16(0);return new Uint8Array([...h.a,...body]);}
  function dib(bc,w,h,px,pal){/* px(x,y) → [r,g,b] (y=0 üst satır); dosya aşağıdan yukarı satır */
    const b=B();b.u32(40).i32(w).i32(h).u16(1).u16(bc).u32(0).u32(0).i32(2835).i32(2835).u32(pal?pal.length:0).u32(0);if(pal)for(const c of pal)b.u8(c[2]).u8(c[1]).u8(c[0]).u8(0);
    for(let y=h-1;y>=0;y--){const r=B();if(bc===1){let by=0,n=0;for(let x=0;x<w;x++){by=(by<<1)|px(x,y);n++;if(n===8){r.u8(by);by=0;n=0;}}if(n)r.u8(by<<(8-n));}
      else for(let x=0;x<w;x++){const v=px(x,y);if(bc===8)r.u8(v);else if(bc===24)r.u8(v[2]).u8(v[1]).u8(v[0]);else r.u8(v[2]).u8(v[1]).u8(v[0]).u8(0);}r.pad(4);b.raw(r.a);}return new Uint8Array(b.a);}
  const pix=async(src,pts,cw)=>{W.__src=src;W.__pts=pts;return await ev(`(async()=>{const im=new Image();im.src=__src;await im.decode();const c=document.createElement('canvas');c.width=${cw?cw[0]:0}||im.naturalWidth;c.height=${cw?cw[1]:0}||im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
      const D=x.getImageData(0,0,c.width,c.height).data;return {w:im.naturalWidth,h:im.naturalHeight,p:__pts.map(q=>{const i=(Math.round(q[1]*(c.height-1))*c.width+Math.round(q[0]*(c.width-1)))*4;return [D[i],D[i+1],D[i+2]];})};})()`);};
  const near=(a,b,t=40)=>a&&Math.abs(a[0]-b[0])<=t&&Math.abs(a[1]-b[1])<=t&&Math.abs(a[2]-b[2])<=t;
  /* 1. kendi EMF'imiz, CFB içinde OlePres (CF 14), AutoCAD başlığıyla */
  {const E=emf(),C=wrap(cfb({'\u0001CompObj':new Uint8Array(40),'\u0002OlePres000':pres(14,E)})),r=OP(U8(C));
    chk(!!r.src&&r.kind==='emf','EMF sunum akışı çizildi ('+r.kind+', '+r.w+'×'+r.h+')');
    if(r.src){const q=await pix(r.src,[[.25,.5],[.79,.22],[.6,.8],[.98,.98]]);chk(Math.abs(r.w/r.h-2)<.02,'EMF en/boy 200×100 aygıt birimi → '+r.w+'×'+r.h);
      chk(near(q.p[0],[255,0,0]),'EMF: sol yarı kırmızı '+JSON.stringify(q.p[0]));chk(near(q.p[1],[0,0,255]),'EMF: sağ üst üçgen mavi '+JSON.stringify(q.p[1]));chk(near(q.p[3],[255,255,255],8),'EMF: boş yer beyaz');
      const t=await ev(`(async()=>{const im=new Image();im.src=__src;await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);const W2=c.width,H2=c.height,D=x.getImageData(Math.round(W2*.6),Math.round(H2*.6),Math.round(W2*.2),Math.round(H2*.35)).data;let n=0;for(let i=0;i<D.length;i+=4)if(D[i]<90&&D[i+1]<90&&D[i+2]<90)n++;return n;})()`);
      chk(t>50,'EMF: yazı çizildi (yazı bölgesinde '+t+' koyu piksel)');}}
  /* 2. kendi WMF'imiz mini akışta (< 4096 bayt), CF 3 */
  {const M=wmf(),C=wrap(cfb({'\u0002OlePres000':pres(3,M)})),r=OP(U8(C));chk(M.length<4000&&!!r.src&&r.kind==='wmf','WMF mini akıştan okundu ve çizildi ('+M.length+' bayt)');
    if(r.src){const q=await pix(r.src,[[.25,.5],[.8,.5],[.8,.1]]);chk(Math.abs(r.w/r.h-2)<.02,'WMF en/boy pencere 400×200 → '+r.w+'×'+r.h);chk(near(q.p[0],[0,200,0]),'WMF: sol yarı yeşil '+JSON.stringify(q.p[0]));chk(near(q.p[1],[255,220,0]),'WMF: sağ çokgen sarı '+JSON.stringify(q.p[1]));chk(near(q.p[2],[255,255,255],8),'WMF: çokgen dışı beyaz');}}
  /* 3. DIB (CF 8): 1, 8, 24, 32 bit */
  {const P=(x,y)=>x<2?(y<2?[255,0,0]:[0,0,255]):(y<2?[0,255,0]:[255,255,255]);const pal=[[255,0,0],[0,0,255],[0,255,0],[255,255,255]];
    for(const bc of [1,8,24,32]){const px=bc===8?(x,y)=>x<2?(y<2?0:1):(y<2?2:3):bc===1?(x,y)=>(x+y)&1:P,pl=bc===8?pal:bc===1?[[0,0,0],[255,255,0]]:null;
      const C=wrap(cfb({'\u0002OlePres000':pres(8,dib(bc,4,4,px,pl))})),r=OP(U8(C));
      if(!r.src){chk(false,'DIB '+bc+' bit çizilemedi '+JSON.stringify(r));continue;}const q=await pix(r.src,[[0,0],[0,1],[1,0],[1,1]]);
      const exp=bc===1?[[0,0,0],[0,0,0],[255,255,0],[255,255,0]].map((c,i)=>c)&&[[0,0,0],[255,255,0],[255,255,0],[0,0,0]]:[[255,0,0],[0,0,255],[0,255,0],[255,255,255]];
      chk(q.w===4&&q.h===4&&q.p.every((c,i)=>near(c,exp[i],2)),'DIB '+bc+' bit: köşe renkleri '+JSON.stringify(q.p));}}
  /* 4. sunum yok, Ole10Native içinde PNG (paket nesnesi) → PNG baytları aynen */
  {const png=await ev(`(()=>{const c=document.createElement('canvas');c.width=3;c.height=2;const x=c.getContext('2d');x.fillStyle='#ff00ff';x.fillRect(0,0,3,2);return c.toDataURL('image/png');})()`);
    const pb=Uint8Array.from(atob(png.split(',')[1]),c=>c.charCodeAt(0)),hd=B();hd.u32(0).u16(2).raw([...'foto.png'].map(c=>c.charCodeAt(0))).u8(0).raw([...'C:\\foto.png'].map(c=>c.charCodeAt(0))).u8(0).u32(0x30000).u32(0).u32(pb.length).raw(pb);
    const C=wrap(cfb({'\u0001Ole10Native':new Uint8Array(hd.a)})),r=OP(U8(C));chk(r.kind==='png'&&r.src==='data:image/png;base64,'+png.split(',')[1],'paket nesnesindeki PNG aynen alındı');}
  /* 5. dürüst ret: önizlemesiz nesne, bozuk veri */
  {const r1=OP(U8(wrap(cfb({'Workbook':new Uint8Array(5000)})))),r2=OP(U8(new Uint8Array(300).fill(7)));chk(r1.why==='nopres'&&!r1.src,'önizlemesiz Excel nesnesi: '+r1.why);chk(r2.why==='nocfb','bozuk veri: '+r2.why);
    chk(await ev(`oleWhyT(['nopres'],'tr')==='içinde önizleme resmi yok'&&oleWhyT(['draw'],'en').startsWith('its preview')`),'nedenler TR/EN yazılıyor');}
  /* 6. LibreOffice'in Excel tablosundan ürettiği EMF ve WMF */
  for(const fx of ['ole_tablo.emf','ole_tablo.wmf']){const b=new Uint8Array(await (await fetch('fix/'+fx)).arrayBuffer());W.__b=U8(b);
    const r=await ev(`(()=>{const c=__b[0]===1?oleEmf(__b,0,__b.length):oleWmf(__b,0,__b.length);if(!c)return null;const x=c.getContext('2d'),D=x.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<D.length;i+=4)if(D[i]<120&&D[i+1]<120&&D[i+2]<120)n++;return {w:c.width,h:c.height,n,f:n/(c.width*c.height)};})()`);
    chk(r&&r.n>500,fx+': tablo çizildi, '+(r?r.w+'×'+r.h+', koyu piksel '+r.n+' (%'+(r.f*100).toFixed(2)+')':'çizilemedi'));}
  /* 7. gerçek DWG: TS1 (Paintbrush resmi) */
  {const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/2000/TS1.dwg';let buf=null;try{buf=await (await fetch(RAW)).arrayBuffer();}catch(e){}
    if(!buf)chk(false,'TS1.dwg indirilemedi');else{W.__buf=buf;
      const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
        const o=db.entities.find(e=>e.type==='OLE2FRAME');const res=importRaw(dwgToRaw(db),'TS1');finishImport(res,'TS1.dwg');await new Promise(r=>setTimeout(r,300));
        const im=doc.entities.filter(e=>e.t==='img'),u=oleHex(o.binaryData);let k=0;while(!(u[k]===0xD0&&u[k+1]===0xCF))k++;const F=cfbRead(u.subarray(k)),nat=F.get('\\u0001Ole10Native');let b=4;while(!(nat[b]===0x42&&nat[b+1]===0x4D))b++;
        return {nole:res.nole,nolep:res.nolep,im:im.map(e=>({p:e.p,w:e.w,h:e.h,rot:e.rot,nm:e.nm,src:e.src})),fr:[o.leftUpPoint,o.rightDownPoint],bmp:'data:image/bmp;base64,'+oleB64(nat.subarray(b)),msg:($('#toast')||{}).textContent||''};})()`);
      chk(R.nolep===1&&R.nole===0&&R.im.length===1,'TS1: gömülü resim resim nesnesi oldu (çerçeve yalnız değil)');
      if(R.im.length){const e=R.im[0],a=R.fr[0],b=R.fr[1];chk(Math.abs(e.p[0]-a.x)<1e-9&&Math.abs(e.p[1]-b.y)<1e-9&&Math.abs(e.w-(b.x-a.x))<1e-9&&Math.abs(e.h-(a.y-b.y))<1e-9,'TS1: resim OLE çerçevesinin yerinde ve boyunda ('+e.w.toFixed(3)+'×'+e.h.toFixed(3)+')');
        /* tarayıcının kendi BMP çözücüsüyle karşılaştır: ikisi de 60×40'a küçültülür */
        W.__a=e.src;W.__b2=R.bmp;const d=await ev(`(async()=>{const g=async s=>{const im=new Image();im.src=s;await im.decode();const c=document.createElement('canvas');c.width=60;c.height=40;const x=c.getContext('2d');x.drawImage(im,0,0,60,40);return {d:x.getImageData(0,0,60,40).data,w:im.naturalWidth,h:im.naturalHeight};};
          const A=await g(__a),Bm=await g(__b2);let s=0,m=0;for(let i=0;i<A.d.length;i+=4)for(let k=0;k<3;k++){const v=Math.abs(A.d[i+k]-Bm.d[i+k]);s+=v;if(v>m)m=v;}return {avg:s/(A.d.length*.75),m,aw:A.w,ah:A.h,bw:Bm.w,bh:Bm.h};})()`);
        chk(d.avg<4,'TS1: çizilen önizleme Paintbrush BMP ile aynı (ortalama fark '+d.avg.toFixed(2)+'/255, BMP '+d.bw+'×'+d.bh+', çizim '+d.aw+'×'+d.ah+')');}
      chk(/önizleme resmiyle çizildi|drawn from their own preview picture/.test(R.msg)&&!/yalnız çerçevesi|embedded object\(s\)[^·]*frame/.test(R.msg),'TS1: açılış iletisi: '+R.msg.slice(0,140));
      const sv=await ev(`(()=>{const j=JSON.parse(JSON.stringify(cleanDoc(doc)));const n=j.entities.filter(e=>e.t==='img'&&/^data:image\\/png/.test(e.src)).length;loadDoc(j,true);return [n,doc.entities.filter(e=>e.t==='img').length];})()`);
      chk(sv[0]===1&&sv[1]===1,'TS1: kaydet-aç sonrası resim duruyor');}}
  /* 8. DXF: OLE2FRAME 310 ikili satırları, IMAGE + IMAGEDEF */
  {const E=emf(),C=wrap(cfb({'\u0002OlePres000':pres(14,E)}));const hx=[...C].map(v=>v.toString(16).padStart(2,'0').toUpperCase()).join(''),L310=[];for(let i=0;i<hx.length;i+=254)L310.push('310',hx.slice(i,i+254));
    const dx=['0','SECTION','2','ENTITIES','0','OLE2FRAME','8','0','10','200','20','300','30','0','11','260','21','250','31','0','90',String(C.length),...L310,
      '0','IMAGE','8','RESIM','10','10','20','20','30','0','11','0.5','21','0','31','0','12','0','22','0.5','32','0','13','40','23','20','340','2A',
      '0','IMAGE','8','RESIM','10','100','20','20','30','0','11','0','21','0.25','31','0','12','-0.25','22','0','32','0','13','40','23','20','340','2B','0','ENDSEC',
      '0','SECTION','2','OBJECTS','0','IMAGEDEF','5','2A','1','C:\\Proje\\Resimler\\Harita.PNG','0','IMAGEDEF','5','2B','1','..\\yok.jpg','0','ENDSEC','0','EOF'].join('\n');
    W.__dx=dx;const r=await ev(`(async()=>{const res=importRaw(parseDXF(__dx),'t345');finishImport(res,'t345.dxf');await new Promise(r=>setTimeout(r,900));const m0=$('#modal').classList.contains('on')?$('#modal').textContent.slice(0,30):'';closeModal(false);await new Promise(r=>setTimeout(r,1100));const md=$('#modal').classList.contains('on')?$('#modal').textContent:'';closeModal(false);
      const E=doc.entities;return {nolep:res.nolep,nimg:res.nimg,imgF:res.imgF,img:E.filter(e=>e.t==='img').map(e=>[e.p,e.w,e.h]),fr:E.filter(e=>e.xr).map(e=>[e.xr.b,e.pts]),tx:E.filter(e=>e.xrl).map(e=>[e.text,e.xrl]),md,m0,msg:($('#toast')||{}).textContent||''};})()`);
    chk(r.nolep===1&&r.img.length===1&&Math.abs(r.img[0][0][0]-200)<1e-9&&Math.abs(r.img[0][0][1]-250)<1e-9&&Math.abs(r.img[0][1]-60)<1e-9&&Math.abs(r.img[0][2]-50)<1e-9,'DXF: 310 verisinden EMF çizildi, çerçeve yerinde 60×50');
    chk(r.nimg===2&&r.fr.length===2&&r.tx.length===2&&r.imgF.join()==='Harita.PNG,yok.jpg','DXF: 2 dış resim çerçeve + dosya adı ('+r.imgF.join(', ')+')');
    const f0=r.fr.find(q=>q[0]==='Harita.PNG');chk(f0&&JSON.stringify(f0[1].map(q=>q.slice(0,2)))===JSON.stringify([[10,20],[30,20],[30,30],[10,30]]),'DXF: çerçeve = u×40, v×20 ('+JSON.stringify(f0&&f0[1].map(q=>q.slice(0,2)))+')');
    const f1=r.fr.find(q=>q[0]==='yok.jpg');chk(f1&&Math.hypot(f1[1][1][0]-100,f1[1][1][1]-30)<1e-9&&Math.hypot(f1[1][3][0]-95,f1[1][3][1]-20)<1e-9,'DXF: döndürülmüş resim çerçevesi (90°)');
    chk(/Harita\.PNG/.test(r.md)&&/Resim dosyalarını seç|Choose picture files/.test(r.md),'açılışta (birim sorusundan sonra) dış resim penceresi soruyor (önce: '+r.m0+')');
    /* dosya seçilince: adı eşleşen (büyük/küçük harf fark etmez) resim yerine konur; eşleşmeyen çerçeve kalır; geri al */
    const lk=await ev(`(async()=>{const c=document.createElement('canvas');c.width=8;c.height=4;const x=c.getContext('2d');x.fillStyle='#00aa00';x.fillRect(0,0,8,4);const bl=await new Promise(r=>c.toBlob(r,'image/png'));
      const n0=doc.entities.length,n=await imgLinkFiles([new File([bl],'harita.png',{type:'image/png'}),new File([bl],'baska.png',{type:'image/png'})]);
      const im=doc.entities.filter(e=>e.t==='img'&&e.nm==='Harita.PNG'),lf=doc.entities.filter(e=>e.xr).map(e=>e.xr.b),lt=doc.entities.filter(e=>e.xrl).length;undo();
      return {n,im:im.map(e=>[e.p,e.w,e.h,e.rot]),lf,lt,back:doc.entities.filter(e=>e.xr).length,n0,n1:doc.entities.length};})()`);
    chk(lk.n===1&&lk.im.length===1&&JSON.stringify(lk.im[0][0].slice(0,2))==='[10,20]'&&Math.abs(lk.im[0][1]-20)<1e-9&&Math.abs(lk.im[0][2]-10)<1e-9&&Math.abs(lk.im[0][3])<1e-9,'resim bağlandı: yerinde 20×10 '+JSON.stringify(lk.im[0]));
    chk(lk.lf.join()==='yok.jpg'&&lk.lt===1,'eşleşmeyen dış resim çerçeve + adıyla kaldı');chk(lk.back===2&&lk.n1===lk.n0,'geri al: iki çerçeve geri geldi');}
  log('hatalar: '+JSON.stringify(errs));chk(!errs.length,'sayfa hatası yok');
  log('SONUÇ '+ok+'/'+(ok+bad)+(bad?' HATA':' TAMAM'));
}
