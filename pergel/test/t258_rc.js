/* 3. aşama: betonarme örnek apartman — kurulum, yerleşim, yük dengesi, tasarım */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const r=ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});const t0=performance.now();binaBuild(c);closeModal(false);const t1=performance.now();rcSampPost(c);const t2=performance.now();
    const n=k=>doc.entities.filter(e=>e.st&&e.st.k===k&&e.st.zt==null).length,a=k=>doc.entities.filter(e=>e.ar&&e.ar.k===k).length;
    const st=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'),as=doc.entities.find(e=>e.ar&&e.ar.k==='asansor'&&!e.ar.tepe&&e.ar.k!=='kuyudibi');
    const ac=doc.entities.flatMap(e=>(e.ar&&e.ar.ac)||[]),blk=doc.entities.filter(e=>e.st&&e.st.blk);
    return {build:Math.round(t1-t0),post:Math.round(t2-t1),kol:n('kolon'),kir:n('kiris'),per:n('perde'),dos:n('doseme'),blk:blk.length,blkV:blk.map(e=>+(okVol(e)||0).toFixed(0)).slice(0,2),duv:a('duvar'),ic:doc.entities.filter(e=>e.ar&&e.ar.ic).length,mer:a('merdiven'),asn:a('asansor'),kor:a('korkuluk'),par:a('parapet'),parV:doc.entities.filter(e=>e.ar&&e.ar.k==='parapet').map(e=>+(okVol(e)||0).toFixed(0)),
      kapi:ac.filter(o=>o.k==='kapi').length,pen:ac.filter(o=>o.k==='pencere').length,bk:ac.filter(o=>o.bk).length,dk:ac.filter(o=>o.dk).length,fur:doc.entities.filter(e=>e.t==='prefab').length,txt:doc.entities.filter(e=>e.t==='text'&&e.text&&/SALON|HOL/.test(e.text)).length,
      stair:st&&occBB(st)&&occBB(st).P.slice(0,4).map(p=>p.map(v=>Math.round(v))),lift:as&&occBB(as)&&occBB(as).P.slice(0,4).map(p=>p.map(v=>Math.round(v))),ents:doc.entities.length};})()`);
  log(JSON.stringify(r));
  const cl=ev(`(()=>{const L=clashFind();return {n:L.length,s:L.slice(0,8).map(q=>JSON.stringify(q).slice(0,160))};})()`);log('çakışma: '+JSON.stringify(cl));
  const a=ev(`(()=>{const y=yukDoc();const M=anaModel();const t0=performance.now();const R=feSolve(M,y,{});const ex=R.elf&&R.elf.X,ey=R.elf&&R.elf.Y;
    return {dt:Math.round(performance.now()-t0),T:R.modes&&R.modes.slice(0,3).map(m=>+m.T.toFixed(3)),lost:M.lost,W:Object.fromEntries(Object.entries(M.W).map(([k,v])=>[k,typeof v==='number'?Math.round(v):v])),applied:R.applied,Rz:R.R&&R.R.z,Vx:ex&&Math.round(ex.V),Vy:ey&&Math.round(ey.V),rk:Object.keys(R).join(',')};})()`);
  log('analiz: '+JSON.stringify(a));
  const d=ev(`(()=>{resRun('GQ','use');const out={kiris:[0,0,0],kolon:[0,0,0],perde:[0,0,0]},bad=[];for(const e of doc.entities){if(!(e.st&&/^(kiris|kolon|perde)$/.test(e.st.k)&&e.st.tip!=='bag'))continue;let p=null;try{p=feUseParts(e);}catch(er){bad.push('ERR '+e.ad+' '+er.message);continue;}if(!p||!isFinite(p.u))continue;const o=out[e.st.k];o[0]++;o[1]=Math.max(o[1],+p.u.toFixed(3));if(p.u>1)o[2]++,bad.length<12&&bad.push(e.ad+' '+p.u.toFixed(2));}return {out,bad};})()`);
  log('tasarım: '+JSON.stringify(d));
  log('hatalar: '+JSON.stringify(errs));
}
