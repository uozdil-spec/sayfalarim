/* hafif çelik ev: merdiven önündeki engel nedir */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleHC()');
  for(let i=0;i<300;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(500);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const s=1/um(),M=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven');const F=archStairFrame(M);const out=['S0 '+F.S0.map(v=>(v*um()).toFixed(3))+' du '+F.du+' dv '+F.dv];
    for(const kat of [1,2]){const G=archGrid(kat);let row=[];for(let y=3.9;y<=5.6;y+=.05){const c=G.cell(5.2*s,y*s);row.push(y.toFixed(2)+':'+(c<0?'x':G.G[c]));}out.push('kat '+kat+' x5.2 '+row.join(' '));
      row=[];for(let y=3.9;y<=5.6;y+=.05){const c=G.cell(6.5*s,y*s);row.push(y.toFixed(2)+':'+(c<0?'x':G.G[c]));}out.push('kat '+kat+' x6.5 '+row.join(' '));}
    const hits=doc.entities.filter(e=>{const b=occBB(e);return b&&e.kat===1&&ptInPoly([5.2*s,4.25*s],b.P);}).map(e=>(e.ad||e.t)+'/'+(e.ar&&e.ar.k||e.l)+'/'+(e.st&&e.st.k||''));out.push('bb@5.2,4.25: '+hits.slice(0,30).join(', '));
    return out.join('\\n');})()`));
}
