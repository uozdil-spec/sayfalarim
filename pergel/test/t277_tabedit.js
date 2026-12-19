/* 5b-1b: kolon ayağını elle düzenleme — otomatik yeniden kurulum aynı, elle ölçüde hacim farkı formülle, döşeme çakışması 0, geri al, kart */
async function T(ev,log0,W){
  localStorage.setItem('T277','');const log=x=>{log0(x);try{localStorage.setItem('T277',localStorage.getItem('T277')+'\n'+x);}catch(e){}};
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  ev(`window.TT={vol:e=>okVol(e)*um()**3*1e9,com:(a,h)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),h)))*um()**3*1e9;}catch(e){return -1;}},
    slabs:c=>doc.entities.filter(q=>q.st&&q.st.k==='doseme'&&stlOvl(q,c)),sv:L=>L.reduce((a,q)=>a+TT.vol(q),0)};`);
  for(const [nm,gus] of [['çaprazsız',false],['çaprazlı',true]]){
    log(nm+' seçilen: '+ev(`(()=>{const L=doc.entities.filter(e=>e.bir&&e.bir.k==='taban'&&(${gus}?e.bir.br.length>0:e.bir.br.length===0));const c=L[0];if(!c)return 'YOK';window.C=c;window.SL=TT.slabs(c);window.COL=stTabCtx(c).col;
      window.V0={c:TT.vol(c),s:TT.sv(SL),col:TT.vol(COL)};const b=c.bir;return JSON.stringify({ad:c.ad,col:b.col,B:b.B,N:b.N,tp:b.tp,na:b.na,d:b.d,hef:b.hef,sh:b.o.sh||0,kes:b.o.kes,u:b.u,doseme:SL.length,V:V0});})()`));
    log(nm+' otomatik (aynı olmalı): '+ev(`(()=>{const R=stTabEdit(C,null);if(R.err)return R.err;return JSON.stringify({dc:+(TT.vol(C)-V0.c).toFixed(3),ds:+(TT.sv(SL)-V0.s).toFixed(3),dcol:+(TT.vol(COL)-V0.col).toFixed(3),u:C.bir.u});})()`));
    log(nm+' N +100: '+ev(`(()=>{const b=C.bir,ov={B:b.B,N:b.N+100,tp:b.tp,na:b.na,d:b.d,hef:b.hef};const R=stTabEdit(C,ov);if(R.err)return R.err;const v=TT.vol(C),e=V0.c+b.B*100*b.tp;
      const bad=(C.bir.fit||[]).filter(f=>!f.ok).map(f=>f.k).concat((()=>{const X=stTabCtx(C),D=stTabOv(X,C.bir,ov);return D&&D.w&&D.w.r?D.w.r.rows.filter(x=>x.ok===false).map(x=>x.k+' '+(x.d||'')):[];})()).map(x=>String(x).slice(0,140));return JSON.stringify({bad,N:C.bir.N,u:C.bir.u,ok:C.bir.ok,hacim:[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'],dosemeCak:+SL.reduce((a,q)=>a+TT.com(q,occShape(C)),0).toFixed(3),dosemeKutu:+SL.reduce((a,q)=>a+TT.com(q,birBox(C)),0).toFixed(3),ds:+(TT.sv(SL)-V0.s).toFixed(1),dcol:+(TT.vol(COL)-V0.col).toFixed(3)});})()`));
    log(nm+' tp bir üst: '+ev(`(()=>{const b=C.bir,Y=YON_TAB,i=Y.tp.indexOf(b.tp),t2=Y.tp[Math.min(Y.tp.length-1,i+1)],v0=TT.vol(C),N=b.N,B=b.B,na=b.na,dh=b.o.dh,tp0=b.tp;const R=stTabEdit(C,{B,N,tp:t2,na,d:b.d,hef:b.hef});if(R.err)return R.err;
      const v=TT.vol(C),e=v0+(B*N-na*Math.PI*(dh/2)**2)*(t2-tp0);return JSON.stringify({tp:C.bir.tp,u:C.bir.u,hacim:[+v.toFixed(1),+e.toFixed(1),+((v-e)/e*100).toFixed(5)+'%'],dosemeCak:+SL.reduce((a,q)=>a+TT.com(q,occShape(C)),0).toFixed(3)});})()`));
    log(nm+' geri al ×3: '+ev(`(()=>{undo();undo();undo();const c=doc.entities.find(q=>q.ad===C.ad&&q.bir);window.C=c;const sl=SL.map(q=>byId(q.id));window.SL=sl;return JSON.stringify({N:c.bir.N,tp:c.bir.tp,ov:!!c.bir.ov,dc:+(TT.vol(c)-V0.c).toFixed(3),ds:+(TT.sv(sl)-V0.s).toFixed(3)});})()`));}
  log('sığmayan (N 300): '+ev(`(()=>{const X=stTabCtx(C),b=C.bir,D=stTabOv(X,b,{B:b.B,N:300,tp:b.tp,na:b.na,d:b.d,hef:b.hef});return JSON.stringify({ok:D.ok,err:D.err||'',fit:(D.fit||[]).map(f=>f.ok)});})()`));
  log('kart: '+ev(`(()=>{showBirCalc(C);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('btEd'))return 'panel YOK';g('btN').value=C.bir.N+50;g('btN').oninput();const s1=g('btSz').textContent,r1=g('btRes').textContent.slice(0,90);
    g('btAp').click();const N1=C.bir.N,ov=!!C.bir.ov,t2=document.querySelector('#modal').textContent.slice(0,90);document.querySelector('#modal #btAu').click();const N2=C.bir.N,ov2=!!C.bir.ov;closeModal(false);return JSON.stringify({s1,r1,N1,ov,t2,N2,ov2,dc:+(TT.vol(C)-V0.c).toFixed(3)});})()`));
  /* kolon eki */
  log('ek seçilen: '+ev(`(()=>{const c=doc.entities.find(e=>e.bir&&e.bir.k==='ek');window.E=c;const b=c.bir,A=a=>doc.entities.find(q=>q.stl&&q.stl.k==='kolon'&&q.ad===a);window.EL=A(b.L);window.EU=A(b.U);
    window.W0={c:TT.vol(c),L:TT.vol(EL),U:TT.vol(EU)};return JSON.stringify({ad:c.ad,L:b.L,U:b.U,zs:b.zs,d:b.d,nr:b.nr,nx:b.nx,tp:b.tp,nwr:b.nwr,tpw:b.tpw,nl:b.nl,u:b.u,V:W0});})()`));
  log('ek otomatik (aynı olmalı): '+ev(`(()=>{const R=stSplEdit(E,null);if(R.err)return R.err;return JSON.stringify({dc:+(TT.vol(E)-W0.c).toFixed(3),dL:+(TT.vol(EL)-W0.L).toFixed(3),dU:+(TT.vol(EU)-W0.U).toFixed(3),u:E.bir.u});})()`));
  log('ek nr+1: '+ev(`(()=>{const b=E.bir,n0=b.nr+b.nx,nr0=b.nr,dh=(stcHole(b.d,'std')||[b.d+2])[0],A=Math.PI*(dh/2)**2,tL=t9Sec(b.nL).tf,tU=t9Sec(b.nU).tf;const R=stSplEdit(E,{d:b.d,nr:b.nr+1,tp:b.tp,nwr:b.nwr,tpw:b.tpw});if(R.err)return R.err;
    const eL=W0.L-4*(E.bir.nr-nr0)*A*tL,eU=W0.U-4*(E.bir.nr+E.bir.nx-n0)*A*tU,vL=TT.vol(EL),vU=TT.vol(EU);
    return JSON.stringify({nr:E.bir.nr,nx:E.bir.nx,nb:E.bir.nb,u:E.bir.u,ok:E.bir.ok,fit:(E.bir.fit||[]).map(f=>f.ok),alt:[+vL.toFixed(1),+eL.toFixed(1),+((vL-eL)/eL*100).toFixed(5)+'%'],ust:[+vU.toFixed(1),+eU.toFixed(1),+((vU-eU)/eU*100).toFixed(5)+'%'],cakL:+TT.com(E,occShape(EL)).toFixed(3),cakU:+TT.com(E,occShape(EU)).toFixed(3)});})()`));
  log('ek çakışma (diğer): '+ev(`(()=>{const o={};for(const q of doc.entities){if(q===E||q===EL||q===EU||!(q.stl||q.bir||q.wa||q.st))continue;if(!stlOvl(q,E))continue;const v=TT.com(q,occShape(E));if(v>1e-3)o[q.ad||q.id]=+v.toFixed(3);}return JSON.stringify(o);})()`));
  log('ek geri al ×2: '+ev(`(()=>{undo();undo();const f=a=>doc.entities.find(q=>q.ad===a&&(q.bir||q.stl));window.E=f(E.ad);window.EL=f(EL.ad);window.EU=f(EU.ad);return JSON.stringify({nr:E.bir.nr,ov:!!E.bir.ov,dc:+(TT.vol(E)-W0.c).toFixed(3),dL:+(TT.vol(EL)-W0.L).toFixed(3),dU:+(TT.vol(EU)-W0.U).toFixed(3)});})()`));
  log('ek kart: '+ev(`(()=>{showBirCalc(E);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('bsEd'))return 'panel YOK';g('bsT').value=String(YON_SPLC.tps[YON_SPLC.tps.length-1]);g('bsT').onchange();const s1=g('bsSz').textContent,r1=g('bsRes').textContent.slice(0,90);
    g('bsAp').click();const tp1=E.bir.tp,ov=!!E.bir.ov;document.querySelector('#modal #bsAu').click();const tp2=E.bir.tp,ov2=!!E.bir.ov;closeModal(false);return JSON.stringify({s1,r1,tp1,ov,tp2,ov2,dc:+(TT.vol(E)-W0.c).toFixed(3),dL:+(TT.vol(EL)-W0.L).toFixed(3)});})()`));
  log('liste + metraj: '+ev(`(()=>{const E=doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]);return JSON.stringify(birRows(E).filter(r=>/Ankraj|Anchor/.test(r.type)).map(r=>[r.type,r.n,+r.len.toFixed(2)]));})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
