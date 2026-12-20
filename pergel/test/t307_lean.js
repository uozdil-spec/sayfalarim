/* son çizimlere hafif kayıt (leanDoc): büyük örnek bina sığar, açılınca ekran ağı OCC ile yeniden üretilir — ?o=hc|aw */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));const o=(new URLSearchParams(location.search)).get('o')||'hc';
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev({hc:'insSampleHC()',aw:'insSampleAW()'}[o]);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log(o+' süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  const before=ev(`(()=>{const B=doc.entities.filter(e=>e.br&&e.bo===1);let nv=0,ne=0;for(const e of B){nv+=e.v.length;ne+=(e.ex||[]).length;}return {n:doc.entities.length,br:B.length,nv,ne,full:(JSON.stringify(cleanDoc()).length/1e6).toFixed(1)+'M',lean:(JSON.stringify(leanDoc()).length/1e6).toFixed(1)+'M'};})()`);
  log('önce: '+JSON.stringify(before));
  ev(`(async()=>{try{await putRecent();const k=docKey();const r=await dbTx('readonly',st=>st.get(k));window.__rec=r?{n:r.n,len:r.json.length,json:r.json}:'kayıt yok';}catch(e){window.__rec='ERR '+e.message;}})()`);
  for(let i=0;i<120;i++){await wait(500);if(ev(`!!window.__rec`))break;}
  log('kayıt: '+ev(`typeof window.__rec==='string'?window.__rec:JSON.stringify({n:window.__rec.n,len:(window.__rec.len/1e6).toFixed(1)+'M'})`));
  const t1=Date.now();
  const after=ev(`(()=>{if(typeof window.__rec==='string')return window.__rec;loadDoc(JSON.parse(window.__rec.json));const B=doc.entities.filter(e=>e.br&&e.bo===1);let nv=0,ne=0,empty=0;for(const e of B){nv+=e.v.length;ne+=(e.ex||[]).length;if(!e.v.length)empty++;}return {n:doc.entities.length,br:B.length,nv,ne,empty};})()`);
  log('açılınca: '+JSON.stringify(after)+' '+(Date.now()-t1)+' ms');
  const vol=ev(`(()=>{let a=0;for(const e of doc.entities)if(e.hcs&&e.br){const h=occShape(e);if(h)a+=OK.getVolume(h);}return a.toFixed(6);})()`);log('hcs hacim (açılan): '+vol);
  log('hatalar: '+JSON.stringify(errs.slice(0,10)));
}
