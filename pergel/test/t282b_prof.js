/* örnek çelik bina: birleşim aşamasında hangi işlev ne kadar sürüyor (sarmalayıcı sayaç) */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}window.PF={};window.PFON=false;
    const W2=(nm,f)=>function(){if(!PFON)return f.apply(this,arguments);const t=performance.now();try{return f.apply(this,arguments);}finally{const r=PF[nm]||(PF[nm]={n:0,t:0});r.n++;r.t+=performance.now()-t;}};
    for(const nm of ['stTabDesign','stTabGeo','stTabCases','stSplDesign','stSplGeo','stSpkDesign','stGusDesign','stGusGeo','stXkDesign','stXkGeo','stFinDesign','stFinGeo','stEntSwap','stEntSwapC','occEntC','occEnt','commit','wallRebuild','stEndF','stForces','stSlabRe','stColRe','birBox','stlOvl','occShape','occDress','stSplPairs','stGusNode','rebuildAll'])eval(nm+'=W2(nm,'+nm+')');
    for(const k of ['cut','fuse','common','getVolume','getSubShapes','makeBox','translate','toBREPBinary','makeCompound','getBoundingBox'])if(OK[k])OK[k]=W2('OK.'+k,OK[k].bind(OK));
    const sc=stConnG;stConnG=function*(...a){PFON=true;const t=performance.now();try{return yield* sc(...a);}finally{PFON=false;PF.TOPLAM={n:1,t:performance.now()-t};}};
    insSampleST();})()`);
  for(let i=0;i<900;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('profil (ms, sayı): '+ev(`JSON.stringify(Object.entries(PF).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>[k,Math.round(v.t),v.n]))`));
}
