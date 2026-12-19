/* örnek çelik bina: tüm kurulumda aşama ve işlev süreleri (hızlandırma için ölçüm) */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}window.PF={};window.PH='-';window.PHT={};
    const rec=(k,dt)=>{const r=PF[k]||(PF[k]={n:0,t:0});r.n++;r.t+=dt;};
    let dep=0;
    const W2=(nm,f)=>function(){const t=performance.now();dep++;try{return f.apply(this,arguments);}finally{dep--;rec(nm,performance.now()-t);}};
    const WO=(nm,f)=>function(){const t=performance.now();try{return f.apply(this,arguments);}finally{const dt=performance.now()-t;rec('OK.'+nm,dt);rec(PH+'|OK',dt);}};
    const WG=(nm,f)=>function*(){const p=PH;PH=nm;const t=performance.now();try{return yield* f.apply(this,arguments);}finally{PH=p;rec('G.'+nm,performance.now()-t);}};
    for(const nm of ['stTabDesign','stTabRun','stlBase','stTabGeo','stTabCases','stSplDesign','stSplCases','stSplGeo','stSpkDesign','stlSolidAlong','stGusDesign','stGusGeo','stXkDesign','stXkGeo','stFinDesign','stFinGeo','stEntSwap','stEntSwapC','occEntC','occEnt','commit','wallRebuild','stForces','birBox','stlOvl','occShape','occDress','stSplPairs','stGusNode','rebuildAll','resRun','stStore','feSolve','stSolve','stDummies','occBB','memShape','wallShape','stlEnt','defFlush','loadDoc'])try{eval(nm+'=W2(nm,'+nm+')');}catch(e){}
    for(const nm of ['stArchG','stDesignG','stBuildG','stCutG','stSlabG','defFlushG','stConnG','stGusG','stTabG','stSplG','stTabDesignG'])try{eval(nm+'=WG(nm,'+nm+')');}catch(e){}
    for(const k of Object.keys(OK))if(typeof OK[k]==='function')OK[k]=WO(k,OK[k].bind(OK));
    window.T0=performance.now();insSampleST();})()`);
  let s='';for(let i=0;i<900;i++){await wait(1000);s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('toplam sn: '+ev(`((performance.now()-T0)/1000).toFixed(1)`));
  log('profil (ms, sayı): '+ev(`JSON.stringify(Object.entries(PF).filter(a=>a[1].t>300).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>[k,Math.round(v.t),v.n]))`));
  log('özet: '+ev(`(()=>{const L=doc.entities.filter(e=>e.bir);const c={};for(const e of L){c[e.bir.k]=(c[e.bir.k]||0)+1;}return JSON.stringify(c)+' ent '+doc.entities.length})()`));
  log('hata: '+ev(`String((window.__errs||[]).length)`));
}
