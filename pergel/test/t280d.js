async function T(ev,log0,W){const log=log0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  for(const ad of ['EK001','EK002','EK006','EK010','EK020'])for(const [tp,aw,Lw] of [[25,8,600],[15,6,300]])
    log(ad+' '+tp+'/'+aw+'/'+Lw+': '+ev(`(()=>{const e=doc.entities.find(q=>q.ad==='${ad}');if(!e)return 'yok';const o=Object.assign({},stSpkBase(e.bir),{ty:'kk',tp:${tp},aw:${aw},awf:${aw},Lw:${Lw},tpw:12,aww:5,Lww:600}),r=stSpkCalc(o);
      return JSON.stringify({tfil:r.tfil,bp:r.bp,bfi:r.bfi,hw:r.hw,okF:r.okF,okW:r.okW,bad:r.rows.filter(x=>x.ok===false).map(x=>String(x.k).slice(0,70)+' '+(typeof x.v==='number'?x.v.toFixed(2):'')+' '+String(x.d||'').slice(0,60))});})()`));
  log('BİTTİ');}
