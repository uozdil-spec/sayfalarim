/* hafif çelik ev yoklama: priz ile duvar kutusu */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);window.ELDBG={};const L=elLay();return JSON.stringify(L.warn)+' :: '+JSON.stringify(window.ELDBG).slice(0,1500);})()`));
  log('BİTTİ');
}
