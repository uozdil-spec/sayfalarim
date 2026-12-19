/* t284 karşılaştırması: eski yollarla (tek tek kesim, duvarlar iki kez) aynı örnek; hacimler t284 ile aynı olmalı */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}STCALL=false;STWD=false;WCALL=false;window.T0=performance.now();insSampleST();})()`);
  let s='';for(let i=0;i<900;i++){await wait(1000);s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('toplam sn: '+ev(`((performance.now()-T0)/1000).toFixed(1)`));
  log('hacim: '+ev(`(()=>{const S={},L=[];for(const e of doc.entities){const k=e.stl?e.stl.k:e.ar?e.ar.k:e.st?e.st.k:e.bir?'bir':null;if(!k)continue;const h=occShape(e);if(!h)continue;const v=Math.abs(OK.getVolume(h));S[k]=S[k]||[0,0];S[k][0]+=v;S[k][1]++;if(e.stl||(e.ar&&e.ar.k==='duvar'))L.push([(e.ad||'')+'@'+(e.kat||''),v]);}
    L.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);let hs=5381;const str=L.map(x=>x[1].toPrecision(7)).join(',');for(let i=0;i<str.length;i++)hs=((hs*33)^str.charCodeAt(i))>>>0;
    return JSON.stringify(Object.fromEntries(Object.entries(S).map(([k,v])=>[k,[+v[0].toPrecision(9),v[1]]])))+' imza '+hs+' | '+str;})()`));
  log('özet: '+ev(`(()=>{const L=doc.entities.filter(e=>e.bir);const c={},u={};for(const e of L){c[e.bir.k]=(c[e.bir.k]||0)+1;if(e.bir.u!=null)u[e.bir.k]=Math.max(u[e.bir.k]||0,e.bir.u);}return JSON.stringify(c)+' en büyük '+JSON.stringify(u)+' ent '+doc.entities.length})()`));
}
