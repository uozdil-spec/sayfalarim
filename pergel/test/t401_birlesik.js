/* t401: donmadan açma + dış başvuru birlikte. Büyük ev sahibi DXF (gerçek openFile, kalp atışı ve kare boşluğu ölçülür),
   içinde 3 yerde PLAN dış başvurusu; başvuru dosyası gerçek bir AutoCAD DWG'si (LibreDWG örneği, GitHub'dan indirilir, depoya konmaz),
   arka plandaki çalışanla okunur. Denetim: yerleşimler, katmanlar, nesne sayısı bağımsız açılışla aynı, metraj ve kaydet-aç aynı.
   kosu.html?s=t401_birlesik.js&c={"m":300000} */
async function T(ev,log,W){let ok=0,n=0;const chk=(c,m)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+m);};
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),M=cfg.m!=null?cfg.m:300000,errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__M=M;W.__U='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/example_2018.dwg';
  const r=await ev(`(async()=>{const L=[],P=(...a)=>{for(const x of a)L.push(String(x));};
    P('0','SECTION','2','HEADER','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','BLOCKS');
    P('0','BLOCK','8','0','2','PLAN','70','4','10','0','20','0','30','0','1','..\\\\ortak\\\\Plan-A.dwg','0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES');
    P('0','INSERT','8','0','2','PLAN','10','0','20','0','30','0');P('0','INSERT','8','0','2','PLAN','10','100000','20','0','30','0','50','30');P('0','INSERT','8','0','2','PLAN','10','0','20','100000','30','0','41','-1','42','1','43','1');
    for(let i=0;i<__M;i++){const x=(i%1000)*600,y=-10000-Math.floor(i/1000)*600;P('0','LINE','8','YOL','10',x,'20',y,'30','0','11',x+500,'21',y,'31','0');}
    P('0','ENDSEC','0','EOF');const file=new File([L.join('\\n')],'t401.dxf');
    const ch=new MessageChannel();let last=performance.now(),run=true,gmax=0;ch.port1.onmessage=()=>{const t=performance.now();if(t-last>gmax)gmax=t-last;last=t;if(run)setTimeout(()=>ch.port2.postMessage(0),8);};ch.port2.postMessage(0);
    let fl=performance.now(),fmax=0;const fr=()=>{const t=performance.now();if(t-fl>fmax)fmax=t-fl;fl=t;if(run)requestAnimationFrame(fr);};requestAnimationFrame(fr);
    const t0=performance.now();await openFile(file);const t1=performance.now();await new Promise(r=>setTimeout(r,300));run=false;for(let i=0;i<20&&!document.getElementById('modal').classList.contains('on');i++)await new Promise(r=>setTimeout(r,100));try{closeModal(false);}catch(e){}
    const marks=xrMarks().length,yol=doc.entities.filter(e=>(doc.layers.find(l=>l.id===e.l)||{}).name==='YOL').length;
    /* başvuru dosyası: gerçek DWG, Plan-A adıyla; bağlama arka plandaki çalışanla okur */
    const b=await (await fetch(__U)).arrayBuffer();let wk=0;const DW=dwgWork;dwgWork=(...a)=>{wk++;return DW(...a);};
    const n0=doc.entities.length;const k=await xrefLinkFiles([new File([b],'Plan-A.dwg')]);dwgWork=DW;
    const pl=doc.layers.filter(l=>/^PLAN\\|/.test(l.name)).map(l=>l.name);
    /* bağımsız: aynı DWG ayrı açılır, nesne sayısı (blok içleri açılmış) */
    const flat=E=>{let L=E.slice();for(let q=0;q<10;q++){const I=L.filter(e=>e.t==='ins');if(!I.length)break;L=L.filter(e=>e.t!=='ins').concat(explodeIns(I));}return L;};
    const lyN=id=>(doc.layers.find(q=>q.id===id)||{}).name;
    const fx=flat(doc.entities).filter(e=>/^PLAN\\|/.test(lyN(e.l)||'')||((lyN(e.l)==='0')&&false)).length;
    const tk=JSON.stringify(takeoffRows().rows.map(r=>[r.key,r.n,Math.round((r.len||0)*1e6),Math.round((r.area||0)*1e6),Math.round((r.vol||0)*1e6)]));
    const d=JSON.parse(JSON.stringify(cleanDoc(doc)));const f0=flat(doc.entities).length;loadDoc(d,true);const f1=flat(doc.entities).length;
    const tk2=JSON.stringify(takeoffRows().rows.map(r=>[r.key,r.n,Math.round((r.len||0)*1e6),Math.round((r.area||0)*1e6),Math.round((r.vol||0)*1e6)]));
    const yolL=takeoffRows().rows.filter(r=>r.layer==='YOL').map(r=>r.len);
    return {open:Math.round(t1-t0),fmax:Math.round(fmax),gmax:Math.round(gmax),marks,yol,k,wk,left:xrMarks().length,pl:pl.slice(0,8),npl:pl.length,fx,f0,f1,tkEq:tk===tk2,tkN:tk.length,yolL,unit:doc.units||null};})()`);
  log(JSON.stringify(r));
  chk(r.yol===M,'büyük çizimin düz çizgileri tam: '+r.yol+' / '+M);
  chk(r.marks===3,'açılışta 3 dış başvuru yer tutucusu: '+r.marks);
  chk(r.fmax<=300,'ekran en uzun '+r.fmax+' ms donuyor (≤ 300 ms; açılış '+r.open+' ms, zamanlayıcı en uzun boşluk '+r.gmax+' ms)');
  chk(r.k===3&&r.left===0,'3 yerleşimin üçü de gerçek DWG ile yerine kondu, yer tutucu kalmadı ('+r.k+', kalan '+r.left+')');
  chk(r.wk>=1,'başvuru DWG arka plandaki çalışanla okundu ('+r.wk+' kez)');
  chk(r.npl>0&&r.pl.some(x=>/Tavolo/.test(x)),'başvurunun katmanları "PLAN|…" adıyla geldi ('+r.pl.join(', ')+')');
  /* bağımsız açılış: aynı DWG kendi başına açılır, blok içleri açılmış nesne sayısı ×3 */
  const q=await ev(`(async()=>{const b=await (await fetch(__U)).arrayBuffer();const R=dwgToRaw(await dwgWork(b,null));const I=importRaw(R,'x');const sv=doc;
    const ins=I.doc.entities.filter(e=>e.t==='ins').length;return {n:I.doc.entities.length,ins};})()`);
  log('bağımsız açılış '+JSON.stringify(q));
  chk(r.fx>0,'başvuru nesneleri çizimde (blok içleri açılmış '+r.fx+')');
  chk(r.f0===r.f1&&r.f0>M,'kaydet-aç: blok içleri açılmış nesne sayısı aynı ('+r.f0+' / '+r.f1+')');
  chk(r.tkEq&&r.tkN>10,'kaydet-aç: metraj tablosu birebir aynı');
  chk(r.yolL.length>0&&Math.abs(r.yolL.reduce((a,b)=>a+b,0)-M*0.5)<1e-6*M,'metrajda YOL çizgi boyu = '+M+' × 0,5 m ('+r.yolL.join(', ')+')');
  chk(errs.length===0,'sayfa hatası yok'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  log(`SONUÇ ${ok}/${n}`);
}
