async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log('boru: '+ev(`(()=>{const A=doc.entities.filter(e=>e.hcs&&e.hcs.k==='ank');const o=[];for(const p of doc.entities){if(!p.tes||!p.tes.a||!p.tes.b||!p.tes.a.map)continue;for(const a of A){const bb=occBB(a);const ab=[0,1,2].map(i=>[Math.min(...bb.P.map(q=>q[i])),Math.max(...bb.P.map(q=>q[i]))]);const t=p.tes;const lo=[0,1,2].map(i=>Math.min(t.a[i],t.b[i])-3),hi=[0,1,2].map(i=>Math.max(t.a[i],t.b[i])+3);if([0,1,2].some(k=>ab[k][1]<lo[k]||hi[k]<ab[k][0]))continue;let v=0;try{v=OK.getVolume(OK.common(occShape(a),occShape(p)));}catch(e){}if(v>1e-3)o.push(JSON.stringify({ad:p.ad,k:t.k,a:t.a.map(v=>+v.toFixed(1)),b:t.b.map(v=>+v.toFixed(1)),od:t.od,anc:a.hcs.cl.map(q=>q.map(v=>+(v*100).toFixed(1))),v}));}}return o.join(' | ');})()`));}
