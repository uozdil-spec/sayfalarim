/* örnek binalar: hangi adım ana iş parçacığını ne kadar tutuyor */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}
    window.__P={};window.__C=[];const w=(n)=>{const f=eval(n);const g=function(...a){const t=performance.now();try{return f.apply(this,a);}finally{const d=performance.now()-t,o=__P[n]=__P[n]||{n:0,t:0,mx:0};o.n++;o.t+=d;o.mx=Math.max(o.mx,d);if(d>400)__C.push(n+' '+Math.round(d));}};eval(n+'=g');};
    for(const n of ['binaBuild','rcSampPost','resRun','feSolve','anaModel','feUseParts','commit','strCommit','strRefresh','memRebuild','wallsRefresh','rebuildAll','pfMake','hcbBuild','hcSampPost','hcbRes','hcbPlan','hcResOn','stairUMake','wallRebuild','rcAll','rcAllCol','rcAllWall','rcAllSlab','rcAllFoot','rcAllRaft','katSet','zoomFit','resDraw','resBar','uiProps','defEnd','strBulk','insQ','axGraph','binaInfo','loadDoc','wallsRefresh','memShape','occEnt','uiTree','uiCounts','rebuildWires','closeModal','openModal'])try{w(n);}catch(e){__P['ERR '+n]=e.message;}
    window.__S=[];const wg=(n)=>{const f=eval(n);const g=function*(...a){const it=f.apply(this,a);let i=0;for(;;){const t=performance.now();const r=it.next();const d=performance.now()-t;if(d>250)__S.push(n+'#'+i+' '+Math.round(d)+' '+String(JSON.stringify(r.value||'')).slice(0,50));i++;if(r.done)return r.value;yield r.value;}};eval(n+'=g');};
    for(const n of ['binaBuildG','rcSampPostG','defFlushG','rcPreG','hcbBuildG','hcSampPostG'])try{wg(n);}catch(e){__P['ERR '+n]=e.message;}
    window.__L=[];let last=performance.now();(function tick(){const t=performance.now();if(t-last>300)__L.push(Math.round(t-last));last=t;setTimeout(tick,50);})();})()`);
  const dump=t=>{log(t+' '+ev(`JSON.stringify(Object.fromEntries(Object.entries(__P).map(([k,v])=>[k,typeof v==='string'?v:[v.n,Math.round(v.t),Math.round(v.mx)]])))`));log('  uzun bloklar ms: '+ev(`JSON.stringify(__L.sort((a,b)=>b-a).slice(0,12))`));log('  yavaş üreteç adımları: '+ev(`JSON.stringify(__S)`));log('  yavaş çağrılar: '+ev(`JSON.stringify(__C.slice(0,40))`));ev(`(()=>{for(const k in __P)delete __P[k];__L.length=0;__S.length=0;__C.length=0;})()`);};
  const run=async(fn,t)=>{const t0=Date.now(),seen=[];ev(fn+'()');for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);const g=ev(`(()=>{const a=document.getElementById('pgS'),b=document.getElementById('pgT');return a?a.textContent+' | '+(b?b.textContent:''):''})()`);if(g&&seen[seen.length-1]!==g)seen.push(g);if(/hazır|ready/i.test(s)&&!/hazırlanıyor|Preparing/i.test(s))break;}log(t+' ilerleme örnekleri ('+seen.length+'): '+seen.filter((x,i)=>i%Math.max(1,Math.floor(seen.length/14))===0).join(' ¦ '));log(t+' toplam '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);dump(t);};
  await run('insSampleRC','BETONARME');
  ev(`(()=>{doc.entities.length=0;})()`);
  await run('insSampleHC','HAFİF ÇELİK');
}
