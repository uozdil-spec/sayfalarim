/* yoklama: çelik örnek binada kolon ayakları ve temele aktarılan kuvvetler (TBDY 4.10.3.1, 0,6·D) */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleST()`);
  for(let i=0;i<400;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log(ev(`(()=>{const R=RESV&&RESV.R;const T=doc.entities.filter(e=>e.bir&&e.bir.k==='taban');const out=['R '+!!R+' taban '+T.length+' fck '+YON_TAB.fck];
    for(const t of T){const o=t.bir.o,cs=t.bir.cs,P=cs.map(c=>c.P),bb=occBB(t),u=um();out.push(t.bir.col+' B'+o.B+' N'+o.N+' tp'+o.tp+' d'+o.d+' na'+o.na+' hef'+o.hef+' ce'+o.ce+' kes'+o.kes+' lh'+(o.lh||0)+' lG'+o.lG+' ax'+t.bir.ax+' Pmin'+Math.min(...P).toFixed(0)+' Pmax'+Math.max(...P).toFixed(0)+' M'+Math.max(...cs.map(c=>c.M)).toFixed(0)+' V'+Math.max(...cs.map(c=>c.V)).toFixed(0)+' z'+(bb.z[0]*u).toFixed(2)+' br'+t.bir.br);}
    const st=doc.entities.filter(e=>e.st);out.push('st: '+[...new Set(st.map(e=>e.st.k+'/'+e.st.tip))].join(','));
    const zd=st.find(e=>e.st.tip==='zemin');if(zd){const b=occBB(zd);out.push('zd z '+(b.z[0]*um()).toFixed(3)+'..'+(b.z[1]*um()).toFixed(3));}
    if(R){const c0=doc.entities.find(e=>e.stl&&e.stl.k==='kolon'&&e.stl.cl[0][2]<.01);const els=R.EL.filter(q=>q.f.e===c0);out.push('col els '+els.length+' fk '+els.map(q=>q.f.k).join(',')+' combos '+rcCombos().map(c=>c.n).join('|'));
      const J=R.M.J,A=c0.stl.cl[0],el=els.find(q=>{const a=J[q.f.i-1],b=J[q.f.j-1];return Math.min(a.z,b.z)<.01;});const g=colBaseG(R,el);out.push('colBaseG '+c0.ad+' '+g.map(x=>x.n+':N'+x.N.toFixed(0)+' Mx'+x.Mx.toFixed(0)+' My'+x.My.toFixed(0)+' H'+x.Hx.toFixed(0)+','+x.Hy.toFixed(0)).join(' ; '));
      const brs=doc.entities.filter(e=>e.stl&&e.stl.k==='capraz');out.push('capraz '+brs.length+' brEl fk '+[...new Set(R.EL.filter(q=>q.f.e&&q.f.e.stl&&q.f.e.stl.k==='capraz').map(q=>q.f.k+(q.vw?'v':'')))].join(','));}
    out.push('zem '+JSON.stringify(zemDoc())+' D '+(depSp(yukDoc())||{}).D+' SDS '+(depSp(yukDoc())||{}).SDS);
    out.push('err '+errs.length);return out.join('\\n');})()`));
  log('err: '+errs.slice(0,3).join(' | '));
}
