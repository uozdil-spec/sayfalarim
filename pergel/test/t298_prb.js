/* hafif çelik ev yoklama: pis su kuyruğu ile temiz su borusu değmesi */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const f=v=>v.map(x=>(+x).toFixed(0)).join(',');const out=[];
    for(const x of tesFixtures()){const D=TESD[x.k];out.push(x.k+' b '+f(x.b)+' rot '+(x.rot*180/Math.PI).toFixed(0)+' zf '+x.zf.toFixed(0)+' cn '+x.cn.map(q=>q.n+f(q.p)).join(' ')+(D?' dr '+f(x.W(D.c[0],D.c[1])):''));}
    const su=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&e.tes.a&&Math.abs(e.tes.a[2]-303)<10&&Math.abs(e.tes.b[2]-303)<60).filter(e=>Math.min(e.tes.a[1],e.tes.b[1])<900&&Math.max(e.tes.a[1],e.tes.b[1])>840);
    out.push('SU: '+su.map(e=>e.ad+' '+f(e.tes.a)+'→'+f(e.tes.b)+' cl '+e.tes.cl+' ris '+e.tes.ris).join(' | '));
    const ps=doc.entities.filter(e=>e.tes&&e.tes.k==='pis'&&e.tes.a&&Math.abs(e.tes.a[0]-342)<80&&Math.abs(e.tes.a[1]-870)<80);out.push('PIS: '+ps.map(e=>e.ad+' '+f(e.tes.a)+'→'+f(e.tes.b)).join(' | '));
    return out.join(' ;; ');})()`));
  log('BİTTİ');
}
