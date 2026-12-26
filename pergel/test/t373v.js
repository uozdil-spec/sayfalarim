/* görsel: çok oklu açıklama — R14 DXF (AutoCAD'in sakladığı görüntü) ile 2018 DWG (Pergel'in kurduğu) yan yana; kosu.html?s=t373v.js&c={"f":"dxf"} ya da {"f":"dwg"} */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');
  if(cfg.f==='dwg'){W.__buf=await (await fetch(RAW+'example_2018.dwg')).arrayBuffer();}else W.__tx=await (await fetch(RAW+'example_r14.dxf')).text();
  W.__cfg=cfg;const r=await ev(`(async()=>{const cfg=window.__cfg;let res;if(window.__buf){const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}res=importRaw(dwgToRaw(db),'v');}else res=importRaw(parseDXF(__tx),'v');
    finishImport(res,'v');await new Promise(r=>setTimeout(r,500));try{closeModal(false);}catch(_){}const k=doc.units==='cm'?10:1;
    const zc=cfg.z==='tip'?[-2577.7,142.43,25]:cfg.z==='txt'?[-2237,609,60]:[-2350,400,300],inb=p=>p&&Math.abs(p[0]-zc[0])<zc[2]&&Math.abs(p[1]-zc[1])<zc[2],S=doc.entities.filter(e=>{const P=e.pts||(e.p1?[e.p1,e.p2]:e.p?[e.p]:null);return P&&P.every(inb);});setView('top');await new Promise(r=>setTimeout(r,900));sel=new Set(S.map(e=>e.id));selChanged();zoomFit(false,true);updCam();await new Promise(r=>setTimeout(r,700));sel=new Set();selChanged();document.querySelectorAll('.tip,#tip,#hintTip,.hintTip').forEach(x=>x.style.display='none');return [doc.units,S.length,res.pxy,S.map(e=>e.t)];})()`);
  log('seçilen '+JSON.stringify(r));}
