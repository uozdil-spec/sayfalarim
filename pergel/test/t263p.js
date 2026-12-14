/* çelik örnek kurulum süresi profili */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}
   window.PF={};window.PS={};const wr=(o,k,nm)=>{const f=o[k];o[k]=function(...a){if(k==='fuse'||k==='cut'){const st=(new Error().stack||'').split(String.fromCharCode(10)).slice(2,6).map(x=>{x=x.trim();const a=x.indexOf(' ',3);return a>0?x.slice(3,a):x.slice(0,30);}).join('<');PS[k+' '+st]=(PS[k+' '+st]||0)+1;}const t=performance.now();try{return f.apply(this,a);}finally{const q=PF[nm]||(PF[nm]={n:0,t:0});q.n++;q.t+=performance.now()-t;}};};
   for(const k of ['cut','common','getVolume','fuse','toBREPBinary','fromBREPBinary','getSubShapes','getBoundingBox','tessellate','meshShape','toMesh'])if(typeof OK[k]==='function')wr(OK,k,'OK.'+k);
   for(const k of ['occShape','occSolid','occEnt','occDress','stlEnt','wallRebuild','memRebuild','b64e','b64d'])if(typeof window[k]==='function')wr(window,k,k);
   return Object.keys(OK).join(',');})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('tm '+ev(`JSON.stringify(STTM.map((t,i)=>i?Math.round(t-STTM[i-1]):0))`));
  log('ps '+ev(`JSON.stringify(Object.entries(PS).sort((a,b)=>b[1]-a[1]).slice(0,14))`));
  log('pf '+ev(`JSON.stringify(Object.entries(PF).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>k+' '+v.n+' '+Math.round(v.t)))`));
}
