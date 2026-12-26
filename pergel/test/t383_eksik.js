/* t383: Pergel çizemediği şeyi açılışta adıyla ve adediyle söyler (sessizce atlamaz): dış başvuru, tanımı olmayan blok, pafta nesneleri, okunamayan nesne.
   veri/t383_eksik.dxf (ezdxf ile kuruldu); DWG yolu için LibreDWG 2018/pspace_attrib.dwg ve 2018/assocmleaderactionbody.dwg indirilir. */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/2018/';
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t383_eksik.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t383');finishImport(res,'t383');await new Promise(r=>setTimeout(r,400));const m=(document.getElementById('hint')||{}).innerText||'';return {npap:res.npap,xrf:res.xrf,nob:res.nob,n:doc.entities.length,msg:[...document.querySelectorAll('#log div')].map(x=>x.textContent).join(' | ')};})()`).catch(e=>({err:String(e)}));
  log(JSON.stringify(A));
  chk(A.npap===2,'pafta nesneleri sayıldı: '+A.npap);
  chk(A.xrf&&A.xrf.ZEMIN==='C:\\proje\\zemin.dwg','dış başvuru adı ve yolu: '+JSON.stringify(A.xrf));
  chk(A.nob&&A.nob.YOKBLK===1,'tanımı olmayan blok: '+JSON.stringify(A.nob));
  chk((/paftalardaki \(yerleşim\) 2 nesne/.test(A.msg)||/1 AutoCAD paftası açıldı \(Layout1\)/.test(A.msg))&&/1 dış başvuru \(xref\) çizilmedi[^·]*ZEMIN \(C:\\proje\\zemin\.dwg\)/.test(A.msg)&&/YOKBLK ×1/.test(A.msg),'açılış iletisi üçünü de adıyla söylüyor');
  for(const [f,want] of [['pspace_attrib',[0,4]],['assocmleaderactionbody',[1,0]]]){W.__buf=await (await fetch(RAW+f+'.dwg')).arrayBuffer();
    const B=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const res=importRaw(dwgToRaw(db),'b');return {sk:res.skc,np:res.npap,n:res.doc.entities.length};})()`);
    chk((want[0]?B.sk.REGION===1:true)&&B.np===want[1],f+' DWG: atlanan '+JSON.stringify(B.sk)+', pafta '+B.np+', model '+B.n);}
  log('SONUÇ '+ok+'/'+(ok+bad));}
