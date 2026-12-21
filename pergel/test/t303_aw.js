/* 7. aşama: ahşap örnek ev — kurulum, karkas üyeleri arasında çakışma (OCC ortak hacim), aks dışı, hacim = b·h·boy (kesimsiz üyeler), metraj, kaydet-aç */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,1400)`));ev(`closeModal(false)`);
  log('sayım: '+ev(`(()=>{const R=HCLAST&&HCLAST.R;const by={};for(const m of R.M)by[m.k]=(by[m.k]||0)+1;return JSON.stringify({w:R.w,W:R.W,Hr:R.Hr,hw:R.hw,by,ents:doc.entities.length,hcs:doc.entities.filter(e=>e.hcs).length,wd:doc.entities.filter(e=>e.hcs&&e.hcs.wd).length,ac:doc.entities.flatMap(e=>(e.ar&&e.ar.ac)||[]).length,fur:doc.entities.filter(e=>e.t==='prefab').length,mer:doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').length,tes:doc.entities.filter(e=>e.tes).length,el:doc.entities.filter(e=>e.el).length,P:Object.fromEntries(Object.entries(R.P).map(([k,p])=>[k,p.n]))});})()`));
  log('çakışma (clashFind): '+ev(`(()=>{const L=clashFind();return JSON.stringify({n:L.length,s:L.slice(0,6).map(q=>JSON.stringify(q).slice(0,200))});})()`));
  log('karkas üyeleri ortak hacim: '+ev(`(()=>{const E=doc.entities.filter(e=>e.hcs),bb=E.map(e=>{const b=occBB(e);if(!b)return null;const P=b.P;return [0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))]);});let n=0,tested=0;const bad=[];
    for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=bb[i],b=bb[j];if(!a||!b)continue;if([0,1,2].some(k=>a[k][1]<b[k][0]+.01||b[k][1]<a[k][0]+.01))continue;tested++;try{const v=OK.getVolume(OK.common(occShape(E[i]),occShape(E[j])));if(v>1e-3){n++;bad.length<8&&bad.push(E[i].ad+'×'+E[j].ad+' '+v.toFixed(2)+' cm³');}}catch(er){}}
    return JSON.stringify({n,tested,bad});})()`));
  log('aks dışı: '+ev(`(()=>{const R=HCLAST.R,s=1/um(),x0=R.xs[0]*s,x1=R.xs[R.xs.length-1]*s,y0=R.ys[0]*s,y1=R.ys[R.ys.length-1]*s,o=[];for(const e of doc.entities){if(!e.hcs)continue;const b=occBB(e);if(!b)continue;const P=b.P,mn=[0,1].map(i=>Math.min(...P.map(p=>p[i]))),mx=[0,1].map(i=>Math.max(...P.map(p=>p[i])));if(mn[0]<x0-.05||mx[0]>x1+.05||mn[1]<y0-.05||mx[1]>y1+.05)o.length<6&&o.push(e.ad+' '+mn.concat(mx).map(v=>v.toFixed(1)).join(','));}return JSON.stringify(o);})()`));
  log('hacim b·h·L: '+ev(`(()=>{let n=0,bad=[],mx=0;for(const e of doc.entities){const s=e.hcs;if(!s||!s.wd||!s.cl||s.k==='mertek'||s.k==='hd'||s.k==='ank')continue;const v=okVol(e)*um()**3,m=/^(\\d+)×(\\d+)/.exec(s.n),f=+m[1]*+m[2]*1e-6*s.len-(s.hv||0),r=Math.abs(v-f)/f;n++;mx=Math.max(mx,r);if(r>1e-6)bad.length<5&&bad.push(e.ad+' '+v.toFixed(6)+' / '+f.toFixed(6));}return JSON.stringify({n,mx,bad});})()`));
  log('mertek: '+ev(`(()=>{const R=HCLAST.R,ro=R.roof;const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='mertek');return JSON.stringify({ro:ro&&{run:ro.run,L:ro.L,n:ro.n},v:okVol(e)*um()**3,fL:.045*.22*ro.L});})()`));
  log('metraj: '+ev(`JSON.stringify(hcsRows(doc.entities.filter(e=>e.hcs)).map(r=>r.type+' n'+r.n+' L'+(+r.len).toFixed(2)+' A'+(+r.area).toFixed(2)+' V'+(+r.vol).toFixed(3)+' t'+(+r.ton).toFixed(3)+' '+r.layer))`));
  log('denetim: '+ev(`(()=>{const A=archCheck(null)||[];return JSON.stringify({n:A.length,bad:A.filter(r=>r.ok===false).map(r=>r.msg).slice(0,6)});})()`));
  log('özellikler: '+ev(`(()=>{const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='dikme');sel.clear();sel.add(e.id);selChanged();uiProps();const t=document.querySelector('#props').textContent.replace(/\\s+/g,' ');const i=t.indexOf('Ahşap kesit');sel.clear();uiProps();return i<0?t.slice(0,300):t.slice(i,i+260);})()`));
  log('kaydet-aç: '+ev(`(()=>{const j=JSON.stringify(cleanDoc(doc)),n=doc.entities.length;loadDoc(JSON.parse(j));return JSON.stringify({kb:Math.round(j.length/1024),n,n2:doc.entities.length,wd:doc.entities.filter(e=>e.hcs&&e.hcs.wd).length});})()`));
  log('hatalar: '+JSON.stringify(errs));
}
