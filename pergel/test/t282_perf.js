/* örnek çelik bina: aşama süreleri, ilerleme yüzdesi zaman çizelgesi, uzun kesintisiz bloklar (sayfa donması) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}
    window.LT=[];window.PT=[];const t0=performance.now();window.T0=t0;
    /* ana iş parçacığı donması: 50 ms aralıkla zamanlayıcı; gecikme > 400 ms ise kaydet */
    let last=performance.now();window.HB=setInterval(()=>{const n=performance.now(),d=n-last-50;if(d>400){const s=(document.querySelector('#pgS')||{}).textContent||'';const p=(document.querySelector('#pgT')||{}).textContent||'';LT.push([+((last-t0)/1000).toFixed(1),+(d/1000).toFixed(2),s.slice(0,70),p.slice(0,8)]);}last=n;},50);
    window.PI=setInterval(()=>{const p=(document.querySelector('#pgT')||{}).textContent||'';const k=p.slice(0,4);if(!PT.length||PT[PT.length-1][1]!==k)PT.push([+((performance.now()-t0)/1000).toFixed(1),k,((document.querySelector('#pgS')||{}).textContent||'').slice(0,50)]);},250);
    insSampleST();})()`);
  for(let i=0;i<900;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('toplam '+ev(`((performance.now()-T0)/1000).toFixed(1)`)+' s');
  log('STTM aşamaları (s): '+ev(`JSON.stringify(STTM.map((t,i)=>i?+((t-STTM[i-1])/1000).toFixed(1):+((t-T0)/1000).toFixed(1)))`));
  log('yüzde zaman çizelgesi: '+ev(`JSON.stringify(PT)`));
  log('donmalar (başlangıç s, süre s, adım): '+ev(`(()=>{clearInterval(HB);clearInterval(PI);return JSON.stringify(LT.sort((a,b)=>b[1]-a[1]).slice(0,25))+' · toplam '+LT.length+' blok, toplam donma '+LT.reduce((a,b)=>a+b[1],0).toFixed(1)+' s';})()`));
  log('nesne: '+ev(`JSON.stringify({n:doc.entities.length,bir:doc.entities.filter(e=>e.bir).length})`));
  log('hatalar: '+JSON.stringify(errs.slice(0,5)));
}
