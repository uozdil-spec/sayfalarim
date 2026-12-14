/* 5. aşama A: çelik ofis örneği — kurulum, eleman tasarımı (u ≤ 1), denge, çakışma, çaprazlar yalnız dolu gözlerde, metraj */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,1200)`));
  const r=ev(`(()=>{const L=doc.entities.filter(e=>e.stl);const by={};const bad=[];let uMax=0;
    for(const e of L){const k=e.stl.k;by[k]=by[k]||{n:0,u:0,bad:0,sec:{}};by[k].n++;by[k].sec[e.stl.n]=(by[k].sec[e.stl.n]||0)+1;const o=stlUseParts(e);if(!o){by[k].no=(by[k].no||0)+1;continue;}by[k].u=Math.max(by[k].u,+o.u.toFixed(3));uMax=Math.max(uMax,o.u);if(o.u>1+1e-9){by[k].bad++;bad.length<12&&bad.push(e.ad+' '+e.stl.n+' '+o.u.toFixed(2)+' '+o.P.map(p=>p[0].replace(/<[^>]+>/g,'').slice(0,20)+':'+(p[1]/p[2]).toFixed(2)).join('|'));}}
    const kg=L.reduce((a,e)=>a+stlKg(e),0);const R=RESV&&RESV.R;
    return {by,uMax:+uMax.toFixed(3),bad,kg:Math.round(kg),ents:doc.entities.length,walls:doc.entities.filter(e=>e.ar&&e.ar.k==='duvar').length,ac:doc.entities.flatMap(e=>(e.ar&&e.ar.ac)||[]).length,slab:doc.entities.filter(e=>e.st&&e.st.k==='doseme').length,
      fur:doc.entities.filter(e=>e.t==='prefab').length,mer:doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').length,kor:doc.entities.filter(e=>e.ar&&e.ar.k==='korkuluk').length,T:R&&R.modes&&R.modes.slice(0,3).map(m=>+m.T.toFixed(3)+'/'+(+m.mx.toFixed(2))+'/'+(+m.my.toFixed(2))),
      sys:yukDoc().sys,bar:(document.querySelector('#resBar')||{}).textContent.slice(0,200)};})()`);
  log(JSON.stringify(r));
  /* düşey denge: GQ yükü = tepkiler */
  const eq=ev(`(()=>{const M=anaModel(),R=feSolve(M,yukDoc(),{});const st=R.stat||{};return JSON.stringify({lost:M.lost,W:M.W&&{G:+M.W.G.toFixed(1),Q:+M.W.Q.toFixed(1),self:+(M.W.self||0).toFixed(1)},stat:Object.fromEntries(Object.entries(st).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(2):v]).slice(0,12))}).slice(0,900);})()`);
  log('denge: '+eq);
  const cl=ev(`(()=>{const L=clashFind(true);return {n:L.length,s:L.slice(0,8).map(q=>JSON.stringify(q).slice(0,180))};})()`);log('çakışma: '+JSON.stringify(cl));
  /* çaprazlar: kapı/pencere olan duvar gözünde çapraz olmamalı */
  const br=ev(`(()=>{const s=um(),out=[];const B=doc.entities.filter(e=>e.stl&&e.stl.k==='capraz');const W2=doc.entities.filter(e=>e.ar&&e.ar.k==='duvar'&&e.wa&&e.ar.ac.length);
    for(const b of B){const [A,C]=b.stl.cl;const lo=[Math.min(A[0],C[0]),Math.min(A[1],C[1])],hi=[Math.max(A[0],C[0]),Math.max(A[1],C[1])];
      for(const w of W2){if(w.kat!==b.kat)continue;const a=w.wa.a.map(v=>v*s),bb=w.wa.b.map(v=>v*s),d=[bb[0]-a[0],bb[1]-a[1]],L=Math.hypot(...d);
        for(const o of w.ar.ac){const c=o.s*s/L,p=[a[0]+d[0]*c,a[1]+d[1]*c],hw=o.w/200;const onLine=Math.abs((lo[0]===hi[0])?p[0]-lo[0]:p[1]-lo[1])<.3;if(!onLine)continue;const along=lo[0]===hi[0]?[p[1]-hw,p[1]+hw]:[p[0]-hw,p[0]+hw],r=lo[0]===hi[0]?[lo[1],hi[1]]:[lo[0],hi[0]];if(along[1]>r[0]+.01&&along[0]<r[1]-.01)out.push(b.ad+' / '+(o.ad||o.k));}}}
    const dir={x:B.filter(b=>b.stl.cl[0][1]===b.stl.cl[1][1]).length,y:B.filter(b=>b.stl.cl[0][0]===b.stl.cl[1][0]).length};return {n:B.length,dir,clash:out};})()`);
  log('çapraz: '+JSON.stringify(br));
  const q=ev(`(()=>{try{const R=takeoffRows().rows;return R.filter(r=>/[Çç]elik|kg/.test(JSON.stringify(r))).slice(0,6).map(r=>JSON.stringify(r).slice(0,200));}catch(e){return 'takeoff '+e.message;}})()`);log('metraj: '+JSON.stringify(q));
  /* hesap adımları penceresi */
  const hc=ev(`(()=>{const out={};for(const k of ['kolon','kiris','capraz']){const e=doc.entities.find(e=>e.stl&&e.stl.k===k);try{closeModal(false);showStCalc(e);out[k]=(document.querySelector('#modal')||{}).textContent.length;}catch(er){out[k]='HATA '+er.message;}}closeModal(false);return out;})()`);log('hesap adımları: '+JSON.stringify(hc));
  /* t9 kartı ve hesap kartı açılıyor mu */
  const cards=ev(`(()=>{const out={};for(const k of ['kolon','kiris','capraz']){const e=doc.entities.find(e=>e.stl&&e.stl.k===k);try{const a=stlCkCard(e),b=stl9Card(e);out[k]=[a?String(a.outerHTML||a).length:0,b?String(b.outerHTML||b).length:0];}catch(er){out[k]='HATA '+er.message;}}return out;})()`);log('kartlar: '+JSON.stringify(cards));
  const dg=ev(`(()=>{const tm=STTM.map((t,i)=>i?Math.round(t-STTM[i-1]):0);const L=doc.entities.filter(e=>e.stl);const y=yukDoc(),out=[];L.forEach((e,i)=>{if(e.stl.k!=='kiris'||out.length>=14)return;const F=stForces(RESV.R,e,y);let mx=0;for(const t of F.T)if(t.ci===0)mx=Math.max(mx,Math.abs(t.M3));out.push(e.ad+' '+e.stl.n+' fin '+mx.toFixed(1)+' | dsg '+(STDBG.dm||[])[i]);});return JSON.stringify({tm,sel:Math.round(STDBG.sel),solve:Math.round(STDBG.solve),frc:Math.round(STDBG.frc),it:STDBG.it,out});})()`);log('tanı: '+dg);
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
  return errs.length?'HATA':'BİTTİ';}
