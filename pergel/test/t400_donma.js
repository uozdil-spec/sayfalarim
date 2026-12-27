/* t400: büyük dosya açılırken sayfa donuyor mu? Gerçek açma yolu (openFile) bir Dosya nesnesiyle çağrılır;
   bu sırada her ~10 ms bir "kalp atışı" gönderilir, iki atış arası en uzun boşluk = en uzun donma.
   kosu.html?s=t400_donma.js&c={"n":3000,"m":200000}   n: ağaç bloğu yerleşimi, m: düz çizgi (DXF yapay üretilir)
   c={"url":"https://.../a.dwg"} verilirse o DWG/DXF indirilip açılır. */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),N=cfg.n!=null?cfg.n:3000,M=cfg.m!=null?cfg.m:200000,errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  if(cfg.dwg){/* DWG: çalışan (worker) yolu ile eski yol aynı veriyi veriyor mu (LibreDWG deney dosyaları, depoya konmaz) */
    const BU='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
    for(const f of ['example_2018.dwg','example_2000.dwg','2000/TS1.dwg','2018/Dynblocks.dwg','r14/Leader.dwg']){W.__F=BU+f;
      const q=await ev(`(async()=>{const b=await (await fetch(__F)).arrayBuffer();const t0=performance.now();const dbW=await dwgWork(b.slice(0),null);const t1=performance.now();
        const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(b,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const dbM=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const t2=performance.now();
        const RW=dwgToRaw(dbW),RM=dwgToRaw(dbM),J=o=>JSON.stringify(o,(k,v)=>v instanceof Uint8Array||ArrayBuffer.isView(v)?Array.from(v):v);const a=J(RW),c=J(RM);
        const iW=importRaw(dwgToRaw(dbW),'w'),iM=importRaw(dwgToRaw(dbM),'m');
        return {eq:a===c,la:a.length,lc:c.length,nW:iW.doc.entities.length,nM:iM.doc.entities.length,tw:Math.round(t1-t0),tm:Math.round(t2-t1)};})()`);
      chk(q.eq&&q.nW===q.nM&&q.nW>0,f+': çalışan yolu = eski yol (ham veri '+q.la+' / '+q.lc+' karakter, nesne '+q.nW+' / '+q.nM+'; çalışan '+q.tw+' ms, eski '+q.tm+' ms)');}
    W.__U=BU+'example_2018.dwg';}
  W.__N=N;W.__M=M;if(!cfg.dwg)W.__U=cfg.url||'';
  const r=await ev(`(async()=>{let file;
    if(__U){const b=await (await fetch(__U)).arrayBuffer();file=new File([b],__U.split('/').pop());}
    else{const L=[],P=(...a)=>{for(const x of a)L.push(String(x));};
      P('0','SECTION','2','HEADER','9','$INSUNITS','70','6','0','ENDSEC','0','SECTION','2','BLOCKS');
      P('0','BLOCK','8','0','2','GOVDE','70','0','10','0','20','0','30','0','0','CIRCLE','8','AGAC','10','0','20','0','30','0','40','0.3','0','ENDBLK','8','0');
      P('0','BLOCK','8','0','2','*U12','70','1','10','0','20','0','30','0');
      for(let i=0;i<150;i++){const a=i/150*2*Math.PI,b=(i+1)/150*2*Math.PI;P('0','LINE','8','AGAC','62','3','10',(2*Math.cos(a)).toFixed(6),'20',(2*Math.sin(a)).toFixed(6),'30','0','11',(2*Math.cos(b)).toFixed(6),'21',(2*Math.sin(b)).toFixed(6),'31','0');}
      P('0','INSERT','8','0','2','GOVDE','10','0','20','0','30','0');
      P('0','ENDBLK','8','0','0','ENDSEC','0','SECTION','2','ENTITIES');
      for(let i=0;i<__N;i++){const x=(i%100)*6,y=Math.floor(i/100)*6;P('0','INSERT','8','0','2','*U12','10',x,'20',y,'30','0','50',(i*13)%360);}
      for(let i=0;i<__M;i++){const x=(i%1000)*.6,y=-10-Math.floor(i/1000)*.6;P('0','LINE','8','YOL','10',x,'20',y,'30','0','11',x+.5,'21',y,'31','0');}
      for(let i=0;i<(__M/10|0);i++){const x=(i%300)*2,y=-500-Math.floor(i/300)*2;P('0','LWPOLYLINE','8','PL','90','4','70','1','10',x,'20',y,'10',x+1,'20',y,'10',x+1,'20',y+1,'10',x,'20',y+1);}
      P('0','ENDSEC','0','EOF');file=new File([L.join('\\n')],'t400.dxf');}
    /* evre süreleri (c.ph): genel işlevler sarılır */const PH={},TL=[];let T0=performance.now();const WR=f=>k=>function(...a){const t=performance.now(),r=f.apply(this,a);const done=()=>{const d=performance.now()-t;PH[k]=(PH[k]||0)+d;if(d>40)TL.push(k+'@'+Math.round(t-T0)+'+'+Math.round(d));};if(r&&typeof r.then==='function')r.then(done,done);else done();return r;};
    ${cfg.ph?['runS','parseDXF','importRaw','finishImport','loadDoc','rebuildAll','rebuildWires','fitExtents','dwgToRaw','fontsLoad','putRecent','autoSave','render','uiLayers','uiProps','uiTree','lytTabs','pushUndo','preOrigin','extents','setOrigin','zoomFit','indexLayers','pfSplit','prefabsToBlocks','uiStatus','uiHist','uiName','insFix','d2Flat','showUnits','impNotes'].map(k=>`if(typeof ${k}==='function')${k}=WR(${k})('${k}');`).join(''):''}
    /* uzun adım: üreteç adımları 80 ms'yi geçerse hangi üreteç (sıra) ve son ilerleme */
    ${cfg.ph?`{const RG=runG;let gi=0;runG=(g,t)=>{const id=++gi;let last='',k=0;const it={next(v){const a=performance.now(),r=g.next(v);const d=performance.now()-a;k++;if(d>80)TL.push('g'+id+'#'+k+'('+last+')@'+Math.round(a-T0)+'+'+Math.round(d));if(r&&r.value&&r.value.p!=null)last=r.value.p.toFixed(2);return r;}};return RG(it,t);};}`:''}
    /* kalp atışı: MessageChannel ile sürekli; iki atış arası boşluklar */
    const ch=new MessageChannel();let last=performance.now(),run=true,gmax=0,g200=0,gsum=0;const G=[];
    const BS=new Set();let bfix=0;ch.port1.onmessage=()=>{const B=$('#busy');if(B&&B.classList.contains('on')){if(BS.size<12)BS.add(B.textContent);if(getComputedStyle(B).position==='fixed')bfix=1;}const t=performance.now(),g=t-last;last=t;if(g>gmax)gmax=g;if(g>200){g200++;gsum+=g;G.push(Math.round(g)+'@'+Math.round(t-g-T0));}if(run)setTimeout(()=>ch.port2.postMessage(0),8);};ch.port2.postMessage(0);
    /* kare boşluğu: ekranın yenilenebildiği anlar arası en uzun süre */
    let fl=performance.now(),fmax=0;const fr=()=>{const t=performance.now();if(t-fl>fmax)fmax=t-fl;fl=t;if(run)requestAnimationFrame(fr);};requestAnimationFrame(fr);
    /* uzun görevler (tarayıcının kendi ölçüsü) */
    const LT=[];let po=null;try{po=new PerformanceObserver(l=>{for(const e of l.getEntries())LT.push(Math.round(e.duration));});po.observe({entryTypes:['longtask']});}catch(_){}
    const t0=performance.now();T0=t0;await openFile(file);const t1=performance.now();
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const t2=performance.now();
    await new Promise(r=>setTimeout(r,400));run=false;try{po&&po.disconnect();}catch(_){}
    const msg=($('#toast')&&$('#toast').textContent)||'',lg=[...document.querySelectorAll('#log div,#log span')].map(x=>x.textContent).filter(s=>/açıldı|opened/.test(s)).slice(-1)[0]||'';
    let ex=0;for(const e of doc.entities)if(e.t==='ins')ex+=insEnts(e).length;
    return {busy:[...BS],bfix,fmax:Math.round(fmax),n:doc.entities.length,ex,open:Math.round(t1-t0),first:Math.round(t2-t0),gmax:Math.round(gmax),g200,gsum:Math.round(gsum),G:G.slice(0,30).join(' '),lt:LT.sort((a,b)=>b-a).slice(0,8).join(' '),tl:TL.slice(0,60).join(' '),ph:Object.fromEntries(Object.entries(PH).map(([k,v])=>[k,Math.round(v)])),msg:msg.slice(0,200),lg:lg.slice(0,300)};})()`);
  log(JSON.stringify(r));
  if(!cfg.url&&!cfg.dwg){chk(r.n===N+M+(M/10|0),'nesne sayısı tam: '+r.n+' / '+(N+M+(M/10|0)));chk(r.ex===N*151,'blokların içi tam: '+r.ex);}
  const lim=cfg.lim||300;
  if(r.n<50000)log('· küçük dosya ('+r.n+' nesne), donma ölçütü uygulanmaz: ekran en uzun '+r.fmax+' ms, açılış '+r.open+' ms');else chk(r.fmax<=lim,'ekran en uzun '+r.fmax+' ms donuyor (≤ '+lim+' ms; zamanlayıcı kalp atışında en uzun boşluk '+r.gmax+' ms; açılış '+r.open+' ms, ilk görüntü '+r.first+' ms; 200 ms üstü boşluk '+r.g200+' kez, toplam '+r.gsum+' ms)');
  if(!cfg.dwg&&r.n>=50000)chk(r.busy.length>=3&&r.bfix&&r.busy.some(x=>/\d+%|%\d+/.test(x)),'açılırken tüm ekranı örten ilerleme yazısı gösterildi ('+r.busy.slice(0,6).join(' | ')+')');
  chk(errs.length===0,'sayfa hatası yok'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  log(`SONUÇ ${ok}/${ok+bad}`);
}
