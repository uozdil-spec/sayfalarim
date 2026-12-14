/* tanı: RC örnekte mahal başına kaplanan alan */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}doc.entities=[];insSampleRC();})()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log(ev(`(()=>{const ks=wkKs(),K=ks.find(k=>k.kot>0&&k.kot<4)||ks[1],u=um(),rr=realRooms(K.id),R=rr.R,cov=new Uint8Array(R.nx*R.ny),out=[];
    const sl=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.t==='mesh'&&e.v);
    for(const e of sl){let zt=-Infinity;for(let i=2;i<e.v.length;i+=3)zt=Math.max(zt,e.v[i]);out.push((e.ad||e.id)+' kat '+e.kat+' tip '+e.st.tip+' zt '+(zt*u).toFixed(3));}
    const res=[];for(const r of rr){if(r.same)continue;res.push(r.name+' '+r.k+' '+r.A.toFixed(2)+(r.open?' open':''));}
    return 'kat '+K.ad+' kot '+K.kot+'\\n'+res.join('\\n')+'\\n'+out.filter(s=>/zt (2\\.9|3\\.0|3\\.1)/.test(s)||true).slice(0,60).join('\\n');})()`));}
