/* arayüz düzeni (Aralık 2026): dikey sekmeler, İnşaat 5 sekme, başlıklı gruplar, seçime göre araç grubu, adım çubuğu, daraltılabilir şerit, telefon */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,bad=0;const chk=(n,c,x)=>{if(c)ok++;else{bad++;log('YETMEDİ '+n+' '+(x||''));}};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  /* her araç şeritte bir kez, her sekme kendi araçlarını gösteriyor */
  const a=JSON.parse(ev(`(()=>{const all=TOOLS.flatMap(q=>q[1]);const dom=[...document.querySelectorAll('#rail .rg .tool')].map(b=>b.dataset.tool);const miss=all.filter(t=>!dom.includes(t)),dup=dom.filter((t,i)=>dom.indexOf(t)!==i);return JSON.stringify({n:all.length,d:dom.length,miss,dup,groups:TOOLS.map(q=>q[0]+':'+q[1].length)});})()`));
  log('araçlar: '+a.n+' şeritte '+a.d+' · '+a.groups.join(' '));chk('eksik araç yok',!a.miss.length,a.miss);chk('çift araç yok',!a.dup.length,a.dup);chk('197 araç (2.1.2027 ek yük; 25.12: 8 çizim/ölçü + 11 katı + 11 çizim 2. grup + 8 çizim 3. grup; 26.12 Taslak, Taslaktan katı, katı 2. grup 10, katı 3. grup 8, kenar flanşı, sınır)',a.n===197);
  const ins=JSON.parse(ev(`(()=>{wsSet('ins');closeModal(false);const v=[...document.querySelectorAll('#rail [data-rt]')].filter(b=>!b.hidden).map(b=>b.dataset.rt);return JSON.stringify({v,rt:S.rtab});})()`));
  log('İnşaat sekmeleri: '+ins.v.join(',')+' açık '+ins.rt);chk('İnşaat 5 sekme önce',ins.v.slice(0,5).join()==='gMod,gTas,gMim,gSis,gHes');chk('Model açık',ins.rt==='gMod');
  /* kısayolla başlatılan araç kendi sekmesini açar */
  log('araç → sekme: '+ev(`(()=>{const r=[];for(const t of ['kolon','duvar','analiz','yigmabina','aks']){setTool(t);r.push(t+'→'+S.rtab);setTool(null);try{closeModal(false);}catch(e){}}return r.join(' ');})()`));
  chk('kolon Taşıyıcı',ev(`(()=>{setTool('kolon');const r=S.rtab;setTool(null);return r;})()`)==='gTas');
  /* bina kur */
  ev(`(()=>{loadDoc(newDoc());wsSet('ins');closeModal(false);binaBuild(Object.assign({},BINA0));})()`);
  for(let i=0;i<120;i++){await wait(1000);if(ev(`doc.entities.filter(e=>e.st&&e.st.k==='kolon').length`)>0&&!ev(`!!document.querySelector('#busy.on')`))break;}
  await wait(1500);ev(`(()=>{try{closeModal(false);}catch(e){}katBar();stpBar();})()`);await wait(400);
  const sb=ev(`(()=>{const b=document.querySelector('#stpBar');return (b.hidden?'GİZLİ ':'')+[...b.querySelectorAll('button')].map(x=>x.className+':'+x.textContent).join(' | ');})()`);
  log('adım çubuğu: '+sb);chk('adım çubuğu görünür',!/^GİZLİ/.test(sb));chk('aks ✓',/ok[^|]*:1Aks✓/.test(sb));chk('taşıyıcı ✓',/ok[^|]*:2Taşıyıcı✓/.test(sb));
  log('adıma tıkla: '+ev(`(()=>{document.querySelector('#stpBar [data-stp="3"]').click();return S.rtab;})()`));chk('4. adım Hesap sekmesi',ev('S.rtab')==='gHes');
  /* seçim: kolon */
  const c=ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();const b=document.querySelector('#rctx');return (b.hidden?'GİZLİ ':'')+b.textContent.replace(/\\s+/g,' ');})()`);
  log('kolon seçili: '+c);chk('kolon araçları görünür',/Kolon araçları/.test(c));
  log('grup → araç: '+ev(`(()=>{document.querySelector('#rctx [data-rc="move"]').click();const n=tool&&tool.name;const h=document.querySelector('#rctx').hidden;setTool(null);return n+' grup gizli '+h;})()`));
  const k=ev(`(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='duvar');sel.clear();sel.add(e.id);selChanged();uiProps();return document.querySelector('#rctx').textContent.replace(/\\s+/g,' ');})()`);log('duvar seçili: '+k);chk('duvar araçları',/Duvar araçları/.test(k)&&/Kapı/.test(k));
  const g=ev(`(()=>{sel.clear();selChanged();uiProps();return document.querySelector('#rctx').hidden;})()`);chk('seçim kalkınca kapanır',g===true);
  /* şerit genişliği, daralt / genişlet */
  log('şerit: '+ev(`(()=>{const w0=Math.round(document.querySelector('#rail').getBoundingClientRect().width);railMinSet(true);const w1=Math.round(document.querySelector('#rail').getBoundingClientRect().width);railTab('gTas');railFly(true);const f=document.querySelector('#rail .rpanes');const fr=f.getBoundingClientRect(),fv=getComputedStyle(f).display;railFly(false);const fv2=getComputedStyle(f).display;railMinSet(false);const w2=Math.round(document.querySelector('#rail').getBoundingClientRect().width);return [w0,w1,fv,Math.round(fr.left),Math.round(fr.width),fv2,w2].join(' ');})()`));
  chk('daraltınca 58',ev(`(()=>{railMinSet(true);const w=Math.round(document.querySelector('#rail').getBoundingClientRect().width);railMinSet(false);return w;})()`)===58);
  /* yazı taşması: TR ve EN */
  for(const lg of ['tr','en']){const o=ev(`(()=>{S.lang='${lg}';buildStatic();wsApply();const bad=[];for(const g of TOOLS.map(q=>q[0])){railTab(g);for(const b of document.querySelectorAll('#rail .rg:not([hidden]) .tool span,#rail .rtabs button span'))if(b.offsetParent&&(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+2))bad.push(g+':'+b.textContent);}return bad.slice(0,12).join(' · ');})()`);log('taşan yazı '+lg+': '+(o||'yok'));chk('taşma '+lg,!o,o);}
  ev(`(()=>{S.lang='tr';buildStatic();wsApply();})()`);
  /* yazı boyu */
  log('boylar: '+ev(`(()=>{railTab('gTas');const f=x=>{const e=document.querySelector(x);return e?getComputedStyle(e).fontSize+'/'+Math.round(e.getBoundingClientRect().height):'-';};return 'araç adı '+f('#rail .rg:not([hidden]) .tool span')+' araç '+f('#rail .rg:not([hidden]) .tool')+' sekme '+f('#rail .rtabs button')+' durum '+f('#status button.cell')+' özellik kutusu '+getComputedStyle(document.querySelector('#props input')||document.body).fontFamily.slice(0,20);})()`));
  /* telefon */
  W.frameElement.style.width='390px';W.frameElement.style.height='844px';await wait(1800);
  log('telefon: '+ev(`(()=>{const d=x=>{const e=document.querySelector(x);return e?getComputedStyle(e).display:'-';};const r=x=>{const e=document.querySelector(x);if(!e)return '-';const q=e.getBoundingClientRect();return Math.round(q.top)+'-'+Math.round(q.bottom);};return 'komut '+d('#cmd')+' durum '+d('#status')+' düğme '+d('#footTog')+' şerit '+r('#rail')+' alt '+r('#foot')+' görünüm '+r('#view')+' adım '+r('#stpBar')+' sekme boyu '+Math.round(document.querySelector('#rail .rtabs button:not([hidden])').getBoundingClientRect().height);})()`));
  chk('telefonda komut gizli',ev(`getComputedStyle(document.querySelector('#cmd')).display`)==='none');
  ev(`document.querySelector('#footTog').click()`);await wait(300);chk('düğmeyle açılır',ev(`getComputedStyle(document.querySelector('#cmd')).display`)!=='none');ev(`document.querySelector('#footTog').click()`);
  ev(`setTool('line')`);await wait(200);chk('araç açıkken komut görünür',ev(`getComputedStyle(document.querySelector('#cmd')).display`)!=='none');ev(`setTool(null)`);
  log('telefon kolon: '+ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();return 'grup '+document.querySelector('#rctx').hidden;})()`));
  W.frameElement.style.width='';W.frameElement.style.height='';await wait(800);
  log('hatalar: '+JSON.stringify(errs));chk('hata yok',!errs.length);
  log('SONUÇ '+ok+'/'+(ok+bad));
}
