/* t407 (yoklama): t376_kaynak.dxf Pergel'de açılıp DXF 2018 ve DWG olarak kaydedilince hangi nesne türüyle yazılıyor */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t376_kaynak.dxf')).text();
  const A=await ev(`(async()=>{const sum=R=>{const c={};for(const r of R.ents||R.entities||[])c[(r.layer||r.l||'')+'|'+r.type]=(c[(r.layer||r.l||'')+'|'+r.type]||0)+1;return c;};
    const r0=parseDXF(__tx);const res=importRaw(r0,'t407');finishImport(res,'t407');await new Promise(r=>setTimeout(r,200));try{closeModal(false);}catch(_){}
    const pe={};for(const e of doc.entities)pe[e.t+(e.pat?':'+e.pat:'')+(e.gr?':gr':'')+(e.fp?':fp':'')]=(pe[e.t+(e.pat?':'+e.pat:'')+(e.gr?':gr':'')+(e.fp?':fp':'')]||0)+1;
    const s=dxf2013(1);const r1=parseDXF(s);
    const D=await dwg2018();let rd=null,er='';try{rd=await rawOfBuf(D.b.buffer.slice(D.b.byteOffset,D.b.byteOffset+D.b.byteLength),'dwg');}catch(x){er=String(x);}
    return {src:sum(r0),pergel:pe,dxf:sum(r1),dwg:rd?sum(rd):er,keys:Object.keys(r0)};})()`);
  for(const k of ['keys','src','pergel','dxf','dwg'])log(k+' '+JSON.stringify(A[k]));
  log('SONUÇ 1/1');}
