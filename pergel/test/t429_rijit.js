/* t429: perdeye ve kirişe bağlanan kirişler (rijit kol, TBDY 4.5.3.8; saplama kiriş) — beklenen değerler Pergel kodu kullanmayan çözücüden (dogrula/cozucu.py, model dogrula/rijit.js → beklenen_rijit.json) */
async function T(ev,log,W){let nOk=0,nNo=0;const ok=(c,t)=>{if(c)nOk++;else{nNo++;log('✗ '+t);}},rel=(a,b)=>{a=[].concat(a);b=[].concat(b);const s=Math.max(1e-9,...b.map(Math.abs));return a.length!==b.length?Infinity:Math.max(...a.map((v,i)=>Math.abs(v-b[i])))/s;};
  if(!/M\.rig/.test(ev('feSolve.toString()'))){log('bu sürümde rijit kol yok, atlandı');log('TAMAM 0/0');return;}
  for(const f of ['dogrula/model.js','dogrula/rijit.js']){const sc=W.document.createElement('script');sc.textContent=await (await fetch(f)).text();W.document.head.appendChild(sc);}const B=await (await fetch('dogrula/beklenen_rijit.json')).json();
  const Y=`Object.assign({kul:'konut',bks:3,ss:1,s1:.3,ss3:.45,s13:.12,zs:'ZC'},`;
  const izd=a=>[0,1,2].map(s=>{let t=0;a.forEach((r,i)=>r.forEach((v,c)=>t+=v*Math.cos(s*1.7+i*(.37+.11*s)+c*(1.3-.2*s))));return t;});
  for(const k in B){const r=JSON.parse(ev(`JSON.stringify((()=>{const y=${Y}DGR.${k}.y),R=feSolve(DGR.${k}.m(),y,{crack:true}),o={T:R.modes.slice(0,6).map(m=>m.T),m:R.mass,x:R.masters.map(m=>m.xc),y:R.masters.map(m=>m.yc),r2:R.masters.map(m=>m.r2),elf:{},el:{}};
      for(const d of ['X','Y']){const e=R.elf[d];o.elf[d]={V:[e.V],Fi:e.Fi,T1:[e.T1],eta:e.eta.map(q=>q.eta),Dbi:e.Dbi,dr:e.dEl.fl.map(q=>q.del),lim:[e.dEl.lim],lam:[e.dEl.lam],th:e.th.th,tl:[e.th.lim],bII:[e.th.bII]};}
      for(const c of ['D','G','Q','D0','G0','Q0','EX','EXm','EY','EYm']){if(c[1]==='0'&&!R.uC.D0)continue;const f=c[0]==='E'?{[c.slice(0,2)]:1}:{[c[0]]:1,cr:c[1]?0:1};if(c[2])f['e'+c[1]]=-1;o.el[c]=R.EL.map(el=>[...cEl(R,el,f).fl]);}return o;})())`)),b=B[k];let mx=0;
    const t=(n,a,c,tol)=>{const q=rel(a,c);mx=Math.max(mx,q);ok(q<(tol||1e-6),k+' '+n+' fark '+q.toExponential(1));};
    for(const q of ['T','m','x','y','r2'])t(q,r[q],b[q].slice(0,r[q].length));for(const d of ['X','Y'])for(const q in b.elf[d])t(d+' '+q,r.elf[d][q],b.elf[d][q]);for(const c in b.el)t('iç kuvvet '+c,izd(r.el[c]),b.el[c]);
    log(k+': en büyük bağıl fark '+mx.toExponential(1)+' · ηbi '+Math.max(...b.elf.Y.eta).toFixed(3));}
  log((nNo?'KALDI ':'TAMAM ')+nOk+'/'+(nOk+nNo));}
