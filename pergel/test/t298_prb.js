/* hafif çelik ev yoklama: pis su dalı neden kısa kırıkla başlıyor */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const c=ucm(),f=v=>v.map(x=>(+x).toFixed(0)).join(',');const out=[];
    const zl=209,A=[200,870,zl],B=[342,877,zl],ob=tesObs(),su=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&!e.tes.isit&&e.tes.a).map(e=>{const r=e.tes.od/20*c;return {e,a:[0,1,2].map(i=>Math.min(e.tes.a[i],e.tes.b[i])-r),b:[0,1,2].map(i=>Math.max(e.tes.a[i],e.tes.b[i])+r)};}),bx=ob.concat(su);
    for(const [x,y] of [[[200,870,zl],[342,870,zl]],[[342,870,zl],[342,877,zl]],[[200,870,zl],[200,877,zl]],[[200,877,zl],[342,877,zl]]]){const q=tesHit(x,y,6*c,bx);out.push(f(x)+'→'+f(y)+' : '+(q?((q.e.ad||q.e.t||'')+' '+(q.e.hcs?'hcs':'')+(q.e.tes?'tes':'')+' '+f(q.a)+'..'+f(q.b)):'boş'));}
    const P=doc.entities.filter(e=>e.tes&&e.tes.k==='pis'&&e.tes.a&&Math.abs(e.tes.a[2]-209)<5).map(e=>e.ad+' '+f(e.tes.a)+'→'+f(e.tes.b));out.push('PIS '+P.join(' | '));
    return out.join(' ;; ');})()`));
  log('BİTTİ');
}
