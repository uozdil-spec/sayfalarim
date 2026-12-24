/* yalnız ekran görüntüsü için: örnek bina, kolon seçili, İnşaat */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080',m=q.get('m')||'kolon';
  W.parent.document.getElementById('out').style.display='none';W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;loadDoc(newDoc());wsSet('ins');closeModal(false);binaBuild(Object.assign({},BINA0));})()`);
  for(let i=0;i<120;i++){await wait(1000);if(ev(`doc.entities.filter(e=>e.st&&e.st.k==='kolon').length`)>0)break;}
  await wait(2500);ev(`(()=>{try{closeModal(false);}catch(e){}try{tourEnd();}catch(e){}katBar();stpBar();})()`);
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  if(q.get('lg'))ev(`(()=>{S.lang='${q.get('lg')}';buildStatic();wsApply();katBar();})()`);
  if(m==='kolon')ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();requestRender();})()`);
  if(m==='min')ev(`(()=>{railMinSet(true);railTab('gTas');railFly(true);})()`);
  await wait(2000);log('tamam');}
