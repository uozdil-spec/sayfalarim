/* yoklama: DWG'de AutoCAD'in sakladığı ama Pergel'in okumadığı bilgiler (öznitelik, çizgi kalınlığı, çizgi tipi, şeffaflık, paftalar, renk geçişi, genişlikli çoklu çizgi) */
async function T(ev,log,W){
  const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
  for(const fn of ['example_2018.dwg','2000/TS1.dwg']){
    let buf;try{const r=await fetch(RAW+fn);if(!r.ok){log(fn+': yok '+r.status);continue;}buf=await r.arrayBuffer();}catch(e){log(fn+' indirilemedi');continue;}W.__buf=buf;
    const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}
      const T=db.tables||{},all=[];const cnt={},o={att:0,attIns:0,lw:{},lts:0,tr:0,grad:0,wid:0,paper:0,bulge:0,ell:0,spl:0};
      const walk=(es,ps)=>{for(const e of es||[]){cnt[e.type]=(cnt[e.type]||0)+1;if(e.attribs&&e.attribs.length){o.attIns++;o.att+=e.attribs.length;}
        if(e.lineweight!=null&&e.lineweight>=0)o.lw[e.lineweight]=(o.lw[e.lineweight]||0)+1;if(e.lineTypeScale!=null&&Math.abs(e.lineTypeScale-1)>1e-9)o.lts++;if(e.transparency)o.tr++;
        if(e.type==='HATCH'&&(e.gradientFlag||e.isGradient||e.gradientName))o.grad++;if((e.constantWidth>0)||(e.vertices||[]).some(v=>v.startWidth>0||v.endWidth>0))o.wid++;if((e.vertices||[]).some(v=>v.bulge))o.bulge++;
        if(e.type==='ELLIPSE')o.ell++;if(e.type==='SPLINE')o.spl++;if(ps||e.isInPaperSpace)o.paper++;}};
      walk(db.entities);for(const b of ((T.BLOCK_RECORD||{}).entries||[])){if(/^\\*paper_space/i.test(b.name))walk(b.entities,1);else if(!/^\\*model_space/i.test(b.name))walk(b.entities);}
      const lay=((T.LAYER||{}).entries||[]).map(l=>[l.name,l.lineweight,l.frozen?1:0,l.off?1:0,l.plotFlag]).slice(0,8);
      const lt=((T.LTYPE||{}).entries||[]).map(l=>[l.name,(l.pattern||l.dashes||[]).length,l.totalPatternLength]).slice(0,10);
      const lay2=((db.objects||{}).LAYOUT||[]).map(x=>x.layoutName||x.name);const H=db.header||{};
      const AT=[];const wa=es=>{for(const e of es||[]){if(e.type==='ATTRIB')AT.push(String((e.text&&e.text.text)||e.text||''));for(const a of e.attribs||[])AT.push('I:'+String((a.text&&a.text.text)||a.text||''));}};wa(db.entities);const res=importRaw(dwgToRaw(db),'p');doc=res.doc;const TX=flatIns(doc.entities).filter(e=>e.t==='text').map(e=>e.text);const atS=AT.map(a=>[a,TX.includes(a.replace(/^I:/,''))]);
      return {atS,cnt,o,lay,lt,lay2,ltscale:H.LTSCALE,celts:H.CELTSCALE,lwd:H.LWDISPLAY,imp:res.doc.entities.length,sk:res.skipped,ins0:Object.keys(cnt).length};})()`);
    log(fn+': '+JSON.stringify(R));}
  log('BİTTİ');}
