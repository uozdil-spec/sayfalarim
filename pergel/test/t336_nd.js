/* t336: yoklama — ayak kartında NaN satırlar, gönye kartı, makas düğüm kartı */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'portal',bag:'gecme'}));})()`);
  log(JSON.stringify(ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='ka');const j=p.ahj,r=ahKaCalc({mal:j.mal,sn:j.sn,lay:j.lay,f:{N:20,Fz:5,Fa:2,Fp:1,dep:0,nem:'az',sN:'kalici',sF:'anlik'}});return r.rows.filter(x=>!x.h&&x.v!=null&&!isFinite(x.v)).map(x=>[x.k,x.v,x.d]).concat([['sug',r.sug,r.cur],['uy',r.uy]]);})()`)));
  log(JSON.stringify(ev(`(()=>{const p=doc.entities.find(e=>e.ahj&&e.ahj.k==='kg'&&e.ahj.lay);const j=p.ahj,r=ahKgCalc(Object.assign({},j,{f:Object.assign({},j.f,{Fz:1,Fa:.5,Fp:.5})}));return r.rows.filter(x=>!x.h).slice(-8).map(x=>[x.k,x.v,x.d]).concat([['uy',r.uy]]);})()`)));
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'makas'}));})()`);
  log(JSON.stringify(ev(`(()=>{const N=doc.entities.filter(e=>e.ahj&&e.ahj.k==='nd').slice(0,6);return N.map(p=>{const j=p.ahj,f=Object.assign({},j.f);j.lay.ms.forEach((_,i)=>f['F'+i]=i%2?-6:4);const r=ahNdCalc({mal:j.mal,sn:j.sn,lay:j.lay,f});return [j.lay.nm,j.lay.ms.map(q=>[q.k,q.ro,Math.round(q.t1),Math.round(q.t2),Math.round(q.tmin),Math.round(q.t1s)]),r.err,r.ok,r.rows.filter(x=>!x.h&&x.v!=null).map(x=>[x.k.slice(0,40),+(+x.v).toFixed(4)]),r.rows.filter(x=>x.ok===false).map(x=>x.k.slice(0,60))];});})()`)));
  log('BİTTİ');}
