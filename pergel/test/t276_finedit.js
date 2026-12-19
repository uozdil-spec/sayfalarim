/* 5b-1: kayma levhasını elle düzenleme — otomatik yeniden kurulum aynı hacmi verir, elle değerde hacimler formülle aynı, geri al, kart */
async function T(ev,log0,W){
  localStorage.setItem('T276','');const log=x=>{log0(x);try{localStorage.setItem('T276',localStorage.getItem('T276')+'\n'+x);}catch(e){}};
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const cw=W.console.warn.bind(W.console);W.console.warn=(...a)=>{errs.push('CW '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));cw(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  log('anlık görüntü '+ev(`(()=>{const t=performance.now(),n=snapshot().length;return n+' karakter, '+Math.round(performance.now()-t)+' ms, yığın '+undoStack.length+(performance.memory?' bellek '+Math.round(performance.memory.usedJSHeapSize/1e6)+' MB':'');})()`));
  /* yardımcılar sayfada */
  ev(`window.TT={u3:()=>um()**3,vol:e=>okVol(e)*um()**3*1e9,
    exp:(c,beam)=>{const b=c.bir,iso=YON_FIN.iso[b.d],dh=(stcHole(b.d,'std')||[b.d+2])[0],tw=stlGet(beam.stl.n).tw,A=Math.sqrt(3)/2*iso[0]**2,r=b.d/2,lg=b.aw*Math.SQRT2;
      return b.tp*b.hp*b.Lp-b.nr*Math.PI*(dh/2)**2*b.tp+2*lg*lg/2*b.hp+b.nr*(A*(iso[1]+iso[2])+Math.PI*r*r*(tw+b.tp+3));},
    pick:()=>{for(const c of doc.entities.filter(e=>e.bir&&e.bir.k==='fin')){const X=stFinCtx(c);if(X&&X.pairs.length===2)return c;}return null;},
    beam:c=>doc.entities.find(q=>q.stl&&q.stl.k==='kiris'&&q.ad===c.bir.bm),
    com:(a,b)=>{try{return Math.abs(OK.getVolume(OK.common(occShape(a),occShape(b))))*um()**3*1e9;}catch(e){return -1;}}};`);
  log('seçilen: '+ev(`(()=>{const c=TT.pick();window.C=c;const bm=TT.beam(c);window.BM=bm;const o=doc.entities.filter(q=>q.bir&&q.bir.k==='fin'&&q.bir.bm===c.bir.bm&&q!==c)[0];window.C2=o;
    window.V0={b:TT.vol(bm),c:TT.vol(c),c2:TT.vol(o)};return JSON.stringify({ad:c.ad,bm:c.bir.bm,sup:c.bir.sup,d:c.bir.d,nr:c.bir.nr,s:c.bir.s,e1:c.bir.e1,tp:c.bir.tp,hp:c.bir.hp,aw:c.bir.aw,u:c.bir.u,V:V0,formul:+TT.exp(c,bm).toFixed(1)});})()`));
  log('otomatik yeniden kur (aynı olmalı): '+ev(`(()=>{const R=stFinEdit(C,null);if(R.err)return R.err;const v={b:TT.vol(BM),c:TT.vol(C),c2:TT.vol(C2)};return JSON.stringify({db:+(v.b-V0.b).toFixed(3),dc:+(v.c-V0.c).toFixed(3),dc2:+(v.c2-V0.c2).toFixed(3),u:C.bir.u});})()`));
  log('elle (bir bulon fazla, 12 mm levha, a6): '+ev(`(()=>{const b=C.bir,tw=stlGet(BM.stl.n).tw,dh=(stcHole(b.d,'std')||[b.d+2])[0],ov={d:b.d,nr:b.nr+1,s:b.s,e1:b.e1,tp:12,aw:6},nr0=b.nr;const R=stFinEdit(C,ov);if(R.err)return R.err;
    const vb=TT.vol(BM),vc=TT.vol(C),eb=V0.b-(C.bir.nr-nr0)*Math.PI*(dh/2)**2*tw,ec=TT.exp(C,BM);
    return JSON.stringify({nr:C.bir.nr,hp:C.bir.hp,tp:C.bir.tp,aw:C.bir.aw,u:C.bir.u,ok:C.bir.ok,ov:!!C.bir.ov,kiris:[+vb.toFixed(2),+eb.toFixed(2),+((vb-eb)/eb*100).toFixed(4)+'%'],levha:[+vc.toFixed(2),+ec.toFixed(2),+((vc-ec)/ec*100).toFixed(4)+'%'],diger:+(TT.vol(C2)-V0.c2).toFixed(3)});})()`));
  log('çakışma: '+ev(`(()=>{const X=stFinCtx(C),sup=X.me.E.sup.e;const o={kiris:+TT.com(C,BM).toFixed(3),mesnet:+TT.com(C,sup).toFixed(3)};
    for(const q of doc.entities){if(q===C||q===BM||q===sup||!(q.stl||q.bir||q.wa))continue;if(!stlOvl(q,C))continue;const v=TT.com(C,q);if(v>1e-3)o[q.ad||q.id]=+v.toFixed(3);}return JSON.stringify(o);})()`));
  log('sığmayan (20 bulon): '+ev(`(()=>{const X=stFinCtx(C),D=stFinDesign(X.me.E,C.bir.V,C.bir.P,{d:20,nr:20,s:70,e1:40,tp:10,aw:5});return JSON.stringify({ok:D.r.ok,u:+(+D.r.u).toFixed(2),ilk:D.r.rows[0].k.slice(0,40),fit:D.r.rows[0].ok});})()`));
  log('geri al: '+ev(`(()=>{undo();const c=doc.entities.find(q=>q.ad===C.ad&&q.bir),bm=doc.entities.find(q=>q.stl&&q.ad===BM.ad);window.C=c;window.BM=bm;return JSON.stringify({nr:c.bir.nr,ov:!!c.bir.ov,db:+(TT.vol(bm)-V0.b).toFixed(3),dc:+(TT.vol(c)-V0.c).toFixed(3)});})()`));
  log('kart: '+ev(`(()=>{showBirCalc(C);const m=document.querySelector('#modal'),g=id=>m.querySelector('#'+id);if(!g('bfEd'))return 'panel YOK';const s0=g('bfSz').textContent;g('bfN').value=C.bir.nr+1;g('bfN').oninput();const s1=g('bfSz').textContent,r1=g('bfRes').textContent.slice(0,80);
    g('bfAp').click();const m2=document.querySelector('#modal');const t2=m2.textContent.slice(0,120);const nr=C.bir.nr,ov=!!C.bir.ov;m2.querySelector('#bfAu').click();const nr2=C.bir.nr,ov2=!!C.bir.ov;closeModal(false);
    return JSON.stringify({s0,s1,r1,t2,nr,ov,nr2,ov2,db:+(TT.vol(BM)-V0.b).toFixed(3)});})()`));
  log('EN: '+ev(`(()=>{S.lang='en';showBirCalc(C);const t=document.querySelector('#bfEd').textContent.slice(0,200);closeModal(false);S.lang='tr';return t;})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
