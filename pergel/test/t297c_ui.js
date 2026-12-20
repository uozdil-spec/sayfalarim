/* tesisat penceresi (temiz + pis su), Denetim satırı + Düzelt, Özellikler, EN, telefon 390, temiz su yeniden kurulumu */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log('pencere: '+ev(`(()=>{closeModal(false);showTes();const m=document.querySelector('#modal');const t=m.querySelector('.body').textContent.replace(/\\s+/g,' '),i=t.indexOf('Pis su');return m.querySelector('h2').textContent+' | düğmeler '+[...m.querySelectorAll('.acts button')].map(b=>b.textContent).join('/')+' | '+t.slice(i,i+1400);})()`));
  log('denetim: '+ev(`(()=>{closeModal(false);const e=doc.entities.find(e=>e.tes&&e.tes.k==='pis'&&e.tes.wc&&e.tes.sl!=null);e.tes.sl=.5;e.tes.od=70;let A=archCheck().filter(x=>/pis su|drain/i.test(x.msg));const s1=A.map(x=>x.msg).join(' | ');A[0].fix.fn();const n2=archCheck().filter(x=>/pis su|drain/i.test(x.msg)).length;return 'bozuk '+A.length+' ['+s1+'] → Düzelt sonrası '+n2;})()`));
  log('özellikler: '+ev(`(()=>{const e=doc.entities.find(e=>e.tes&&e.tes.k==='pis'&&e.tes.ana);sel.clear();sel.add(e.id);selChanged();uiProps();const t=document.querySelector('#props').textContent.replace(/\\s+/g,' '),i=t.indexOf('Pis su borusu');const r=doc.entities.find(e=>e.tes&&e.tes.k==='rg');sel.clear();sel.add(r.id);selChanged();uiProps();const t2=document.querySelector('#props').textContent.replace(/\\s+/g,' '),j=t2.indexOf('Parsel');return (i<0?'YOK':t.slice(i,i+300))+' || '+(j<0?'YOK':t2.slice(j,j+80));})()`));
  log('temiz su yeniden: '+ev(`(()=>{const n0=doc.entities.filter(e=>e.tes&&e.tes.k==='su').length;const r=tesBuild();const n1=doc.entities.filter(e=>e.tes&&e.tes.k==='su').length,np=doc.entities.filter(e=>e.tes&&e.tes.k==='pis').length;undo();return n0+' → '+n1+' (pis '+np+') geri al '+doc.entities.filter(e=>e.tes&&e.tes.k==='su').length;})()`));
  log('EN: '+ev(`(()=>{S.lang='en';showTes();const t=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' '),i=t.indexOf('Drainage');const o=t.slice(i,i+500);closeModal(false);S.lang='tr';return o;})()`));
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  log('telefon: '+ev(`(()=>{showTes();const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const tb=[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');return 'dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' tablolar '+tb+' düğmeler '+[...m.querySelectorAll('.acts button')].map(x=>x.textContent+':'+Math.round(x.getBoundingClientRect().left)+'-'+Math.round(x.getBoundingClientRect().right)).join(' ');})()`));
  log('hatalar: '+JSON.stringify(errs));
}
