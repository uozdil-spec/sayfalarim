async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log(ev(`(()=>{const sol=e=>OK.getSubShapes(occShape(e),'solid').map(x=>{const b=stShBB(x);return [+(Math.abs(OK.getVolume(x))*um()**3*1e9).toFixed(1),b.map(v=>+(v*um()).toFixed(4))];});
    const out=[];for(const c of doc.entities.filter(e=>e.bir&&e.bir.k==='gus'&&e.bir.sup==='taban').slice(0,3)){const b0=JSON.stringify({sc:c.bir.sc,Lb:c.bir.Lb,Lc:c.bir.Lc,tg:c.bir.tg,kg:c.bir.kg}),s0=sol(c);
      stGusEdit(c,null);const s1=sol(c),b1=JSON.stringify({sc:c.bir.sc,Lb:c.bir.Lb,Lc:c.bir.Lc,tg:c.bir.tg,kg:c.bir.kg});const dif=[];for(let i=0;i<Math.max(s0.length,s1.length);i++){if(JSON.stringify(s0[i])!==JSON.stringify(s1[i]))dif.push([i,s0[i],s1[i]]);}
      out.push({ad:c.ad,b0,b1,n:[s0.length,s1.length],dif:dif.slice(0,4)});undo();}
    return JSON.stringify(out);})()`));
}
