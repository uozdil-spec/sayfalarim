/* görsel: 2000/TS1.dwg kafes ağı (kosu.html?s=t375v.js) */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);W.__buf=await (await fetch(RAW+'2000/TS1.dwg')).arrayBuffer();
  const r=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
    const res=importRaw(dwgToRaw(db),'t375v');finishImport(res,'TS1.dwg');await new Promise(r=>setTimeout(r,500));try{closeModal(false);}catch(_){}
    const S=doc.entities.filter(e=>e.t==='mesh');setView('top');await new Promise(r=>setTimeout(r,900));sel=new Set(S.map(e=>e.id));selChanged();zoomFit(false,true);updCam();await new Promise(r=>setTimeout(r,700));sel=new Set();selChanged();return [S.length,S.map(e=>e.f.length/3)];})()`);
  log('ağ '+JSON.stringify(r));}
