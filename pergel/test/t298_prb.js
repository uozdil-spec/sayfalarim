/* temiz su apartman yoklama: ana hattın kolona çarpan parçası, kolon kutusu, kök ve kolon hattı yeri */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleRC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const c=ucm(),obs=tesObs(),P=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&!e.tes.isit),f=v=>v.map(x=>x.toFixed(0)).join(',');const out=[];
    for(const e of P){const t=e.tes;const q=tesHit(t.a,t.b,t.od/20*c-.3,obs);if(q)out.push(e.ad+' '+f(t.a)+'→'+f(t.b)+' ris '+t.ris+' · engel '+(q.e.ad||'')+' '+f(q.a)+'..'+f(q.b));}
    const ana=P.filter(e=>e.tes.ris==='ana').map(e=>f(e.tes.a)+'→'+f(e.tes.b));TESBB=new Map();const Lo=tesLayout();TESBB=null;const r0=Lo.ris[0];out.push('root '+f(Lo.root.p)+' r0 '+r0.x.toFixed(0)+','+r0.y.toFixed(0)+' ris '+Lo.ris.map(R=>R.x.toFixed(0)+','+R.y.toFixed(0)).join('|')+' obsN '+obs.length+' hit0 '+!!tesHit([826,0,-297],[826,80,-297],1.6*c,obs)+' hitm20 '+!!tesHit([806,0,-297],[806,80,-297],1.6*c,obs)+' O '+O.join(','));return out.join(' ; ')+' || ana: '+ana.join(' | ');})()`));
  log('BİTTİ');
}
