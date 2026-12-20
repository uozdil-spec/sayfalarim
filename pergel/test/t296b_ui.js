/* temiz su penceresi: örnekte kendiliğinden kurulum, pencere içeriği, Yeniden kur, geri al, Özellikler satırları, EN, telefon 390 */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log('örnek: '+ev(`(()=>{closeModal(false);const P=doc.entities.filter(e=>e.tes);return 'boru+ısıtıcı '+P.length+' · sonuç '+!!(doc.tes&&doc.tes.su&&doc.tes.su.res)+' · katmanlar '+doc.layers.filter(l=>/su|Su/.test(l.name)).map(l=>l.name).join(', ');})()`));
  log('pencere: '+ev(`(()=>{showTes();const m=document.querySelector('#modal');return m.querySelector('h2').textContent+' | '+m.querySelector('.body').textContent.replace(/\\s+/g,' ').slice(0,1500);})()`));
  log('yeniden kur: '+ev(`(()=>{const n0=doc.entities.filter(e=>e.tes).length;document.querySelector('#tesP0').value='2';const b=[...document.querySelectorAll('#modal button')].find(x=>/Temiz suyu kur/.test(x.textContent));b.click();const n1=doc.entities.filter(e=>e.tes).length,R=doc.tes.su.res;undo();const n2=doc.entities.filter(e=>e.tes).length;return 'önce '+n0+' sonra '+n1+' p0 '+R.p0+' en kötü '+R.worst.p+' '+R.worst.ok+' hidrofor '+R.boost+' · geri al '+n2;})()`));
  log('özellikler: '+ev(`(()=>{closeModal(false);const e=doc.entities.find(e=>e.tes&&!e.tes.isit&&e.tes.ris==='ana');sel.clear();sel.add(e.id);selChanged();uiProps();const t=document.querySelector('#props').textContent.replace(/\\s+/g,' '),i=t.indexOf('Temiz su borusu');return i<0?'YOK':t.slice(i,i+400);})()`));
  log('EN: '+ev(`(()=>{S.lang='en';showTes();const t=document.querySelector('#modal').textContent.replace(/\\s+/g,' ').slice(0,700);closeModal(false);S.lang='tr';return t;})()`));
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  log('telefon: '+ev(`(()=>{showTes();const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const tb=[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');return 'dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' tablolar '+tb+' düğmeler '+[...m.querySelectorAll('.acts button')].map(x=>x.textContent+':'+Math.round(x.getBoundingClientRect().right)).join(' ');})()`));
  log('hatalar: '+JSON.stringify(errs));
}
