/* ahşap ev güçlendirme: SS 1,2'de Güçlendir (çivi → iki yüz → levha → uç dikmesi), iki yüzlü levha hesabı elle, çizime uygula: OCC hacim, ortak hacim 0, metraj, geri al */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const C0=`Object.assign({},HCB0,INSAW,{ld:Object.assign({},HCLD0,HCB0.ld||{},INSHC.ld,{rg:+(HCLD0.rg+hcCatW(INSAW.mh)).toFixed(4),wm:+mntW().toFixed(4)})})`;
  const SUM=`R=>{const by={};for(const m of R.M){const r=m.r;if(!r||r.u==null||!isFinite(r.u))continue;const g=by[m.k]||(by[m.k]={n:0,u:0,b:0});g.n++;g.u=Math.max(g.u,+r.u.toFixed(3));if(r.u>1+1e-9)g.b++;}const O=R.AWS;return {by,f2:R.M.filter(m=>m.f2).length,lev:R.M.filter(m=>m.k==='levha').length,seis:O.seis.rows.map(z=>(z.k+1)+z.d+' S'+z.S.toFixed(1)+' V'+z.V.toFixed(1)+' u'+z.u.toFixed(3)),dr:(O.drift?O.drift.rows:[]).map(z=>(z.k+1)+z.d+' '+z.vY.toFixed(4)+'/'+z.vE.toFixed(4)),kap:(O.rows.find(r=>/Kaplama|Sheathing/.test(r.k))||{}).v,anc:O.anc&&{nHD:O.anc.nHD,nSA:O.anc.nSA,bad:O.anc.bad,w:O.anc.w}};}`;
  log('SS 0,75 (örnek): '+ev(`(()=>{const R=awPrev(${C0});return JSON.stringify((${SUM})(R));})()`));
  log('SS 1,2 tek yüz: '+ev(`(()=>{const c=Object.assign(${C0},{ss:'1.2',s1:'0.35',ss3:'0.5',s13:'0.14'}),R=awPrev(c);return JSON.stringify((${SUM})(R));})()`));
  log('Güçlendir: '+ev(`(()=>{const c=Object.assign(${C0},{ss:'1.2',s1:'0.35',ss3:'0.5',s13:'0.14'}),F=awFix(c);window.__FX=F;const R=awPrev(F.c);window.__FR=R;return JSON.stringify({ok:F.ok,steps:F.steps,left:F.left,c:AWED.map(k=>k+'='+F.c[k]).join(' '),sum:(${SUM})(R)});})()`));
  log('SS 1,8 Güçlendir: '+ev(`(()=>{const c=Object.assign(${C0},{ss:'1.8',s1:'0.5',ss3:'0.7',s13:'0.2'}),F=awFix(c);const R=awPrev(F.c);return JSON.stringify({ok:F.ok,steps:F.steps,left:F.left,c:AWED.map(k=>k+'='+F.c[k]).join(' '),sum:(${SUM})(R)});})()`));
  log('elle iki yüz: '+ev(`(()=>{const c=Object.assign({},__FX.c,{yz:'ic'}),R=awPrev(c);window.__FR2=R;const nl=awNail(c),hw=R.hw,s=+c.ns/1000,q=R.AW.cand.find(q=>q.nf===2&&R.AW.ch.has(q.key)),ci=Math.min(1,2*q.l/hw),E=2*1.2*nl.Rd*q.l*ci/s,Tt=2*nl.Rk/1000*q.l*ci/(s*1.3);
    const ms=R.M.filter(m=>m.k==='levha'&&m.cq===q),W=R.W,d=ms.length===2?ms[0].pl.map((p,i)=>Math.hypot(...p.map((v,j)=>v-ms[1].pl[i][j]))):null;
    return JSON.stringify({key:q.key,l:q.l,ci,capE:[q.capE,E],capT:[q.capT,Tt],F:q.F,u:ms.map(m=>m.r.u),rows:ms[0].r.W.slice(0,2).map(x=>x.k.slice(0,30)+' '+x.d),L:ms[1].r.L.slice(0,1).concat(ms[1].r.L[1]?[ms[1].r.L[1].slice(0,120)]:[]),aralik:d&&[Math.min(...d),W],nv:ms.map(m=>m.nv.join(','))});})()`));
  log('kayma ankrajı aralıkları: '+ev(`(()=>{const R=__FR,G={};for(const m of R.M){if(m.k!=='ank')continue;const k=m.X+'|'+m.cc.toFixed(3);(G[k]=G[k]||[]).push(m.s);}let mn=1e9,n=0;for(const k in G){const a=G[k].sort((p,q)=>p-q);for(let i=1;i<a.length;i++){mn=Math.min(mn,a[i]-a[i-1]);n++;}}const d=R.M.filter(m=>m.k==='ank').map(m=>m.pp.d);return JSON.stringify({n:R.M.filter(m=>m.k==='ank').length,minAralik:+mn.toFixed(4),dMax:Math.max(...d),u:R.M.filter(m=>m.k==='ank').reduce((a,m)=>Math.max(a,m.r.u),0)});})()`));
  log('ic modu: '+ev(`JSON.stringify((${SUM})(__FR2))`));
  /* çizim */
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('örnek süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  const N0=ev(`(()=>{window.__N0=doc.entities.length;window.__W0=doc.entities.filter(e=>e.hcs&&e.hcs.wd).length;return __N0+' / ahşap '+__W0;})()`);log('önce: '+N0);
  log('rapor (SS 1,2 önizleme): '+ev(`(()=>{showHcRep(Object.assign({},doc.hcbC,{ss:'1.2',s1:'0.35',ss3:'0.5',s13:'0.14'}));const m=document.querySelector('#modal'),t=m.textContent,b=[...m.querySelectorAll('button')].map(x=>x.textContent);return JSON.stringify({b,pend:/henüz çizime/.test(t),inp:m.querySelectorAll('.awEd input,.awEd select').length});})()`));
  log('Güçlendir düğmesi: '+ev(`(()=>{const b=[...document.querySelectorAll('#modal button')].find(x=>x.textContent==='Güçlendir');b.click();const m=document.querySelector('#modal'),t=m.textContent;return (t.match(/Güçlendirme:[^]{0,600}/)||[''])[0];})()`));
  const t1=Date.now();ev(`(()=>{window.__RB=0;const b=[...document.querySelectorAll('#modal button')].find(x=>x.textContent==='Çizime uygula');b.click();const iv=setInterval(()=>{const m=document.querySelector('#modal');if(!m||getComputedStyle(m).display==='none'){clearInterval(iv);window.__RB=1;}},300);})()`);
  for(let i=0;i<300;i++){await wait(500);if(ev(`window.__RB`)==1)break;}
  log('yeniden kurma '+(Date.now()-t1)+' ms; sonra: '+ev(`(()=>{const w=doc.entities.filter(e=>e.hcs&&e.hcs.wd);return doc.entities.length+' / ahşap '+w.length+' / levha '+w.filter(e=>e.hcs.k==='levha').length+' / hcbC '+AWED.map(k=>k+'='+doc.hcbC[k]).join(' ');})()`));
  const t2=Date.now();ev(`(()=>{window.__RB=0;awRebuild(Object.assign({},doc.hcbC,{yz:'ic'})).then(()=>window.__RB=1);})()`);
  for(let i=0;i<300;i++){await wait(500);if(ev(`window.__RB`)==1)break;}
  log('iki yüzle yeniden kurma '+(Date.now()-t2)+' ms: '+ev(`(()=>{const w=doc.entities.filter(e=>e.hcs&&e.hcs.wd);return doc.entities.length+' / ahşap '+w.length+' / levha '+w.filter(e=>e.hcs.k==='levha').length+' / yz '+doc.hcbC.yz;})()`));
  log('kat: '+ev(`(()=>{const w=doc.entities.filter(e=>e.hcs&&e.hcs.wd),B=bldDoc();return JSON.stringify(B.k.map(k=>k.ad+' '+w.filter(e=>e.kat===k.id).length).concat(['katsız '+w.filter(e=>e.kat==null).length]));})()`));
  log('levha hacmi: '+ev(`(()=>{let n=0,mx=0,A=0,nh=0;for(const e of doc.entities){const s=e.hcs;if(!s||!s.wd||s.k!=='levha')continue;const v=okVol(e)*um()**3,f=s.A*s.T-(s.hv||0);n++;A+=s.A;if(s.hv)nh++;mx=Math.max(mx,Math.abs(v-f)/f);}const r=hcsRows(doc.entities.filter(e=>e.hcs)).filter(r=>/OSB|levha|Sheet/i.test(r.type)).map(r=>r.type+' n'+r.n+' A'+(+r.area).toFixed(3));return JSON.stringify({n,nh,mx,A:+A.toFixed(3),metraj:r});})()`));
  log('ortak hacim (levha, dikme, ankraj × tüm nesneler): '+ev(`(()=>{const BB=e=>{const b=occBB(e);if(!b)return null;const P=b.P;return [0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))]);};const LN=l=>{const L=doc.layers.find(q=>q.id===l)||doc.layers[l];return L&&(L.name||L.n)||'';};
    const A=doc.entities.filter(e=>e.hcs&&e.hcs.wd&&/^(levha|dikme|hd|ank)$/.test(e.hcs.k)&&e.br),O=doc.entities.filter(e=>e.br&&!/^(Duvarlar|Walls|Zemin betonu|Ground slab)/.test(LN(e.l))),ob=O.map(BB),ab=A.map(BB);let n=0,t=0;const bad=[];
    A.forEach((a,i)=>{const x=ab[i];if(!x)return;O.forEach((o,j)=>{if(o===a||(A.indexOf(o)>=0&&A.indexOf(o)<i))return;const b=ob[j];if(!b||[0,1,2].some(k=>x[k][1]<b[k][0]+.01||b[k][1]<x[k][0]+.01))return;t++;try{const v=OK.getVolume(OK.common(occShape(a),occShape(o)));if(v>1e-3){n++;bad.length<10&&bad.push(a.hcs.k+(a.hcs.f2?'2':'')+'×'+(o.hcs?o.hcs.k:(o.ad||LN(o.l)))+' '+v.toFixed(3)+' cm³');}}catch(er){}});});
    return JSON.stringify({n,t,bad});})()`));
  log('rapor (iki yüz): '+ev(`(()=>{showHcRep();const t=document.querySelector('#modal').textContent;closeModal(false);return (t.match(/Kaplama \\(OSB[^]{0,300}/)||[''])[0];})()`));
  log('ikinci levha konumu: '+ev(`(()=>{const R=HCLAST.R,ms=R.M.filter(m=>m.f2);return JSON.stringify({n:ms.length,ic:ms.every(m=>{const q=m.cq,L=R.AW.lines.find(z=>(z.x?1:0)===(q.g.x?1:0)&&z.ln===q.g.ln);return L&&!L.out;})});})()`));
  log('hesap: '+ev(`(()=>JSON.stringify((${SUM})(HCLAST.R)))()`));
  log('geri al: '+ev(`(()=>{undo();undo();const w=doc.entities.filter(e=>e.hcs&&e.hcs.wd);return doc.entities.length+' (önce '+__N0+') / ahşap '+w.length+' (önce '+__W0+')';})()`));
  log('hatalar: '+JSON.stringify(errs));}
