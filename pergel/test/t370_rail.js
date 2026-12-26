async function T(ev,log,W){const q=new URLSearchParams(location.search),w=+(q.get('w')||1360),h=+(q.get('h')||820);const wait=ms=>new Promise(r=>setTimeout(r,ms));
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';W.parent.document.getElementById('out').style.display='none';
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');if(${q.get('en')?1:0}){S.lang='en';buildStatic();}})()`);await wait(600);
  ev(`(()=>{const b=[...document.querySelectorAll('#rail [data-tab],#rail .rtab,#rail button')].find(x=>/^(Katı|Solid)/.test((x.textContent||'').trim()));if(b)b.click();})()`);await wait(400);
  ev(`(()=>{const p=document.querySelector('#rail .rpanes');if(p)p.scrollTop=p.scrollHeight;})()`);await wait(300);
  log(ev(`JSON.stringify([...document.querySelectorAll('#rail .tool')].filter(b=>b.offsetParent&&['vfillet','thread','surf','exview','bom'].includes(b.dataset.tool)).map(b=>{const r=b.getBoundingClientRect();return [b.dataset.tool,Math.round(r.width),Math.round(r.height),b.scrollWidth>b.clientWidth+1];}))`));
  if(q.get('t'))ev(`setTool('${q.get('t')}')`);await wait(500);return true;}
