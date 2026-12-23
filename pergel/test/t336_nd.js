/* t336: makas düğüm levhası yoklaması */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{doc.entities.length=0;rebuildAll();AHND.length=0;ahBuild(Object.assign({},YON_AH.sab,{L:6,W:4,tur:'makas'}));})()`);
  log(JSON.stringify(ev(`AHND.slice(0,20)`)));
  log(JSON.stringify(ev(`(()=>{const u=um(),E=doc.entities;const D=E.filter(e=>e.ah&&e.ah.k==='dik');return D.map(d=>({ad:d.ad,cl:d.ah.cl,b:d.ah.b,h:d.ah.h,bb:occBB(d)&&occBB(d).z.map(z=>z/u),v:okVol(d)}));})()`)));
  log(JSON.stringify(ev(`(()=>{const u=um(),E=doc.entities,B=E.filter(e=>e.ahj&&e.ahj.k==='bul'&&e.ahj.on==='dik');return B.slice(0,4).map(b=>{const q=occBB(b);return {ad:b.ad,x:q.P.map(p=>p[0]/u),y:q.P.map(p=>p[1]/u),z:q.z.map(z=>z/u)};});})()`)));
  log('BİTTİ');}
