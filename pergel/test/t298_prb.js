/* hafif çelik ev yoklama: priz ile duvar kutusu */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleHC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const f=v=>v.map(x=>(+x).toFixed(0)).join(',');const out=[];
    for(const e of doc.entities){if(!e.wa)continue;const P=planFoot(e)||[];let a=[1e9,1e9],b=[-1e9,-1e9];for(const q of P){a=[Math.min(a[0],q[0]),Math.min(a[1],q[1])];b=[Math.max(b[0],q[0]),Math.max(b[1],q[1])];}out.push((e.ad||e.t)+' k'+e.kat+' z '+f([e.wa.z,e.wa.z+e.wa.h])+' t '+e.wa.t+' foot '+f(a)+'..'+f(b)+' n'+P.length);}
    return out.length+' :: '+out.slice(0,40).join(' ;; ');})()`));
  log('BİTTİ');
}
