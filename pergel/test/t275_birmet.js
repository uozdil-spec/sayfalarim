/* B-4: birleşim metrajı ve toplu liste — adetler bir alanlarıyla, ağırlık katı hacmiyle, pencereler açılıyor */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('birRows: '+ev(`(()=>{const E=doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]);return JSON.stringify(birRows(E).map(r=>[r.type,r.n,+r.len.toFixed(2),+r.ton.toFixed(3)]));})()`));
  log('elle: '+ev(`(()=>{const E=doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]),g=k=>E.filter(e=>e.bir.k===k),S=(a,f)=>a.reduce((m,e)=>m+f(e.bir),0),u3=um()**3;
    return JSON.stringify({adet:Object.fromEntries(Object.keys(BIRK).map(k=>[k,g(k).length])),bulonFin:S(g('fin'),b=>b.nr),bulonEk:S(g('ek'),b=>b.nb),ankraj:S(g('taban'),b=>b.na),ankrajBoy:+(S(g('taban'),b=>b.na*b.Lr)/1000).toFixed(2),
      kaynakFin:+(S(g('fin'),b=>2*b.hp)/1000).toFixed(2),kaynakGus:+(S(g('gus'),b=>4*b.Lw+2*b.Lb+2*b.Lc)/1000).toFixed(2),kaynakXk:+(S(g('xk'),b=>8*b.Lw)/1000).toFixed(2),ton:+(E.reduce((m,e)=>m+okVol(e)*u3*7.85,0)).toFixed(3),kgAlan:+(S(E,b=>+b.kg||0)/1000).toFixed(3)});})()`));
  log('takeoff: '+ev(`(()=>{const R=takeoffRows(false).rows;return JSON.stringify(R.filter(r=>/birleşim|Bulon|kaynak|Ankraj/i.test(r.type+' '+r.layer)).map(r=>[r.layer,r.type,r.n]).slice(0,14))+' katı satırı: '+R.filter(r=>/birleşim levhaları/i.test(r.layer)).length;})()`));
  log('metraj penceresi: '+ev(`(()=>{closeModal(false);showInsQ();const m=document.querySelector('#modal');const t=m?m.textContent:'';closeModal(false);const i=t.indexOf('Kayma');return (i>=0?t.slice(i,i+700):'YOK '+t.slice(0,300));})()`));
  log('liste: '+ev(`(()=>{closeModal(false);showBirList();const m=document.querySelector('#modal');const n=m?m.querySelectorAll('tr[data-bi]').length:0,t=m?m.textContent.slice(0,600):'';const tr=m&&m.querySelector('tr[data-bi]');if(tr)tr.click();const m2=document.querySelector('#modal');const t2=m2?m2.textContent.slice(0,160):'';closeModal(false);return n+' satır · '+t+' … tıklayınca: '+t2;})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
