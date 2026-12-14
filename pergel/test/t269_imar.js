/* İmar Yönetmeliği mimari denetimi: üç örnek binada mahaller, pencereler, iç yükseklik, korkuluk, merdiven (md. 31), kapılar (md. 39), ıslak hacim havalandırması (md. 32/9, 39/6) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const Q=new URLSearchParams(W.parent.location.search).get('o')||'rc,hc,st';
  for(const k of Q.split(',')){
    const fn={rc:'insSampleRC',hc:'insSampleHC',st:'insSampleST'}[k];const t0=Date.now();ev(`(()=>{try{closeModal(false);}catch(e){}doc.entities=[];${fn}();})()`);
    for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
    ev(`closeModal(false)`);
    const r=ev(`(()=>{const A=archCheck(null);return {n:A.length,bad:A.filter(a=>a.ok===false).map(a=>a.kn+' · '+a.msg),nul:A.filter(a=>a.ok==null).map(a=>a.kn+' · '+a.msg),ok:A.filter(a=>a.ok).map(a=>a.kn+' · '+a.msg)};})()`);
    log(k+' '+(Date.now()-t0)+' ms, madde '+r.n+', uygunsuz '+r.bad.length+', denetlenmeyen '+r.nul.length);
    for(const x of r.bad)log('  ⚠ '+x);for(const x of r.nul)log('  • '+x);for(const x of r.ok.filter(x=>/(md|art)\. (31|32|39)/.test(x)).slice(0,80))log('  ✓ '+x);
  }
  const PQ=new URLSearchParams(W.parent.location.search);if(PQ.get('en'))ev(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='EN');if(b)b.click();})()`);if(PQ.get('dk'))ev(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Açık \\/ koyu|Light \\/ dark/.test(x.textContent));if(b)b.click();})()`);
  if(PQ.get('ui')){ev(`showCheck()`);await wait(800);log('pencere: '+ev(`(()=>{const m=document.querySelector('#modal');const r=m&&m.getBoundingClientRect();return r?Math.round(r.width)+'x'+Math.round(r.height)+' sw '+m.scrollWidth:''})()`));}
  log('hata: '+JSON.stringify(errs.slice(0,5)));
}
