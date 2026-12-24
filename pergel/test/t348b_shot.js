/* yalnız ekran görüntüsü (arayüz 2): m=a menü+klasör+daha fazla | b seçim+ipucu+favori | c örnek sonuç kartı | d telefon panel */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080',m=q.get('m')||'a';
  W.parent.document.getElementById('out').style.display='none';W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  if(q.get('lg'))ev(`(()=>{S.lang='${q.get('lg')}';buildStatic();})()`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;loadDoc(newDoc());closeModal(false);insSample();})()`);
  for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(1500);
  if(m==='c'){await wait(500);log('c');return;}
  ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}katBar();stpBar();})()`);await wait(800);
  if(m==='a'){ev(`(()=>{sideTab('lay',true);S.lyFold={mim:1,yaz:1};uiLayers();railTab('gTas');const b=document.querySelector('#rail .rg[data-g=gTas] .rmoreB');b.click();document.querySelector('#fileBtns .fmenu').click();})()`);}
  if(m==='b'){ev(`(()=>{railTab('gEdit');const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();requestRender();ttShow(document.querySelector('#rail .rg[data-g=gEdit] [data-tool=offset]'));favOpen(${(+w)*0.55},${(+h)*0.5});})()`);}
  if(m==='d'){ev(`(()=>{document.querySelector('#side').classList.add('open');sideTab('lay',true);})()`);}
  await wait(1500);log('tamam');}
