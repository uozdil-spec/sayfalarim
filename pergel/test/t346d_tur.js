async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}closeModal(false);loadDoc(newDoc());})()`);
  ev(`tourIns()`);await wait(800);const r=[];
  for(let i=0;i<7;i++){r.push(ev(`(()=>{const st=tourSteps()[tourI];const t=document.querySelector(st[0]);const q=t&&t.getBoundingClientRect();return tourI+':'+st[0].replace('#rail ','')+' '+S.rtab+' '+(q?Math.round(q.width)+'x'+Math.round(q.height):'yok');})()`));ev(`tourShow(tourI+1)`);await wait(400);}
  log('tur: '+r.join(' | '));ev(`try{tourEnd()}catch(e){}`);
  log('kılavuz: '+ev(`(()=>{showGuide();const t=document.querySelector('#gCards').textContent;const ok=/İnşaat · Taşıyıcı/.test(t)&&/İnşaat · Model/.test(t);closeModal(false);return ok;})()`));
  log('arama: '+ev(`(()=>{showPal();const p=document.querySelector('#pal');const i=p.querySelector('input');i.value='kolon';i.dispatchEvent(new Event('input',{bubbles:true}));const t=p.textContent.replace(/\\s+/g,' ').slice(0,160);const b=p.querySelector('[data-i],li,button');p.remove&&0;return t;})()`));
  log('hatalar: '+JSON.stringify(errs));}
