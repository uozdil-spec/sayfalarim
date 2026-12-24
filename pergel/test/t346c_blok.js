/* blok kartı: bilgisayarda Özellikler'in üstünde, telefonda alttan */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080';
  W.parent.document.getElementById('out').style.display='none';W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';await wait(800);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.ws='gen';wsApply();loadDoc(newDoc());uiStart&&uiStart();const b=[...document.querySelectorAll('#startBox button')].find(b=>/Örnek|Sample/.test(b.textContent));b&&b.click();})()`);
  await wait(5000);
  log(ev(`(()=>{try{tourEnd();}catch(e){}const e=doc.entities.find(e=>e.t==='ins');sel.clear();sel.add(e.id);selChanged();uiProps();requestRender();return 'blok '+(e&&e.b);})()`));
  await wait(1500);
  log(ev(`(()=>{const h=document.querySelector('#insHud'),r=h.getBoundingClientRect();return 'kart '+h.className+' ebeveyn '+h.parentElement.id+' '+Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' seçim çubuğu '+document.querySelector('#selBar').classList.contains('on')+' grup '+document.querySelector('#rctx').hidden;})()`));
  log(ev(`(()=>{const i=document.querySelector('#ihR');const v0=i.value;document.querySelector('#insHud [data-a="ihR+"]').click();const e=doc.entities.find(e=>sel.has(e.id));const v1=e.rot;undo();return 'açı '+v0+' → '+v1;})()`));
  await wait(800);}
