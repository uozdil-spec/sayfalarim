/* ahşap ev raporu: deprem/kaplama düzenleme + Güçlendir — EN metinler, telefon 390 */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('örnek notu: '+ev(`(document.querySelector('#modal').textContent.match(/SS 1,2[^.]*\\./)||[''])[0]`));ev(`closeModal(false)`);
  const clk=t=>`(()=>{const b=[...document.querySelectorAll('#modal button')].find(x=>x.textContent===${JSON.stringify(t)});if(!b)return 'yok';b.click();return 'ok';})()`;
  ev(`S.lang='en'`);await wait(200);
  ev(`showHcRep(Object.assign({},doc.hcbC,{ss:'1.2',s1:'0.35'}))`);await wait(300);
  log('EN düğmeler: '+ev(`JSON.stringify([...document.querySelectorAll('#modal button')].map(x=>x.textContent))`)+' legend: '+ev(`document.querySelector('#modal .awEd legend').textContent+' | '+[...document.querySelectorAll('#modal .awEd label')].map(l=>l.textContent.trim()).join(' | ')`));
  log('EN Strengthen: '+ev(clk('Strengthen'))+' '+ev(`(document.querySelector('#modal').textContent.match(/Strengthening:[^]{0,500}/)||['?'])[0]`));
  log('EN kaplama satırı: '+ev(`(document.querySelector('#modal').textContent.match(/Sheathing \\(OSB[^]{0,260}/)||['?'])[0]`));
  log('EN Türkçe harf: '+ev(`(()=>{const t=document.querySelector('#modal .awEd').parentElement.textContent;const m=t.match(/[^\\s]*[ğışçöüİĞŞÇÖÜ][^\\s]*/g)||[];return JSON.stringify([...new Set(m)].slice(0,15));})()`));
  ev(`closeModal(false)`);ev(`S.lang='tr'`);await wait(200);
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1500);
  ev(`showHcRep(Object.assign({},doc.hcbC,{ss:'1.2',s1:'0.35'}))`);await wait(300);ev(clk('Güçlendir'));await wait(300);
  log('telefon: '+ev(`(()=>{const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body'),f=m.querySelector('.awEd');const tb=[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');return 'dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' alan '+f.scrollWidth+'/'+f.clientWidth+' tablolar '+tb+' düğmeler '+[...m.querySelectorAll('.acts button')].map(x=>x.textContent+':'+Math.round(x.getBoundingClientRect().left)+'-'+Math.round(x.getBoundingClientRect().right)+'@'+Math.round(x.getBoundingClientRect().top)).join(' ')+' / '+innerWidth;})()`));
  log('telefon giriş: '+ev(`[...document.querySelectorAll('#modal .awEd input,#modal .awEd select')].map(x=>x.id+'='+x.value+':'+Math.round(x.getBoundingClientRect().right)).join(' ')`));
  ev(`closeModal(false)`);log('hatalar: '+JSON.stringify(errs));}
