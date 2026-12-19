/* betonarme örnek: aks aralıkları, çakışma ayrıntısı, asansör önü + merdiven satırları */
async function T(ev,log,W){
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  log(ev(`(()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);closeModal(false);rcSampPost(c);
    const ax=doc.entities.find(e=>e.t==='axg');const L=clashFind();
    const nm=q=>q&&((q.ad||'')+'/'+((q.st&&q.st.k)||(q.ar&&q.ar.k)||q.t)+'/k'+q.kat);
    const R=archCheck();const sel=R.filter(x=>/serbest derinlik/.test(x.msg)).map(x=>(x.ok?'✓ ':'✗ ')+x.kn+': '+x.msg.slice(0,110));
    return 'aks '+JSON.stringify(ax&&{dx:ax.dx,dy:ax.dy})+' · çakışma '+L.length+': '+L.slice(0,4).map(q=>nm(q.a)+' × '+nm(q.b)+' '+JSON.stringify(Object.keys(q))+' v='+(q.v||q.vol||'')).join(' | ')+' ·· yetmeyen '+R.filter(x=>x.ok===false).length+' ·· '+sel.join(' | ');})()`));
}
