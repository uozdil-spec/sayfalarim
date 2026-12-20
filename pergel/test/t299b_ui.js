/* elektrik: tesisat penceresi bölümü, Denetim satırı + Düzelt, Özellikler (linye/pano/lamba), yeniden kurma + geri al, EN, telefon 390 */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log('kurulu: '+ev(`(()=>{closeModal(false);return 'el nesnesi '+doc.entities.filter(e=>e.el).length+' sonuç '+!!(doc.tes&&doc.tes.el&&doc.tes.el.res);})()`));
  log('pencere: '+ev(`(()=>{showTes();const m=document.querySelector('#modal');const t=m.querySelector('.body').textContent.replace(/\\s+/g,' '),i=t.indexOf('Elektrik');return m.querySelector('h2').textContent+' | düğmeler '+[...m.querySelectorAll('.acts button, .body button')].map(b=>b.textContent).join('/')+' | '+t.slice(i,i+1600);})()`));
  log('denetim: '+ev(`(()=>{closeModal(false);const e=doc.entities.find(e=>e.el&&e.el.k==='linye'&&!e.el.drop&&e.el.t==='a');const k0=JSON.stringify(e.el);e.el.nd=12;e.el.e=2.1;let A=archCheck().filter(x=>/linye|circuit|gerilim|voltage/i.test(x.msg));const s1=A.map(x=>x.msg).join(' | ');if(A[0]&&A[0].fix)A[0].fix.fn();const n2=archCheck().filter(x=>/linye|circuit|gerilim|voltage/i.test(x.msg)).length;return 'bozuk '+A.length+' ['+s1+'] → Düzelt sonrası '+n2;})()`));
  log('özellikler: '+ev(`(()=>{const pick=f=>{const e=doc.entities.find(f);sel.clear();sel.add(e.id);selChanged();uiProps();const x=document.querySelector('#props').textContent.replace(/\\s+/g,' '),i=x.search(/Linyeaydınlatma|Linyepriz|Tali pano|Ana pano|Lamba/);return i<0?'YOK':x.slice(i,i+380);};return pick(e=>e.el&&e.el.k==='linye'&&!e.el.drop)+' || '+pick(e=>e.el&&e.el.k==='pano')+' || '+pick(e=>e.el&&e.el.k==='lamba');})()`));
  log('yeniden kur: '+ev(`(()=>{const n0=doc.entities.filter(e=>e.el).length,su=doc.entities.filter(e=>e.tes&&e.tes.k==='su').length;elBuild();const n1=doc.entities.filter(e=>e.el).length,su1=doc.entities.filter(e=>e.tes&&e.tes.k==='su').length;undo();return n0+' → '+n1+' (su '+su+'→'+su1+') geri al '+doc.entities.filter(e=>e.el).length;})()`));
  log('EN: '+ev(`(()=>{S.lang='en';showTes();const t=document.querySelector('#modal .body').textContent.replace(/\\s+/g,' '),i=t.indexOf('Electrical');const o=t.slice(i,i+700);closeModal(false);S.lang='tr';return o;})()`));
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  log('telefon: '+ev(`(()=>{showTes();const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');const tb=[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');return 'dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' tablolar '+tb+' düğmeler '+[...m.querySelectorAll('.acts button')].map(x=>x.textContent+':'+Math.round(x.getBoundingClientRect().left)+'-'+Math.round(x.getBoundingClientRect().right)).join(' ');})()`));
  log('hatalar: '+JSON.stringify(errs));
}
