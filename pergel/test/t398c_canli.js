/* Canlı denetim karşılaştırması: Yeni bina sihirbazı varsayılanları (BINA0) ile kur, İnşaat metrajı satırları. */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;})()`);
  const r=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const c=Object.assign({},BINA0,{sys:'A15',tem:'radye',temk:'60/50'});binaBuild(c);try{closeModal(false);}catch(_){}
    await new Promise(r=>setTimeout(r,500));const E=doc.entities;const rows=insQ(E.filter(e=>e.st||e.ar));
    const st=E.filter(e=>e.ar&&/merdiven/.test(e.ar.k||'')||e.st&&e.st.k==='merdiven');let sv=0;for(const e of E.filter(e=>e.ar&&(e.ar.k==='merdiven'||e.ar.k==='sahanlik'))){try{sv+=OK.getVolume(occShape(e));}catch(_){}}
    return {c:{sys:c.sys,dx:c.dx,dy:c.dy,nk:c.nk},rows:rows.map(r=>[r.type,r.vol!=null?+r.vol.toFixed(3):null,r.area!=null?+r.area.toFixed(3):null,r.why||'']),sv:sv*Math.pow(um()*100,3)/1e6,nst:E.filter(e=>e.ar&&e.ar.k==='merdiven').length};})()`);
  log(JSON.stringify(r.c));for(const x of r.rows)log(JSON.stringify(x));log('merdiven sayısı '+r.nst+', merdiven betonu '+r.sv.toFixed(3)+' m³');log('SONUÇ 1/1');}
