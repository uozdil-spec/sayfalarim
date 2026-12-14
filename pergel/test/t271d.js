/* tanı: çelik örnekte kolon yönü, kiriş uçları, uç kuvvetleri */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`insSampleST()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  const r=ev(`(()=>{const u=um(),L=doc.entities.filter(e=>e.stl),out=[];
    const bb=e=>{let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];const V=e.v;for(let i=0;i<V.length;i+=3)for(let k=0;k<3;k++){a[k]=Math.min(a[k],V[i+k]);b[k]=Math.max(b[k],V[i+k]);}return [a.map(v=>+(v*u).toFixed(4)),b.map(v=>+(v*u).toFixed(4))];};
    const pick=L.filter(e=>(e.stl.k==='kolon'&&e.kat===1)||(e.kat===1&&e.stl.k!=='kolon')).slice(0,60);
    for(const e of pick){const F=RESV&&RESV.R?stForces(RESV.R,e,yukDoc()):null;let V0=0,V1=0,P0=0,P1=0;if(F)for(const t of F.T){if(t.x<.01){V0=Math.max(V0,Math.abs(t.V2));P0=Math.max(P0,Math.abs(t.P));}if(t.x>.99){V1=Math.max(V1,Math.abs(t.V2));P1=Math.max(P1,Math.abs(t.P));}}
      out.push([e.ad,e.stl.k,e.stl.rol,e.stl.n,e.stl.sw,JSON.stringify(e.stl.cl),JSON.stringify(bb(e)),+V0.toFixed(1),+V1.toFixed(1),+P0.toFixed(1),+P1.toFixed(1),e.kat].join(' ; '));}
    return out.join('\\n');})()`);
  log(r);
  log('prof '+ev(`JSON.stringify(['HE 200 B','HE 240 B','HE 220 B','IPE 300','IPE 400','IPE 270','IPE 330','Boru 168.3x8'].map(n=>{const p=stlGet(n);return p&&[n,p.h,p.b,p.tw,p.tf,p.r,p.D,p.t];}))`));
  log('hata: '+JSON.stringify(errs));
}
