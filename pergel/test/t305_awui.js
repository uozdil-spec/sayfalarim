/* 7. aşama 2–3. adım: ahşap örnek ev — kurulum + hesap özeti, renkli sonuç, Hesap adımları, rapor, çakışma, EN, kaydet-aç */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),txt=()=>ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=txt();if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');log('modal: '+txt().slice(0,1600));ev(`closeModal(false)`);
  log('sonuç: '+ev(`(()=>{const E=doc.entities.filter(e=>e.hcs&&e.hcs.r),by={};for(const e of E){const r=e.hcs.r,g=by[e.hcs.k]||(by[e.hcs.k]={n:0,w:0,b:0,u:0});g.n++;if(r.f==='W'){g.w++;g.u=Math.max(g.u,r.u);if(r.u>1+1e-9)g.b++;}}return JSON.stringify(by)+' rboyut '+JSON.stringify(doc.entities.find(e=>e.hcs&&e.hcs.r&&e.hcs.r.f==='W').hcs.r).length;})()`));
  log('çakışma: '+ev(`JSON.stringify(clashFind().length)`));
  log('karkas ortak hacim (bağ + uç dikme): '+ev(`(()=>{const E=doc.entities.filter(e=>e.hcs),bb=E.map(e=>{const b=occBB(e);if(!b)return null;const P=b.P;return [0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))]);});let n=0,bad=[];for(let i=0;i<E.length;i++){if(!(E[i].hcs.k==='bag'||E[i].hcs.k==='dikme'))continue;for(let j=0;j<E.length;j++){if(i===j||!bb[i]||!bb[j])continue;if(bb[i].some((r,a)=>r[1]<=bb[j][a][0]+1e-6||bb[j][a][1]<=r[0]+1e-6))continue;if(j<i&&(E[j].hcs.k==='bag'||E[j].hcs.k==='dikme'))continue;n++;try{const c=OK.common(occShape(E[i]),occShape(E[j])),v=c?Math.abs(OK.getVolume(c)):0;if(v>1e-3)bad.length<5&&bad.push(E[i].ad+'/'+E[j].ad+' '+v.toFixed(3));}catch(er){}}}return JSON.stringify({n,bad});})()`));
  log('bağ hacmi: '+ev(`(()=>{const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='bag');return e?JSON.stringify({ad:e.ad,n:e.hcs.n,len:e.hcs.len,v:okVol(e)*um()**3,f:.045*.145*e.hcs.len}):'yok';})()`));
  log('denetim: '+ev(`(()=>{const A=archCheck(null)||[];return JSON.stringify({n:A.length,bad:A.filter(r=>r.ok===false).map(r=>r.msg).slice(0,6)});})()`));
  log('tesisat yapı çakışması: '+ev(`(()=>{try{const T=doc.entities.filter(e=>e.tes),H=doc.entities.filter(e=>e.hcs&&e.hcs.k==='bag');let n=0;for(const a of T)for(const b of H){const A=occBB(a),B=occBB(b);if(!A||!B)continue;const ra=[0,1,2].map(i=>[Math.min(...A.P.map(p=>p[i])),Math.max(...A.P.map(p=>p[i]))]),rb=[0,1,2].map(i=>[Math.min(...B.P.map(p=>p[i])),Math.max(...B.P.map(p=>p[i]))]);if(ra.some((r,k)=>r[1]<=rb[k][0]||rb[k][1]<=r[0]))continue;const c=OK.common(occShape(a),occShape(b));if(c&&Math.abs(OK.getVolume(c))>1e-3)n++;}return n;}catch(er){return 'hata '+er.message;}})()`));
  ev(`(()=>{const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='levha');showHcCalc(e);})()`);await wait(300);log('hesap adımları levha: '+txt().slice(0,900));ev(`closeModal(false)`);
  ev(`(()=>{const e=doc.entities.filter(e=>e.hcs&&e.hcs.k==='dikme'&&e.hcs.r&&e.hcs.r.f==='W').reduce((p,q)=>!p||q.hcs.r.u>p.hcs.r.u?q:p,null);showHcCalc(e);})()`);await wait(300);log('hesap adımları dikme: '+txt().slice(0,700));ev(`closeModal(false)`);
  ev(`showHcRep()`);await wait(300);log('rapor: '+txt().slice(0,1500));ev(`closeModal(false)`);
  ev(`hcResOn()`);await wait(300);log('renk: '+ev(`JSON.stringify({leg:RESV.leg,hc:!!RESV.hc})`));ev(`try{resOff()}catch(e){}`);
  ev(`S.lang='en'`);await wait(200);ev(`(()=>{const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='mertek');showHcCalc(e);})()`);await wait(300);log('EN mertek: '+txt().slice(0,700));ev(`closeModal(false)`);ev(`showHcRep()`);await wait(300);log('EN rapor: '+txt().slice(0,500));ev(`closeModal(false)`);ev(`S.lang='tr'`);
  log('kaydet-aç: '+ev(`(()=>{const n=doc.entities.length,j=JSON.stringify(cleanDoc(doc));loadDoc(JSON.parse(j));return n+' → '+doc.entities.length+' W '+doc.entities.filter(e=>e.hcs&&e.hcs.r&&e.hcs.r.f==='W').length;})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,6)));}
