/* betonarme örnek: cephe doğramaları dökümü */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);})()`);
  const r=ev(`(()=>{const u=stCm(1),G=axGraph(),out=[];const xs=[...new Set(G.N.map(n=>Math.round(n.p[0]/u)))].sort((a,b)=>a-b),ys=[...new Set(G.N.map(n=>Math.round(n.p[1]/u)))].sort((a,b)=>a-b);out.push('xs '+xs+' ys '+ys);
    const B=bldDoc();for(const K of B.k){out.push('KAT '+K.ad+' '+K.kot);for(const e of doc.entities){if(e.kat!==K.id||!e.ar||e.ar.k!=='duvar'||!e.wa)continue;const a=e.wa.a.map(v=>Math.round(v/u)),b=e.wa.b.map(v=>Math.round(v/u));out.push((e.ar.ic?'ic ':'DIS ')+e.ar.tip+e.ar.t+' '+a+' > '+b+' : '+(e.ar.ac||[]).map(o=>o.k[0]+Math.round(o.s/u)+'w'+o.w+'h'+o.h+'p'+o.p+(o.bk?'B':'')).join(' '));}
      for(const e of doc.entities)if(e.kat===K.id&&e.st&&e.st.k==='perde'&&e.st.A)out.push('PERDE '+e.st.A.map(v=>Math.round(v/u))+' > '+e.st.B.map(v=>Math.round(v/u)));}
    return out.join(String.fromCharCode(10));})()`);
  log(r);log('hatalar: '+JSON.stringify(errs));
}
