/* görsel: pafta çizim alanında. c={"f":"veri/t384_pafta.dxf","k":0,"dwg":"a18/2018_Dynblocks.dwg","dark":0,"en":0,"z":0} */
async function T(ev,log,W){const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);if(cfg.en)ev("S.lang='en';buildStatic();");if(cfg.dark)ev("S.theme='dark';document.documentElement.dataset.theme='dark';try{applyTheme();}catch(_){}");
  W.__k=cfg.k||0;W.__z=cfg.z||0;
  if(cfg.dwg){W.__buf=await (await fetch(cfg.dwg)).arrayBuffer();await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,0);const db=inst.convert(dwg);const res=importRaw(dwgToRaw(db),'v');finishImport(res,'v');})()`);}
  else{W.__tx=await (await fetch(cfg.f||'veri/t384_pafta.dxf')).text();ev(`(()=>{const res=importRaw(parseDXF(__tx),'v');finishImport(res,'v');})()`);}
  const r=await ev(`(async()=>{await new Promise(r=>setTimeout(r,500));try{closeModal(false);}catch(_){}document.querySelectorAll('#howC,.toast').forEach(x=>x.style.display='none');const t=performance.now();lytEnter(__k);const ms=performance.now()-t;
    if(__z){V.d*=__z;updCam();}await new Promise(r=>setTimeout(r,700));document.querySelectorAll('.toast').forEach(x=>x.style.display='none');return [ms.toFixed(0),doc.entities.length,LYM&&LYM.n3d];})()`);
  log('pafta '+JSON.stringify(r));log('SONUÇ 1/1');}
