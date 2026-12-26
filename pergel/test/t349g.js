async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  for(const fn of ['2000/Leader.dwg','example_2018.dwg','2000/RAY.dwg']){
    const r=await fetch('https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/'+fn);if(!r.ok){log(fn+' yok');continue;}W.__buf=await r.arrayBuffer();
    const R=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,0);const db=inst.convert(dwg);const cnt={};const ex={};
      const all=[...(db.entities||[])];for(const b of ((db.tables.BLOCK_RECORD||{}).entries||[]))if(!/^\\*model/i.test(b.name))all.push(...(b.entities||[]));
      for(const e of all){cnt[e.type]=(cnt[e.type]||0)+1;if(!ex[e.type]&&/LEADER|TOLERANCE|RAY|REGION/.test(e.type)){const c={};for(const [k,v] of Object.entries(e)){if(['handle','ownerBlockRecordSoftId','ownerDictionaryHardId','xdata','boundaryPaths'].includes(k))continue;c[k]=Array.isArray(v)?(v.length>3?v.slice(0,3).concat(['…'+v.length]):v):v;}ex[e.type]=c;}}
      const res=importRaw(dwgToRaw(db),'p');const H=db.header||{};
      return {cnt,ex,imp:res.doc.entities.length,sk:res.skipped,lay:(db.objects&&db.objects.LAYOUT||[]).length,ps:((db.tables.BLOCK_RECORD||{}).entries||[]).filter(b=>/^\\*paper/i.test(b.name)).map(b=>[b.name,(b.entities||[]).length])};})()`);
    log(fn+': '+JSON.stringify(R).slice(0,2200));}
  log('BİTTİ');}
