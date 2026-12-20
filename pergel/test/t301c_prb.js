/* yoklama: paftaların katman listesinde başka paftanın yazı katmanı kapalı mı */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(ev(`(()=>{closeModal(false);const B=bldDoc(),K=B.k.slice().sort((a,b)=>a.kot-b.kot).find(k=>k.kot>=0);pfMake({kat:K.id,kal:true,ap:true,tem:true,mer:false,tsu:true,tel:true,tsc:true,sc:'50',pa:'A3'});const id=n=>(doc.layers.find(l=>l.name===n)||{}).id;
    const L={kal:id('Kalıp yazıları'),ap:id('Aplikasyon yazıları'),tem:id('Temel yazıları'),su:id('Sıhhi tesisat yazıları'),el:id('Elektrik yazıları')};const out=[];for(const s of doc.sheets){if(s.o&&(s.o.det||s.o.sch))continue;out.push(s.t+': '+Object.entries(L).map(([k,v])=>k+(v==null?'?':s.ly[v]===true?'+':s.ly[v]===false?'-':s.lo?'-(yok, lo)':'∅')).join(' '));}return out.join(' | ');})()`));
  log('BİTTİ');}
