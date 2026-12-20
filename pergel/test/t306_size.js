/* kaydetme boyutu: örnek binalarda hangi alanlar büyük (son çizimlere sığma 6e7) — ?o=hc|aw|st|yg|rc */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));const o=(new URLSearchParams(location.search)).get('o')||'hc';
  const F={hc:'insSampleHC()',aw:'insSampleAW()',st:'insSampleST()',yg:'insSampleYG()',rc:'insSampleRC()'}[o];
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(F);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(o+' süre '+(Date.now()-t0)+' ms');
  const r=ev(`(()=>{const d=cleanDoc(doc);const tot=JSON.stringify(d).length;const by={},kind={};for(const e of d.entities){for(const k in e){const n=JSON.stringify(e[k]).length;by[k]=(by[k]||0)+n;}const kk=(e.hcs&&('hcs:'+e.hcs.k))||(e.st&&('st:'+e.st.k))||(e.ar&&('ar:'+e.ar.k))||e.t;const n=JSON.stringify(e).length;kind[kk]=kind[kk]||[0,0];kind[kk][0]++;kind[kk][1]+=n;}
    const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>k+' '+(v/1e6).toFixed(2)+'M');const tk=Object.entries(kind).sort((a,b)=>b[1][1]-a[1][1]).slice(0,10).map(([k,v])=>k+' n'+v[0]+' '+(v[1]/1e6).toFixed(2)+'M');
    const rest={};for(const k in d)if(k!=='entities'){const n=JSON.stringify(d[k]).length;if(n>1e5)rest[k]=(n/1e6).toFixed(2)+'M';}
    return {tot:(tot/1e6).toFixed(2)+'M',n:d.entities.length,fields:top,kinds:tk,doc:rest};})()`);
  log(JSON.stringify(r));
  const rc=ev(`(()=>{try{return JSON.stringify(cleanDoc()).length>6e7?'SON ÇİZİMLERE SIĞMIYOR':'sığıyor';}catch(e){return 'ERR '+e.message;}})()`);log('son çizimler: '+rc);
}
