/* betonarme apartman: kullanım oranı en yüksek perdeler */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleRC()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(ev(`(()=>{resRun('GQ','use');const o=[];const L=doc.entities.filter(e=>e.st&&e.st.k==='perde').map(e=>[e,feUseParts(e)]).filter(q=>q[1]&&isFinite(q[1].u)).sort((a,b)=>b[1].u-a[1].u).slice(0,4);
    for(const [e,p] of L){const r=p.r;o.push(e.ad+' u '+p.u.toFixed(3)+' lw '+r.lw+' t '+r.t+' idx '+r.idx+'/'+(r.cds&&r.cds.length)+' rho '+(r.rho||0).toFixed(4)+' bars '+JSON.stringify(r.bars&&{n:r.bars.n,ph:r.bars.ph,As:r.bars.As})+' Ns '+(r.dm&&[r.dm.NsMin,r.dm.NsMax].map(v=>v.toFixed(0)))+' Md '+(r.Md||0).toFixed(0)+' w '+JSON.stringify(r.w||[]).slice(0,300));}
    return o.join(' || ');})()`));}
