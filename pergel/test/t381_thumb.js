/* t381 (yoklama): DWG içindeki AutoCAD önizleme resmini (AutoCAD'in kendi çizdiği küçük resim) çıkarır; window.__dump'a onaltılık yazar. c={"b":"a18/","f":["2018_Dynblocks.dwg"]} */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}');window.__dump={};
  for(const f of cfg.f){const r=await fetch((cfg.b||'')+f);if(!r.ok){log('yok '+f);continue;}W.__buf=await r.arrayBuffer();
    const o=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}const t=db.thumbnailImage;if(!t||!t.length)return null;let h='';for(let i=0;i<t.length;i++)h+=(t[i]<16?'0':'')+t[i].toString(16);return h;})()`);
    if(o){window.__dump[f.replace(/\//g,'_')+'.hex']=o;log(f+' önizleme '+o.length/2+' bayt, başı '+o.slice(0,16));}else log(f+' önizleme yok');}
  log('SONUÇ 1/1');}
