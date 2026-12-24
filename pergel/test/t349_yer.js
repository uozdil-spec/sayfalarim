/* yer ölçümü: çizim alanı payı + düğme boyları; m=s ekran görüntüsü için */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const q=new URLSearchParams(W.parent.location.search);const w=q.get('w')||'1920',h=q.get('h')||'1080';
  W.parent.document.getElementById('out').style.display=q.get('shot')?'none':'';W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';
  if(q.get('th'))ev(`document.documentElement.dataset.theme='${q.get('th')}'`);
  if(q.get('lg'))ev(`(()=>{S.lang='${q.get('lg')}';buildStatic();})()`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;loadDoc(newDoc());closeModal(false);insSample();})()`);
  for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}
  await wait(1200);
  ev(`(()=>{closeModal(false);try{tourEnd();}catch(e){}katBar();stpBar();railTab('${q.get('g')||'gTas'}');})()`);await wait(1200);
  if(q.get('sel'))ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kolon');sel.clear();sel.add(e.id);selChanged();uiProps();requestRender();})()`);
  if(q.get('side'))ev(`(()=>{document.querySelector('#side').classList.add('open');})()`);
  await wait(1000);
  const r=ev(`(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)];};
    const o={top:R('header'),rail:R('#rail'),side:R('#side'),foot:R('#foot'),view:R('#view')||R('main'),kat:R('#katBar'),stp:R('#stpBar'),vb:R('#viewbar')};
    const t=[...document.querySelectorAll('#rail .rg.on .tool, #rail .rpane.on .tool')].filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect().height);
    o.tools=t.length+' adet, boy '+Math.round(Math.min(...t))+'–'+Math.round(Math.max(...t));
    const v=o.view;o.pay=v?Math.round(100*v[2]*v[3]/(innerWidth*innerHeight))+'%':'';
    const tb=[...document.querySelectorAll('.rtabs button')].filter(b=>b.offsetParent).map(b=>Math.round(b.getBoundingClientRect().height));o.tabs=tb.join(',');
    return JSON.stringify(o);})()`);
  log(r);log('hatalar: '+JSON.stringify(ev('(window.__errs||[]).slice(0,5)')));log('tamam');}
