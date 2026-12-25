/* Ekran görüntüsü yardımcısı: q ws=gen|ins, w,h, tool=, th=dark, o=rc (örnek bina) */
async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1920),h=+(q.get('h')||1080);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);})()`);await wait(600);
  if(q.get('th'))ev(`(()=>{document.documentElement.dataset.theme='${q.get('th')}';})()`);
  ev(`wsSet('${q.get('ws')||'gen'}')`);await wait(400);
  if(q.get('o')==='rc'){ev(`insSample()`);for(let i=0;i<150;i++){await wait(1000);if(ev(`/hazır|ready/i.test((document.querySelector('#modal.on h2')||{}).textContent||'')`))break;}await wait(600);ev(`(()=>{closeModal(false);katBar();stpBar();tbBuild();})()`);await wait(600);}
  if(q.get('js'))ev(q.get('js'));
  if(q.get('tool'))ev(`setTool('${q.get('tool')}')`);await wait(2200);
  log(ev(`(()=>{const o={};['#katBar','#stpBar','#viewbar','#ptBox','#hud','#resBar','#view','#rail','#side','#tbT','#tbL','#tbR','#tbB'].forEach(s=>{const e=document.querySelector(s);if(e){const r=e.getBoundingClientRect();o[s]=[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height),getComputedStyle(e).display]}});return JSON.stringify(o);})()`));log('SONUÇ: 1/1');}
