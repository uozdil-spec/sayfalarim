/* hafif çelik ev yoklama: priz ile duvar kutusu */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const L=elLay(),c=ucm(),out=[JSON.stringify(L.warn)];const obs=tesObs(),fb=tesFixBox();const nm=q=>q?((q.e.ad||'')+'/'+(q.e.st&&q.e.st.k||'')+(q.e.hcs?'hcs':'')+(q.e.fx||q.e.ins?'fx':'')+' z'+q.a[2].toFixed(0)+'..'+q.b[2].toFixed(0)):'-';
  for(const K of bldDoc().k){const rs=archRooms(K.id);for(const r of rs.filter(r=>!r.same&&!r.open&&r.cells&&r.cells.length)){const n=L.dev.filter(o=>o.k==='lamba'&&o.room===r).length;if(n)continue;const cx=(r.bb[0]+r.bb[2])/2,cy=(r.bb[1]+r.bb[3])/2,zc=elCeil(K,cx,cy,c),B=elBoxAt([cx,cy,zc-8*c],0,30*c,30*c,8*c);out.push(K.ad+' '+r.name+' k '+r.k+' A '+r.A.toFixed(2)+' bb '+r.bb.map(v=>v.toFixed(0))+' kot '+K.kot+' zc '+zc.toFixed(1)+' obs '+nm(elHitB(B,obs))+' fb '+nm(elHitB(B,fb,c))+' cells '+r.cells.length);}}
  return out.join(' ;; ');})()`));
  log('BİTTİ');
}
