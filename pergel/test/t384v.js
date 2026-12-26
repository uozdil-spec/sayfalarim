/* görsel: AutoCAD paftası penceresi. c={"f":"veri/t384_pafta.dxf","k":0} */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');
  W.__tx=await (await fetch(cfg.f||'veri/t384_pafta.dxf')).text();W.__k=cfg.k||0;W.__nod=cfg.nod||0;if(cfg.en)ev("S.lang='en';buildStatic();");if(cfg.dark)ev("S.theme='dark';document.documentElement.dataset.theme='dark';try{applyTheme();}catch(_){}");
  const r=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'v');finishImport(res,'v');await new Promise(r=>setTimeout(r,600));try{closeModal(false);}catch(_){}document.querySelectorAll('#howC').forEach(x=>x.style.display='none');if(doc.lyts&&!window.__nod)showLyt(window.__k);await new Promise(r=>setTimeout(r,500));return [(doc.lyts||[]).map(l=>l.nm+':'+l.vps.length),(document.getElementById('lyInfo')||{}).textContent];})()`);
  log('pafta '+JSON.stringify(r));log('SONUÇ 1/1');}
