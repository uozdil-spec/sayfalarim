/* yığma raporu “Ne yapılmalı” telefon 390 px */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`insSampleYG()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  for(const lg of ['tr','en']){ev(`S.lang='${lg}'`);ev(`(()=>{Object.assign(yukDoc(),{ss:'1.2',s1:'0.35'});YGC=null;dirtyN++;showYigma();})()`);await wait(500);
    log(lg+': '+ev(`(()=>{const m=document.querySelector('#modal'),d=m.querySelector('.box,.dlg,[role=dialog]')||m.firstElementChild,f=[...m.querySelectorAll('fieldset')].find(x=>/Ne yapılmalı|What to change/.test(x.textContent)),r=d.getBoundingClientRect(),bt=[...m.querySelectorAll('button')].map(b=>b.getBoundingClientRect()).filter(q=>q.width>0);return JSON.stringify({vw:innerWidth,dlg:[Math.round(r.left),Math.round(r.right)],kutu:f?[f.clientWidth,f.scrollWidth]:'YOK',dugme:Math.round(Math.max(...bt.map(q=>q.right))),yatayKay:document.documentElement.scrollWidth>innerWidth})})()`));ev(`closeModal(false)`);}
  ev(`S.lang='tr'`);log('hatalar: '+JSON.stringify(errs));}
