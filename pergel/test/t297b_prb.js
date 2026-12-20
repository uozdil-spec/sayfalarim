/* pis su apartman yoklama: iniş yeri adayları neden dolu, temel kutuları */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());insSampleRC();})()`);
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{closeModal(false);const c=ucm(),tm=doc.entities.filter(e=>e.st&&e.st.k==='temel').map(e=>{const b=objMap.get(e.id).userData.bb;return e.st.tip+' z '+(b.min.z+O[2]).toFixed(0)+'..'+(b.max.z+O[2]).toFixed(0)+' x '+(b.min.x+O[0]).toFixed(0)+'..'+(b.max.x+O[0]).toFixed(0);}).slice(0,6);
    const FX=pisFix(),m=FX.find(f=>f.k==='klozet'),B=bldDoc(),ks=B.k.slice().sort((a,b)=>a.kot-b.kot),K0=katOf(m.kat);
    const obs=tesObs().concat(doc.entities.filter(e=>e.st&&e.st.k==='temel').map(e=>{const o=objMap.get(e.id),b=o&&o.userData.bb;return {e,a:[b.min.x+O[0],b.min.y+O[1],b.min.z+O[2]],b:[b.max.x+O[0],b.max.y+O[1],b.max.z+O[2]]};}));
    const su=doc.entities.filter(e=>e.tes&&e.tes.k==='su'&&!e.tes.isit&&e.tes.a).map(e=>{const r=e.tes.od/20*c;return {e,a:[0,1,2].map(i=>Math.min(e.tes.a[i],e.tes.b[i])-r),b:[0,1,2].map(i=>Math.max(e.tes.a[i],e.tes.b[i])+r)};}),fb=tesFixBox().concat(su);
    const zb=pisLevel(ks.find(k=>k.kot===0),[m.o[0]-1,m.o[1]-1,m.o[0]+1,m.o[1]+1],c)-60*c,zT=ks[ks.length-1].kot/um()+ks[ks.length-1].h/um();
    const o=[];for(const dy of [12,-10,-20])for(const dx of [-30,30,-60,60,-110]){const q=m.W(dx,dy);const h1=tesHit([q[0],q[1],zb],[q[0],q[1],zT+60*c],5.5*c,obs),h2=tesHit([q[0],q[1],zb],[q[0],q[1],zT+60*c],5.5*c,fb);o.push(dx+','+dy+':'+(h1?(h1.e.st?h1.e.st.k+(h1.e.st.tip||''):h1.e.ar?h1.e.ar.k:'?')+'@'+h1.a[2].toFixed(0)+'..'+h1.b[2].toFixed(0):'-')+'/'+(h2?(h2.e.tes?'su':tesKind(h2.e)||h2.e.k||(doc.blocks&&doc.blocks[h2.e.b]&&doc.blocks[h2.e.b].pf)||h2.e.t)+'@'+h2.a[2].toFixed(0):'-'));}
    return 'temel '+tm.join(' | ')+' · zb '+zb.toFixed(0)+' zT '+zT.toFixed(0)+' klozet kat '+K0.ad+' · '+o.join(' ');})()`));
}
