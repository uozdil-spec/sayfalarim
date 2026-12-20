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
  log('tür değiştir: '+ev(`(()=>{const C=doc.entities.find(e=>e.bir&&e.bir.k==='fin'&&e.bir.sup==='kf');let r1=C?stEndEdit(C,'ep',null):'yok';const E=doc.entities.find(e=>e.bir&&e.bir.k==='ek');let r2=E?stSplEdit(E,{ty:'kk',auto:true}):'yok';const n=pfDetail(false);
      return JSON.stringify({ep:r1&&r1.err||'tamam',kk:r2&&r2.err||'tamam',pafta:n,epVar:doc.entities.some(e=>e.bir&&e.bir.k==='ep'),kkVar:doc.entities.some(e=>e.bir&&e.bir.k==='ek'&&e.bir.ty==='kk')});})()`));
  log('DXF: '+ev(`(()=>{const out=[],NL=String.fromCharCode(10);for(const sh of doc.sheets.filter(s=>s.o.det).slice(0,2)){const R=sheetSVG(sh.o),d=svgDxf(R.svg),L=d.split(NL);let nl=0,nt=0,nc=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const tx=[];
      for(let i=0;i+1<L.length;i++){if(L[i]==='0'){if(L[i+1]==='LINE')nl++;else if(L[i+1]==='TEXT')nt++;else if(L[i+1]==='CIRCLE')nc++;}if(L[i]==='10'||L[i]==='11'){const v=+L[i+1];x0=Math.min(x0,v);x1=Math.max(x1,v);}if(L[i]==='20'||L[i]==='21'){const v=+L[i+1];y0=Math.min(y0,v);y1=Math.max(y1,v);}if(L[i]==='1'&&tx.length<5&&L[i-1]!=='$ACADVER'&&i%2===0)tx.push(L[i+1]);}
      out.push(sh.t.slice(0,30)+' LINE '+nl+' TEXT '+nt+' CIRCLE '+nc+' kapsam '+[x0,y0,x1,y1].map(v=>v.toFixed(1)).join(',')+' boy '+d.length+' yazı '+JSON.stringify(tx));}return out.join(' ## ');})()`));
  log(ev(`(()=>{const out=[];for(const k of ['fin','ep','gus','xk','taban','ek']){const c=doc.entities.find(e=>e.bir&&e.bir.k===k);if(!c)continue;const b=c.bir,PT=detParts({id:c.id});if(!PT){out.push(k+' parça yok');continue;}
      const pl=PT.pl.slice().sort((x,y)=>y.V-x.V)[0],r=v=>Math.round(v);let s=k+': levha '+PT.pl.length+' bulon '+PT.bo.length+' kaynak '+PT.we.length+' bp '+PT.bp.length+' en büyük levha '+pl.D.map(r).join('×');
      if(k==='fin')s+=' · beklenen tp×hp×Lp '+b.tp+'×'+b.hp+'×'+b.Lp+' nr '+b.nr+' s '+b.s+' · bulon z '+[...new Set(PT.bo.map(B=>r(B.c[2]*um()*1000)))].sort((x,y)=>x-y).join(',');
      if(k==='taban')s+=' · beklenen B×N×tp '+b.B+'×'+b.N+'×'+b.tp+' na '+b.na;
      if(k==='gus')s+=' · beklenen tg '+b.tg+' Lw '+b.Lw+' aw '+b.aw;
      if(k==='ek')s+=' · beklenen nb '+b.nb+' tp '+b.tp+' bp '+b.bp;
      s+=' · kaynak boyları '+PT.we.map(P=>r(P.D[P.lg])).slice(0,8).join(',');const A=detAnno({id:c.id},10);s+=' · ölçü '+A.filter(x=>x.t==='dim').length+' [' +A.filter(x=>x.t==='dim').map(x=>x.txt).slice(0,14).join(' ')+'] işaret '+A.filter(x=>x.t==='ann').length+' · liste '+JSON.stringify(detRows({id:c.id}).map(R=>[R.no,R.nm,R.dm,R.n,R.kg&&+R.kg.toFixed(1)]));out.push(s);}return out.join('\\n');})()`));
  const L=JSON.parse(ev(`JSON.stringify((doc.sheets||[]).map((s,i)=>[i,s.t,!!(s.o&&s.o.det)]).filter(x=>x[2]))`)).filter((x,i,A)=>{const k=x[1].split(' · ')[1];return A.filter((y,j)=>j<i&&y[1].split(' · ')[1]===k).length<2;});
  for(const [i,t] of L){const r=ev(`(()=>{const sh=doc.sheets[${i}],t0=performance.now();let svg=null,er='',R=null;try{R=sheetSVG(sh.o);svg=R&&R.svg;}catch(e){er=e.message;}const dt=performance.now()-t0,E=detEnts(sh.o.det);
      window.__svg=window.__svg||{};window.__svg[${i}]=svg;return JSON.stringify({dt:Math.round(dt),len:svg?svg.length:0,er,ne:E.length,over:!!(R&&R.over),wh:R?[R.W,R.H]:0,ads:E.map(e=>e.ad||'?').join(','),path:svg?(svg.match(/<path/g)||[]).length:0});})()`);
    log(t+' → '+r);}
  let k=0;for(const [i,t] of L){k++;if(!SH.includes(k))continue;const svg=ev(`window.__svg&&window.__svg[${i}]||''`);if(!svg)continue;const d=W.parent.document.createElement('div');d.style.cssText='background:#fff;width:1260px;margin:6px;border:1px solid #888';d.innerHTML='<div style="font:12px monospace">'+t+'</div>'+svg;const sv=d.querySelector('svg');if(sv){sv.style.width='1260px';sv.style.height='auto';}W.parent.document.body.appendChild(d);}
  log('hatalar: '+JSON.stringify(errs));
}
