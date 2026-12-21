/* görsel denetim düzeltmeleri (21.12.2026): ahşap ev — havada yalıtım şeridi yok (mantolama mertek üst düzleminin üstüne çıkmaz), makas tek düzlem (bağ ↔ mertek ortak hacim 0, bağ x'i mertek x'i ile aynı),
   topuk plakaları 4/makas, plaka hacmi = Lc·Hp·t (formül), kereste ekseni (timberAx) ve dokusu; tesisat/elektrik katmanları başta kapalı, mepSet ile açılır/kapanır, geri al; EN. */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log('a1 yalıtım: '+ev(`(()=>{const u=um(),MT=doc.entities.filter(e=>e.ar&&e.ar.yer==='cephe'),zr=HCLAST.R.roof.zrt,top=Math.max(...MT.map(e=>occBB(e).z[1]*u));return 'parça '+MT.length+' en üst '+top.toFixed(3)+' mertek üstü '+zr.toFixed(3)+(top<=zr+.15?' ✓':' ✗')})()`));
  log('a2 makas: '+ev(`(()=>{const u=um(),H=doc.entities.filter(e=>e.hcs),B=H.filter(e=>e.hcs.k==='bag'),M=H.filter(e=>e.hcs.k==='mertek'),P=H.filter(e=>e.hcs.k==='plaka');let cv=0,pl=0,bad=0;
    for(const b of B){const xb=(b.hcs.cl[0][0]+b.hcs.cl[1][0])/2,mm=M.filter(m=>Math.abs(m.hcs.cl[0][0]-xb)<1e-6);if(mm.length!==2)bad++;for(const m of mm){const c=OK.common(occShape(b),occShape(m));cv+=c?Math.abs(OK.getVolume(c)):0;}}
    for(const p of P)for(const q of H){if(p===q)continue;const A=occBB(p),Bq=occBB(q);if(!A||!Bq)continue;const ov=(a,b)=>Math.min(...a)<Math.max(...b)&&Math.min(...b)<Math.max(...a);if(!(ov(A.P.map(z=>z[0]),Bq.P.map(z=>z[0]))&&ov(A.P.map(z=>z[1]),Bq.P.map(z=>z[1]))&&A.z[0]<Bq.z[1]&&Bq.z[0]<A.z[1]))continue;const c=OK.common(occShape(p),occShape(q));pl+=c?Math.abs(OK.getVolume(c)):0;}
    const c=HCLAST.c,tn=Math.tan(c.ca*Math.PI/180),Lc=c.bh/1000/tn,Hp=Math.min(c.bh/1000+YON_AH.plk.e/1000,c.mh/1000/Math.cos(c.ca*Math.PI/180)-.005),V1=Lc*Hp*YON_AH.plk.t/1000,Vo=Math.abs(OK.getVolume(occShape(P[0])))*u**3;
    return 'bağ '+B.length+' mertek '+M.length+' plaka '+P.length+' (4×bağ '+(P.length===4*B.length?'✓':'✗')+') eşsiz bağ '+bad+' bağ∩mertek '+(cv*u**3).toExponential(1)+' plaka∩diğer '+(pl*u**3).toExponential(1)+' m³; plaka hacmi OCC '+Vo.toExponential(4)+' formül '+V1.toExponential(4)+' fark %'+(Math.abs(Vo-V1)/V1*100).toFixed(4)})()`));
  log('a3 kereste: '+ev(`(()=>{const e=doc.entities.find(e=>e.hcs&&e.hcs.k==='mertek'),t=timberAx(e),p=doc.entities.find(e=>e.hcs&&e.hcs.k==='plaka');return 'eksen '+JSON.stringify(t&&t.map(v=>+v.toFixed(3)))+' plaka timberAx '+timberAx(p)+' MATS.timber '+MATS.timber+' mat '+e.mat})()`));
  log('a4 tesisat: '+ev(`(()=>{const a=mepLys().map(l=>l.on?1:0).join('');pushUndo();mepSet(true);const b=mepLys().every(l=>l.on);undo();const c=mepLys().some(l=>l.on);return 'başta '+a+' | aç '+b+' | geri al sonrası açık '+c})()`));
  ev(`(()=>{uiVisHud(true);})()`);await wait(300);
  log('a5 görünüm paneli: '+ev(`(()=>{const c=document.querySelector('#vsMep');if(!c)return 'YOK';c.checked=true;c.onchange({target:c});const on=mepLys().every(l=>l.on);const c2=document.querySelector('#vsMep');c2.checked=false;c2.onchange({target:c2});return 'işaretle → '+on+' kaldır → '+mepLys().some(l=>l.on)})()`));
  ev(`uiVisHud(false)`);ev(`showTes()`);await wait(300);
  log('a6 Tesisat penceresi: '+ev(`(()=>{const b=[...document.querySelectorAll('#modal button')].map(x=>x.textContent.trim());return b.join(' / ')})()`));ev(`closeModal(false)`);
  ev(`S.lang='en';try{applyLang&&applyLang();}catch(e){}`);ev(`uiVisHud(true)`);await wait(300);
  log('a7 EN: '+ev(`(()=>{const c=document.querySelector('#vsMep');return c?c.parentElement.textContent:'YOK'})()`));ev(`uiVisHud(false)`);ev(`S.lang='tr';try{applyLang&&applyLang();}catch(e){}`);
  log('hatalar: '+JSON.stringify(errs));}
