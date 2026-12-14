/* 4. aşama: hafif çelik örnek ev — kurulum, eleman hesapları, rapor, kaydet-aç */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.message||String(x)).join(' ').slice(0,200));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleHC()`);
  for(let i=0;i<240;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,900)`));
  const r=ev(`(()=>{const R=HCLAST&&HCLAST.R;if(!R)return 'R yok';const by={};let nU=0,uMax=0;const bad=[],noR=[];
    for(const m of R.M){const k=m.k;by[k]=by[k]||{n:0,u:0,bad:0,N:0};by[k].n++;const r=m.r;if(!r){noR.length<5&&noR.push(k);continue;}if(r.f==='N'){by[k].N++;continue;}if(r.u==null||!isFinite(r.u))continue;nU++;by[k].u=Math.max(by[k].u,+r.u.toFixed(3));uMax=Math.max(uMax,r.u);if(r.u>1+1e-9||r.bad){by[k].bad++;bad.length<15&&bad.push(k+' '+r.u.toFixed(2)+(r.d!=null?' d'+r.d.toFixed(1):'')+(r.bad?' BAD':''));}}
    const L=R.L;return {w:R.w,by,nU,uMax:+uMax.toFixed(3),bad,noR,Lrows:L&&L.rows&&L.rows.filter(x=>x.ok===false).map(x=>JSON.stringify(x).slice(0,160)),Lok:L&&L.ok,ents:doc.entities.length,hcEnt:doc.entities.filter(e=>e.hcs).length,hcR:doc.entities.filter(e=>e.hcs&&e.hcs.r).length,
      ac:doc.entities.flatMap(e=>(e.ar&&e.ar.ac)||[]).length,fur:doc.entities.filter(e=>e.t==='prefab').length,mer:doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').length,fin:(doc.hcFin||[]).length,resv:!!(RESV&&RESV.hc),bar:(document.querySelector('#resBar')||{}).textContent};})()`);
  log(JSON.stringify(r));
  const cl=ev(`(()=>{const L=clashFind();return {n:L.length,s:L.slice(0,6).map(q=>JSON.stringify(q).slice(0,160))};})()`);log('çakışma: '+JSON.stringify(cl));
  const ax=ev(`(()=>{const R=HCLAST.R,x0=R.xs[0]-1e-6,x1=R.xs[R.xs.length-1]+1e-6,y0=R.ys[0]-1e-6,y1=R.ys[R.ys.length-1]+1e-6;const out=[];for(const e of doc.entities){if(!e.hcs)continue;const b=occBB(e);if(!b)continue;const P=b.P;const mn=[0,1].map(i=>Math.min(...P.map(p=>p[i]))),mx=[0,1].map(i=>Math.max(...P.map(p=>p[i])));if(e.hcs.r&&e.hcs.cl&&(mn[0]<x0*um()-30||mx[0]>x1*um()+30||mn[1]<y0*um()-30||mx[1]>y1*um()+30))out.length<5&&out.push(e.hcs.k+' '+mn.concat(mx).map(v=>Math.round(v)).join(','));}return out;})()`);
  log('aks dışı (çatı saçağı hariç değil): '+JSON.stringify(ax));
  const sc=ev(`(()=>{const o={};for(const k of ['dikme','dos','lento','mertek','levha']){const e=doc.entities.find(e=>e.hcs&&e.hcs.k===k&&e.hcs.r);if(!e){o[k]='yok';continue;}try{showHcCalc(e);o[k]=(document.querySelector('#modal')||{}).textContent.length;closeModal(false);}catch(er){o[k]='ERR '+er.message;}}
    try{showHcRep();o.rep=(document.querySelector('#modal')||{}).textContent.length;closeModal(false);}catch(er){o.rep='ERR '+er.message;}
    try{const e=doc.entities.find(e=>e.hcs&&e.hcs.r);sel.clear&&sel.clear();}catch(_){}
    try{hcSkel(true);o.sk=hcSkelOn();hcSkel(false);o.sk2=hcSkelOn();}catch(er){o.sk='ERR '+er.message;}
    o.kinds=[...new Set(doc.entities.filter(e=>e.hcs).map(e=>e.hcs.k))].join(',');return o;})()`);
  log('pencereler: '+JSON.stringify(sc));
  const sv=ev(`(()=>{const j=JSON.stringify(cleanDoc(doc));const n=doc.entities.length;loadDoc(JSON.parse(j));HCLAST=null;const R=hcRepR();return {kb:Math.round(j.length/1024),n,n2:doc.entities.length,hcbC:!!doc.hcbC,R:!!R,r:doc.entities.filter(e=>e.hcs&&e.hcs.r).length};})()`);
  log('kaydet-aç: '+JSON.stringify(sv));
  log('hatalar: '+JSON.stringify(errs.slice(0,10)));
}
