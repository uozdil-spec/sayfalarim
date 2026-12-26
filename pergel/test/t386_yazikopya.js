/* t386: AutoCAD yazı tipli (txt, SHX benzeri tek çizgi) yazılar geri al, kaydet-aç ve kopyala sonrası da çizilir.
   HATA (24.12.2026'dan beri canlıda): yazının çizgi önbelleği kopyada boş nesne olarak geliyordu; ilk böyle yazıda hata çıkıp ondan sonraki tüm yazılar çizilmiyordu. */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t384_pafta.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t386');finishImport(res,'t386');await new Promise(r=>setTimeout(r,300));try{closeModal(false);}catch(_){}
    const run=()=>{try{TXL.k=null;drawOverlay();return 'ok';}catch(e){return String(e).slice(0,60);}};const o={fn:(doc.entities.find(e=>e.t==='text')||{}).fn};o.a=run();
    pushUndo();doc.entities.push({t:'line',id:doc.nextId++,l:doc.layers[0].id,p1:[0,0,0],p2:[1,1,0]});undo();await new Promise(r=>setTimeout(r,100));o.u=run();
    const J=JSON.stringify(cleanDoc(doc));o.clean=!/"_hp"|"_hs"|"_hk"/.test(J);loadDoc(JSON.parse(J));await new Promise(r=>setTimeout(r,200));o.l=run();
    const t=doc.entities.find(e=>e.t==='text');const c=cloneEnt(t);c.id=doc.nextId++;c.p=[c.p[0]+50,c.p[1],0];doc.entities.push(c);rebuildAll();o.c=run();return o;})()`);
  log(JSON.stringify(A));
  chk(A.fn==='txt'&&A.a==='ok','txt yazı tipli yazılar çiziliyor');
  chk(A.u==='ok','geri al sonrası yazılar çiziliyor: '+A.u);
  chk(A.clean,'kayda yazı çizgi önbelleği yazılmıyor');
  chk(A.l==='ok','kaydet-aç sonrası yazılar çiziliyor: '+A.l);
  chk(A.c==='ok','kopyalanan yazı çiziliyor: '+A.c);
  log('SONUÇ '+ok+'/'+(ok+bad));}
