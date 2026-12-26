/* t389 görsel: ?k=dxf (veri/t389_2018.dxf) ya da ?k=dwg (a18/example_2018.dwg) 3B görünüşte açar; ekran görüntüsünü dışarıdan al */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
 const k=new URLSearchParams(location.search).get('k')||'dxf';
 if(k==='dxf'){W.__tx=await (await fetch('veri/t389_2018.dxf')).text();log(await ev(`(()=>{const res=importRaw(parseDXF(__tx),'t389');res.doc.units='mm';finishImport(res,'t389.dxf');try{closeModal(false);}catch(e){}return (document.getElementById('toast')||{}).innerText||'';})()`));}
 else{W.__buf=await (await fetch(k==='dwg'?'a18/example_2018.dwg':'a2000/'+k)).arrayBuffer();log(await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const raw=dwgToRaw(inst.convert(inst.dwg_read_data(__buf,0)),inst);const res=importRaw(raw,'example');finishImport(res,'example_2018.dwg');try{closeModal(false);}catch(e){}return (document.getElementById('toast')||{}).innerText||'';})()`));}
 await new Promise(r=>setTimeout(r,1500));
 log(await ev(`(()=>{if(doc.d2)try{d2Set(false);}catch(e){}tweenView(VIEWS.iso);return 'ok '+doc.entities.filter(e=>e.acis).length;})()`));
 await new Promise(r=>setTimeout(r,1500));
 if(k==='dwg')log(await ev(`(()=>{const e=doc.entities.find(x=>x.acis==='3DSOLID');const ids=[e.id];try{zoomFit(ids);}catch(x){zoomFit();}return 'zoom';})()`));else ev(`zoomFit()`);
 await new Promise(r=>setTimeout(r,2500));log('SONUÇ 1/1');}
