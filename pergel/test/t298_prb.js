/* temiz su apartman yoklama: ana hattın kolona çarpan parçası, kolon kutusu, kök ve kolon hattı yeri */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleRC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const c=ucm(),obs=tesObs(),P=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&!e.tes.isit),f=v=>v.map(x=>x.toFixed(0)).join(',');const out=[];
    for(const e of P){const t=e.tes;const q=tesHit(t.a,t.b,t.od/20*c-.3,obs);if(q)out.push(e.ad+' '+f(t.a)+'→'+f(t.b)+' ris '+t.ris+' · engel '+(q.e.ad||'')+' '+f(q.a)+'..'+f(q.b));}
    const ana=P.filter(e=>e.tes.ris==='ana').map(e=>f(e.tes.a)+'→'+f(e.tes.b));return out.join(' ; ')+' || ana: '+ana.join(' | ');})()`));
  log('BİTTİ');
}
