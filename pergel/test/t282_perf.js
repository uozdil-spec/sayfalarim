/* örnek çelik bina: aşama süreleri, ilerleme yüzdesi zaman çizelgesi, uzun kesintisiz bloklar (sayfa donması) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}
    window.LT=[];window.PT=[];const t0=performance.now();window.T0=t0;
    /* ana iş parçacığı donması: 50 ms aralıkla zamanlayıcı; gecikme > 400 ms ise kaydet */
    let last=performance.now();window.HB=setInterval(()=>{const n=performance.now(),d=n-last-50;if(d>400){const s=(document.querySelector('#pgS')||{}).textContent||'';const p=(document.querySelector('#pgT')||{}).textContent||'';LT.push([+((last-t0)/1000).toFixed(1),+(d/1000).toFixed(2),s.slice(0,70),p.slice(0,8)]);}last=n;},50);
    window.PI=setInterval(()=>{const p=(document.querySelector('#pgT')||{}).textContent||'';const k=p.slice(0,4);if(!PT.length||PT[PT.length-1][1]!==k)PT.push([+((performance.now()-t0)/1000).toFixed(1),k,((document.querySelector('#pgS')||{}).textContent||'').slice(0,50)]);},250);
    insSampleST();})()`);
  for(let i=0;i<900;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('toplam '+ev(`((performance.now()-T0)/1000).toFixed(1)`)+' s');
  log('STTM aşamaları (s): '+ev(`JSON.stringify(STTM.map((t,i)=>i?+((t-STTM[i-1])/1000).toFixed(1):+((t-T0)/1000).toFixed(1)))`));
  log('yüzde zaman çizelgesi: '+ev(`JSON.stringify(PT)`));
  log('donmalar (başlangıç s, süre s, adım): '+ev(`(()=>{clearInterval(HB);clearInterval(PI);return JSON.stringify(LT.sort((a,b)=>b[1]-a[1]).slice(0,25))+' · toplam '+LT.length+' blok, toplam donma '+LT.reduce((a,b)=>a+b[1],0).toFixed(1)+' s';})()`));
  log('nesne: '+ev(`JSON.stringify({n:doc.entities.length,bir:doc.entities.filter(e=>e.bir).length})`));
  log('pencere boşlukları (dolu kalan hacim mm³, 0 olmalı): '+ev(`(()=>{const K=OK,u=um(),bad=[];let n=0;for(const e of doc.entities){if(!e.wa||!e.ar||e.ar.k!=='duvar')continue;const w=e.wa,ang=Math.atan2(w.b[1]-w.a[1],w.b[0]-w.a[0]),h=occShape(e);
      for(const o of e.ar.ac||[]){const ow=stCm(o.w),oh=stCm(o.h),op=stCm(o.p||0),d=.002/u;let b=K.translate(K.makeBox(ow-2*d,w.t-2*d,oh-2*d),o.s-ow/2+d,-w.t/2+(w.off||0)+d,op+d);b=K.rotate(b,{point:V3([0,0,0]),direction:V3([0,0,1])},ang);b=K.translate(b,w.a[0],w.a[1],w.z);
        let v=0;try{v=Math.abs(K.getVolume(K.common(h,b)))*u**3*1e9;}catch(_){v=-1;}n++;if(v>1)bad.push([e.ar.tip,o.k,+v.toFixed(0),+(w.off*u).toFixed(2)]);}}return JSON.stringify({bosluk:n,dolu:bad.length,ornek:bad.slice(0,6)});})()`));
  log('zemin döşemesi–ayak çakışması (mm³): '+ev(`(()=>{const u3=um()**3*1e9,o=[];for(const q of doc.entities){if(!q.st||q.st.k!=='doseme')continue;for(const c of doc.entities){if(!c.bir||c.bir.k!=='taban'||!stlOvl(q,c))continue;let v=0;try{v=Math.abs(OK.getVolume(OK.common(occShape(q),occShape(c))))*u3;}catch(_){v=-1;}if(v>1e-3)o.push([q.ad,c.ad,+v.toFixed(2)]);}}return JSON.stringify({n:o.length,o:o.slice(0,5),zd:doc.entities.filter(q=>q.st&&q.st.k==='doseme'&&q.st.tip==='zemin').map(q=>+(okVol(q)*um()**3).toFixed(6))});})()`));
  log('döşeme–kolon çakışması (mm³, 0 olmalı): '+ev(`(()=>{const u3=um()**3*1e9,o=[];let n=0;for(const q of doc.entities){if(!q.st||q.st.k!=='doseme')continue;for(const c of doc.entities){if(!c.stl||c.stl.k!=='kolon'||!stlOvl(q,c))continue;n++;let v=0;try{v=Math.abs(OK.getVolume(OK.common(occShape(q),occShape(c))))*u3;}catch(_){v=-1;}if(v>1e-3)o.push([q.ad,c.ad,+v.toFixed(2)]);}}return JSON.stringify({cift:n,n:o.length,o:o.slice(0,5),dos:doc.entities.filter(q=>q.st&&q.st.k==='doseme').map(q=>+(okVol(q)*um()**3).toFixed(6))});})()`));
  log('birleşimler: '+ev(`(()=>{const o={};for(const e of doc.entities){const b=e.bir;if(!b)continue;const r=o[b.k]||(o[b.k]={n:0,ok:0,mx:0});r.n++;if(b.ok)r.ok++;r.mx=Math.max(r.mx,+b.u||0);}return JSON.stringify(o)+' geri al: '+undoStack.length;})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,5)));
}
