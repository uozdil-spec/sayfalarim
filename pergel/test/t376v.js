/* görsel: t376 kaynak çizimi — özgün (c={"y":0}) ve DXF 2013 olarak yazılıp yeniden açılmış (c={"y":1}) */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();W.__y=cfg.y?1:0;
  const r=await ev(`(async()=>{let res=importRaw(parseDXF(__tx),'v');finishImport(res,'kaynak');await new Promise(r=>setTimeout(r,400));try{closeModal(false);}catch(_){}
    if(__y){const s=dxf2013();res=importRaw(parseDXF(s),'v2');finishImport(res,'yazilan');await new Promise(r=>setTimeout(r,400));try{closeModal(false);}catch(_){}}
    setView('top');await new Promise(r=>setTimeout(r,900));const S=doc.entities.filter(e=>!(e.t==='line'&&(e.xl||e.ray)));sel=new Set(S.map(e=>e.id));selChanged();zoomFit(false,true);updCam();await new Promise(r=>setTimeout(r,700));sel=new Set();selChanged();return doc.entities.length;})()`);
  log('nesne '+r);}
