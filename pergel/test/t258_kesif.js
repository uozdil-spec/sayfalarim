async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const cfgs=[{dx:'4.5 4 3.6 4 4.5',dy:'4.5 2.4 4.5'},{dx:'4.5 4 3.6 4 4.5',dy:'4.8 2.7 4.8'}];
  for(const c0 of cfgs){
    const r=ev(`(()=>{const c=Object.assign({},BINA0,{nk:5,nb:1,hz:3,hn:3,hb:3,sys:'A15',tem:'radye',temk:'',kol:'50/50',kir:'30/60',dos:'15',per:'25',ss:'1.2',s1:'0.35',zs:'ZC',bks:3,kul:'konut'},${JSON.stringify(c0)});
      const SP=stairPlan(c);const t0=performance.now();binaBuild(c);closeModal(false);const dt=performance.now()-t0;
      const n=k=>doc.entities.filter(e=>e.st&&e.st.k===k&&e.st.zt==null).length,a=k=>doc.entities.filter(e=>e.ar&&e.ar.k===k).length;
      const st=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'),as=doc.entities.find(e=>e.ar&&e.ar.k==='asansor');
      return {SP:{fs:SP.fs,i:SP.i,j:SP.j,L:SP.d&&SP.d.L,Wd:SP.d&&SP.d.W,dx:SP.c.dx,dy:SP.c.dy,msg:SP.msg,asn:SP.asnM},dt:Math.round(dt),kol:n('kolon'),kir:n('kiris'),per:n('perde'),dos:n('doseme'),tem:n('temel'),duv:a('duvar'),mer:a('merdiven'),asn:a('asansor'),kor:a('korkuluk'),ents:doc.entities.length,
        stair:st&&{a:st.ar.a,b:st.ar.b,sa:st.ar.sa,w:st.ar.w,L:st.ar.L},lift:as&&occBB(as)&&occBB(as).P.slice(0,4)};})()`);
    log(JSON.stringify(r));
    const a=ev(`(()=>{const y=yukDoc();const t0=performance.now();const R=feSolve(anaModel(),y,{});const M=anaModel();return {dt:Math.round(performance.now()-t0),T:R.T?R.T.slice(0,3):R.modes&&R.modes.slice(0,3).map(m=>m.T),lost:M.lost,W:M.W,keys:Object.keys(R).slice(0,30)};})()`);
    log(JSON.stringify(a));
  }
  log('hatalar: '+JSON.stringify(errs));
}
