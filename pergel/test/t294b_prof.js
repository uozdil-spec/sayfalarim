/* detay paftası hız ölçümü: kolon eki ve kolon ayağı */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleST()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const out=[];for(const k of ['ek','taban','fin']){const c=doc.entities.find(e=>e.bir&&e.bir.k===k);const det={id:c.id};let t0=performance.now();const E=detEnts(det);out.push(k+' detEnts '+(performance.now()-t0).toFixed(0)+'ms n'+E.length);
    for(const e of E){const h=occShape(e);t0=performance.now();let pr=null;try{pr=OK.projectEdges(h,V3([0,0,0]),V3([0,-1,0]),V3([1,0,0]));}catch(er){}const tp=performance.now()-t0;const ne=OK.getSubShapes(h,'edge').length,nf=OK.getSubShapes(h,'face').length,ns=OK.getSubShapes(h,'solid').length;
      let npe=0;if(pr)for(const kk of ['visibleOutline','visibleSmooth','visibleSharp'])if(pr[kk])npe+=OK.getSubShapes(pr[kk],'edge').length;
      t0=performance.now();const g=buildObj(e,false);let tri=0;g.traverse(m=>{if(m.isMesh)tri+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3;});const tb=performance.now()-t0;
      out.push('  '+(e.ad||'?')+' solid '+ns+' face '+nf+' edge '+ne+' proj '+tp.toFixed(0)+'ms pe '+npe+' build '+tb.toFixed(0)+'ms tri '+tri);}
    let nr=0;const RI=THREE.Raycaster.prototype.intersectObjects;THREE.Raycaster.prototype.intersectObjects=function(...a){nr++;return RI.apply(this,a);};
    for(const v of ['front','right','top']){t0=performance.now();nr=0;const G=sheetCollect(E,v,()=>'#000',{mono:true},null);out.push('  view '+v+' '+(performance.now()-t0).toFixed(0)+'ms rays '+nr);}
    THREE.Raycaster.prototype.intersectObjects=RI;}
    return out.join('\\n');})()`));
}
