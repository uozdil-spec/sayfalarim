/* hafif çelik ev yoklama: priz ile duvar kutusu */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const f=v=>v.map(x=>(+x).toFixed(0)).join(',');const out=[];
    const P=doc.entities.filter(e=>e.el&&e.t==='box'&&Math.abs(e.p[0]-413)<3&&Math.abs(e.p[1]-18)<3)[0];if(P){out.push('priz '+f(P.p)+' rot '+P.rot);const b=tesBB(P);out.push('pbb '+f([b.min.x,b.min.y,b.min.z])+'..'+f([b.max.x,b.max.y,b.max.z]));}
    for(const e of doc.entities){if(!e.wa)continue;const b=tesBB(e);if(!b)continue;if(b.min.x+O[0]<=420&&b.max.x+O[0]>=405&&b.min.y+O[1]<=25&&b.max.y+O[1]>=10&&b.min.z<=50&&b.max.z>=30){out.push('WALL '+(e.ad||e.t)+' l '+e.l+' wa '+JSON.stringify(e.wa).slice(0,160)+' ar '+JSON.stringify(e.ar&&{k:e.ar.k,tip:e.ar.tip,t:e.ar.t}).slice(0,80)+' bb '+f([b.min.x,b.min.y,b.min.z])+'..'+f([b.max.x,b.max.y,b.max.z])+' foot '+JSON.stringify((planFoot(e)||[]).map(q=>q.map(v=>Math.round(v)))).slice(0,200));}}
    return out.join(' ;; ');})()`));
  log('BİTTİ');
}
