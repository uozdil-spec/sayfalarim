/* t336: yoklama — makas üye ve düğüm levhası kutuları */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{doc.entities.length=0;rebuildAll();ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'makas'}));})()`);
  log(ev(`(()=>{const u=um(),E=doc.entities.filter(e=>(e.ah&&e.ah.cl&&Math.abs(e.ah.cl[0][0]-2)<1e-6)||(e.ahj&&e.ahj.k==='nd'));const o=[];for(const e of E){const b=occBB(e);if(!b)continue;const x=b.P.map(p=>p[0]*u),y=b.P.map(p=>p[1]*u);if(Math.min(...x)>2.3||Math.max(...x)<1.7)continue;o.push((e.ad||'')+' '+(e.ah?e.ah.k:e.ahj.lay.nm)+' x '+Math.min(...x).toFixed(3)+'..'+Math.max(...x).toFixed(3)+' y '+Math.min(...y).toFixed(3)+'..'+Math.max(...y).toFixed(3)+' z '+(b.z[0]*u).toFixed(3)+'..'+(b.z[1]*u).toFixed(3)+(e.ah?' cl '+JSON.stringify(e.ah.cl)+' h '+e.ah.h:''));}return o.join(String.fromCharCode(10));})()`));
  log('BİTTİ');}
