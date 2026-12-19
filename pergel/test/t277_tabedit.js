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
  log('sığmayan (N 300): '+ev(`(()=>{const X=stTabCtx(C),b=C.bir,D=stTabOv(X,b,{B:b.B,N:300,tp:b.tp,na:b.na,d:b.d,hef:b.hef});return JSON.stringify({ok:D.ok,fit:D.fit.map(f=>f.ok)});})()`));
  log('kart: '+ev(`(()=>{showBirCalc(C);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('btEd'))return 'panel YOK';g('btN').value=C.bir.N+50;g('btN').oninput();const s1=g('btSz').textContent,r1=g('btRes').textContent.slice(0,90);
    g('btAp').click();const N1=C.bir.N,ov=!!C.bir.ov,t2=document.querySelector('#modal').textContent.slice(0,90);document.querySelector('#modal #btAu').click();const N2=C.bir.N,ov2=!!C.bir.ov;closeModal(false);return JSON.stringify({s1,r1,N1,ov,t2,N2,ov2,dc:+(TT.vol(C)-V0.c).toFixed(3)});})()`));
  log('liste + metraj: '+ev(`(()=>{const E=doc.entities.filter(e=>e.bir&&BIRK[e.bir.k]);return JSON.stringify(birRows(E).filter(r=>/Ankraj|Anchor/.test(r.type)).map(r=>[r.type,r.n,+r.len.toFixed(2)]));})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
