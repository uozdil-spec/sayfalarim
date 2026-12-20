/* birleşim detay paftası 1. adım: gruplar, yerel eksenli görünüşler (ön/yan/üst), süre; ilk paftalar sayfaya basılır */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/show=([0-9,]+)/)||[])[1],SH=(Q||'1,2,3').split(',').map(Number);
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleST()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}const ox=k=>{const c=doc.entities.find(e=>e.bir&&e.bir.k===k);return c?k+':'+JSON.stringify(c.bir.o).slice(0,400):'';};console.log('x');const OX=['fin','gus','xk','taban','ek'].map(ox).join(' ## ');const t0=performance.now(),G=detGroups(),n=pfDetail(false),t1=performance.now(),SC=(doc.sheets||[]).filter(s=>s.o&&s.o.det).map(s=>s.o.scale).join(",");
    return 'birleşim '+doc.entities.filter(e=>e.bir).length+' · grup '+G.length+' ['+G.map(g=>g.no+':'+g.k+'×'+g.L.length).join(' ')+'] · pafta '+n+' · '+(t1-t0).toFixed(0)+' ms ölçek '+SC;})()`));
  const L=JSON.parse(ev(`JSON.stringify((doc.sheets||[]).map((s,i)=>[i,s.t,!!(s.o&&s.o.det)]).filter(x=>x[2]))`)).filter((x,i,A)=>{const k=x[1].split(' · ')[1];return A.filter((y,j)=>j<i&&y[1].split(' · ')[1]===k).length<2;});
  for(const [i,t] of L){const r=ev(`(()=>{const sh=doc.sheets[${i}],t0=performance.now();let svg=null,er='',R=null;try{R=sheetSVG(sh.o);svg=R&&R.svg;}catch(e){er=e.message;}const dt=performance.now()-t0,E=detEnts(sh.o.det);
      window.__svg=window.__svg||{};window.__svg[${i}]=svg;return JSON.stringify({dt:Math.round(dt),len:svg?svg.length:0,er,ne:E.length,over:!!(R&&R.over),wh:R?[R.W,R.H]:0,ads:E.map(e=>e.ad||'?').join(','),path:svg?(svg.match(/<path/g)||[]).length:0});})()`);
    log(t+' → '+r);}
  let k=0;for(const [i,t] of L){k++;if(!SH.includes(k))continue;const svg=ev(`window.__svg&&window.__svg[${i}]||''`);if(!svg)continue;const d=W.parent.document.createElement('div');d.style.cssText='background:#fff;width:1260px;margin:6px;border:1px solid #888';d.innerHTML='<div style="font:12px monospace">'+t+'</div>'+svg;const sv=d.querySelector('svg');if(sv){sv.style.width='1260px';sv.style.height='auto';}W.parent.document.body.appendChild(d);}
  log('hatalar: '+JSON.stringify(errs));
}
