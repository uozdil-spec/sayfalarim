/* detay paftası hız ölçümü: kolon eki paftası */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleST()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const out=[];let t0=performance.now();pfDetail(false);out.push('pfDetail '+(performance.now()-t0).toFixed(0)+'ms');
    const sh=doc.sheets.find(s=>s.o.det&&/Kolon eki/.test(s.t));t0=performance.now();detEnts(sh.o.det);out.push('detEnts '+(performance.now()-t0).toFixed(0));
    const P={};const wrap=(nm)=>{const f=window[nm];if(typeof f!=='function')return;window[nm]=function(...a){const t=performance.now();try{return f.apply(this,a);}finally{P[nm]=(P[nm]||0)+performance.now()-t;}};return f;};
    const KEEP=['sheetCollect','occEdgeSize','silhouette','buildObj','matFaces'].map(n=>[n,wrap(n)]);
    for(const hid of [false,true]){for(const k in P)delete P[k];SHC=null;const o=Object.assign({},sh.o,{hid});t0=performance.now();const R=sheetSVG(o);out.push('hid '+hid+' sheetSVG '+(performance.now()-t0).toFixed(0)+'ms len '+(R&&R.svg.length)+' '+JSON.stringify(Object.fromEntries(Object.entries(P).map(([k,v])=>[k,Math.round(v)]))));}
    for(const [n,f] of KEEP)if(f)window[n]=f;
    const pe=OK.projectEdges;let tp=0,np=0;OK.projectEdges=function(...a){const t=performance.now();try{return pe.apply(this,a);}finally{tp+=performance.now()-t;np++;}};SHC=null;t0=performance.now();sheetSVG(Object.assign({},sh.o,{hid:true}));out.push('projectEdges '+np+' calls '+tp.toFixed(0)+'ms of '+(performance.now()-t0).toFixed(0));OK.projectEdges=pe;
    const cp=OK.curvePointAtParam;let nc=0,tc=0;OK.curvePointAtParam=function(...a){nc++;return cp.apply(this,a);};SHC=null;t0=performance.now();sheetSVG(Object.assign({},sh.o,{hid:true}));out.push('curvePointAtParam '+nc+' calls total '+(performance.now()-t0).toFixed(0));OK.curvePointAtParam=cp;
    let nr=0;const RI=THREE.Raycaster.prototype.intersectObjects;THREE.Raycaster.prototype.intersectObjects=function(...a){nr++;return RI.apply(this,a);};SHC=null;t0=performance.now();sheetSVG(Object.assign({},sh.o,{hid:true}));out.push('rays '+nr+' total '+(performance.now()-t0).toFixed(0));THREE.Raycaster.prototype.intersectObjects=RI;
    return out.join('\\n');})()`));
}
