/* dilimli kurulum: binaRun / insSample eşzamanlı kurulumla aynı sonucu vermeli; uzun takılma olmamalı */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}window.__L=[];let last=performance.now();(function tick(){const t=performance.now();if(t-last>300)__L.push(Math.round(t-last));last=t;setTimeout(tick,50);})();})()`);
  const sum=`(()=>{let v=0,n=0,nb=0;for(const e of doc.entities){if(!(e.st||e.ar))continue;n++;if(!e.br)nb++;try{const x=okVol(e);if(isFinite(x))v+=x;}catch(_){}}return {n,nb,v:+v.toFixed(4),walls:doc.entities.filter(e=>e.wa).length,cl:clashFind().length};})()`;
  ev(`(()=>{const c=Object.assign({},BINA0,INSSAMP);binaBuild(c);closeModal(false);})()`);
  const A=ev(sum);log('eşzamanlı: '+JSON.stringify(A));
  await wait(300);ev(`__L.length=0;doc.entities.length=0;`);
  ev(`insSample()`);let s='';
  for(let i=0;i<120;i++){await wait(500);s=ev(`(document.querySelector('#modal')||{}).textContent||''`);if(/Örnek bina hazır/.test(s))break;}
  const B=ev(sum);log('dilimli: '+JSON.stringify(B)+' uzun bloklar '+ev(`JSON.stringify(__L.sort((a,b)=>b-a).slice(0,6))`));
  log((A.n===B.n&&Math.abs(A.v-B.v)<1e-3&&A.nb===B.nb&&A.cl===B.cl)?'AYNI':'FARKLI');
  ev(`closeModal(false)`);
  /* yığma sihirbaz yolu */
  const ys=ev(`Object.keys(SYS41).find(k=>isYigma(k))`);
  ev(`binaRun(Object.assign({},BINA0,{sys:'${ys}',nk:2,nb:0}))`);
  for(let i=0;i<60;i++){await wait(500);s=ev(`(document.querySelector('#modal')||{}).textContent||''`);if(s&&!/kuruluyor/.test(s))break;}
  log('yığma: '+ys+' '+s.slice(0,160)+' · eleman '+ev(`doc.entities.length`));ev(`closeModal(false)`);
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
