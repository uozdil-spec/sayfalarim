/* görsel: example_2018.dwg eğrileri (kosu.html?s=t372v.js) */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/',MAPF={'dl_example_2018.dwg':'example_2018.dwg','dl_2018_Spline.dwg':'2018/Spline.dwg'};
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__buf=await (await fetch(RAW+'example_2018.dwg')).arrayBuffer();
  const r=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
    const res=importRaw(dwgToRaw(db),'t372v');finishImport(res,'example_2018.dwg');await new Promise(r=>setTimeout(r,500));try{closeModal(false);}catch(_){}
    const S=doc.entities.filter(e=>e.t==='poly'&&(e.nb||e.qa));sel.clear&&sel.clear();for(const e of S)sel.add(e.id);setView('top');await new Promise(r=>setTimeout(r,900));zoomFit(false,true);updCam();sel.clear&&sel.clear();try{tipHide&&tipHide();}catch(_){}return S.map(e=>[e.closed,e.pts.length]);})()`);
  log('eğriler '+JSON.stringify(r));}
