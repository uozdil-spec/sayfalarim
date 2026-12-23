/* t335: ahşap birleşim kartları ve pencere — TR/EN metin, telefon 390, metraj satırları */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,m)=>{if(!c){bad++;log('  ✗ '+m);}else log('  ✓ '+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'portal',bag:'ayni',pay:.5}));})()`);await wait(500);
  const card=(k,lang)=>ev(`(()=>{S.lang=${JSON.stringify(lang)};const e=doc.entities.find(e=>e.ahj&&e.ahj.k===${JSON.stringify(k)}&&e.ahj.lay);if(!e)return 'yok';sel=new Set([e.id]);selChanged();uiProps();const p=document.querySelector('#props');return p?p.textContent:'';})()`);
  for(const lang of ['tr','en'])for(const k of ['kb','ka','kg','py']){const t=card(k,lang);const tr=(t.match(/[^\s]*[ğışçöüİĞŞÇÖÜ][^\s]*/g)||[]).filter(w=>!/Esaslar|ÇYTHYE|Şekil/.test(w));
    log(lang+' '+k+': '+t.length+' karakter; '+(t.match(/(Birleşim yeterli|Birleşim yetersiz|Connection OK|Connection fails)/)||['SONUÇ YOK'])[0]+(lang==='en'?'; TR harfli: '+JSON.stringify([...new Set(tr)].slice(0,12)):''));
    ok(/yeterli|yetersiz|Connection OK|Connection fails/.test(t),lang+' '+k+' kart sonuç satırı');}
  /* bir çivi ya da bulon seçilince ana kart açılır */
  log('çivi seçimi: '+ev(`(()=>{S.lang='tr';const e=doc.entities.find(e=>e.ahj&&e.ahj.k==='civ');sel=new Set([e.id]);selChanged();uiProps();return /gönyesi/.test(document.querySelector('#props').textContent)?'kart var':'kart yok';})()`));
  /* metraj */
  const rows=ev(`JSON.stringify(ahjRows(doc.entities.filter(e=>e.ahj)).map(r=>[r.type,r.n,+r.vol.toFixed(5),+(r.ton*1000).toFixed(2)]))`);log('metraj: '+rows);
  const R=JSON.parse(rows),nb=ev(`doc.entities.filter(e=>e.ahj&&e.ahj.k==='bul').length`),nc=ev(`doc.entities.filter(e=>e.ahj&&e.ahj.k==='civ').reduce((a,e)=>a+e.ahj.n,0)`);
  ok(R.filter(r=>/^Bulon/.test(r[0])).reduce((a,r)=>a+r[1],0)===nb,'bulon adedi metrajda ('+nb+')');ok(R.filter(r=>/^Çivi/.test(r[0])).reduce((a,r)=>a+r[1],0)===nc,'çivi adedi metrajda ('+nc+')');
  const kg=ev(`(()=>{const u3=um()**3;return doc.entities.filter(e=>e.ahj&&['kb','ka','kg','py'].includes(e.ahj.k)).reduce((a,e)=>a+okVol(e)*u3*7850,0);})()`),kgR=R.filter(r=>/^Çelik levha/.test(r[0])).reduce((a,r)=>a+r[3],0);
  ok(Math.abs(kg-kgR)<.05,'çelik levha kg = Σ OCC hacim × 7850 ('+kg.toFixed(2)+' / '+kgR.toFixed(2)+')');
  log('takeoffRows: '+ev(`(()=>{const t=takeoffRows(),R=Array.isArray(t)?t:(t.rows||t.out||Object.values(t).find(Array.isArray)||[]);return JSON.stringify(R.filter(r=>r&&r.layer&&/birleşim|connection/i.test(r.layer)).map(r=>r.type+' '+r.n));})()`));
  /* pencere: telefon 390 */
  W.frameElement.style.width='390px';W.frameElement.style.height='800px';await wait(1200);
  ev(`(()=>{S.lang='tr';showAhsap();})()`);await wait(400);ev(`(()=>{const b=[...document.querySelectorAll('#modal button')].find(x=>/Metraj listesi/.test(x.textContent));b&&b.click();})()`);await wait(300);
  log('telefon pencere: '+ev(`(()=>{const m=document.querySelector('#modal .dlg'),b=m.querySelector('.body');return 'dlg '+Math.round(m.getBoundingClientRect().width)+' gövde '+b.scrollWidth+'/'+b.clientWidth+' kutular '+[...m.querySelectorAll('input[type=checkbox]')].length+' tablolar '+[...m.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ');})()`));
  ok(ev(`(()=>{const b=document.querySelector('#modal .dlg .body');return b.scrollWidth<=b.clientWidth+1;})()`),'telefonda yatay taşma yok');
  ev(`closeModal(false)`);
  ev(`(()=>{const e=doc.entities.find(e=>e.ahj&&e.ahj.k==='kg'&&e.ahj.lay);sel=new Set([e.id]);selChanged();uiProps();})()`);await wait(300);
  log('telefon kart: '+ev(`(()=>{const p=document.querySelector('#props');const t=p.querySelector('table');return 'panel '+p.scrollWidth+'/'+p.clientWidth+(t?' tablo '+t.scrollWidth+'/'+t.parentElement.clientWidth:'');})()`));
  log('hatalar: '+JSON.stringify(errs));ok(!errs.length,'betik hatası yok');log(bad?'KALDI '+bad:'TAMAM');}
